from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import SessionLocal
from ..auth import get_current_user
from ..models import Branch, User, Employee, SaleField, SaleRecord
from ..schemas import BranchCreate, BranchOut
import json

router = APIRouter(prefix="/branches", tags=["branches"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def require_owner(user_id: int, db: Session):
    user = db.query(User).filter(User.id == user_id).first()
    if not user or user.role != "owner":
        raise HTTPException(status_code=403, detail="Owner access required.")
    return user


@router.get("/", response_model=List[BranchOut])
def list_branches(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if user.role == "owner":
        return db.query(Branch).filter(Branch.owner_id == user_id).all()
    raise HTTPException(status_code=403, detail="Owner access required.")


@router.post("/", response_model=BranchOut)
def create_branch(data: BranchCreate, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    require_owner(user_id, db)
    branch = Branch(owner_id=user_id, name=data.name, description=data.description)
    db.add(branch)
    db.commit()
    db.refresh(branch)
    # Create default sale fields
    defaults = [
        SaleField(branch_id=branch.id, name="Product/Service", field_type="text", required=True, order_index=0),
        SaleField(branch_id=branch.id, name="Quantity", field_type="number", required=True, order_index=1),
        SaleField(branch_id=branch.id, name="Unit Price", field_type="number", required=True, order_index=2),
        SaleField(branch_id=branch.id, name="Total", field_type="number", required=True, order_index=3),
    ]
    db.add_all(defaults)
    db.commit()
    return branch


@router.delete("/{branch_id}")
def delete_branch(branch_id: int, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    require_owner(user_id, db)
    branch = db.query(Branch).filter(Branch.id == branch_id, Branch.owner_id == user_id).first()
    if not branch:
        raise HTTPException(status_code=404, detail="Branch not found.")
    db.delete(branch)
    db.commit()
    return {"ok": True}


@router.get("/{branch_id}/stats")
def branch_stats(branch_id: int, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    # allow owner or branch manager of this branch
    if user.role == "branch_manager" and user.branch_id != branch_id:
        raise HTTPException(status_code=403, detail="Access denied.")
    if user.role == "owner":
        branch = db.query(Branch).filter(Branch.id == branch_id, Branch.owner_id == user_id).first()
    else:
        branch = db.query(Branch).filter(Branch.id == branch_id).first()
    if not branch:
        raise HTTPException(status_code=404, detail="Branch not found.")

    employees = db.query(Employee).filter(Employee.branch_id == branch_id).all()
    active_employees = [e for e in employees if e.status == "active"]
    monthly_payroll = sum(e.salary for e in active_employees)

    records = db.query(SaleRecord).filter(SaleRecord.branch_id == branch_id).all()
    total_sales = sum(r.total for r in records)

    # Restock cost from sale records data
    total_restock = 0.0
    for r in records:
        try:
            d = json.loads(r.data)
            total_restock += float(d.get("Restock Cost", 0) or 0)
        except Exception:
            pass

    # Monthly breakdown (last 6 months)
    from datetime import datetime, timedelta
    now = datetime.utcnow()
    monthly_sales = []
    for i in range(5, -1, -1):
        month_start = (now.replace(day=1) - timedelta(days=i * 30)).replace(day=1)
        month_end = (month_start.replace(day=28) + timedelta(days=4)).replace(day=1)
        month_records = [r for r in records if month_start <= r.date < month_end]
        label = month_start.strftime("%b %Y")
        monthly_sales.append({
            "label": label,
            "sales": round(sum(r.total for r in month_records), 2),
            "restock": round(sum(float(json.loads(r.data).get("Restock Cost", 0) or 0) for r in month_records if r.data), 2),
            "payroll": round(monthly_payroll, 2)
        })

    recent_sales = []
    for r in sorted(records, key=lambda x: x.date, reverse=True)[:50]:
        try:
            d = json.loads(r.data)
        except Exception:
            d = {}
        recent_sales.append({
            "id": r.id,
            "date": r.date.isoformat(),
            "data": d,
            "total": r.total,
            "notes": r.notes
        })

    return {
        "branch_id": branch_id,
        "branch_name": branch.name,
        "total_sales": round(total_sales, 2),
        "total_payroll": round(monthly_payroll, 2),
        "total_restock": round(total_restock, 2),
        "net": round(total_sales - total_restock - monthly_payroll, 2),
        "employee_count": len(active_employees),
        "sale_count": len(records),
        "employees": [
            {"id": e.id, "name": e.name, "position": e.position, "salary": e.salary,
             "status": e.status, "start_date": e.start_date.isoformat() if e.start_date else None}
            for e in employees
        ],
        "monthly_sales": monthly_sales,
        "recent_sales": recent_sales
    }
