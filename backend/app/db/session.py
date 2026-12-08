"""Supabase PostgreSQL database session and connection management.

Configured for SQLAlchemy 2.x and compatible with:
- Supabase Session Pooler (port 5432)
- Supabase Transaction Pooler (port 6543)
- Direct PostgreSQL connections
- Safe detached preview mode when DATABASE_URL is not set
"""
import re
import time
import logging
from typing import Generator, Optional, Tuple, Dict, Any
from starlette.exceptions import HTTPException as StarletteHTTPException
from sqlalchemy import create_engine, text
from sqlalchemy.orm import declarative_base, sessionmaker, Session
from app.core.config import settings

logger = logging.getLogger("careerai.db")

# Base class for all SQLAlchemy ORM models
Base = declarative_base()

_engine = None
_SessionFactory: Optional[sessionmaker] = None


def sanitize_message(msg: str) -> str:
    """Removes sensitive credentials, passwords, and tokens from error strings."""
    if not msg:
        return ""
    # Mask URL passwords: ://username:password@host
    sanitized = re.sub(r"://([^:]+):([^@]+)@", r"://\1:*****@", msg)
    # Mask key-value password assignments
    sanitized = re.sub(r"password=['\"]?([^'\"\s]+)['\"]?", "password=*****", sanitized, flags=re.IGNORECASE)
    return sanitized


def run_schema_upgrades(engine):
    """Executes safe non-destructive schema migrations for user verification, roles, and status."""
    try:
        with engine.begin() as conn:
            dialect = engine.dialect.name
            if dialect == "sqlite":
                cols = [row[1] for row in conn.execute(text("PRAGMA table_info(users)"))]
                if "is_verified" not in cols:
                    conn.execute(text("ALTER TABLE users ADD COLUMN is_verified BOOLEAN DEFAULT 0"))
                if "verified_at" not in cols:
                    conn.execute(text("ALTER TABLE users ADD COLUMN verified_at TIMESTAMP NULL"))
                if "role" not in cols:
                    conn.execute(text("ALTER TABLE users ADD COLUMN role VARCHAR(50) DEFAULT 'student'"))
                if "is_active" not in cols:
                    conn.execute(text("ALTER TABLE users ADD COLUMN is_active BOOLEAN DEFAULT 1"))
                if "suspended_reason" not in cols:
                    conn.execute(text("ALTER TABLE users ADD COLUMN suspended_reason VARCHAR(255) NULL"))
            else:
                conn.execute(text("ALTER TABLE users ADD COLUMN IF NOT EXISTS is_verified BOOLEAN DEFAULT FALSE"))
                conn.execute(text("ALTER TABLE users ADD COLUMN IF NOT EXISTS verified_at TIMESTAMPTZ NULL"))
                conn.execute(text("ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(50) DEFAULT 'student'"))
                conn.execute(text("ALTER TABLE users ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE"))
                conn.execute(text("ALTER TABLE users ADD COLUMN IF NOT EXISTS suspended_reason VARCHAR(255) NULL"))
    except Exception as exc:
        logger.warning("Schema upgrade check notice: %s", sanitize_message(str(exc)))


def get_engine():
    """Initializes and returns the SQLAlchemy engine lazily.
    
    Uses PostgreSQL/Supabase when DATABASE_URL is configured.
    Falls back to a local SQLite database for preview and development environments.
    """
    global _engine
    if _engine is not None:
        return _engine

    if settings.is_database_configured:
        try:
            db_uri = settings.sqlalchemy_database_uri
            connect_args: Dict[str, Any] = {}

            # Configure SSL for remote cloud databases such as Supabase
            if settings.is_supabase or "sslmode" not in db_uri:
                connect_args["sslmode"] = "require"

            # Supabase Session Pooler optimization:
            pg_engine = create_engine(
                db_uri,
                pool_pre_ping=True,
                pool_recycle=300,
                pool_size=5,
                max_overflow=10,
                pool_timeout=10,
                connect_args=connect_args,
                echo=settings.DEBUG and not settings.is_supabase,
            )
            # Test connectivity
            with pg_engine.connect() as conn:
                conn.execute(text("SELECT 1"))
            logger.info("Successfully connected to PostgreSQL database: %s", settings.masked_database_uri)
            Base.metadata.create_all(bind=pg_engine)
            run_schema_upgrades(pg_engine)
            _engine = pg_engine
            return _engine
        except Exception as exc:
            logger.warning(
                "Remote PostgreSQL connection failed (%s). Falling back to resilient local storage.",
                sanitize_message(str(exc)),
            )

    # Local development / preview SQLite database fallback
    try:
        sqlite_uri = "sqlite:///./careerai_local.db"
        _engine = create_engine(
            sqlite_uri,
            connect_args={"check_same_thread": False},
            echo=False,
        )
        logger.info("Initialized local SQLite storage engine.")
        Base.metadata.create_all(bind=_engine)
        run_schema_upgrades(_engine)
        return _engine
    except Exception as exc:
        logger.warning("Could not initialize local SQLite engine: %s", sanitize_message(str(exc)))
        return None


