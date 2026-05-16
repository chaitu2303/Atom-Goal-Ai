import uuid
from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class CheckinCreate(BaseModel):
    quarter: str
    achievement: float
    comments: Optional[str] = None

class CheckinResponse(BaseModel):
    id: uuid.UUID
    goal_id: uuid.UUID
    quarter: str
    achievement: float
    comments: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True
