from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import List, Optional

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    business_name: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class TransactionBase(BaseModel):
    date: datetime
    description: str
    amount: float
    category: str

class Transaction(TransactionBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True

class DashboardData(BaseModel):
    current_balance: float
    projected_balance_30d: float
    total_inflow_last_30d: float
    total_outflow_last_30d: float
    recent_transactions: List[Transaction]

class ScenarioRequest(BaseModel):
    name: str
    adjustment_type: str  # "hire_employee", "one_time_expense", "revenue_change"
    value: float  # monthly salary / amount / percentage
    start_month_offset: int = 1  # months from now

class ScenarioResult(BaseModel):
    scenario_id: int
    adjusted_balance_3m: List[float]  # monthly balances for 3 months
    impact_description: str 