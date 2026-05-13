from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
from ..database import SessionLocal
from ..auth import get_current_user
from ..models import Employee, Branch, User
from ..schemas import EmployeeCreate, EmployeeUpdate, EmployeeOut

router = APIRouter(prefix="/employees", tags=["employees"])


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


@router.get("/{branch_id}", response_model=List[EmployeeOut])
def list_employees(branch_id: int, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    check_branch_access(user_id, branch_id, db)
    return db.query(Employee).filter(Employee.branch_id == branch_id).all()


@router.post("/", response_model=EmployeeOut)
def add_employee(data: EmployeeCreate, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    check_branch_access(user_id, data.branch_id, db)
    emp = Employee(
        branch_id=data.branch_id,
        name=data.name,
        position=data.position,
        salary=data.salary,
        start_date=data.start_date or datetime.utcnow(),
        status="active"
    )
    db.add(emp)
    db.commit()
    db.refresh(emp)
    return emp


@router.put("/{employee_id}", response_model=EmployeeOut)
def update_employee(employee_id: int, data: EmployeeUpdate, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    emp = db.query(Employee).filter(Employee.id == employee_id).first()
    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found.")
    check_branch_access(user_id, emp.branch_id, db)
    if data.name is not None:
        emp.name = data.name
    if data.position is not None:
        emp.position = data.position
    if data.salary is not None:
        emp.salary = data.salary
    if data.status is not None:
        emp.status = data.status
        if data.status == "fired" and not emp.end_date:
            emp.end_date = datetime.utcnow()
    if data.end_date is not None:
        emp.end_date = data.end_date
    db.commit()
    db.refresh(emp)
    return emp


@router.delete("/{employee_id}")
def delete_employee(employee_id: int, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    emp = db.query(Employee).filter(Employee.id == employee_id).first()
    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found.")
    check_branch_access(user_id, emp.branch_id, db)
    db.delete(emp)
    db.commit()
    return {"ok": True}
