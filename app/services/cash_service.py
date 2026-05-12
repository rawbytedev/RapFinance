from datetime import datetime, timedelta, timezone
import random
from pytz import utc
from sqlalchemy.orm import Session
from ..models import CashTransaction, User

def generate_initial_transactions(user_id: int, db: Session):
    """Generate 90 days of fake transactions for a new user"""
    today = datetime.now(timezone.utc)
    transactions = []
    # starting balance: random between 5k and 50k
    balance = random.uniform(5000, 50000)
    
    for day_offset in range(90):
        date = today - timedelta(days=day_offset)
        # every 2-3 days an inflow (sales)
        if day_offset % 3 == 0:
            amount = random.uniform(500, 5000)
            desc = "Client payment - " + random.choice(["Invoice", "Subscription", "Service"])
            category = "sales"
        else:
            # expenses
            amount = -random.uniform(20, 800)
            categories = ["payroll", "rent", "software", "marketing", "supplies"]
            desc = random.choice(["Employee salary", "Office rent", "Stripe fees", "Google Ads", "Office supplies"])
            category = random.choice(categories)
        balance += amount
        trans = CashTransaction(
            user_id=user_id,
            date=date,
            description=desc,
            amount=round(amount, 2),
            category=category
        )
        transactions.append(trans)
    db.add_all(transactions)
    db.commit()

def get_current_balance(user_id: int, db: Session) -> float:
    all_trans = db.query(CashTransaction).filter(CashTransaction.user_id == user_id).order_by(CashTransaction.date).all()
    balance = 0.0
    for t in all_trans:
        balance += t.amount
    return round(balance, 2)

def get_dashboard_data(user_id: int, db: Session):
    from ..schemas import DashboardData, Transaction as TransactionSchema
    
    thirty_days_ago = datetime.now(timezone.utc) - timedelta(days=30)
    recent = db.query(CashTransaction).filter(
        CashTransaction.user_id == user_id,
        CashTransaction.date >= thirty_days_ago
    ).order_by(CashTransaction.date.desc()).limit(20).all()
    
    total_in = sum(t.amount for t in recent if t.amount > 0)
    total_out = sum(-t.amount for t in recent if t.amount < 0)
    current = get_current_balance(user_id, db)
    
    # simple projection: assume next 30 days similar to last 30 days
    projected = current + (total_in - total_out)
    
    return DashboardData(
        current_balance=current,
        projected_balance_30d=round(projected, 2),
        total_inflow_last_30d=round(total_in, 2),
        total_outflow_last_30d=round(total_out, 2),
        recent_transactions=[TransactionSchema.model_validate(t) for t in recent]
    )
