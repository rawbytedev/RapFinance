from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    business_name = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    transactions = relationship("CashTransaction", back_populates="owner")
    scenarios = relationship("Scenario", back_populates="owner")

class CashTransaction(Base):
    __tablename__ = "cash_transactions"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    date = Column(DateTime, nullable=False)
    description = Column(String)
    amount = Column(Float)  # positive = inflow, negative = outflow
    category = Column(String)
    
    owner = relationship("User", back_populates="transactions")

class Scenario(Base):
    __tablename__ = "scenarios"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String)
    description = Column(String, nullable=True)
    is_active = Column(Boolean, default=False)
    adjustments = Column(String)  # JSON string: {"hire_salary": 3000, "start_month": 2}
    calculated_balance = Column(Float, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    owner = relationship("User", back_populates="scenarios")
