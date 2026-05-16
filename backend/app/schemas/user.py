import uuid
from datetime import datetime
from enum import Enum
from pydantic import BaseModel, EmailStr, Field

class UserRole(str, Enum):
    employee = "employee"
    manager = "manager"
    admin = "admin"

class UserBase(BaseModel):
    email: EmailStr
    name: str
    role: UserRole
    department: str

class UserCreate(UserBase):
    password: str = Field(..., min_length=6)

class UserResponse(UserBase):
    id: uuid.UUID
    created_at: datetime

    class Config:
        from_attributes = True

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    role: str
