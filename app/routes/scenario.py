from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import json
from ..database import SessionLocal
from ..auth import get_current_user
from ..models import ScenarioRun, Employee, SaleRecord, Branch
from ..schemas import ScenarioRunRequest, ScenarioRunResult, MonthlyProjection

router = APIRouter(prefix="/scenario", tags=["scenario"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_owner_branches(user_id: int, db: Session):
    return db.query(Branch).filter(Branch.owner_id == user_id).all()


def compute_baseline(user_id: int, db: Session):
    from ..models import User
    user = db.query(User).filter(User.id == user_id).first()
    if user.role == "owner":
        branches = get_owner_branches(user_id, db)
    else:
        from ..models import Branch
        branches = db.query(Branch).filter(Branch.id == user.branch_id).all()

    total_sales = 0.0
    total_restock = 0.0
    total_payroll = 0.0

    for branch in branches:
        records = db.query(SaleRecord).filter(SaleRecord.branch_id == branch.id).all()
        for r in records:
            total_sales += r.total
            try:
                d = json.loads(r.data)
                total_restock += float(d.get("Restock Cost", 0) or 0)
            except Exception:
                pass
        employees = db.query(Employee).filter(
            Employee.branch_id == branch.id,
            Employee.status == "active"
        ).all()
        total_payroll += sum(e.salary for e in employees)

    # Estimate monthly averages from all-time data
    # Count distinct months in records
    from ..models import SaleRecord as SR
    all_records = []
    for branch in branches:
        all_records += db.query(SR).filter(SR.branch_id == branch.id).all()

    if all_records:
        dates = [r.date for r in all_records]
        min_date = min(dates)
        max_date = max(dates)
        from datetime import datetime
        now = datetime.utcnow()
        months_span = max(1, ((now.year - min_date.year) * 12 + (now.month - min_date.month)) or 1)
        monthly_sales = total_sales / months_span
        monthly_restock = total_restock / months_span
    else:
        monthly_sales = 0.0
        monthly_restock = 0.0

    return {
        "monthly_sales": monthly_sales,
        "monthly_restock": monthly_restock,
        "monthly_payroll": total_payroll,
        "current_balance": total_sales - total_restock - total_payroll
    }


@router.post("/run", response_model=ScenarioRunResult)
def run_scenarios(req: ScenarioRunRequest, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    baseline = compute_baseline(user_id, db)
    monthly_sales = baseline["monthly_sales"]
    monthly_restock = baseline["monthly_restock"]
    monthly_payroll = baseline["monthly_payroll"]
    current_balance = baseline["current_balance"]

    impact_summary = []
    # Apply each scenario as cumulative adjustments per month
    # Build deltas: [delta_sales, delta_restock, delta_payroll, delta_other] per month
    months = req.months
    sales_delta = [0.0] * months
    restock_delta = [0.0] * months
    payroll_delta = [0.0] * months
    other_delta = [0.0] * months

    for sc in req.scenarios:
        p = sc.params
        t = sc.scenario_type

        if t == "new_hire":
            salary = float(p.get("salary", 0))
            start_month = int(p.get("start_month", 1)) - 1
            for m in range(start_month, months):
                payroll_delta[m] += salary
            impact_summary.append(f"Embauche '{p.get('name', '')}' : +{salary:,.0f} FCFA/mois de masse salariale à partir du mois {start_month+1}")

        elif t == "fire_employee":
            salary = float(p.get("salary", 0))
            start_month = int(p.get("start_month", 1)) - 1
            for m in range(start_month, months):
                payroll_delta[m] -= salary
            impact_summary.append(f"Licenciement '{p.get('name', '')}' : économie de {salary:,.0f} FCFA/mois à partir du mois {start_month+1}")

        elif t == "restock":
            cost = float(p.get("cost", 0))
            min_sold = float(p.get("min_sold", 0))
            max_sold = float(p.get("max_sold", 0))
            avg_sold = (min_sold + max_sold) / 2
            start_month = int(p.get("start_month", 1)) - 1
            for m in range(start_month, months):
                restock_delta[m] += cost
                sales_delta[m] += avg_sold
            impact_summary.append(f"Réapprovisionnement '{p.get('name', '')}' : coût {cost:,.0f} FCFA/mois, revenu moyen {avg_sold:,.0f} FCFA/mois à partir du mois {start_month+1}")

        elif t == "new_revenue":
            amount = float(p.get("amount", 0))
            start_month = int(p.get("start_month", 1)) - 1
            for m in range(start_month, months):
                sales_delta[m] += amount
            impact_summary.append(f"Nouvelle source de revenus '{p.get('name', '')}' : +{amount:,.0f} FCFA/mois à partir du mois {start_month+1}")

        elif t == "custom":
            revenue_change = float(p.get("revenue_delta", p.get("revenue_change", 0)))
            cost_change = float(p.get("cost_delta", p.get("cost_change", 0)))
            start_month = int(p.get("start_month", 1)) - 1
            for m in range(start_month, months):
                sales_delta[m] += revenue_change
                other_delta[m] += cost_change
            desc = sc.name or "Custom scenario"
            impact_summary.append(f"{desc}: revenus {'+' if revenue_change >= 0 else ''}{revenue_change:,.0f}, coûts {'+' if cost_change >= 0 else ''}{cost_change:,.0f} à partir du mois {start_month+1}")

    # Build projections
    projections = []
    cumulative = current_balance
    from datetime import datetime, timedelta
    now = datetime.utcnow()
    for m in range(months):
        month_label = (now.replace(day=1) + timedelta(days=32 * m)).strftime("%b %Y")
        rev = monthly_sales + sales_delta[m]
        pay = monthly_payroll + payroll_delta[m]
        rest = monthly_restock + restock_delta[m]
        other = other_delta[m]
        net = rev - pay - rest - other
        cumulative += net
        projections.append(MonthlyProjection(
            month=m + 1,
            label=month_label,
            revenue=round(rev, 2),
            payroll=round(pay, 2),
            restock_cost=round(rest, 2),
            other_costs=round(other, 2),
            net=round(net, 2),
            cumulative_balance=round(cumulative, 2)
        ))

    # Save run
    run = ScenarioRun(
        user_id=user_id,
        name=req.run_name,
        scenarios_json=json.dumps([s.model_dump() for s in req.scenarios]),
        result_json=json.dumps([p.model_dump() for p in projections])
    )
    db.add(run)
    db.commit()
    db.refresh(run)

    return ScenarioRunResult(
        run_id=run.id,
        run_name=req.run_name,
        baseline_balance=round(current_balance, 2),
        projections=projections,
        impact_summary=impact_summary
    )


@router.get("/runs")
def list_runs(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    runs = db.query(ScenarioRun).filter(ScenarioRun.user_id == user_id).order_by(ScenarioRun.created_at.desc()).limit(20).all()
    return [{"id": r.id, "name": r.name, "created_at": r.created_at.isoformat()} for r in runs]


@router.get("/history")
def list_history(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    runs = db.query(ScenarioRun).filter(ScenarioRun.user_id == user_id).order_by(ScenarioRun.created_at.desc()).limit(10).all()
    result = []
    for r in runs:
        try:
            scenarios = json.loads(r.scenarios_json or "[]")
        except Exception:
            scenarios = []
        result.append({
            "id": r.id,
            "name": r.name,
            "created_at": r.created_at.isoformat(),
            "scenario_count": len(scenarios)
        })
    return result


@router.get("/run/{run_id}")
def get_run(run_id: int, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    run = db.query(ScenarioRun).filter(ScenarioRun.id == run_id, ScenarioRun.user_id == user_id).first()
    if not run:
        raise HTTPException(status_code=404, detail="Run not found")
    try:
        projections_raw = json.loads(run.result_json or "[]")
    except Exception:
        projections_raw = []
    projections = []
    for p in projections_raw:
        rev = p.get("revenue", 0)
        pay = p.get("payroll", 0)
        rest = p.get("restock_cost", 0)
        other = p.get("other_costs", 0)
        projections.append({
            "month": p.get("month", 0),
            "label": p.get("label", ""),
            "revenue": rev,
            "costs": pay + rest + other,
            "net": p.get("net", 0),
            "cumulative_balance": p.get("cumulative_balance", 0)
        })
    return {
        "id": run.id,
        "run_name": run.name,
        "result": {
            "run_name": run.name,
            "impact_summary": [],
            "projections": projections
        }
    }
