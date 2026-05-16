from typing import List
import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.goal import Goal
from app.models.approval import GoalApproval
from app.models.user import User
from app.schemas.approval import ApprovalCreate, ApprovalResponse
from app.schemas.goal import GoalResponse
from app.api.deps import get_current_user

router = APIRouter(prefix="/manager", tags=["manager"])

def check_manager_role(user: User):
    if user.role not in ["manager", "admin"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Operation restricted to managers and admins"
        )

@router.get("/approvals", response_model=List[GoalResponse])
def list_pending_approvals(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    check_manager_role(current_user)
    
    # Show all pending goals
    pending_goals = db.query(Goal).filter(Goal.status == "pending").all()
    return pending_goals

@router.post("/approvals/{goal_id}", response_model=ApprovalResponse)
def approve_goal(
    goal_id: uuid.UUID,
    approval_in: ApprovalCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    check_manager_role(current_user)
    
    goal = db.query(Goal).filter(Goal.id == goal_id).first()
    if not goal:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Goal not found"
        )
        
    if goal.status != "pending":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Goal is not in pending status"
        )
        
    # Update goal status
    goal.status = "active" if approval_in.status == "approved" else "rejected"
    
    # Record approval
    db_approval = GoalApproval(
        goal_id=goal_id,
        approver_id=current_user.id,
        status=approval_in.status,
        comments=approval_in.comments
    )
    db.add(db_approval)
    db.commit()
    db.refresh(db_approval)
    return db_approval
