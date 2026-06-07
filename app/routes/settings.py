from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..auth import get_current_user
from ..models import User

router = APIRouter(prefix="/settings", tags=["settings"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/profile")
def get_profile(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404)
    return {
        "user_id": user.id, "email": user.email, "full_name": user.full_name,
        "business_name": user.business_name, "role": user.role,
        "currency": user.currency or "FCFA", "language": user.language or "fr"
    }


@router.put("/profile")
def update_profile(data: dict, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404)
    for field in ["full_name", "business_name", "currency", "language"]:
        if field in data:
            setattr(user, field, data[field])
    db.commit()
    return {"ok": True}


@router.put("/password")
def change_password(data: dict, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    from ..auth import verify_password, get_password_hash
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404)
    if not verify_password(data.get("current_password", ""), user.hashed_password):
        raise HTTPException(status_code=400, detail="Mot de passe actuel incorrect.")
    new_pw = data.get("new_password", "")
    if len(new_pw) < 6:
        raise HTTPException(status_code=400, detail="Le nouveau mot de passe doit comporter au moins 6 caractères.")
    user.hashed_password = get_password_hash(new_pw[:72])
    db.commit()
    return {"ok": True}
