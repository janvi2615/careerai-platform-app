"""Health check API router.

Provides:
- GET /health: Base service health check.
- GET /health/db: Safe database connectivity check utility for Supabase PostgreSQL.
"""
from fastapi import APIRouter, status
from app.core.config import settings
from app.db.session import check_db_connection
from app.schemas.profile import HealthResponse, DatabaseHealthResponse

router = APIRouter(tags=["Health"])


@router.get(
    "/health",
    response_model=HealthResponse,
    status_code=status.HTTP_200_OK,
    summary="Service Health Check",
    description="Returns the operational status of the CareerAI Backend service.",
)
def get_health() -> HealthResponse:
    """Returns the operational status and service identifier.
    
    Guarantees 'status': 'ok' and 'service': 'CareerAI Backend'.
    Safely reflects database configuration without requiring a live connection.
    """
    is_connected = False
    db_status = "unconfigured"

    if settings.is_database_configured:
        is_connected, _, _ = check_db_connection()
        db_status = "connected" if is_connected else "disconnected"

    return HealthResponse(
        status="ok",
        service="CareerAI Backend",
        database=db_status,
        database_connected=is_connected,
    )


@router.get(
    "/health/db",
    response_model=DatabaseHealthResponse,
    status_code=status.HTTP_200_OK,
    summary="Supabase PostgreSQL Database Health Check",
    description=(
        "Safely verifies connectivity to the Supabase PostgreSQL database using DATABASE_URL. "
        "Returns a success diagnostic when connected or a safe error response without exposing credentials."
    ),
)
def get_database_health() -> DatabaseHealthResponse:
    """Detailed database connectivity diagnostic endpoint for Supabase PostgreSQL."""
    if not settings.DATABASE_URL or not settings.DATABASE_URL.strip():
        return DatabaseHealthResponse(
            status="ok",
            configured=False,
            connected=False,
            message="DATABASE_URL environment variable is not configured. Running in local preview mode.",
            database_type="None",
            latency_ms=None,
        )

    if settings.has_placeholder_database_url:
        _, message, _ = check_db_connection()
        return DatabaseHealthResponse(
            status="error",
            configured=False,
            connected=False,
            message=message,
            database_type="PostgreSQL (Supabase)",
            latency_ms=None,
        )

    is_connected, message, latency_ms = check_db_connection()
    db_type = "PostgreSQL (Supabase Pooler)" if settings.is_supabase else "PostgreSQL"

    return DatabaseHealthResponse(
        status="ok" if is_connected else "error",
        configured=True,
        connected=is_connected,
        message=message,
        database_type=db_type if is_connected else "PostgreSQL",
        latency_ms=latency_ms,
    )
