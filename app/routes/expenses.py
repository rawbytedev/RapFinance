from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
from ..database import SessionLocal
from ..auth import get_current_user
from ..models import Expense, Branch, User

router = APIRouter(prefix="/expenses", tags=["expenses"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def check_access(user_id: int, branch_id: int, db: Session):
    user = db.query(User).filter(User.id == user_id).first()
    if user.role == "owner":
        branch = db.query(Branch).filter(Branch.id == branch_id, Branch.owner_id == user_id).first()
    else:
        branch = db.query(Branch).filter(Branch.id == branch_id, Branch.id == user.branch_id).first()
    if not branch:
        raise HTTPException(status_code=403, detail="Access denied.")
    return branch


@router.get("/{branch_id}")
def list_expenses(branch_id: int, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    check_access(user_id, branch_id, db)
    expenses = db.query(Expense).filter(Expense.branch_id == branch_id).order_by(Expense.date.desc()).all()
    return [{
        "id": e.id, "date": e.date.isoformat(), "description": e.description,
        "category": e.category, "amount": e.amount, "notes": e.notes
    } for e in expenses]


@router.post("/")
def add_expense(data: dict, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    branch_id = data.get("branch_id")
    if not branch_id:
        raise HTTPException(status_code=400, detail="branch_id required.")
    check_access(user_id, branch_id, db)
    exp = Expense(
        branch_id=branch_id,
        date=datetime.fromisoformat(data["date"]) if data.get("date") else datetime.utcnow(),
        description=data.get("description", ""),
        category=data.get("category", "autres"),
        amount=float(data.get("amount", 0)),
        notes=data.get("notes")
    )
    db.add(exp)
    db.commit()
    db.refresh(exp)
    return {"id": exp.id, "date": exp.date.isoformat(), "description": exp.description,
            "category": exp.category, "amount": exp.amount, "notes": exp.notes}


@router.delete("/{expense_id}")
def delete_expense(expense_id: int, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    exp = db.query(Expense).filter(Expense.id == expense_id).first()
    if not exp:
        raise HTTPException(status_code=404, detail="Not found.")
    check_access(user_id, exp.branch_id, db)
    db.delete(exp)
    db.commit()
    return {"ok": True}


@router.get("/summary/owner")
def owner_expense_summary(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user or user.role != "owner":
        raise HTTPException(status_code=403)
    branches = db.query(Branch).filter(Branch.owner_id == user_id).all()
    from ..models import Employee
    import json
    from ..models import SaleRecord

    payroll = sum(e.salary for branch in branches
                  for e in db.query(Employee).filter(Employee.branch_id == branch.id, Employee.status == "active").all())
    restock = 0.0
    for branch in branches:
        for r in db.query(SaleRecord).filter(SaleRecord.branch_id == branch.id).all():
            try:
                d = json.loads(r.data)
                restock += float(d.get("Restock Cost", 0) or 0)
            except Exception:
                pass
    all_exp = [e for branch in branches for e in db.query(Expense).filter(Expense.branch_id == branch.id).all()]
    services = sum(e.amount for e in all_exp if e.category == "services")
    autres = sum(e.amount for e in all_exp if e.category == "autres")
    achats = restock + sum(e.amount for e in all_exp if e.category == "achats")
    total = payroll + achats + services + autres
    return {
        "total": round(total, 2),
        "categories": {
            "achats": round(achats, 2),
            "salaires": round(payroll, 2),
            "services": round(services, 2),
            "autres": round(autres, 2)
        },
        "details": [{"id": e.id, "date": e.date.isoformat(), "description": e.description,
                     "category": e.category, "amount": e.amount, "branch": e.branch.name} for e in all_exp]
    }
