"""Pydantic schemas for Student Profile and Health endpoints."""
from typing import List, Optional, Any
from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict, field_validator, model_validator


class HealthResponse(BaseModel):
    """Health check response schema."""
    status: str = Field(default="ok", example="ok")
    service: str = Field(default="CareerAI Backend", example="CareerAI Backend")
    database: Optional[str] = Field(default="unconfigured", example="unconfigured")
    database_connected: Optional[bool] = Field(default=False, example=False)


class DatabaseHealthResponse(BaseModel):
    """Detailed Supabase PostgreSQL database health check response."""
    status: str = Field(default="ok", example="ok")
    configured: bool = Field(default=False, example=True)
    connected: bool = Field(default=False, example=True)
    message: str = Field(default="", example="Connected to PostgreSQL database successfully.")
    database_type: Optional[str] = Field(default=None, example="PostgreSQL (Supabase Pooler)")
    latency_ms: Optional[float] = Field(default=None, example=24.5)


class SkillItem(BaseModel):
    """Individual skill definition."""
    name: str = Field(..., example="Python")
    category: str = Field(..., example="Programming")
    level: str = Field(..., example="Advanced")
    endorsements: int = Field(default=0, example=5)


class StudentProfileBase(BaseModel):
    """Base student profile attributes."""
    name: str = Field(default="Janhvi Rathore", example="Janhvi Rathore")
    email: Optional[str] = Field(default="janvirathore2603@gmail.com", example="janvirathore2603@gmail.com")
    degree: str = Field(default="B.Tech", example="B.Tech")
    branch: str = Field(
        default="Computer Science Engineering (CSE) – Core",
        example="Computer Science Engineering (CSE) – Core"
    )
    department: str = Field(
        default="Computer Science Engineering (CSE) – Core",
        example="Computer Science Engineering (CSE) – Core"
    )
    academic_year: str = Field(default="2024–2028", example="2024–2028")
    graduation_year: int = Field(default=2028, example=2028)
    cgpa: float = Field(default=8.5, ge=0.0, le=10.0, example=8.5)
    college_tier: str = Field(default="Tier 1", example="Tier 1")
    target_role: str = Field(default="AI/ML Engineer", example="AI/ML Engineer")

    # Coding & Aptitude Metrics
    dsa_rating: int = Field(default=1720, ge=0, example=1720)
    problems_solved: int = Field(default=315, ge=0, example=315)
    projects_count: int = Field(default=3, ge=0, example=3)
    internships_count: int = Field(default=1, ge=0, example=1)
    certifications_count: int = Field(default=2, ge=0, example=2)
    has_active_backlogs: bool = Field(default=False, example=False)

    # Skills & Target Companies
    skills: List[SkillItem] = Field(default_factory=list)
    target_companies: List[str] = Field(default_factory=list)

    avatar_url: str = Field(default="/screen.png", example="/screen.png")
    bio: Optional[str] = Field(
        default="Passionate CS sophomore specializing in Artificial Intelligence, Machine Learning, and Large-Scale Systems.",
        example="Passionate CS sophomore specializing in Artificial Intelligence, Machine Learning, and Large-Scale Systems."
    )


class ProfileCreate(BaseModel):
    """Schema for creating a student profile for an existing user."""
    full_name: str = Field(..., min_length=1, max_length=255, description="Full name of student", example="Janhvi Rathore")
    degree: str = Field(..., min_length=1, max_length=100, description="Academic degree", example="B.Tech")
    branch: str = Field(..., min_length=1, max_length=255, description="Branch/Department", example="Computer Science Engineering (CSE) – Core")
    academic_year: str = Field(..., min_length=1, max_length=50, description="Academic year span", example="2024–2028")
    cgpa: float = Field(..., ge=0.0, le=10.0, description="Cumulative Grade Point Average (0.0 to 10.0)", example=8.5)
    career_target: Optional[str] = Field(default="AI/ML Engineer", max_length=100, description="Target career role", example="AI/ML Engineer")
    profile_photo_url: Optional[str] = Field(default="/screen.png", max_length=500, description="Profile photo URL", example="/screen.png")

    @model_validator(mode="before")
    @classmethod
    def handle_field_aliases(cls, data: Any) -> Any:
        if isinstance(data, dict):
            if "name" in data and ("full_name" not in data or not data["full_name"]):
                data["full_name"] = data["name"]
            if "target_role" in data and ("career_target" not in data or not data["career_target"]):
                data["career_target"] = data["target_role"]
            if "avatar_url" in data and ("profile_photo_url" not in data or not data["profile_photo_url"]):
                data["profile_photo_url"] = data["avatar_url"]
            elif "avatar" in data and ("profile_photo_url" not in data or not data["profile_photo_url"]):
                data["profile_photo_url"] = data["avatar"]
        return data

    @field_validator("full_name", "degree", "branch", "academic_year")
    @classmethod
    def validate_required_strings(cls, v: str, info) -> str:
        if not v or not v.strip():
            raise ValueError(f"'{info.field_name}' is required and cannot be empty or blank.")
        return v.strip()

    @field_validator("cgpa")
    @classmethod
    def validate_cgpa(cls, v: float) -> float:
        if v < 0.0 or v > 10.0:
            raise ValueError("CGPA must be between 0.0 and 10.0.")
        return round(float(v), 2)


