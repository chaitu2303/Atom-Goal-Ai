import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, Enum, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from app.db.base import Base

class GoalApproval(Base):
    __tablename__ = "goal_approvals"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    goal_id = Column(UUID(as_uuid=True), ForeignKey("goals.id"), nullable=False)
    approver_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    status = Column(Enum("approved", "rejected", name="approval_status"), nullable=False)
    comments = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
