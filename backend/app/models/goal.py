import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, Enum, Float, Integer, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from app.db.base import Base

class Goal(Base):
    __tablename__ = "goals"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    description = Column(String)
    target = Column(Float, nullable=False)
    uom = Column(String, nullable=False)
    weightage = Column(Integer, nullable=False)
    status = Column(Enum("pending", "active", "completed", "rejected", name="goal_status"), default="pending")
    risk = Column(Enum("low", "medium", "high", name="goal_risk"), default="low")
    created_at = Column(DateTime, default=datetime.utcnow)
