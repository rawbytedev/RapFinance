from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Boolean, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    business_name = Column(String, nullable=True)
    full_name = Column(String, nullable=True)
    role = Column(String, default="owner")
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    branch_id = Column(Integer, ForeignKey("branches.id"), nullable=True)
    currency = Column(String, default="FCFA")
    language = Column(String, default="fr")
    created_at = Column(DateTime, default=datetime.utcnow)

    branches = relationship("Branch", back_populates="owner", foreign_keys="Branch.owner_id")
    managed_branch = relationship("Branch", foreign_keys="Branch.manager_user_id", back_populates="manager_user", uselist=False)
    scenarios = relationship("Scenario", back_populates="owner")


class Branch(Base):
    __tablename__ = "branches"
    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String)
    description = Column(String, nullable=True)
    manager_user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    owner = relationship("User", back_populates="branches", foreign_keys=[owner_id])
    manager_user = relationship("User", back_populates="managed_branch", foreign_keys=[manager_user_id])
    employees = relationship("Employee", back_populates="branch")
    sale_fields = relationship("SaleField", back_populates="branch")
    sale_records = relationship("SaleRecord", back_populates="branch")
    expenses = relationship("Expense", back_populates="branch")
    invoices = relationship("Invoice", back_populates="branch")


class Employee(Base):
    __tablename__ = "employees"
    id = Column(Integer, primary_key=True, index=True)
    branch_id = Column(Integer, ForeignKey("branches.id"))
    name = Column(String)
    position = Column(String, nullable=True)
    salary = Column(Float)
    start_date = Column(DateTime, default=datetime.utcnow)
    end_date = Column(DateTime, nullable=True)
    status = Column(String, default="active")
    created_at = Column(DateTime, default=datetime.utcnow)

    branch = relationship("Branch", back_populates="employees")


class SaleField(Base):
    __tablename__ = "sale_fields"
    id = Column(Integer, primary_key=True, index=True)
    branch_id = Column(Integer, ForeignKey("branches.id"))
    name = Column(String)
    field_type = Column(String, default="number")
    required = Column(Boolean, default=False)
    order_index = Column(Integer, default=0)

    branch = relationship("Branch", back_populates="sale_fields")


class SaleRecord(Base):
    __tablename__ = "sale_records"
    id = Column(Integer, primary_key=True, index=True)
    branch_id = Column(Integer, ForeignKey("branches.id"))
    date = Column(DateTime, default=datetime.utcnow)
    data = Column(Text)
    total = Column(Float, default=0.0)
    notes = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    branch = relationship("Branch", back_populates="sale_records")


class Expense(Base):
    """Non-payroll, non-restock expenses: achats, services, autres"""
    __tablename__ = "expenses"
    id = Column(Integer, primary_key=True, index=True)
    branch_id = Column(Integer, ForeignKey("branches.id"))
    date = Column(DateTime, default=datetime.utcnow)
    description = Column(String)
    category = Column(String, default="autres")  # achats, salaires, services, autres
    amount = Column(Float)
    notes = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    branch = relationship("Branch", back_populates="expenses")


class Invoice(Base):
    """Client invoices / factures"""
    __tablename__ = "invoices"
    id = Column(Integer, primary_key=True, index=True)
    branch_id = Column(Integer, ForeignKey("branches.id"))
    number = Column(String)
    client_name = Column(String)
    client_email = Column(String, nullable=True)
    date = Column(DateTime, default=datetime.utcnow)
    due_date = Column(DateTime, nullable=True)
    amount = Column(Float)
    tax_rate = Column(Float, default=0.0)
    status = Column(String, default="pending")  # pending, paid, overdue, cancelled
    notes = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    branch = relationship("Branch", back_populates="invoices")


class Scenario(Base):
    __tablename__ = "scenarios"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String)
    scenario_type = Column(String)
    params = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    owner = relationship("User", back_populates="scenarios")


class ScenarioRun(Base):
    __tablename__ = "scenario_runs"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String, nullable=True)
    scenarios_json = Column(Text)
    result_json = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
