# FinPath — Personal Finance & Money Guidance Platform

> *"Understand your money. Plan your future. Grow with confidence."*

![React](https://img.shields.io/badge/React-19-2D6A4F?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-1B4332?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8-40916C?style=flat-square&logo=vite)
![FastAPI](https://img.shields.io/badge/FastAPI-Python%203.11+-2D6A4F?style=flat-square&logo=fastapi)
![License](https://img.shields.io/badge/License-MIT-C9A84C?style=flat-square)

**FinPath** is a full-stack, life-stage-aware personal finance education, budgeting, and financial planning platform built primarily for users in India. It adapts guidance across four user profiles (**Students**, **First-Job Professionals**, **Families**, and **Self-Employed Individuals**) without requiring sensitive banking credentials, Aadhaar, or PAN details.

---

## Key Features

| Module | Highlights |
|---|---|
| **Landing & Onboarding** | Responsive fintech landing page + 3-step life-stage onboarding wizard generating a personalized starter dashboard |
| **Financial Dashboard** | Real-time KPI cards, 6-month Income vs Expenses bar chart, Expense Breakdown donut chart, rule-based insights, savings goals progress, and life-stage recommendations |
| **Transaction Manager** | Full CRUD for income & expenses, instant search, category/type/month filters, desktop table & mobile card views |
| **Budget Planner** | Per-category monthly limits, utilization progress bars, supportive 80%+ & over-budget alerts, unbudgeted spend tracking |
| **Savings Goals** | Goal creation & editing with progress tracking, remaining amounts, and estimated timelines |
| **Scheme Finder (India)** | Searchable catalog of Central Government schemes (PMJDY, NSP, PMMY, SSY, APY, PMKVY, etc.) with official portal links (`myscheme.gov.in`, `scholarships.gov.in`, `india.gov.in`) and an indicative eligibility checker |
| **Savings & Investment Explorer** | Beginner-friendly guides (Savings A/c, FD, RD, PPF, Mutual Funds & SIPs, Govt Savings, Inflation/Risk/Liquidity/Tax) + educational comparison matrix |
| **Financial Calculators** | 6 interactive calculators: FD, RD, SIP Growth Simulator, Inflation, Budget, and Goal — with visual charts and explicit illustrative assumptions |
| **Learning Hub** | Structured personal finance articles, key takeaways, interactive quizzes with explanations, and completion tracking |
| **FinPath AI Guide** | Educational Q&A interface with opt-in dashboard context sharing and clearly labeled Demo Mode fallback |
| **Settings & Privacy** | Editable life-stage profile, JSON data export, one-click demo data reset, and Privacy Policy / Disclaimer |

---

## Architecture

```
FinTech/
├── finpath-frontend/            # React + TypeScript + Vite + Recharts + Lucide
│   ├── src/
│   │   ├── components/layout/   # Responsive Sidebar & mobile BottomNav
│   │   ├── context/             # FinanceContext (state + localStorage persistence)
│   │   ├── data/                # Realistic demo dataset (demoData.ts)
│   │   ├── pages/               # 12 route-level pages
│   │   ├── types/               # Strict TypeScript domain models
│   │   └── utils/               # INR formatters, chart aggregations, state lists
│   └── vite.config.ts
├── finpath-backend/             # Python + FastAPI + SQLAlchemy REST API
│   ├── app/
│   │   ├── api/routes.py        # REST endpoints (/health, /users, /transactions, /budgets, /goals, /schemes, /learning, /ai-guide)
│   │   ├── core/config.py       # Environment configuration
│   │   ├── db/database.py       # SQLAlchemy engine & session management
│   │   ├── models/models.py     # Relational schema with constraints & cascades
│   │   ├── schemas/schemas.py   # Pydantic v2 request/response validation
│   │   └── main.py              # FastAPI app, CORS, initial DB seeding
│   ├── tests/test_api.py        # Automated backend unit tests
│   ├── .env.example
│   └── requirements.txt
├── LICENSE
└── README.md
```

---

## Quick Start

### 1. Frontend (`finpath-frontend`)

**Prerequisites:** Node.js v18+ and npm v10+

```bash
cd finpath-frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

Build & lint checks:

```bash
npm run lint
npm run build
```

### 2. Backend (`finpath-backend`)

**Prerequisites:** Python 3.11+

```bash
cd finpath-backend
python -m venv venv
# Windows PowerShell:
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --port 8000
```

Interactive OpenAPI docs: **http://localhost:8000/docs**

Run backend tests:

```bash
python -m unittest discover -s tests -v
```

---

## REST API Overview

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service health & AI mode (`demo` / `live`) |
| `POST` / `GET` | `/api/users` / `/api/users/{id}` | Create/update or fetch user profile |
| `GET` / `POST` / `PUT` / `DELETE` | `/api/transactions` | Full transaction CRUD with type/category filtering |
| `GET` / `POST` / `DELETE` | `/api/budgets` | Monthly category budget management |
| `GET` / `POST` / `DELETE` | `/api/goals` | Savings goal tracking |
| `GET` | `/api/schemes` | Filter Indian government schemes by category, state, or keyword |
| `GET` | `/api/learning` | Fetch learning articles and associated quizzes |
| `POST` | `/api/ai-guide` | Educational financial Q&A endpoint |

---

## Database Configuration (SQLite Dev → MySQL Prod)

`finpath-backend` uses **SQLite** (`sqlite:///./finpath_dev.db`) by default so local development works out of the box without running a separate database server.

To switch to **MySQL**:
1. Create a database in MySQL: `CREATE DATABASE finpath;`
2. Set `DATABASE_URL` in `finpath-backend/.env`:
   ```env
   DATABASE_URL=mysql+pymysql://finpath_user:your_password@localhost:3306/finpath
   ```
3. Restart `uvicorn app.main:app --reload --port 8000` — SQLAlchemy creates all tables (`users`, `transactions`, `budgets`, `goals`, `schemes`, `learning_content`, `quizzes`) and seeds initial data automatically.

---

## Privacy & Disclaimer

- FinPath **never** connects to bank accounts or asks for bank passwords, UPI PINs, Aadhaar, or PAN numbers.
- All calculators display **illustrative projections only** and market-linked returns are never guaranteed.
- Government scheme information is educational and links directly to official portals (`myscheme.gov.in`, `scholarships.gov.in`, `india.gov.in`). Always verify eligibility directly on official government websites.

---

## License

Licensed under the [MIT License](LICENSE).
