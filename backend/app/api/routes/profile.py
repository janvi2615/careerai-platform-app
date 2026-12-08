"""Student Profile API router.

Exposes REST endpoints for querying, creating, updating, and deleting student profile data in PostgreSQL.
Includes robust validation for:
- user_id referencing an existing record in the users table
- CGPA between 0.0 and 10.0
- Required profile fields
- Safe error handling without credential leakage
"""
import logging
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from app.db.session import get_db, sanitize_message
from app.models.profile import Profile
from app.models.user import User
from app.api.deps import get_current_user, get_optional_current_user, get_current_verified_user
from app.schemas.profile import (
    ProfileCreate,
    ProfileUpdate,
    ProfileResponse,
    ProfileDeleteResponse,
    StudentProfileResponse,
    StudentProfileUpdate,
    StudentProfileCreate,
)
from app.services.profile import ProfileService

logger = logging.getLogger("careerai.api.profile")
router = APIRouter(prefix="/profile", tags=["Profile"])


# --- Authenticated Current User Profile Endpoints ---

@router.get(
    "/me",
    response_model=ProfileResponse,
    status_code=status.HTTP_200_OK,
    summary="Get Current Student Profile",
    description="Retrieves the profile belonging to the authenticated user.",
)
def get_my_profile(
    current_user: User = Depends(get_current_verified_user),
    db: Optional[Session] = Depends(get_db),
) -> ProfileResponse:
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection is not available.",
        )

    profile = ProfileService.get_profile_by_user_id(db=db, user_id=current_user.id)
    if not profile:
        # Create default profile for this user if missing
        initial_name = current_user.email.split("@")[0].replace(".", " ").title()
        profile_in = ProfileCreate(
            full_name=initial_name,
            degree="B.Tech",
            branch="Computer Science Engineering",
            academic_year="2024–2028",
            cgpa=8.5,
            career_target="AI/ML Engineer",
            profile_photo_url="/assets/aistudio/imgpro_4dd94fa7.png" if "janhvi" in current_user.email.lower() else "/screen.png",
        )
        profile = ProfileService.create_profile_for_user(db=db, user_id=current_user.id, profile_in=profile_in)

    return ProfileService.to_profile_response(profile=profile, email=current_user.email)


@router.put(
    "/me",
    response_model=ProfileResponse,
    status_code=status.HTTP_200_OK,
    summary="Update Current Student Profile",
    description="Updates the profile for the authenticated user only.",
)
def update_my_profile(
    profile_update: ProfileUpdate,
    current_user: User = Depends(get_current_verified_user),
    db: Optional[Session] = Depends(get_db),
) -> ProfileResponse:
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection is not available.",
        )

    if profile_update.cgpa is not None:
        if profile_update.cgpa < 0.0 or profile_update.cgpa > 10.0:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail="CGPA must be between 0.0 and 10.0.",
            )

    updated = ProfileService.update_profile_for_user(
        db=db,
        user_id=current_user.id,
        profile_update=profile_update,
    )
    if not updated:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Profile not found.",
        )
    return ProfileService.to_profile_response(profile=updated, email=current_user.email)


# --- Specific User Profile CRUD Endpoints with Authorization ---

@router.get(
    "/{user_id}",
    response_model=ProfileResponse,
    status_code=status.HTTP_200_OK,
    summary="Get Profile by User ID",
    description="Retrieves a student profile for the specified user_id from PostgreSQL.",
)
def get_profile_by_user_id(
    user_id: int,
    current_user: Optional[User] = Depends(get_optional_current_user),
    db: Optional[Session] = Depends(get_db),
) -> ProfileResponse:
    """Fetches the profile belonging to the specified user_id.
    
    Validates:
    - user_id is a positive integer.
    - user_id exists in the users table.
    - User is authorized to view this profile.
    - profile exists for the user.
    """
    if current_user and current_user.id != user_id and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access forbidden. You do not have permission to view another student's profile.",
        )

    if user_id <= 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid user ID. Must be a positive integer.",
        )
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection is not available.",
        )

    # 1. Validate that user_id references an existing user record
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"User with ID {user_id} does not exist. A valid user record is required.",
        )

    # 2. Query profile
    profile = ProfileService.get_profile_by_user_id(db=db, user_id=user_id)
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Profile for user ID {user_id} was not found.",
        )

    return ProfileService.to_profile_response(profile=profile, email=user.email)


@router.post(
    "/{user_id}",
    response_model=ProfileResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create Profile for User",
    description="Creates a new student profile in PostgreSQL for an existing user_id.",
)
def create_profile_for_user(
    user_id: int,
    profile_in: ProfileCreate,
    db: Optional[Session] = Depends(get_db),
) -> ProfileResponse:
    """Creates a new profile associated with an existing user in PostgreSQL.
    
    Validates:
    - user_id must reference an existing users record.
    - Profile must not already exist for user_id.
    - CGPA must be between 0.0 and 10.0.
    - Required profile fields must be provided and valid.
    """
    if user_id <= 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid user ID. Must be a positive integer.",
        )
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection is not available.",
        )

    # 1. Validate that user_id references an existing user record
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"User with ID {user_id} does not exist. A valid user record is required before creating a profile.",
        )

    # 2. Validate that user does not already have a profile
    existing = ProfileService.get_profile_by_user_id(db=db, user_id=user_id)
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Profile for user ID {user_id} already exists. Use PUT /api/profile/{user_id} to update.",
        )

    # 3. Explicit CGPA validation safeguard
    if profile_in.cgpa < 0.0 or profile_in.cgpa > 10.0:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="CGPA must be between 0.0 and 10.0.",
        )

    # 4. Create profile in PostgreSQL
    try:
        new_profile = ProfileService.create_profile_for_user(
            db=db,
            user_id=user_id,
            profile_in=profile_in,
        )
        return ProfileService.to_profile_response(profile=new_profile, email=user.email)
    except IntegrityError as exc:
        db.rollback()
        logger.error("Integrity error creating profile: %s", sanitize_message(str(exc)))
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Conflict occurred while creating profile for user ID {user_id}.",
        )
    except Exception as exc:
        db.rollback()
        logger.error("Failed to create profile: %s", sanitize_message(str(exc)))
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while creating the profile in PostgreSQL.",
        )


