from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.core.config import settings
from app.db.database import get_db
from app.models.models import (
    User, Transaction, Budget, Goal, Scheme, LearningContent
)
from app.schemas.schemas import (
    UserCreate, UserOut,
    TransactionCreate, TransactionOut,
    BudgetCreate, BudgetOut,
    GoalCreate, GoalOut,
    SchemeOut, LearningOut,
    AIGuideRequest, AIGuideResponse,
)

router = APIRouter(prefix="/api", tags=["FinPath"])


@router.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": settings.APP_NAME,
        "environment": settings.ENVIRONMENT,
        "ai_mode": "live" if settings.GEMINI_API_KEY else "demo",
    }


# --- Users ---
@router.post("/users", response_model=UserOut)
def create_or_update_user(payload: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.username == payload.username).first()
    if existing:
        existing.life_stage = payload.life_stage
        existing.state = payload.state
        existing.age_range = payload.age_range
        existing.monthly_income = payload.monthly_income
        db.commit()
        db.refresh(existing)
        return existing
    user = User(**payload.model_dump())
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@router.get("/users/{user_id}", response_model=UserOut)
def get_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user


# --- Transactions ---
@router.get("/transactions", response_model=List[TransactionOut])
def list_transactions(
    user_id: int = Query(default=1),
    tx_type: Optional[str] = Query(default=None),
    category: Optional[str] = Query(default=None),
    db: Session = Depends(get_db),
):
    q = db.query(Transaction).filter(Transaction.user_id == user_id)
    if tx_type:
        q = q.filter(Transaction.type == tx_type)
    if category:
        q = q.filter(Transaction.category == category)
    return q.order_by(Transaction.transaction_date.desc()).all()


@router.post("/transactions", response_model=TransactionOut)
def create_transaction(payload: TransactionCreate, db: Session = Depends(get_db)):
    tx = Transaction(**payload.model_dump())
    db.add(tx)
    db.commit()
    db.refresh(tx)
    return tx


@router.put("/transactions/{tx_id}", response_model=TransactionOut)
def update_transaction(tx_id: int, payload: TransactionCreate, db: Session = Depends(get_db)):
    tx = db.query(Transaction).filter(Transaction.id == tx_id).first()
    if not tx:
        raise HTTPException(status_code=404, detail="Transaction not found")
    for k, v in payload.model_dump().items():
        setattr(tx, k, v)
    db.commit()
    db.refresh(tx)
    return tx


@router.delete("/transactions/{tx_id}")
def delete_transaction(tx_id: int, db: Session = Depends(get_db)):
    tx = db.query(Transaction).filter(Transaction.id == tx_id).first()
    if not tx:
        raise HTTPException(status_code=404, detail="Transaction not found")
    db.delete(tx)
    db.commit()
    return {"deleted": tx_id}


# --- Budgets ---
@router.get("/budgets", response_model=List[BudgetOut])
def list_budgets(user_id: int = 1, month: Optional[int] = None, year: Optional[int] = None, db: Session = Depends(get_db)):
    q = db.query(Budget).filter(Budget.user_id == user_id)
    if month is not None:
        q = q.filter(Budget.month == month)
    if year is not None:
        q = q.filter(Budget.year == year)
    return q.all()


@router.post("/budgets", response_model=BudgetOut)
def create_budget(payload: BudgetCreate, db: Session = Depends(get_db)):
    budget = Budget(**payload.model_dump())
    db.add(budget)
    db.commit()
    db.refresh(budget)
    return budget


@router.delete("/budgets/{budget_id}")
def delete_budget(budget_id: int, db: Session = Depends(get_db)):
    budget = db.query(Budget).filter(Budget.id == budget_id).first()
    if not budget:
        raise HTTPException(status_code=404, detail="Budget not found")
    db.delete(budget)
    db.commit()
    return {"deleted": budget_id}


# --- Goals ---
@router.get("/goals", response_model=List[GoalOut])
def list_goals(user_id: int = 1, db: Session = Depends(get_db)):
    return db.query(Goal).filter(Goal.user_id == user_id).all()


@router.post("/goals", response_model=GoalOut)
def create_goal(payload: GoalCreate, db: Session = Depends(get_db)):
    goal = Goal(**payload.model_dump())
    db.add(goal)
    db.commit()
    db.refresh(goal)
    return goal


@router.delete("/goals/{goal_id}")
def delete_goal(goal_id: int, db: Session = Depends(get_db)):
    goal = db.query(Goal).filter(Goal.id == goal_id).first()
    if not goal:
        raise HTTPException(status_code=404, detail="Goal not found")
    db.delete(goal)
    db.commit()
    return {"deleted": goal_id}


# --- Schemes ---
@router.get("/schemes", response_model=List[SchemeOut])
def list_schemes(
    category: Optional[str] = None,
    state: Optional[str] = None,
    q: Optional[str] = None,
    db: Session = Depends(get_db),
):
    query = db.query(Scheme)
    if category and category != "All":
        query = query.filter(Scheme.category == category)
    if state and state != "All":
        query = query.filter(Scheme.state == state)
    if q:
        pattern = f"%{q}%"
        query = query.filter(Scheme.name.ilike(pattern) | Scheme.benefits.ilike(pattern))
    return query.all()


# --- Learning Hub ---
@router.get("/learning", response_model=List[LearningOut])
def list_learning(category: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(LearningContent)
    if category and category != "All":
        query = query.filter(LearningContent.category == category)
    return query.all()


# --- AI Guide (Educational Fallback when GEMINI_API_KEY is unset) ---
@router.post("/ai-guide", response_model=AIGuideResponse)
def ask_ai_guide(payload: AIGuideRequest):
    q = payload.question.lower()
    context_note = ""
    if payload.include_context and payload.monthly_income is not None:
        exp = payload.monthly_expenses or 0
        context_note = (
            f"\n\nBased on your shared summary (Income: ₹{payload.monthly_income:,.0f}, "
            f"Expenses: ₹{exp:,.0f}), focusing on tracking recurring expenses and building an emergency buffer is a practical first step."
        )

    if "emergency" in q:
        answer = "An emergency fund typically covers 3–6 months of essential expenses in a liquid savings account or liquid fund so unexpected events do not force high-interest borrowing."
    elif "sip" in q or "mutual fund" in q:
        answer = "A SIP (Systematic Investment Plan) invests a fixed amount regularly in a mutual fund. Note that market-linked returns are not guaranteed and values can fluctuate."
    elif "ppf" in q:
        answer = "PPF (Public Provident Fund) is a 15-year government-backed savings product with tax-exempt maturity under current rules. Check India Post or your bank for the latest quarterly rate."
    elif "scheme" in q:
        answer = "Explore verified schemes in FinPath's Scheme Finder and cross-check official portals like myscheme.gov.in, scholarships.gov.in, and india.gov.in before applying."
    else:
        answer = (
            "FinPath's AI Guide helps explain budgeting, emergency funds, PPF/FD/RD/SIP concepts, and government scheme eligibility in plain language."
            + context_note
        )

    return AIGuideResponse(
        mode="demo",
        answer=answer,
        disclaimer="Educational response only (Demo Mode). FinPath does not provide personalized investment advice or guarantee scheme eligibility.",
    )
