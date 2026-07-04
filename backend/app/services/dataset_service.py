import os
import json
import hashlib
import mimetypes
import magic
import pandas as pd
import shutil
from datetime import datetime
from typing import Optional, List, Dict, Any
from sqlalchemy.orm import Session
from fastapi import UploadFile, HTTPException
from app.models.dataset import Dataset
from app.core.config import settings

class DatasetService:
    def __init__(self, db: Session):
        self.db = db
        self.upload_dir = settings.UPLOAD_DIR
        self.allowed_extensions = set(settings.ALLOWED_FILE_EXTENSIONS)
        self.max_file_size = settings.MAX_FILE_SIZE

    def _allowed_file(self, filename: str) -> bool:
        """Check if file extension is allowed"""
        return '.' in filename and \
               filename.rsplit('.', 1)[1].lower() in self.allowed_extensions

    async def upload_dataset(
        self,
        file: UploadFile,
        user_id: int,
        name: Optional[str] = None,
        description: Optional[str] = None
    ) -> Dataset:
        """
        Upload and validate a dataset file
        """
        # Validate file
        await self._validate_file(file)

        # Generate unique filename
        file_id = self._generate_file_id()
        file_extension = os.path.splitext(file.filename)[1]
        stored_filename = f"{file_id}{file_extension}"
        file_path = os.path.join(self.upload_dir, stored_filename)

        # Ensure upload directory exists
        os.makedirs(self.upload_dir, exist_ok=True)

        # Save file
        await self._save_file(file, file_path)

        # Scan for viruses
        is_virus_free = await self._scan_for_viruses(file_path)

        # Extract metadata
        metadata = await self._extract_metadata(file_path)

        # Create dataset record
        dataset = Dataset(
            name=name or file.filename,
            description=description,
            file_path=file_path,
            file_size=os.path.getsize(file_path),
            file_type=file_extension,
            mime_type=metadata.get('mime_type'),
            rows_count=metadata.get('rows_count'),
            columns_count=metadata.get('columns_count'),
            column_types=json.dumps(metadata.get('column_types', {})),
            missing_values=json.dumps(metadata.get('missing_values', {})),
            is_virus_free=is_virus_free,
            is_processed=True,
            user_id=user_id
        )

        self.db.add(dataset)
        self.db.commit()
        self.db.refresh(dataset)

        return dataset

    async def _validate_file(self, file: UploadFile) -> None:
        """Validate uploaded file"""
        # Check file size by seeking to end and getting position
        file.file.seek(0, 2)  # go to end
        file_size = file.file.tell()
        file.file.seek(0)  # back to start

        if file_size > self.max_file_size:
            raise HTTPException(
                status_code=413,
                detail=f"File too large. Maximum size is {self.max_file_size} bytes"
            )

        # Check file extension
        if not self._allowed_file(file.filename):
            raise HTTPException(
                status_code=400,
                detail=f"File type not allowed. Allowed extensions: {', '.join(self.allowed_extensions)}"
            )

        # Check file content type using python-magic (read first 1024 bytes)
        chunk = await file.read(1024)
        await file.seek(0)  # reset after reading

        file_type = magic.from_buffer(chunk, mime=True)
        allowed_mime_types = {
            'text/csv',
            'text/plain',
            'application/json',
            'application/vnd.ms-excel',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        }

        if file_type not in allowed_mime_types:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid file type: {file_type}"
            )

    async def _save_file(self, file: UploadFile, file_path: str) -> None:
        """Save uploaded file to disk"""
        try:
            with open(file_path, "wb") as buffer:
                shutil.copyfileobj(file.file, buffer)
        finally:
            file.file.close()

    def _generate_file_id(self) -> str:
        """Generate a unique file ID"""
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        random_hash = hashlib.md5(os.urandom(16)).hexdigest()[:8]
        return f"{timestamp}_{random_hash}"

    async def _scan_for_viruses(self, file_path: str) -> bool:
        """
        Scan file for viruses
        For MVP, we'll simulate this. In production, integrate with ClamAV or similar.
        """
        # Simulate virus scanning - in reality, this would call an AV engine
        # For now, we'll just check if the file is empty as a simple validation
        try:
            file_size = os.path.getsize(file_path)
            # Simple check: empty files might be suspicious
            return file_size > 0
        except Exception:
            return False

    async def _extract_metadata(self, file_path: str) -> Dict[str, Any]:
        """Extract metadata from the dataset file"""
        try:
            file_extension = os.path.splitext(file_path)[1].lower()

            if file_extension == '.csv':
                df = pd.read_csv(file_path, nrows=1000)  # Read first 1000 rows for sample
            elif file_extension == '.json':
                df = pd.read_json(file_path)
            elif file_extension == '.txt':
                # Try to detect delimiter
                with open(file_path, 'r') as f:
                    first_line = f.readline()
                    if '\t' in first_line:
                        delimiter = '\t'
                    elif ',' in first_line:
                        delimiter = ','
                    elif ';' in first_line:
                        delimiter = ';'
                    else:
                        delimiter = None  # Let pandas decide

                if delimiter:
                    df = pd.read_csv(file_path, delimiter=delimiter, nrows=1000)
                else:
                    df = pd.read_csv(file_path, nrows=1000)
            else:
                raise ValueError(f"Unsupported file type: {file_extension}")

            # Get basic info
            rows_count = len(df)
            columns_count = len(df.columns)

            # Get column types
            column_types = {col: str(dtype) for col, dtype in df.dtypes.items()}

            # Get missing values
            missing_values = df.isnull().sum().to_dict()

            return {
                'rows_count': rows_count,
                'columns_count': columns_count,
                'mime_type': mimetypes.guess_type(file_path)[0] or 'application/octet-stream',
                'column_types': column_types,
                'missing_values': missing_values
            }

        except Exception as e:
            # If we can't parse the file, return basic metadata
            return {
                'rows_count': 0,
                'columns_count': 0,
                'mime_type': mimetypes.guess_type(file_path)[0] or 'application/octet-stream',
                'column_types': {},
                'missing_values': {},
                'error': str(e)
            }

    def get_dataset(self, dataset_id: int, user_id: int) -> Optional[Dataset]:
        """
        Get a dataset by ID, ensuring it belongs to the user
        """
        return self.db.query(Dataset).filter(
            Dataset.id == dataset_id,
            Dataset.user_id == user_id
        ).first()

    def get_user_datasets(
        self,
        user_id: int,
        skip: int = 0,
        limit: int = 100
    ) -> List[Dataset]:
        """
        Get all datasets for a user
        """
        return self.db.query(Dataset).filter(
            Dataset.user_id == user_id
        ).offset(skip).limit(limit).all()

    def delete_dataset(self, dataset_id: int, user_id: int) -> bool:
        """
        Delete a dataset and its associated file
        """
        dataset = self.get_dataset(dataset_id, user_id)
        if dataset:
            # Delete file if it exists
            if os.path.exists(dataset.file_path):
                os.remove(dataset.file_path)

            # Delete database record
            self.db.delete(dataset)
            self.db.commit()
            return True
        return False