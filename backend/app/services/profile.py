"""Profile Service Layer.

Handles data access and business logic for Student Profiles.
Integrates with PostgreSQL models (User, Profile, Skill) while maintaining
safe foundation fallback behavior when DATABASE_URL is not yet configured.
"""
import logging
from typing import Optional
from datetime import datetime
from sqlalchemy.orm import Session
from app.models.profile import Profile
from app.models.user import User
from app.schemas.profile import (
    SkillItem,
    StudentProfileCreate,
    StudentProfileUpdate,
    StudentProfileResponse,
    ProfileCreate,
    ProfileUpdate,
    ProfileResponse,
)

logger = logging.getLogger("careerai.services.profile")

# Foundation default profile values representing Janhvi Rathore's profile
DEFAULT_STUDENT_PROFILE_DATA = {
    "id": 1,
    "name": "Janhvi Rathore",
    "email": "janvirathore2603@gmail.com",
    "degree": "B.Tech",
    "branch": "Computer Science Engineering (CSE) – Core",
    "department": "Computer Science Engineering (CSE) – Core",
    "academic_year": "2024–2028",
    "graduation_year": 2028,
    "cgpa": 8.5,
    "college_tier": "Tier 1",
    "target_role": "AI/ML Engineer",
    "dsa_rating": 1720,
    "problems_solved": 315,
    "projects_count": 3,
    "internships_count": 1,
    "certifications_count": 2,
    "has_active_backlogs": False,
    "skills": [
        {"name": "Python", "category": "Programming", "level": "Advanced", "endorsements": 14},
        {"name": "PyTorch", "category": "AI / ML", "level": "Intermediate", "endorsements": 8},
        {"name": "TensorFlow", "category": "AI / ML", "level": "Intermediate", "endorsements": 6},
        {"name": "Data Structures & Algorithms", "category": "Core CS", "level": "Advanced", "endorsements": 18},
        {"name": "PostgreSQL", "category": "Database", "level": "Intermediate", "endorsements": 9},
        {"name": "FastAPI", "category": "Backend", "level": "Intermediate", "endorsements": 7},
    ],
    "target_companies": ["Google", "Microsoft", "Amazon", "NVIDIA", "Uber"],
    "avatar_url": "/screen.png",
    "bio": "Passionate CS sophomore specializing in Artificial Intelligence, Machine Learning, and Large-Scale Systems.",
    "created_at": datetime(2024, 8, 1, 10, 0, 0),
    "updated_at": datetime.utcnow(),
}

# In-memory storage for the initial foundation phase before live PostgreSQL database migration
_in_memory_profile = dict(DEFAULT_STUDENT_PROFILE_DATA)


