from sqlalchemy import Column, Integer, String, DateTime, Boolean, ForeignKey, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db import Base

class Dataset(Base):
    __tablename__ = "datasets"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String(255), nullable=False)
    description = Column(Text)
    file_path = Column(String(500), nullable=False)
    file_size = Column(Integer)  # in bytes
    mime_type = String(100)
    # File extension (with dot) for quick filtering
    file_type = String(10)
    # Virus scan result
    is_virus_free = Column(Boolean, default=True)
    # Processing status
    is_processed = Column(Boolean, default=False)
    rows_count = Integer
    columns_count = Integer
    column_types = Text  # JSON string of column types
    missing_values = Text  # JSON string of missing value counts
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Indexes for frequent queries
    __table_args__ = (
        Index('idx_dataset_user_id', 'user_id'),
        Index('idx_dataset_created_at', 'created_at'),
    )

    # Relationship to user
    user = relationship("User", back_populates="datasets")