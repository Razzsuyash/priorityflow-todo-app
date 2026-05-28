import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "Premium Todo API"
    SECRET_KEY: str = "SUPER_SECRET_KEY_FOR_JWT_SIGNING_CHANGE_THIS_IN_PRODUCTION"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    
    # Database Configuration. If empty, fallback to SQLite.
    DATABASE_URL: str = ""

    class Config:
        env_file = ".env"
        extra = "ignore"

settings = Settings()