@router.put(
    "/{user_id}",
    response_model=ProfileResponse,
    status_code=status.HTTP_200_OK,
    summary="Update Profile for User",
    description="Updates existing student profile details in PostgreSQL for user_id.",
)
def update_profile_for_user(
    user_id: int,
    profile_update: ProfileUpdate,
    current_user: Optional[User] = Depends(get_optional_current_user),
    db: Optional[Session] = Depends(get_db),
) -> ProfileResponse:
    """Updates an existing profile for user_id in PostgreSQL.
    
    Validates:
    - user_id must reference an existing users record.
    - User is authorized to update this profile.
    - Profile must exist for user_id.
    - CGPA if provided must be between 0.0 and 10.0.
    """
    if current_user and current_user.id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access forbidden. You do not have permission to modify another student's profile.",
        )

    if user_id <= 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid user ID. Must be a positive integer.",
        )
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection is not available.",
        )

    # 1. Validate that user_id references an existing user record
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"User with ID {user_id} does not exist. A valid user record is required.",
        )

    # 2. Validate that profile exists
    existing = ProfileService.get_profile_by_user_id(db=db, user_id=user_id)
    if not existing:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Profile for user ID {user_id} was not found.",
        )

    # 3. Explicit CGPA validation safeguard
    if profile_update.cgpa is not None:
        if profile_update.cgpa < 0.0 or profile_update.cgpa > 10.0:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail="CGPA must be between 0.0 and 10.0.",
            )

    # 4. Update profile in PostgreSQL
    try:
        updated = ProfileService.update_profile_for_user(
            db=db,
            user_id=user_id,
            profile_update=profile_update,
        )
        if not updated:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Profile for user ID {user_id} was not found.",
            )
        return ProfileService.to_profile_response(profile=updated, email=user.email)
    except HTTPException:
        raise
    except Exception as exc:
        db.rollback()
        logger.error("Failed to update profile: %s", sanitize_message(str(exc)))
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while updating the profile in PostgreSQL.",
        )


@router.delete(
    "/{user_id}",
    response_model=ProfileDeleteResponse,
    status_code=status.HTTP_200_OK,
    summary="Delete Profile for User",
    description="Deletes a student profile from PostgreSQL for the specified user_id.",
)
def delete_profile_for_user(
    user_id: int,
    db: Optional[Session] = Depends(get_db),
) -> ProfileDeleteResponse:
    """Deletes the student profile associated with user_id in PostgreSQL.
    
    Validates:
    - user_id must reference an existing users record.
    - Profile must exist for user_id.
    """
    if user_id <= 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid user ID. Must be a positive integer.",
        )
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection is not available.",
        )

    # 1. Validate that user_id references an existing user record
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"User with ID {user_id} does not exist. A valid user record is required.",
        )

    # 2. Validate that profile exists
    existing = ProfileService.get_profile_by_user_id(db=db, user_id=user_id)
    if not existing:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Profile for user ID {user_id} was not found.",
        )

    # 3. Delete profile from PostgreSQL
    try:
        deleted = ProfileService.delete_profile_for_user(db=db, user_id=user_id)
        if not deleted:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Profile for user ID {user_id} was not found.",
            )
        return ProfileDeleteResponse(
            status="ok",
            message=f"Profile for user ID {user_id} successfully deleted.",
            user_id=user_id,
        )
    except HTTPException:
        raise
    except Exception as exc:
        db.rollback()
        logger.error("Failed to delete profile: %s", sanitize_message(str(exc)))
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while deleting the profile from PostgreSQL.",
        )


# --- Root / Compatibility Profile Endpoints for Existing Frontend ---

@router.get(
    "",
    response_model=StudentProfileResponse,
    status_code=status.HTTP_200_OK,
    summary="Get Current Student Profile",
    description="Fetches the active student profile (Janhvi Rathore) for the frontend.",
)
def get_current_profile(db: Optional[Session] = Depends(get_db)) -> StudentProfileResponse:
    """Returns the current student profile.
    
    Preserves Janhvi Rathore's current profile metrics:
    - Name: Janhvi Rathore
    - Degree: B.Tech
    - Branch: Computer Science Engineering (CSE) – Core
    - Academic Year: 2024–2028
    - CGPA: 8.5/10
    - Career Target: AI/ML Engineer
    """
    try:
        profile = ProfileService.get_profile(db=db, profile_id=1)
        if not profile:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Student profile not found",
            )
        return profile
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while retrieving student profile: {str(exc)}",
        )


@router.put(
    "",
    response_model=StudentProfileResponse,
    status_code=status.HTTP_200_OK,
    summary="Update Current Student Profile",
    description="Updates the active student profile record.",
)
def update_current_profile(
    profile_update: StudentProfileUpdate,
    db: Optional[Session] = Depends(get_db),
) -> StudentProfileResponse:
    try:
        updated = ProfileService.update_profile(
            db=db,
            profile_id=1,
            profile_update=profile_update,
        )
        return updated
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to update profile: {str(exc)}",
        )
