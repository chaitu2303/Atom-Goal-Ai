from typing import List
import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.goal import Goal
from app.models.audit import AuditLog
from app.models.user import User
from app.api.deps import get_current_user

router = APIRouter(prefix="/admin", tags=["admin"])

def check_admin_role(user: User):
    if user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Operation restricted to administrators"
        )

@router.get("/audit-logs")
def list_audit_logs(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    check_admin_role(current_user)
    logs = db.query(AuditLog).order_by(AuditLog.created_at.desc()).all()
    return logs

@router.post("/unlock-goal/{goal_id}")
def unlock_goal(
    goal_id: uuid.UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    check_admin_role(current_user)
    
    goal = db.query(Goal).filter(Goal.id == goal_id).first()
    if not goal:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Goal not found"
        )
        
    # Unlock goal by setting status back to pending
    goal.status = "pending"
    db.commit()
    
    # Record audit log
    log = AuditLog(
        changed_by=current_user.id,
        action="unlock_goal",
        target_type="goal",
        target_id=goal_id,
        new_value={"status": "pending"}
    )
    db.add(log)
    db.commit()
    
    return {"message": "Goal unlocked successfully"}
