"""Database helpers: simple SQLAlchemy + SQLite setup"""

import os
import datetime
from sqlalchemy import (
    MetaData, Table, Column,
    Integer, String, DateTime,
    Boolean, JSON, create_engine
)
from sqlalchemy.orm import registry

# Ensure data directory exists
os.makedirs("./data", exist_ok=True)

# Database URL: use environment variable or default SQLite file
DATABASE_URL = os.getenv('DATABASE_URL', 'sqlite:///./data/healthbot.db')

# Create SQLAlchemy engine
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})

# Metadata for table definitions
metadata = MetaData()

# Users table
users = Table(
    'users', metadata,
    Column('id', Integer, primary_key=True),
    Column('phone', String, unique=True, nullable=False),
    Column('name', String),
    Column('language', String, default='hi'),
    Column('next_vaccine_date', DateTime, nullable=True),
    Column('location', String, nullable=True),
)

# Messages table
messages = Table(
    'messages', metadata,
    Column('id', Integer, primary_key=True),
    Column('user_phone', String),
    Column('intent', String),
    Column('raw_text', String),
    Column('created_at', DateTime, default=datetime.datetime.utcnow),
)

# Create all tables in the database if they don't exist
metadata.create_all(engine)
