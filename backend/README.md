# CareerAI — FastAPI Backend & Supabase PostgreSQL Integration

This directory contains the production-grade Python FastAPI backend for the **CareerAI Smart Placement & Career Intelligence Platform**, powered by **PostgreSQL on Supabase**, **SQLAlchemy 2.x**, and **Alembic**.

---

## 📁 Project Structure

```
backend/
├── app/
│   ├── __init__.py          # Package initialization
│   ├── main.py              # FastAPI app initialization, middleware, routes & error handling
│   ├── api/                 # API routers
│   │   ├── __init__.py
│   │   └── routes/
│   │       ├── __init__.py
│   │       ├── health.py    # GET /api/health & GET /api/health/db
│   │       └── profile.py   # Student profile endpoints
│   ├── core/
│   │   ├── __init__.py
│   │   └── config.py        # Settings with Supabase DATABASE_URL parser & sanitization
│   ├── models/              # SQLAlchemy ORM models (users, profiles, skills, etc.)
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── profile.py
│   │   ├── skill.py
│   │   ├── resume.py
│   │   ├── prediction.py
│   │   ├── project.py
│   │   ├── application.py
│   │   ├── interview.py
│   │   └── learning_progress.py
│   ├── schemas/             # Pydantic validation & serialization schemas
│   │   ├── __init__.py
│   │   └── profile.py       # Profile & Health response schemas
│   ├── services/            # Business logic layer
│   │   ├── __init__.py
│   │   └── profile.py       # ProfileService layer (PostgreSQL + safe fallback)
│   └── db/                  # Database connectivity & session management
│       ├── __init__.py
│       ├── base.py          # Declarative Base & model discovery for Alembic
│       └── session.py       # SQLAlchemy engine (Supabase pooler optimized) & get_db
├── migrations/              # Alembic database migrations
│   ├── env.py
│   ├── script.py.mako
│   └── versions/
│       └── 0001_initial_tables.py
├── alembic.ini              # Alembic migration configuration
├── requirements.txt         # Dependencies (FastAPI, SQLAlchemy 2.x, psycopg, alembic)
├── .env.example             # Environment variable template with Supabase URI
└── README.md                # Configuration & operations guide
```

---

## ⚡ Supabase PostgreSQL Configuration

### 1. Where `DATABASE_URL` Must Be Configured

`DATABASE_URL` is read automatically by `backend/app/core/config.py` from the environment. You configure it in:

1. **Local Development**: In `backend/.env` (created by copying `backend/.env.example`).
2. **Cloud / Container Environments**: As an environment variable named `DATABASE_URL` in your deployment service (e.g. Cloud Run, Docker, or your hosting provider).
3. **AI Studio / Production**: In the project environment settings / secrets manager under the key `DATABASE_URL`.

> ⚠️ **Security Notice**: Never commit `.env` or hard-code database passwords into Git. `.env` is ignored by Git.

---

### 2. Obtaining Your Supabase Connection String

1. Open your project in the **[Supabase Dashboard](https://supabase.com/dashboard)**.
2. Go to **Project Settings** (gear icon) → **Database**.
3. Scroll down to **Connection string**.
4. Select the **URI** tab.
5. Choose **Session pooler** mode:
   - **Mode**: Session
   - **Port**: `5432` (or Transaction pooler `6543`)
6. Copy the connection URI. It will have this format:
   ```text
   postgresql+psycopg://postgres:YOUR_PASSWORD@YOUR_SUPABASE_POOLER_HOST:5432/postgres
   ```
   *(Note: replace `YOUR_PASSWORD` with your database password, and `YOUR_SUPABASE_POOLER_HOST` with your Supabase pooler domain, e.g. `aws-0-ap-south-1.pooler.supabase.com`).*

---

### 3. Setting Up `backend/.env`

Create your `.env` file in the `backend/` directory:

```bash
cp backend/.env.example backend/.env
```

Add your real Supabase connection string:

```env
DATABASE_URL=postgresql+psycopg://postgres:YOUR_REAL_PASSWORD@aws-0-ap-south-1.pooler.supabase.com:5432/postgres
```

---

### 4. Database Drivers

CareerAI supports modern SQLAlchemy 2.x with both:
- **`psycopg` (Version 3)**: Prefix URI with `postgresql+psycopg://` *(recommended for Supabase poolers)*.
- **`psycopg2`**: Prefix URI with `postgresql+psycopg2://` or standard `postgresql://`.

Both drivers are declared in `backend/requirements.txt`.

---

## 🚀 Running the Database Migration

You can apply the CareerAI PostgreSQL schema to Supabase using either the **Supabase SQL Editor** (recommended) or **Alembic CLI**:

### Method 1: Supabase SQL Editor (Instant & Direct)

1. Open your project in the **[Supabase Dashboard](https://supabase.com/dashboard)**.
2. In the left navigation menu, click the **SQL Editor** tab (icon `>_`).
3. Click **+ New query** to open a blank editor tab.
4. Copy the entire contents of `backend/migrations/0001_initial_careerai_tables.sql`.
5. Paste the SQL script into the query editor window.
6. Click **Run** (or press `Cmd + Enter` / `Ctrl + Enter`).
7. Supabase will execute the transaction, creating all 9 tables, indexes, automatic `updated_at` triggers, and Row Level Security configurations.
8. Verify in the **Table Editor** (grid icon in the left menu) that the 9 tables are present and empty (ready for user data).

---

### Method 2: Running via Alembic CLI

Once your `DATABASE_URL` is set in `backend/.env`, you can also apply schemas via Alembic:

```bash
cd backend
alembic upgrade head
```

This applies the corresponding Python migration `backend/migrations/versions/0001_initial_tables.py`.

To roll back the migration if needed:
```bash
alembic downgrade -1
```

---

## 🔍 Database Connectivity & Health Check

The backend includes a zero-crash health check endpoint designed specifically for Supabase:

### `GET /api/health/db`

#### When Connected:
```json
{
  "status": "ok",
  "configured": true,
  "connected": true,
  "message": "Connected to PostgreSQL database 'postgres' successfully via Supabase Pooler.",
  "database_type": "PostgreSQL (Supabase Pooler)",
  "latency_ms": 32.4
}
```

#### When `DATABASE_URL` is Unset (Safe Preview Mode):
```json
{
  "status": "ok",
  "configured": false,
  "connected": false,
  "message": "DATABASE_URL environment variable is not configured. Running in local preview mode.",
  "database_type": "None",
  "latency_ms": null
}
```

#### When Connection Fails:
```json
{
  "status": "error",
  "configured": true,
  "connected": false,
  "message": "PostgreSQL connection error: [Safe sanitized error details without leaking password]",
  "database_type": "PostgreSQL",
  "latency_ms": 105.2
}
```

---

## 🛡️ Connection Pooler Optimizations for Supabase

In `backend/app/db/session.py`, connection parameters are tailored for Supabase Session and Transaction Poolers:
- **`pool_pre_ping=True`**: Verifies socket validity prior to each checkout to prevent broken pipe errors.
- **`pool_recycle=300`**: Cycles connections every 5 minutes to avoid idle connection teardowns by Supabase/PgBouncer.
- **`connect_args={"sslmode": "require"}`**: Enforces end-to-end SSL encryption required by Supabase.
- **Safe Sanitization**: Error messages and logs strip out user passwords and tokens automatically.
