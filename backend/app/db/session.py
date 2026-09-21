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


def get_engine():
    """Initializes and returns the SQLAlchemy engine lazily.
    
    Safe when DATABASE_URL is not configured: returns None without crashing.
    Configures SSL and pool recycling optimized for Supabase Session Pooler.
    """
    global _engine
    if not settings.is_database_configured:
        return None

    if _engine is None:
        try:
            db_uri = settings.sqlalchemy_database_uri
            connect_args: Dict[str, Any] = {}

            # Configure SSL for remote cloud databases such as Supabase
            if settings.is_supabase or "sslmode" not in db_uri:
                connect_args["sslmode"] = "require"

            # Supabase Session Pooler optimization:
            # - pool_pre_ping: tests connection liveness before checkout
            # - pool_recycle: recycles connections to prevent stale pooler disconnects
            # - pool_size: matches pooler concurrency limits without exhausting slots
            _engine = create_engine(
                db_uri,
                pool_pre_ping=True,
                pool_recycle=300,
                pool_size=5,
                max_overflow=10,
                pool_timeout=30,
                connect_args=connect_args,
                echo=settings.DEBUG and not settings.is_supabase,
            )
            logger.info("Initialized database engine for: %s", settings.masked_database_uri)
        except Exception as exc:
            logger.warning("Could not initialize database engine: %s", sanitize_message(str(exc)))
            return None
    return _engine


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
