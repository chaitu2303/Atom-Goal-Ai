import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, Float, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from app.db.base import Base

class QuarterlyCheckin(Base):
    __tablename__ = "quarterly_checkins"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    goal_id = Column(UUID(as_uuid=True), ForeignKey("goals.id"), nullable=False)
    quarter = Column(String, nullable=False)
    achievement = Column(Float, nullable=False)
    comments = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
