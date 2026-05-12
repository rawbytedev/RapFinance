from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..auth import get_current_user
from ..services.cash_service import get_dashboard_data

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/")
def dashboard(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    data = get_dashboard_data(user_id, db)
    return data
