"""Users API router for managing user records in PostgreSQL.

Ensures users can be registered/managed so profiles can reference existing users.
Never exposes passwords or database credentials.
"""
import hashlib
import logging
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from app.db.session import get_db, sanitize_message
from app.models.user import User
from app.schemas.profile import UserCreate, UserResponse

logger = logging.getLogger("careerai.api.users")
router = APIRouter(prefix="/users", tags=["Users"])


def hash_password(password: str) -> str:
    """Safely produces a SHA-256 hash digest for storage."""
    return hashlib.sha256(password.encode("utf-8")).hexdigest()


@router.post(
    "",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create User",
    description="Registers a new user record in PostgreSQL.",
)
def create_user(
    user_in: UserCreate,
    db: Optional[Session] = Depends(get_db),
) -> UserResponse:
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection is not available.",
        )

    # Check for existing user by email
    existing = db.query(User).filter(User.email == user_in.email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"User with email '{user_in.email}' already exists.",
        )

    try:
        user = User(
            email=user_in.email,
            password_hash=hash_password(user_in.password or "DefaultSecurePassword123!"),
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        return UserResponse(
            id=user.id,
            email=user.email,
            created_at=user.created_at,
            updated_at=user.updated_at,
        )
    except IntegrityError as exc:
        db.rollback()
        logger.error("User creation integrity error: %s", sanitize_message(str(exc)))
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"User with email '{user_in.email}' already exists.",
        )
    except Exception as exc:
        db.rollback()
        logger.error("Failed to create user: %s", sanitize_message(str(exc)))
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while creating user record.",
        )


@router.get(
    "",
    response_model=List[UserResponse],
    status_code=status.HTTP_200_OK,
    summary="List Users",
    description="Lists existing users in PostgreSQL (never exposes password hashes).",
)
def list_users(db: Optional[Session] = Depends(get_db)) -> List[UserResponse]:
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection is not available.",
        )
    users = db.query(User).all()
    return [
        UserResponse(
            id=u.id,
            email=u.email,
            created_at=u.created_at,
            updated_at=u.updated_at,
        )
        for u in users
    ]


@router.get(
    "/{user_id}",
    response_model=UserResponse,
    status_code=status.HTTP_200_OK,
    summary="Get User by ID",
    description="Retrieves user metadata by ID from PostgreSQL.",
)
def get_user_by_id(user_id: int, db: Optional[Session] = Depends(get_db)) -> UserResponse:
    if user_id <= 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid user ID.",
        )
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection is not available.",
        )
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"User with ID {user_id} was not found.",
        )
    return UserResponse(
        id=user.id,
        email=user.email,
        created_at=user.created_at,
        updated_at=user.updated_at,
    )
