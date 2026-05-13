from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..models import User, Branch
from ..schemas import UserCreate, UserLogin, Token, BranchManagerCreate
from ..auth import verify_password, get_password_hash, create_access_token, get_current_user

router = APIRouter(prefix="/auth", tags=["auth"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/register", response_model=Token)
def register(user: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="An account with this email already exists.")
    if len(user.password) < 6:
        raise HTTPException(status_code=400, detail="Password must be at least 6 characters.")
    hashed = get_password_hash(user.password[:72])
    db_user = User(
        email=user.email,
        hashed_password=hashed,
        business_name=user.business_name,
        role="owner"
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    access_token = create_access_token(data={"sub": str(db_user.id)})
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "role": db_user.role,
        "business_name": db_user.business_name,
        "user_id": db_user.id
    }


@router.post("/login", response_model=Token)
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == user.email).first()
    if not db_user:
        raise HTTPException(status_code=401, detail="No account found with this email address.")
    if not verify_password(user.password, db_user.hashed_password):
        raise HTTPException(status_code=401, detail="Incorrect password. Please try again.")
    access_token = create_access_token(data={"sub": str(db_user.id)})
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "role": db_user.role,
        "business_name": db_user.business_name,
        "user_id": db_user.id
    }


@router.post("/create-branch-manager", response_model=Token)
def create_branch_manager(data: BranchManagerCreate, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    owner = db.query(User).filter(User.id == user_id, User.role == "owner").first()
    if not owner:
        raise HTTPException(status_code=403, detail="Only owners can create branch managers.")
    branch = db.query(Branch).filter(Branch.id == data.branch_id, Branch.owner_id == user_id).first()
    if not branch:
        raise HTTPException(status_code=404, detail="Branch not found.")
    existing = db.query(User).filter(User.email == data.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="An account with this email already exists.")
    hashed = get_password_hash(data.password[:72])
    manager = User(
        email=data.email,
        hashed_password=hashed,
        business_name=owner.business_name,
        role="branch_manager",
        owner_id=user_id,
        branch_id=data.branch_id
    )
    db.add(manager)
    db.commit()
    db.refresh(manager)
    branch.manager_user_id = manager.id
    db.commit()
    access_token = create_access_token(data={"sub": str(manager.id)})
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "role": manager.role,
        "business_name": manager.business_name,
        "user_id": manager.id
    }


@router.get("/me")
def me(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found.")
    return {
        "user_id": user.id,
        "email": user.email,
        "role": user.role,
        "business_name": user.business_name,
        "branch_id": user.branch_id
    }
