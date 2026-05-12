from sqlalchemy.orm import Session
from ..models import CashTransaction, Scenario
import json
from datetime import datetime, timedelta, timezone

def apply_scenario(user_id: int, scenario_req, db: Session):
    # Get last 3 months of cash flows
    today = datetime.now(timezone.utc)
    three_months_ago = today - timedelta(days=90)
    historical = db.query(CashTransaction).filter(
        CashTransaction.user_id == user_id,
        CashTransaction.date >= three_months_ago
    ).order_by(CashTransaction.date).all()
    
    # Simplified: monthly aggregates
    months = []
    current_month = three_months_ago.replace(day=1)
    for _ in range(3):
        month_end = (current_month + timedelta(days=32)).replace(day=1) - timedelta(days=1)
        net = sum(t.amount for t in historical if current_month <= t.date <= month_end)
        months.append(net)
        current_month = month_end + timedelta(days=1)
    
    # Apply adjustment
    adj = scenario_req.adjustment_type
    val = scenario_req.value
    start_offset = scenario_req.start_month_offset
    adjusted_months = months.copy()
    
    impact_desc = ""
    if adj == "hire_employee":
        # monthly salary decrease from start month
        for i in range(start_offset, 3):
            adjusted_months[i] -= val
        impact_desc = f"Hiring at ${val}/month reduces cash by ${val} each month starting month {start_offset+1}"
    elif adj == "one_time_expense":
        if start_offset < 3:
            adjusted_months[start_offset] -= val
        impact_desc = f"One-time expense of ${val} in month {start_offset+1}"
    elif adj == "revenue_change":
        factor = 1 + val/100
        for i in range(start_offset, 3):
            # only adjust inflow portion (positive values)
            # for simplicity, assume all months have same split; we apply factor to net positive part
            # better: adjust net by factor of original net (crude but works for demo)
            adjusted_months[i] = adjusted_months[i] * factor
        impact_desc = f"Revenue change of {val}% starting month {start_offset+1}"
    
    # Produce cumulative balances starting from current balance
    current_bal = get_current_balance(user_id, db)  # re-import required
    cumulative = [current_bal]
    for i in range(3):
        cumulative.append(cumulative[-1] + adjusted_months[i])
    result_balances = cumulative[1:]  # end-of-month balances for month 1,2,3
    
    # Save scenario to DB
    scenario = Scenario(
        user_id=user_id,
        name=scenario_req.name,
        adjustments=json.dumps({"type": adj, "value": val, "start_offset": start_offset}),
        calculated_balance=result_balances[-1] if result_balances else None
    )
    db.add(scenario)
    db.commit()
    db.refresh(scenario)
    
    from ..schemas import ScenarioResult
    return ScenarioResult(
        scenario_id=scenario.id,
        adjusted_balance_3m=[round(b,2) for b in result_balances],
        impact_description=impact_desc
    )

# Helper to avoid circular import
def get_current_balance(user_id: int, db: Session) -> float:
    from .cash_service import get_current_balance as _gcb
    return _gcb(user_id, db)
