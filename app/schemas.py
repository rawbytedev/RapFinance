from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import List, Optional, Dict, Any


# Auth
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
    role: str
    business_name: Optional[str] = None
    user_id: int


# Branch management
class BranchCreate(BaseModel):
    name: str
    description: Optional[str] = None


class BranchManagerCreate(BaseModel):
    email: EmailStr
    password: str
    branch_id: int


class BranchOut(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    manager_user_id: Optional[int] = None
    created_at: datetime

    class Config:
        from_attributes = True


# Employees
class EmployeeCreate(BaseModel):
    branch_id: int
    name: str
    position: Optional[str] = None
    salary: float
    start_date: Optional[datetime] = None


class EmployeeUpdate(BaseModel):
    name: Optional[str] = None
    position: Optional[str] = None
    salary: Optional[float] = None
    status: Optional[str] = None
    end_date: Optional[datetime] = None


class EmployeeOut(BaseModel):
    id: int
    branch_id: int
    name: str
    position: Optional[str] = None
    salary: float
    start_date: datetime
    end_date: Optional[datetime] = None
    status: str

    class Config:
        from_attributes = True


# Sale Fields
class SaleFieldCreate(BaseModel):
    branch_id: int
    name: str
    field_type: str = "number"
    required: bool = False
    order_index: int = 0


class SaleFieldOut(BaseModel):
    id: int
    branch_id: int
    name: str
    field_type: str
    required: bool
    order_index: int

    class Config:
        from_attributes = True


# Sale Records
class SaleRecordCreate(BaseModel):
    branch_id: int
    date: Optional[datetime] = None
    data: Dict[str, Any]
    total: float
    notes: Optional[str] = None


class SaleRecordOut(BaseModel):
    id: int
    branch_id: int
    date: datetime
    data: str
    total: float
    notes: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


# Scenarios
class ScenarioItem(BaseModel):
    name: str
    scenario_type: str  # new_hire, fire_employee, restock, new_revenue, custom
    params: Dict[str, Any]


class ScenarioRunRequest(BaseModel):
    run_name: Optional[str] = None
    scenarios: List[ScenarioItem]
    months: int = 3


class MonthlyProjection(BaseModel):
    month: int
    label: str
    revenue: float
    payroll: float
    restock_cost: float
    other_costs: float
    net: float
    cumulative_balance: float


class ScenarioRunResult(BaseModel):
    run_id: int
    run_name: Optional[str] = None
    baseline_balance: float
    projections: List[MonthlyProjection]
    impact_summary: List[str]


# Dashboard
class BranchStats(BaseModel):
    branch_id: int
    branch_name: str
    total_sales: float
    total_payroll: float
    total_restock: float
    net: float
    employee_count: int
    sale_count: int


class OwnerDashboard(BaseModel):
    business_name: Optional[str]
    total_revenue: float
    total_payroll: float
    total_restock: float
    net_profit: float
    branches: List[BranchStats]
    monthly_revenue: List[Dict[str, Any]]
    monthly_payroll: List[Dict[str, Any]]


class BranchDashboard(BaseModel):
    branch_name: str
    total_sales: float
    total_payroll: float
    total_restock: float
    net: float
    employee_count: int
    recent_sales: List[Dict[str, Any]]
    monthly_sales: List[Dict[str, Any]]
