from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import json
from datetime import datetime, timedelta
from ..database import SessionLocal
from ..auth import get_current_user
from ..models import Branch, Employee, SaleRecord, User

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/owner")
def owner_dashboard(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user or user.role != "owner":
        raise HTTPException(status_code=403, detail="Owner access required.")

    branches = db.query(Branch).filter(Branch.owner_id == user_id).all()

    total_revenue = 0.0
    total_payroll = 0.0
    total_restock = 0.0
    branches_stats = []

    # Build monthly data for last 6 months
    now = datetime.utcnow()
    monthly_labels = []
    for i in range(5, -1, -1):
        dt = now.replace(day=1) - timedelta(days=i * 28)
        monthly_labels.append(dt.replace(day=1))

    monthly_revenue = {lbl.strftime("%b %Y"): 0.0 for lbl in monthly_labels}
    monthly_payroll_map = {lbl.strftime("%b %Y"): 0.0 for lbl in monthly_labels}
    monthly_restock_map = {lbl.strftime("%b %Y"): 0.0 for lbl in monthly_labels}

    for branch in branches:
        records = db.query(SaleRecord).filter(SaleRecord.branch_id == branch.id).all()
        employees = db.query(Employee).filter(Employee.branch_id == branch.id).all()
        active_emps = [e for e in employees if e.status == "active"]

        b_sales = sum(r.total for r in records)
        b_payroll = sum(e.salary for e in active_emps)
        b_restock = 0.0
        for r in records:
            try:
                d = json.loads(r.data)
                b_restock += float(d.get("Restock Cost", 0) or 0)
            except Exception:
                pass

        total_revenue += b_sales
        total_payroll += b_payroll
        total_restock += b_restock

        branches_stats.append({
            "branch_id": branch.id,
            "branch_name": branch.name,
            "total_sales": round(b_sales, 2),
            "total_payroll": round(b_payroll, 2),
            "total_restock": round(b_restock, 2),
            "net": round(b_sales - b_restock - b_payroll, 2),
            "employee_count": len(active_emps),
            "sale_count": len(records)
        })

        # Monthly breakdown
        for r in records:
            key = r.date.replace(day=1).strftime("%b %Y")
            if key in monthly_revenue:
                monthly_revenue[key] += r.total
                try:
                    d = json.loads(r.data)
                    monthly_restock_map[key] += float(d.get("Restock Cost", 0) or 0)
                except Exception:
                    pass

        for lbl in monthly_labels:
            key = lbl.strftime("%b %Y")
            monthly_payroll_map[key] += b_payroll

    monthly_chart = [
        {
            "label": k,
            "revenue": round(monthly_revenue[k], 2),
            "payroll": round(monthly_payroll_map[k], 2),
            "restock": round(monthly_restock_map[k], 2),
            "net": round(monthly_revenue[k] - monthly_payroll_map[k] - monthly_restock_map[k], 2)
        }
        for k in monthly_revenue
    ]

    return {
        "business_name": user.business_name,
        "total_revenue": round(total_revenue, 2),
        "total_payroll": round(total_payroll, 2),
        "total_restock": round(total_restock, 2),
        "net_profit": round(total_revenue - total_payroll - total_restock, 2),
        "branch_count": len(branches),
        "branches": branches_stats,
        "monthly_chart": monthly_chart
    }


@router.get("/branch")
def branch_dashboard(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user or user.role != "branch_manager":
        raise HTTPException(status_code=403, detail="Branch manager access required.")

    branch = db.query(Branch).filter(Branch.id == user.branch_id).first()
    if not branch:
        raise HTTPException(status_code=404, detail="Branch not found.")

    records = db.query(SaleRecord).filter(SaleRecord.branch_id == branch.id).all()
    employees = db.query(Employee).filter(Employee.branch_id == branch.id).all()
    active_emps = [e for e in employees if e.status == "active"]

    total_sales = sum(r.total for r in records)
    total_payroll = sum(e.salary for e in active_emps)
    total_restock = 0.0
    for r in records:
        try:
            d = json.loads(r.data)
            total_restock += float(d.get("Restock Cost", 0) or 0)
        except Exception:
            pass

    # Last 6 months
    now = datetime.utcnow()
    monthly_labels = []
    for i in range(5, -1, -1):
        dt = now.replace(day=1) - timedelta(days=i * 28)
        monthly_labels.append(dt.replace(day=1))

    monthly_sales_map = {lbl.strftime("%b %Y"): 0.0 for lbl in monthly_labels}
    monthly_restock_map = {lbl.strftime("%b %Y"): 0.0 for lbl in monthly_labels}

    for r in records:
        key = r.date.replace(day=1).strftime("%b %Y")
        if key in monthly_sales_map:
            monthly_sales_map[key] += r.total
            try:
                d = json.loads(r.data)
                monthly_restock_map[key] += float(d.get("Restock Cost", 0) or 0)
            except Exception:
                pass

    monthly_chart = [
        {
            "label": k,
            "revenue": round(monthly_sales_map[k], 2),
            "payroll": round(total_payroll, 2),
            "restock": round(monthly_restock_map[k], 2),
            "net": round(monthly_sales_map[k] - total_payroll - monthly_restock_map[k], 2)
        }
        for k in monthly_sales_map
    ]

    recent_sales = []
    for r in sorted(records, key=lambda x: x.date, reverse=True)[:30]:
        try:
            d = json.loads(r.data)
        except Exception:
            d = {}
        recent_sales.append({"id": r.id, "date": r.date.isoformat(), "data": d, "total": r.total, "notes": r.notes})

    return {
        "branch_id": branch.id,
        "branch_name": branch.name,
        "total_sales": round(total_sales, 2),
        "total_payroll": round(total_payroll, 2),
        "total_restock": round(total_restock, 2),
        "net": round(total_sales - total_restock - total_payroll, 2),
        "employee_count": len(active_emps),
        "employees": [
            {"id": e.id, "name": e.name, "position": e.position, "salary": e.salary, "status": e.status}
            for e in employees
        ],
        "monthly_chart": monthly_chart,
        "recent_sales": recent_sales
    }


@router.get("/all-sales")
def all_branches_sales(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user or user.role != "owner":
        raise HTTPException(status_code=403, detail="Owner access required.")

    branches = db.query(Branch).filter(Branch.owner_id == user_id).all()
    rows = []
    for branch in branches:
        records = db.query(SaleRecord).filter(SaleRecord.branch_id == branch.id).order_by(SaleRecord.date.desc()).all()
        for r in records:
            try:
                d = json.loads(r.data)
            except Exception:
                d = {}
            rows.append({
                "branch": branch.name,
                "date": r.date.isoformat(),
                "data": d,
                "total": r.total,
                "notes": r.notes
            })
    return rows


@router.get("/all-employees")
def all_branches_employees(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user or user.role != "owner":
        raise HTTPException(status_code=403, detail="Owner access required.")

    branches = db.query(Branch).filter(Branch.owner_id == user_id).all()
    rows = []
    for branch in branches:
        employees = db.query(Employee).filter(Employee.branch_id == branch.id).all()
        for e in employees:
            rows.append({
                "branch": branch.name,
                "id": e.id,
                "name": e.name,
                "position": e.position,
                "salary": e.salary,
                "status": e.status,
                "start_date": e.start_date.isoformat() if e.start_date else None,
                "end_date": e.end_date.isoformat() if e.end_date else None
            })
    return rows