class ProfileUpdate(BaseModel):
    """Schema for partial update of an existing student profile."""
    full_name: Optional[str] = Field(default=None, min_length=1, max_length=255, example="Janhvi Rathore")
    degree: Optional[str] = Field(default=None, min_length=1, max_length=100, example="B.Tech")
    branch: Optional[str] = Field(default=None, min_length=1, max_length=255, example="Computer Science Engineering (CSE) – Core")
    academic_year: Optional[str] = Field(default=None, min_length=1, max_length=50, example="2024–2028")
    cgpa: Optional[float] = Field(default=None, ge=0.0, le=10.0, example=8.5)
    career_target: Optional[str] = Field(default=None, max_length=100, example="AI/ML Engineer")
    profile_photo_url: Optional[str] = Field(default=None, max_length=500, example="/screen.png")

    @model_validator(mode="before")
    @classmethod
    def handle_field_aliases(cls, data: Any) -> Any:
        if isinstance(data, dict):
            if "name" in data and ("full_name" not in data or data["full_name"] is None):
                data["full_name"] = data["name"]
            if "target_role" in data and ("career_target" not in data or data["career_target"] is None):
                data["career_target"] = data["target_role"]
            if "avatar_url" in data and ("profile_photo_url" not in data or data["profile_photo_url"] is None):
                data["profile_photo_url"] = data["avatar_url"]
            elif "avatar" in data and ("profile_photo_url" not in data or data["profile_photo_url"] is None):
                data["profile_photo_url"] = data["avatar"]
        return data

    @field_validator("full_name", "degree", "branch", "academic_year")
    @classmethod
    def validate_optional_strings(cls, v: Optional[str], info) -> Optional[str]:
        if v is not None:
            if not v.strip():
                raise ValueError(f"'{info.field_name}' cannot be empty or blank when provided.")
            return v.strip()
        return None

    @field_validator("cgpa")
    @classmethod
    def validate_cgpa(cls, v: Optional[float]) -> Optional[float]:
        if v is not None:
            if v < 0.0 or v > 10.0:
                raise ValueError("CGPA must be between 0.0 and 10.0.")
            return round(float(v), 2)
        return None


class ProfileResponse(BaseModel):
    """Schema for Profile CRUD responses."""
    id: int = Field(..., example=1)
    user_id: int = Field(..., example=1)
    full_name: str = Field(..., example="Janhvi Rathore")
    degree: Optional[str] = Field(default="B.Tech", example="B.Tech")
    branch: Optional[str] = Field(default="Computer Science Engineering (CSE) – Core", example="Computer Science Engineering (CSE) – Core")
    academic_year: Optional[str] = Field(default="2024–2028", example="2024–2028")
    cgpa: Optional[float] = Field(default=8.5, example=8.5)
    career_target: Optional[str] = Field(default="AI/ML Engineer", example="AI/ML Engineer")
    profile_photo_url: Optional[str] = Field(default="/screen.png", example="/screen.png")
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    # Convenient aliases for frontend compatibility
    name: Optional[str] = None
    target_role: Optional[str] = None
    avatar_url: Optional[str] = None
    user_email: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)

    @model_validator(mode="after")
    def populate_aliases(self) -> "ProfileResponse":
        if not self.name:
            self.name = self.full_name
        if not self.target_role:
            self.target_role = self.career_target
        if not self.avatar_url:
            self.avatar_url = self.profile_photo_url
        return self


class ProfileDeleteResponse(BaseModel):
    """Schema for profile deletion confirmation."""
    status: str = Field(default="ok", example="ok")
    message: str = Field(..., example="Profile for user ID 1 successfully deleted.")
    user_id: int = Field(..., example=1)


class UserCreate(BaseModel):
    """Schema for creating a user account."""
    email: str = Field(..., min_length=3, max_length=255, example="janvirathore2603@gmail.com")
    password: Optional[str] = Field(default="TemporaryPassword123!", min_length=6, example="TemporaryPassword123!")


class UserResponse(BaseModel):
    """Schema for user response (never exposes password_hash)."""
    id: int = Field(..., example=1)
    email: str = Field(..., example="janvirathore2603@gmail.com")
    is_verified: bool = Field(default=False, example=True)
    role: str = Field(default="student", example="student")
    is_active: bool = Field(default=True, example=True)
    verified_at: Optional[datetime] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


class StudentProfileCreate(StudentProfileBase):
    """Schema for creating a new student profile."""
    pass


class StudentProfileUpdate(BaseModel):
    """Schema for partial update of a student profile."""
    name: Optional[str] = None
    email: Optional[str] = None
    degree: Optional[str] = None
    branch: Optional[str] = None
    department: Optional[str] = None
    academic_year: Optional[str] = None
    graduation_year: Optional[int] = None
    cgpa: Optional[float] = Field(default=None, ge=0.0, le=10.0)
    college_tier: Optional[str] = None
    target_role: Optional[str] = None
    dsa_rating: Optional[int] = None
    problems_solved: Optional[int] = None
    projects_count: Optional[int] = None
    internships_count: Optional[int] = None
    certifications_count: Optional[int] = None
    has_active_backlogs: Optional[bool] = None
    skills: Optional[List[SkillItem]] = None
    target_companies: Optional[List[str]] = None
    avatar_url: Optional[str] = None
    bio: Optional[str] = None


class StudentProfileResponse(StudentProfileBase):
    """Schema for profile API responses."""
    id: int = Field(default=1, example=1)
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)
