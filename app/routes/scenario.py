from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..auth import get_current_user
from ..schemas import ScenarioRequest, ScenarioResult
from ..services.scenario_service import apply_scenario

router = APIRouter(prefix="/scenario", tags=["scenario"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/simulate", response_model=ScenarioResult)
def simulate(scenario: ScenarioRequest, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    return apply_scenario(user_id, scenario, db)
