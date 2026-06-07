from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
import json
from datetime import datetime, timedelta
from typing import Optional
from ..database import SessionLocal
from ..auth import get_current_user
from ..models import Branch, Employee, SaleRecord, User, Expense, Invoice

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_branches_for_user(user_id: int, branch_filter: Optional[int], db: Session):
    user = db.query(User).filter(User.id == user_id).first()
    if user.role == "owner":
        q = db.query(Branch).filter(Branch.owner_id == user_id)
        if branch_filter:
            q = q.filter(Branch.id == branch_filter)
        return q.all()
    else:
        return db.query(Branch).filter(Branch.id == user.branch_id).all()


def pct_change(current, previous):
    if previous == 0:
        return None
    return round((current - previous) / previous * 100, 1)


def month_range(year, month):
    from calendar import monthrange
    start = datetime(year, month, 1)
    end = datetime(year, month, monthrange(year, month)[1], 23, 59, 59)
    return start, end


def aggregate_for_period(branches, db, start: datetime, end: datetime):
    revenue = 0.0
    payroll = 0.0
    restock = 0.0
    other_expenses = 0.0
    for branch in branches:
        recs = db.query(SaleRecord).filter(
            SaleRecord.branch_id == branch.id,
            SaleRecord.date >= start,
            SaleRecord.date <= end
        ).all()
        revenue += sum(r.total for r in recs)
        for r in recs:
            try:
                d = json.loads(r.data)
                restock += float(d.get("Restock Cost", 0) or 0)
            except Exception:
                pass
        emps = db.query(Employee).filter(
            Employee.branch_id == branch.id,
            Employee.status == "active"
        ).all()
        payroll += sum(e.salary for e in emps)
        exps = db.query(Expense).filter(
            Expense.branch_id == branch.id,
            Expense.date >= start,
            Expense.date <= end
        ).all()
        other_expenses += sum(e.amount for e in exps)
    return revenue, payroll, restock, other_expenses


