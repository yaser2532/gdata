from pydantic import BaseSettings

class Settings(BaseSettings):
    # API Settings
    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = "Adaptive Tit-for-Tat Data Cleaning"

    # Security
    SECRET_KEY: str = "your-secret-key-here"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 8  # 8 days
    REFRESH_TOKEN_EXPIRE_DAYS: int = 30

    # Database
    DATABASE_URL: str = "postgresql://user:password@postgres/attf"

    # File Upload
    UPLOAD_DIR: str = "./uploads"
    MAX_FILE_SIZE: int = 100 * 1024 * 1024  # 100 MB
    ALLOWED_FILE_EXTENSIONS: list = ["csv", "xlsx", "xls", "json", "txt"]

    # Virus Total API (if using Virus Total)
    VIRUSTOTAL_API_KEY: str = ""

    class Config:
        case_sensitive = True

settings = Settings()