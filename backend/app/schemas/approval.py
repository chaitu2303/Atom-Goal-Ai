import uuid
from datetime import datetime
from enum import Enum
from typing import Optional
from pydantic import BaseModel

class ApprovalStatus(str, Enum):
    approved = "approved"
    rejected = "rejected"

class ApprovalCreate(BaseModel):
    status: ApprovalStatus
    comments: Optional[str] = None

class ApprovalResponse(BaseModel):
    id: uuid.UUID
    goal_id: uuid.UUID
    approver_id: uuid.UUID
    status: ApprovalStatus
    comments: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True