@router.get("/owner")
def owner_dashboard(
    branch_id: Optional[int] = Query(None),
    user_id: int = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user or user.role != "owner":
        raise HTTPException(status_code=403, detail="Owner access required.")

    branches = get_branches_for_user(user_id, branch_id, db)
    now = datetime.utcnow()

    # Current month vs previous month
    cur_start, cur_end = month_range(now.year, now.month)
    prev_month = (now.replace(day=1) - timedelta(days=1))
    prev_start, prev_end = month_range(prev_month.year, prev_month.month)

    cur_rev, cur_pay, cur_rest, cur_other = aggregate_for_period(branches, db, cur_start, cur_end)
    prev_rev, prev_pay, prev_rest, prev_other = aggregate_for_period(branches, db, prev_start, prev_end)

    cur_exp = cur_pay + cur_rest + cur_other
    prev_exp = prev_pay + prev_rest + prev_other
    cur_net = cur_rev - cur_exp
    prev_net = prev_rev - prev_exp

    # All-time totals
    total_revenue = 0.0
    total_payroll = 0.0
    total_restock = 0.0
    total_other = 0.0
    branches_stats = []

    # 6-month chart
    monthly_labels = []
    for i in range(5, -1, -1):
        dt = (now.replace(day=1) - timedelta(days=i * 28)).replace(day=1)
        monthly_labels.append(dt)

    monthly_revenue = {lbl.strftime("%b %Y"): 0.0 for lbl in monthly_labels}
    monthly_payroll_map = {lbl.strftime("%b %Y"): 0.0 for lbl in monthly_labels}
    monthly_restock_map = {lbl.strftime("%b %Y"): 0.0 for lbl in monthly_labels}
    monthly_other_map = {lbl.strftime("%b %Y"): 0.0 for lbl in monthly_labels}

    for branch in branches:
        records = db.query(SaleRecord).filter(SaleRecord.branch_id == branch.id).all()
        employees = db.query(Employee).filter(Employee.branch_id == branch.id).all()
        active_emps = [e for e in employees if e.status == "active"]
        expenses_all = db.query(Expense).filter(Expense.branch_id == branch.id).all()

        b_sales = sum(r.total for r in records)
        b_payroll = sum(e.salary for e in active_emps)
        b_restock = 0.0
        for r in records:
            try:
                d = json.loads(r.data)
                b_restock += float(d.get("Restock Cost", 0) or 0)
            except Exception:
                pass
        b_other = sum(e.amount for e in expenses_all)

        total_revenue += b_sales
        total_payroll += b_payroll
        total_restock += b_restock
        total_other += b_other

        branches_stats.append({
            "branch_id": branch.id,
            "branch_name": branch.name,
            "total_sales": round(b_sales, 2),
            "total_payroll": round(b_payroll, 2),
            "total_restock": round(b_restock, 2),
            "net": round(b_sales - b_restock - b_payroll - b_other, 2),
            "employee_count": len(active_emps),
            "sale_count": len(records)
        })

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

        for exp in expenses_all:
            key = exp.date.replace(day=1).strftime("%b %Y")
            if key in monthly_other_map:
                monthly_other_map[key] += exp.amount

    # Running balance (cumulative from month 1)
    running = 0.0
    monthly_chart = []
    for lbl in monthly_labels:
        k = lbl.strftime("%b %Y")
        rev = monthly_revenue[k]
        pay = monthly_payroll_map[k]
        rest = monthly_restock_map[k]
        other = monthly_other_map[k]
        net = rev - pay - rest - other
        running += net
        monthly_chart.append({
            "label": k,
            "revenue": round(rev, 2),
            "payroll": round(pay, 2),
            "restock": round(rest, 2),
            "other": round(other, 2),
            "net": round(net, 2),
            "balance": round(running, 2)
        })

    # Expense breakdown by category for donut chart
    all_expenses_db = []
    for branch in branches:
        all_expenses_db += db.query(Expense).filter(Expense.branch_id == branch.id).all()

    category_totals = {"achats": 0.0, "salaires": total_payroll, "services": 0.0, "autres": 0.0}
    for exp in all_expenses_db:
        cat = exp.category if exp.category in category_totals else "autres"
        category_totals[cat] += exp.amount
    category_totals["achats"] += total_restock

    total_expenses = total_payroll + total_restock + total_other
    net_profit = total_revenue - total_expenses

    # Scenario base projections (6 months forward)
    avg_monthly_rev = total_revenue / 6 if total_revenue else 0
    avg_monthly_exp = total_expenses / 6 if total_expenses else 0
    avg_monthly_net = avg_monthly_rev - avg_monthly_exp
    projected_base = running + avg_monthly_net * 6
    projected_best = running + avg_monthly_net * 6 * 1.2
    projected_worst = running + avg_monthly_net * 6 * 0.8

    return {
        "business_name": user.business_name,
        "full_name": user.full_name,
        "currency": user.currency or "FCFA",
        "current_balance": round(running, 2),
        "total_revenue": round(total_revenue, 2),
        "total_expenses": round(total_expenses, 2),
        "net_profit": round(net_profit, 2),
        "branch_count": len(branches),
        # % vs previous month
        "pct_revenue": pct_change(cur_rev, prev_rev),
        "pct_expenses": pct_change(cur_exp, prev_exp),
        "pct_net": pct_change(cur_net, prev_net),
        "pct_balance": pct_change(running, running - avg_monthly_net),
        "branches": branches_stats,
        "monthly_chart": monthly_chart,
        "expense_categories": {k: round(v, 2) for k, v in category_totals.items()},
        "forecast": {
            "base": round(projected_base, 2),
            "best": round(projected_best, 2),
            "worst": round(projected_worst, 2),
            "months": 6
        }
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
    expenses_all = db.query(Expense).filter(Expense.branch_id == branch.id).all()

    total_sales = sum(r.total for r in records)
    total_payroll = sum(e.salary for e in active_emps)
    total_restock = 0.0
    for r in records:
        try:
            d = json.loads(r.data)
            total_restock += float(d.get("Restock Cost", 0) or 0)
        except Exception:
            pass
    total_other = sum(e.amount for e in expenses_all)

    now = datetime.utcnow()
    monthly_labels = []
    for i in range(5, -1, -1):
        dt = (now.replace(day=1) - timedelta(days=i * 28)).replace(day=1)
        monthly_labels.append(dt)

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

    running = 0.0
    monthly_chart = []
    for lbl in monthly_labels:
        k = lbl.strftime("%b %Y")
        rev = monthly_sales_map[k]
        pay = total_payroll
        rest = monthly_restock_map[k]
        net = rev - pay - rest
        running += net
        monthly_chart.append({
            "label": k, "revenue": round(rev, 2), "payroll": round(pay, 2),
            "restock": round(rest, 2), "net": round(net, 2), "balance": round(running, 2)
        })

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
        "current_balance": round(running, 2),
        "total_sales": round(total_sales, 2),
        "total_payroll": round(total_payroll, 2),
        "total_restock": round(total_restock, 2),
        "total_other": round(total_other, 2),
        "net": round(total_sales - total_restock - total_payroll - total_other, 2),
        "employee_count": len(active_emps),
        "employees": [{"id": e.id, "name": e.name, "position": e.position, "salary": e.salary, "status": e.status} for e in employees],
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
        for r in db.query(SaleRecord).filter(SaleRecord.branch_id == branch.id).order_by(SaleRecord.date.desc()).all():
            try:
                d = json.loads(r.data)
            except Exception:
                d = {}
            rows.append({"branch": branch.name, "date": r.date.isoformat(), "data": d, "total": r.total, "notes": r.notes})
    return rows


@router.get("/all-employees")
def all_branches_employees(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user or user.role != "owner":
        raise HTTPException(status_code=403, detail="Owner access required.")
    branches = db.query(Branch).filter(Branch.owner_id == user_id).all()
    rows = []
    for branch in branches:
        for e in db.query(Employee).filter(Employee.branch_id == branch.id).all():
            rows.append({
                "branch": branch.name, "id": e.id, "name": e.name, "position": e.position,
                "salary": e.salary, "status": e.status,
                "start_date": e.start_date.isoformat() if e.start_date else None,
                "end_date": e.end_date.isoformat() if e.end_date else None
            })
    return rows
