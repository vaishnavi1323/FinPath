import unittest
from datetime import date

import app.main  # noqa: F401 - ensures tables are created & seeded
from app.db.database import SessionLocal
from app.api.routes import (
    health_check,
    list_transactions,
    create_transaction,
    delete_transaction,
    list_schemes,
    list_learning,
    ask_ai_guide,
)
from app.schemas.schemas import TransactionCreate, AIGuideRequest


class FinPathBackendTests(unittest.TestCase):
    def setUp(self):
        self.db = SessionLocal()

    def tearDown(self):
        self.db.close()

    def test_health_check(self):
        res = health_check()
        self.assertEqual(res["status"], "ok")
        self.assertIn(res["ai_mode"], ("demo", "live"))

    def test_transactions_crud(self):
        tx = create_transaction(
            TransactionCreate(
                user_id=1,
                type="expense",
                amount=450,
                category="Food",
                description="Test lunch",
                transaction_date=date(2026, 12, 7),
            ),
            db=self.db,
        )
        self.assertEqual(tx.description, "Test lunch")

        items = list_transactions(user_id=1, tx_type=None, category=None, db=self.db)
        self.assertTrue(any(item.id == tx.id for item in items))

        deleted = delete_transaction(tx.id, db=self.db)
        self.assertEqual(deleted["deleted"], tx.id)

    def test_schemes_and_learning_seeded(self):
        schemes = list_schemes(db=self.db)
        self.assertGreaterEqual(len(schemes), 1)

        learning = list_learning(db=self.db)
        self.assertGreaterEqual(len(learning), 1)

    def test_ai_guide_demo_mode(self):
        res = ask_ai_guide(
            AIGuideRequest(
                question="What is an emergency fund?",
                include_context=False,
            )
        )
        self.assertEqual(res.mode, "demo")
        self.assertIn("emergency fund", res.answer.lower())


if __name__ == "__main__":
    unittest.main()
