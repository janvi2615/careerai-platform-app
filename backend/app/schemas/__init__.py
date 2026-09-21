"""Pydantic data validation and serialization schemas for CareerAI."""
from .profile import (
    SkillItem,
    StudentProfileBase,
    StudentProfileCreate,
    StudentProfileUpdate,
    StudentProfileResponse,
    HealthResponse,
)

__all__ = [
    "SkillItem",
    "StudentProfileBase",
    "StudentProfileCreate",
    "StudentProfileUpdate",
    "StudentProfileResponse",
    "HealthResponse",
]
