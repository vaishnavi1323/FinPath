from datetime import date, datetime
from typing import Literal, Optional, List
from pydantic import BaseModel, Field


class UserCreate(BaseModel):
    username: str = Field(..., min_length=2, max_length=100)
    email: Optional[str] = None
    life_stage: Literal["student", "first_job", "family", "self_employed"] = "first_job"
    state: str = Field(default="Maharashtra", max_length=100)
    age_range: str = Field(default="22-27", max_length=30)
    monthly_income: float = Field(default=0.0, ge=0)


class UserOut(UserCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class TransactionCreate(BaseModel):
    user_id: int = 1
    type: Literal["income", "expense"]
    amount: float = Field(..., gt=0)
    category: str = Field(..., min_length=1, max_length=80)
    description: str = Field(..., min_length=1, max_length=255)
    transaction_date: date


class TransactionOut(TransactionCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class BudgetCreate(BaseModel):
    user_id: int = 1
    category: str = Field(..., min_length=1, max_length=80)
    monthly_limit: float = Field(..., gt=0)
    month: int = Field(..., ge=1, le=12)
    year: int = Field(..., ge=2020, le=2100)


class BudgetOut(BudgetCreate):
    id: int

    class Config:
        from_attributes = True


class GoalCreate(BaseModel):
    user_id: int = 1
    title: str = Field(..., min_length=1, max_length=150)
    target_amount: float = Field(..., gt=0)
    current_amount: float = Field(default=0.0, ge=0)
    target_date: Optional[date] = None
    monthly_contribution: Optional[float] = Field(default=None, ge=0)


class GoalOut(GoalCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class SchemeOut(BaseModel):
    id: int
    name: str
    category: str
    state: str
    eligibility: str
    benefits: str
    income_limit: Optional[str]
    documents: str
    application_process: str
    official_url: str
    source: str
    last_verified: str

    class Config:
        from_attributes = True


class QuizOut(BaseModel):
    id: int
    question: str
    options: List[str]
    correct_answer: int
    explanation: str

    class Config:
        from_attributes = True


class LearningOut(BaseModel):
    id: int
    title: str
    category: str
    content: str
    difficulty: str
    quizzes: List[QuizOut] = []

    class Config:
        from_attributes = True


class AIGuideRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=1000)
    include_context: bool = False
    life_stage: Optional[str] = None
    monthly_income: Optional[float] = None
    monthly_expenses: Optional[float] = None


class AIGuideResponse(BaseModel):
    mode: Literal["demo", "live"]
    answer: str
    disclaimer: str
