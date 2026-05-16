import uuid
from datetime import datetime
from enum import Enum
from typing import Optional
from pydantic import BaseModel, Field

class GoalStatus(str, Enum):
    pending = "pending"
    active = "active"
    completed = "completed"
    rejected = "rejected"

class GoalRisk(str, Enum):
    low = "low"
    medium = "medium"
    high = "high"

class GoalBase(BaseModel):
    title: str
    description: Optional[str] = None
    target: float
    uom: str
    weightage: int = Field(..., ge=10, le=100) # Min 10% as per rules

class GoalCreate(GoalBase):
    pass

class GoalUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    target: Optional[float] = None
    uom: Optional[str] = None
    weightage: Optional[int] = None
    status: Optional[GoalStatus] = None
    risk: Optional[GoalRisk] = None

class GoalResponse(GoalBase):
    id: uuid.UUID
    user_id: uuid.UUID
    status: GoalStatus
    risk: GoalRisk
    created_at: datetime

    class Config:
        from_attributes = True