class ProfileService:
    """Service handling profile queries and transactions."""

    @staticmethod
    def get_profile(db: Optional[Session] = None, profile_id: int = 1) -> StudentProfileResponse:
        """Retrieves a student profile by ID.
        
        When a live DB session is provided, queries the PostgreSQL `profiles` table.
        Otherwise, returns the structured in-memory foundation profile.
        """
        if db is not None:
            try:
                db_profile = db.query(Profile).filter(Profile.id == profile_id).first()
                if db_profile:
                    skills_list = []
                    if db_profile.user and db_profile.user.skills:
                        skills_list = [
                            SkillItem(
                                name=s.skill_name,
                                category=s.category or "General",
                                level=s.proficiency_level or "Intermediate",
                                endorsements=0,
                            )
                            for s in db_profile.user.skills
                        ]
                    else:
                        skills_list = [
                            SkillItem(name=s["name"], category=s["category"], level=s["level"], endorsements=s.get("endorsements", 0))
                            for s in _in_memory_profile["skills"]
                        ]

                    return StudentProfileResponse(
                        id=db_profile.id,
                        name=db_profile.full_name,
                        email=db_profile.user.email if db_profile.user else _in_memory_profile["email"],
                        degree=db_profile.degree or _in_memory_profile["degree"],
                        branch=db_profile.branch or _in_memory_profile["branch"],
                        department=db_profile.branch or _in_memory_profile["department"],
                        academic_year=db_profile.academic_year or _in_memory_profile["academic_year"],
                        graduation_year=2028,
                        cgpa=db_profile.cgpa or _in_memory_profile["cgpa"],
                        college_tier="Tier 1",
                        target_role=db_profile.career_target or _in_memory_profile["target_role"],
                        avatar_url=db_profile.profile_photo_url or _in_memory_profile["avatar_url"],
                        skills=skills_list,
                        target_companies=_in_memory_profile["target_companies"],
                        bio=_in_memory_profile["bio"],
                        created_at=db_profile.created_at or _in_memory_profile["created_at"],
                        updated_at=db_profile.updated_at or _in_memory_profile["updated_at"],
                    )
            except Exception as exc:
                logger.warning("Error reading profile from database; falling back: %s", exc)

        # Foundation fallback
        return StudentProfileResponse(**_in_memory_profile)

    @staticmethod
    def update_profile(
        db: Optional[Session] = None,
        profile_id: int = 1,
        profile_update: Optional[StudentProfileUpdate] = None
    ) -> StudentProfileResponse:
        """Updates an existing student profile.
        
        Persists to PostgreSQL if DB session is active; otherwise updates foundation state.
        """
        update_data = profile_update.model_dump(exclude_unset=True) if profile_update else {}

        if db is not None:
            try:
                db_profile = db.query(Profile).filter(Profile.id == profile_id).first()
                if db_profile:
                    if "name" in update_data:
                        db_profile.full_name = update_data["name"]
                    if "degree" in update_data:
                        db_profile.degree = update_data["degree"]
                    if "branch" in update_data:
                        db_profile.branch = update_data["branch"]
                    if "academic_year" in update_data:
                        db_profile.academic_year = update_data["academic_year"]
                    if "cgpa" in update_data:
                        db_profile.cgpa = update_data["cgpa"]
                    if "target_role" in update_data:
                        db_profile.career_target = update_data["target_role"]
                    if "avatar_url" in update_data:
                        db_profile.profile_photo_url = update_data["avatar_url"]
                    db_profile.updated_at = datetime.utcnow()
                    db.commit()
                    db.refresh(db_profile)
                    return ProfileService.get_profile(db=db, profile_id=profile_id)
            except Exception as exc:
                logger.warning("Database profile update failed; using memory fallback: %s", exc)
                if db:
                    db.rollback()

        # Foundation in-memory update
        _in_memory_profile.update(update_data)
        _in_memory_profile["updated_at"] = datetime.utcnow()
        return StudentProfileResponse(**_in_memory_profile)

    @staticmethod
    def create_profile(
        db: Optional[Session] = None,
        profile_in: Optional[StudentProfileCreate] = None
    ) -> StudentProfileResponse:
        """Creates a new student profile in PostgreSQL or in memory."""
        data = profile_in.model_dump() if profile_in else dict(DEFAULT_STUDENT_PROFILE_DATA)
        data["created_at"] = datetime.utcnow()
        data["updated_at"] = datetime.utcnow()

        if db is not None:
            try:
                # Find or create user
                user_email = data.get("email") or "janvirathore2603@gmail.com"
                user = db.query(User).filter(User.email == user_email).first()
                if not user:
                    user = User(
                        email=user_email,
                        password_hash="argon2_placeholder_hash",
                    )
                    db.add(user)
                    db.flush()

                new_profile = Profile(
                    user_id=user.id,
                    full_name=data.get("name") or "Janhvi Rathore",
                    degree=data.get("degree") or "B.Tech",
                    branch=data.get("branch") or "Computer Science Engineering (CSE) – Core",
                    academic_year=data.get("academic_year") or "2024–2028",
                    cgpa=data.get("cgpa") or 8.5,
                    career_target=data.get("target_role") or "AI/ML Engineer",
                    profile_photo_url=data.get("avatar_url") or "/screen.png",
                )
                db.add(new_profile)
                db.commit()
                db.refresh(new_profile)
                return ProfileService.get_profile(db=db, profile_id=new_profile.id)
            except Exception as exc:
                logger.warning("Database profile creation failed: %s", exc)
                if db:
                    db.rollback()

        global _in_memory_profile
        _in_memory_profile = data
        return StudentProfileResponse(**_in_memory_profile)

    @staticmethod
    def get_profile_by_user_id(db: Session, user_id: int) -> Optional[Profile]:
        """Queries the PostgreSQL database for a profile belonging to user_id."""
        return db.query(Profile).filter(Profile.user_id == user_id).first()

    @staticmethod
    def create_profile_for_user(db: Session, user_id: int, profile_in: ProfileCreate) -> Profile:
        """Persists a new student profile in PostgreSQL associated with user_id."""
        new_profile = Profile(
            user_id=user_id,
            full_name=profile_in.full_name,
            degree=profile_in.degree,
            branch=profile_in.branch,
            academic_year=profile_in.academic_year,
            cgpa=profile_in.cgpa,
            career_target=profile_in.career_target or "AI/ML Engineer",
            profile_photo_url=profile_in.profile_photo_url or "/screen.png",
        )
        db.add(new_profile)
        db.commit()
        db.refresh(new_profile)
        return new_profile

    @staticmethod
    def update_profile_for_user(db: Session, user_id: int, profile_update: ProfileUpdate) -> Optional[Profile]:
        """Updates an existing profile for user_id in PostgreSQL."""
        profile = db.query(Profile).filter(Profile.user_id == user_id).first()
        if not profile:
            return None

        update_dict = profile_update.model_dump(exclude_unset=True)
        if "full_name" in update_dict and update_dict["full_name"] is not None:
            profile.full_name = update_dict["full_name"]
        if "degree" in update_dict and update_dict["degree"] is not None:
            profile.degree = update_dict["degree"]
        if "branch" in update_dict and update_dict["branch"] is not None:
            profile.branch = update_dict["branch"]
        if "academic_year" in update_dict and update_dict["academic_year"] is not None:
            profile.academic_year = update_dict["academic_year"]
        if "cgpa" in update_dict and update_dict["cgpa"] is not None:
            profile.cgpa = update_dict["cgpa"]
        if "career_target" in update_dict and update_dict["career_target"] is not None:
            profile.career_target = update_dict["career_target"]
        if "profile_photo_url" in update_dict and update_dict["profile_photo_url"] is not None:
            profile.profile_photo_url = update_dict["profile_photo_url"]

        profile.updated_at = datetime.utcnow()
        db.commit()
        db.refresh(profile)
        return profile

    @staticmethod
    def delete_profile_for_user(db: Session, user_id: int) -> bool:
        """Deletes a profile for user_id from PostgreSQL. Returns True if deleted, False if not found."""
        profile = db.query(Profile).filter(Profile.user_id == user_id).first()
        if not profile:
            return False
        db.delete(profile)
        db.commit()
        return True

    @staticmethod
    def to_profile_response(profile: Profile, email: Optional[str] = None) -> ProfileResponse:
        """Converts an ORM Profile instance to a validated ProfileResponse schema."""
        user_email = email or (profile.user.email if profile.user else None)
        return ProfileResponse(
            id=profile.id,
            user_id=profile.user_id,
            full_name=profile.full_name,
            degree=profile.degree,
            branch=profile.branch,
            academic_year=profile.academic_year,
            cgpa=profile.cgpa,
            career_target=profile.career_target,
            profile_photo_url=profile.profile_photo_url,
            created_at=profile.created_at,
            updated_at=profile.updated_at,
            name=profile.full_name,
            target_role=profile.career_target,
            avatar_url=profile.profile_photo_url,
            user_email=user_email,
        )
