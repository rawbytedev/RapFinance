from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from ..database import SessionLocal
from ..auth import get_current_user
from ..models import Invoice, Branch, User

router = APIRouter(prefix="/invoices", tags=["invoices"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_user_branches(user_id: int, db: Session):
    user = db.query(User).filter(User.id == user_id).first()
    if user.role == "owner":
        return db.query(Branch).filter(Branch.owner_id == user_id).all(), user
    else:
        return db.query(Branch).filter(Branch.id == user.branch_id).all(), user


@router.get("/")
def list_invoices(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    branches, user = get_user_branches(user_id, db)
    branch_ids = [b.id for b in branches]
    # Auto-mark overdue
    now = datetime.utcnow()
    invs = db.query(Invoice).filter(Invoice.branch_id.in_(branch_ids)).order_by(Invoice.date.desc()).all()
    for inv in invs:
        if inv.status == "pending" and inv.due_date and inv.due_date < now:
            inv.status = "overdue"
    db.commit()
    return [{
        "id": i.id, "number": i.number, "client_name": i.client_name,
        "client_email": i.client_email, "date": i.date.isoformat(),
        "due_date": i.due_date.isoformat() if i.due_date else None,
        "amount": i.amount, "tax_rate": i.tax_rate,
        "total_with_tax": round(i.amount * (1 + i.tax_rate / 100), 2),
        "status": i.status, "notes": i.notes,
        "branch_id": i.branch_id,
        "branch_name": next((b.name for b in branches if b.id == i.branch_id), "")
    } for i in invs]


@router.post("/")
def create_invoice(data: dict, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    branches, user = get_user_branches(user_id, db)
    branch_id = data.get("branch_id") or (branches[0].id if branches else None)
    if not branch_id:
        raise HTTPException(status_code=400, detail="No branch available.")
    if not any(b.id == branch_id for b in branches):
        raise HTTPException(status_code=403, detail="Access denied.")

    # Auto-generate invoice number
    count = db.query(Invoice).count() + 1
    number = data.get("number") or f"FAC-{datetime.utcnow().year}-{count:04d}"

    inv = Invoice(
        branch_id=branch_id,
        number=number,
        client_name=data.get("client_name", ""),
        client_email=data.get("client_email"),
        date=datetime.fromisoformat(data["date"]) if data.get("date") else datetime.utcnow(),
        due_date=datetime.fromisoformat(data["due_date"]) if data.get("due_date") else None,
        amount=float(data.get("amount", 0)),
        tax_rate=float(data.get("tax_rate", 0)),
        status=data.get("status", "pending"),
        notes=data.get("notes")
    )
    db.add(inv)
    db.commit()
    db.refresh(inv)
    return {"id": inv.id, "number": inv.number, "status": inv.status, "amount": inv.amount}


@router.put("/{invoice_id}")
def update_invoice(invoice_id: int, data: dict, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    branches, user = get_user_branches(user_id, db)
    inv = db.query(Invoice).filter(Invoice.id == invoice_id).first()
    if not inv or not any(b.id == inv.branch_id for b in branches):
        raise HTTPException(status_code=404, detail="Not found.")
    for field in ["client_name", "client_email", "amount", "tax_rate", "status", "notes"]:
        if field in data:
            setattr(inv, field, data[field])
    if "due_date" in data and data["due_date"]:
        inv.due_date = datetime.fromisoformat(data["due_date"])
    db.commit()
    return {"ok": True}


@router.delete("/{invoice_id}")
def delete_invoice(invoice_id: int, user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    branches, user = get_user_branches(user_id, db)
    inv = db.query(Invoice).filter(Invoice.id == invoice_id).first()
    if not inv or not any(b.id == inv.branch_id for b in branches):
        raise HTTPException(status_code=404, detail="Not found.")
    db.delete(inv)
    db.commit()
    return {"ok": True}
