from fastapi import APIRouter, Depends
from pydantic import BaseModel
from app.models.user import User
from app.api.deps import get_current_user

router = APIRouter(prefix="/ai", tags=["ai"])

class SmartGoalRequest(BaseModel):
    prompt: str

class ChatRequest(BaseModel):
    message: str

@router.post("/generate-smart-goal")
def generate_smart_goal(req: SmartGoalRequest, current_user: User = Depends(get_current_user)):
    # Mock AI response
    prompt = req.prompt.lower()
    if "sales" in prompt:
        return {
            "result": "Increase Q3 sales revenue by 18% before October with weekly tracking."
        }
    return {
        "result": f"Achieve specific targets related to: '{req.prompt}' with measurable outcomes."
    }

@router.get("/risk-prediction")
def risk_prediction(current_user: User = Depends(get_current_user)):
    # Mock risk prediction
    return [
        {"goal_id": "g1", "risk": "low", "reason": "Consistent progress observed."},
        {"goal_id": "g2", "risk": "high", "reason": "No check-ins in the last 30 days."}
    ]

@router.post("/chatbot")
def chatbot(req: ChatRequest, current_user: User = Depends(get_current_user)):
    # Mock chatbot response
    message = req.message.lower()
    if "behind" in message:
        return {
            "response": "Based on current data, 3 employees are behind their targets in the Sales department."
        }
    return {
        "response": f"I received your message: '{req.message}'. I am here to help you manage goals and track performance."
    }
