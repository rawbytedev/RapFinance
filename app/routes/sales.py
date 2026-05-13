from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
import json
from ..database import SessionLocal
from ..auth import get_current_user
from ..models import SaleRecord, SaleField, Branch, User
from ..schemas import SaleRecordCreate, SaleRecordOut, SaleFieldCreate, SaleFieldOut

router = APIRouter(prefix="/sales", tags=["sales"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def check_branch_access(user_id: int, branch_id: int, db: Session):
    user = db.query(User).filter(User.id == user_id).first()
    if user.role == "owner":
        branch = db.query(Branch).filter(Branch.id == branch_id, Branch.owner_id == user_id).first()
    else:
        branch = db.query(Branch).filter(Branch.id == branch_id).filter(Branch.id == user.branch_id).first()
    if not branch:
        raise HTTPException(status_code=403, detail="Access denied to this branch.")
    return branch


# Sale Fields (schema management)
@router.get("/fields/{branch_id}", response_model=List[SaleFieldOut])
def get_fields(branch_id: int, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    check_branch_access(user_id, branch_id, db)
    return db.query(SaleField).filter(SaleField.branch_id == branch_id).order_by(SaleField.order_index).all()


@router.post("/fields", response_model=SaleFieldOut)
def add_field(data: SaleFieldCreate, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    check_branch_access(user_id, data.branch_id, db)
    field = SaleField(**data.model_dump())
    db.add(field)
    db.commit()
    db.refresh(field)
    return field


@router.delete("/fields/{field_id}")
def delete_field(field_id: int, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    field = db.query(SaleField).filter(SaleField.id == field_id).first()
    if not field:
        raise HTTPException(status_code=404, detail="Field not found.")
    check_branch_access(user_id, field.branch_id, db)
    db.delete(field)
    db.commit()
    return {"ok": True}


# Sale Records
@router.get("/records/{branch_id}")
def get_records(branch_id: int, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    check_branch_access(user_id, branch_id, db)
    records = db.query(SaleRecord).filter(SaleRecord.branch_id == branch_id).order_by(SaleRecord.date.desc()).all()
    result = []
    for r in records:
        try:
            d = json.loads(r.data)
        except Exception:
            d = {}
        result.append({
            "id": r.id,
            "date": r.date.isoformat(),
            "data": d,
            "total": r.total,
            "notes": r.notes,
            "created_at": r.created_at.isoformat()
        })
    return result


@router.post("/records")
def add_record(data: SaleRecordCreate, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    check_branch_access(user_id, data.branch_id, db)
    record = SaleRecord(
        branch_id=data.branch_id,
        date=data.date or datetime.utcnow(),
        data=json.dumps(data.data),
        total=data.total,
        notes=data.notes
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return {"id": record.id, "date": record.date.isoformat(), "data": data.data, "total": record.total, "notes": record.notes}


@router.delete("/records/{record_id}")
def delete_record(record_id: int, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    record = db.query(SaleRecord).filter(SaleRecord.id == record_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Record not found.")
    check_branch_access(user_id, record.branch_id, db)
    db.delete(record)
    db.commit()
    return {"ok": True}
