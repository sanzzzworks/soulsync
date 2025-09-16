from fastapi import Depends
from sqlalchemy.orm import Session
from .db import get_db  # Assuming you have a get_db function in your db module
from .core import get_settings  # Assuming you have a get_settings function in your core module

# Dependency to get the database session
def get_database_session(db: Session = Depends(get_db)):
    return db

# Dependency to get application settings
def get_app_settings(settings = Depends(get_settings)):
    return settings