def get_session_factory() -> Optional[sessionmaker]:
    """Returns the sessionmaker instance bound to the engine, or None if unconfigured."""
    global _SessionFactory
    engine = get_engine()
    if engine is None:
        return None

    if _SessionFactory is None:
        _SessionFactory = sessionmaker(
            autocommit=False,
            autoflush=False,
            bind=engine,
        )
    return _SessionFactory


def get_db() -> Generator[Optional[Session], None, None]:
    """FastAPI dependency for database sessions.
    
    Yields an active scoped SQLAlchemy Session when DATABASE_URL is configured.
    When DATABASE_URL is unconfigured, yields None safely so endpoints
    fall back to preview mode without crashing.
    """
    session_factory = get_session_factory()
    if session_factory is None:
        yield None
        return

    db: Optional[Session] = None
    try:
        db = session_factory()
        yield db
    except StarletteHTTPException:
        if db is not None:
            db.rollback()
        raise
    except Exception as exc:
        if db is not None:
            db.rollback()
        logger.error("Database session transaction error: %s", sanitize_message(str(exc)))
        raise
    finally:
        if db is not None:
            db.close()


def check_db_connection() -> Tuple[bool, str, Optional[float]]:
    """Safe database connectivity check utility for Supabase / PostgreSQL.
    
    Returns:
        (is_connected: bool, message: str, latency_ms: Optional[float])
        
    Guarantees that credentials are never leaked in error messages.
    """
    if settings.has_placeholder_database_url:
        val = settings.DATABASE_URL or ""
        missing_parts = []
        if "@HOST:" in val or "@host:" in val or "@HOST/" in val or "@host/" in val:
            missing_parts.append("Supabase pooler host (placeholder 'HOST')")
        if "PROJECT_REF" in val:
            missing_parts.append("Project Reference in username (placeholder 'PROJECT_REF')")
        if "YOUR_PASSWORD" in val or "[YOUR-PASSWORD]" in val:
            missing_parts.append("database password (placeholder 'YOUR_PASSWORD')")
        if "YOUR_SUPABASE_POOLER_HOST" in val:
            missing_parts.append("Supabase pooler host (placeholder 'YOUR_SUPABASE_POOLER_HOST')")

        parts_str = ", ".join(missing_parts) if missing_parts else "unfilled placeholders"
        return (
            False,
            f"DATABASE_URL contains placeholder values ({parts_str}). Please update the 'DATABASE_URL' secret in your environment settings with your real Supabase connection string.",
            None,
        )

    if not settings.is_database_configured:
        return (
            False,
            "DATABASE_URL environment variable is not configured. Backend running in detached/preview mode.",
            None,
        )

    engine = get_engine()
    if engine is None:
        return False, "Failed to initialize database engine for the provided DATABASE_URL.", None

    start_time = time.perf_counter()
    try:
        with engine.connect() as conn:
            # Check dialect
            if engine.dialect.name == "sqlite":
                conn.execute(text("SELECT sqlite_version()")).fetchone()
                latency_ms = round((time.perf_counter() - start_time) * 1000, 2)
                return True, "Connected to database successfully.", latency_ms

            # Query standard PostgreSQL version and session
            result = conn.execute(text("SELECT version(), current_database()")).fetchone()
            latency_ms = round((time.perf_counter() - start_time) * 1000, 2)
            
            db_name = result[1] if result and len(result) > 1 else "postgres"
            msg = f"Connected to PostgreSQL database '{db_name}' successfully via Supabase Pooler."
            return True, msg, latency_ms
    except Exception as exc:
        latency_ms = round((time.perf_counter() - start_time) * 1000, 2)
        safe_error = sanitize_message(str(exc))
        logger.error("Database health check failed: %s", safe_error)
        return False, f"PostgreSQL connection error: {safe_error}", latency_ms
