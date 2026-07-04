from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from sqlalchemy.orm import Session
from typing import List, Optional
from app.services.dataset_service import DatasetService
from app.models.dataset import Dataset
from app.db import get_db
from app.auth import get_current_active_user
from app.models.user import User
import os
from pathlib import Path

router = APIRouter()

@router.post("/upload", response_model=dict)
async def upload_dataset(
    file: UploadFile = File(...),
    name: Optional[str] = None,
    description: Optional[str] = None,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Upload a dataset file
    """
    dataset_service = DatasetService(db)

    try:
        dataset = await dataset_service.upload_dataset(
            file=file,
            user_id=current_user.id,
            name=name,
            description=description
        )

        return {
            "message": "File uploaded successfully",
            "dataset_id": dataset.id,
            "filename": dataset.filename,
            "size": dataset.file_size,
            "rows": dataset.rows_count,
            "columns": dataset.columns_count
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error uploading file: {str(e)}"
        )

@router.get("/", response_model=List[dict])
def get_datasets(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Get all datasets for the current user
    """
    dataset_service = DatasetService(db)
    datasets = dataset_service.get_user_datasets(
        user_id=current_user.id,
        skip=skip,
        limit=limit
    )

    return [
        {
            "id": dataset.id,
            "name": dataset.name,
            "filename": dataset.filename,
            "size": dataset.file_size,
            "rows": dataset.rows_count,
            "columns": dataset.columns_count,
            "upload_date": dataset.created_at,
            "is_processed": dataset.is_processed
        }
        for dataset in datasets
    ]

@router.get("/{dataset_id}", response_model=dict)
def get_dataset(
    dataset_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Get a specific dataset by ID
    """
    dataset_service = DatasetService(db)
    dataset = dataset_service.get_dataset(
        dataset_id=dataset_id,
        user_id=current_user.id
    )

    if not dataset:
        raise HTTPException(
            status_code=404,
            detail="Dataset not found"
        )

    return {
        "id": dataset.id,
        "name": dataset.name,
        "description": dataset.description,
        "filename": dataset.filename,
        "size": dataset.file_size,
        "file_type": dataset.file_type,
        "rows": dataset.rows_count,
        "columns": dataset.columns_count,
        "column_types": dataset.column_types,
        "missing_values": dataset.missing_values,
        "upload_date": dataset.created_at,
        "is_processed": dataset.is_processed,
        "is_virus_free": dataset.is_virus_free
    }

@router.delete("/{dataset_id}")
def delete_dataset(
    dataset_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Delete a dataset
    """
    dataset_service = DatasetService(db)
    success = dataset_service.delete_dataset(
        dataset_id=dataset_id,
        user_id=current_user.id
    )

    if not success:
        raise HTTPException(
            status_code=404,
            detail="Dataset not found"
        )

    return {"message": "Dataset deleted successfully"}