from datetime import date
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.db.database import Base, engine, SessionLocal
from app.models.models import User, Transaction, Budget, Goal, Scheme, LearningContent, Quiz
from app.api.routes import router

Base.metadata.create_all(bind=engine)


def seed_initial_data():
    db = SessionLocal()
    try:
        if not db.query(User).first():
            demo_user = User(
                username="demo_user",
                life_stage="first_job",
                state="Maharashtra",
                age_range="22-27",
                monthly_income=45000,
            )
            db.add(demo_user)
            db.flush()

            db.add_all([
                Transaction(user_id=demo_user.id, type="income", amount=45000, category="Salary", description="Monthly salary", transaction_date=date(2026, 11, 1)),
                Transaction(user_id=demo_user.id, type="expense", amount=8500, category="Food", description="Groceries & dining", transaction_date=date(2026, 11, 5)),
                Transaction(user_id=demo_user.id, type="expense", amount=3200, category="Travel", description="Metro & cab rides", transaction_date=date(2026, 11, 8)),
                Budget(user_id=demo_user.id, category="Food", monthly_limit=10000, month=11, year=2026),
                Budget(user_id=demo_user.id, category="Travel", monthly_limit=4000, month=11, year=2026),
                Goal(user_id=demo_user.id, title="Emergency Fund", target_amount=100000, current_amount=25000, target_date=date(2027, 6, 30), monthly_contribution=5000),
            ])

        if not db.query(Scheme).first():
            db.add_all([
                Scheme(
                    name="PM Jan Dhan Yojana",
                    category="Savings",
                    state="Central",
                    eligibility="Indian citizen aged 10+ years",
                    benefits="Zero-balance savings account, RuPay debit card, accidental insurance cover",
                    income_limit=None,
                    documents="Aadhaar / Voter ID / Passport",
                    application_process="Apply at any bank branch or business correspondent",
                    official_url="https://pmjdy.gov.in/",
                    source="pmjdy.gov.in",
                    last_verified="Nov 2026",
                ),
                Scheme(
                    name="National Scholarship Portal (NSP)",
                    category="Scholarship",
                    state="Central",
                    eligibility="Indian students enrolled in recognised institutions meeting scheme criteria",
                    benefits="Pre-matric, post-matric, and merit-cum-means financial scholarships",
                    income_limit="Varies by scheme",
                    documents="Aadhaar, income certificate, bonafide certificate, marksheet",
                    application_process="Register and apply online via scholarships.gov.in",
                    official_url="https://scholarships.gov.in/",
                    source="scholarships.gov.in",
                    last_verified="Nov 2026",
                ),
            ])

        if not db.query(LearningContent).first():
            topic = LearningContent(
                title="Budgeting Basics",
                category="Foundations",
                content="A budget helps you allocate income across needs (50%), wants (30%), and savings (20%).",
                difficulty="Beginner",
            )
            db.add(topic)
            db.flush()
            db.add(Quiz(
                learning_content_id=topic.id,
                question="In the 50/30/20 rule, what share goes to savings?",
                options=["10%", "20%", "30%", "50%"],
                correct_answer=1,
                explanation="20% is allocated to savings and debt repayment in the 50/30/20 framework.",
            ))

        db.commit()
    finally:
        db.close()


seed_initial_data()

app = FastAPI(title=settings.APP_NAME, version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)
