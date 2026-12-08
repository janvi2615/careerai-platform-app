"""CareerAI FastAPI Backend Application.

Initial backend foundation providing:
- Health check endpoints (/api/health)
- CORS configuration prepared for CareerAI frontend
- Structured student profile endpoints (/api/profile)
- Automatic interactive API documentation (/docs and /redoc)
- Standardized error handling and logging
"""
import logging
from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.core.config import settings
from app.api.routes.health import router as health_router
from app.api.routes.profile import router as profile_router
from app.api.routes.users import router as users_router
from app.api.routes.auth import router as auth_router
from app.api.routes.admin import router as admin_router

# Configure logger
logging.basicConfig(
    level=logging.INFO if not settings.DEBUG else logging.DEBUG,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger("careerai.backend")

# Initialize FastAPI Application
app = FastAPI(
    title=settings.PROJECT_NAME,
    description=(
        "Production-ready FastAPI backend foundation for CareerAI — Smart Placement, "
        "Resume Analytics, Skill Gap Intelligence, and Career Roadmap platform."
    ),
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json",
)

# Configure CORS Middleware for Frontend Communication
# Accepts frontend on port 3000, port 8080, and configured origins
cors_origins = (
    settings.BACKEND_CORS_ORIGINS
    if isinstance(settings.BACKEND_CORS_ORIGINS, list)
    else [origin.strip() for origin in settings.BACKEND_CORS_ORIGINS.split(",") if origin.strip()]
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins if cors_origins else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --- Custom Exception Handlers ---

@app.exception_handler(StarletteHTTPException)
async def http_exception_handler(request: Request, exc: StarletteHTTPException):
    """Formats all standard HTTP exceptions into uniform JSON structures."""
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "error": {
                "code": exc.status_code,
                "message": exc.detail,
            },
        },
        headers=exc.headers,
    )


from fastapi.encoders import jsonable_encoder

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    """Formats validation errors into actionable JSON feedback."""
    # Convert error dicts safely avoiding non-serializable objects in ctx
    safe_details = []
    for err in exc.errors():
        safe_err = {k: v for k, v in err.items() if k != "ctx"}
        if "ctx" in err and isinstance(err["ctx"], dict):
            safe_err["ctx"] = {ck: str(cv) for ck, cv in err["ctx"].items()}
        safe_details.append(safe_err)

    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={
            "success": False,
            "error": {
                "code": 422,
                "message": "Validation error in request parameters or body.",
                "details": safe_details,
            },
        },
    )


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception):
    """Catches unhandled server exceptions and prevents raw stack trace leakage."""
    logger.exception("Unhandled server exception encountered: %s", exc)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "success": False,
            "error": {
                "code": 500,
                "message": "An unexpected internal server error occurred.",
            },
        },
    )


# --- Root Route ---

@app.get("/", tags=["Root"])
def root_status():
    """Root entrypoint providing basic service metadata and documentation links."""
    return {
        "service": settings.PROJECT_NAME,
        "version": "1.0.0",
        "docs": "/docs",
        "health": f"{settings.API_V1_STR}/health",
        "status": "online",
    }


# --- API Routes Mounting ---
# Mount health check directly under /api/health
app.include_router(health_router, prefix=settings.API_V1_STR)

# Mount student profile routes under /api/profile
app.include_router(profile_router, prefix=settings.API_V1_STR)

# Mount user management routes under /api/users
app.include_router(users_router, prefix=settings.API_V1_STR)

# Mount authentication routes under /api/auth
app.include_router(auth_router, prefix=settings.API_V1_STR)

# Mount administrator routes under /api/admin
app.include_router(admin_router, prefix=settings.API_V1_STR)


@app.on_event("startup")
async def startup_event():
    logger.info("Starting up %s in %s mode", settings.PROJECT_NAME, settings.ENVIRONMENT)
    logger.info("CORS Allowed Origins: %s", cors_origins)
    logger.info("Documentation available at /docs and /redoc")


@app.on_event("shutdown")
async def shutdown_event():
    logger.info("Shutting down %s", settings.PROJECT_NAME)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
