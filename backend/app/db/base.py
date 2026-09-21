"""Base module importing Base and all SQLAlchemy models for Alembic discovery."""
from app.db.session import Base
from app.models.user import User
from app.models.profile import Profile
from app.models.skill import Skill
from app.models.resume import Resume
from app.models.prediction import Prediction
from app.models.project import Project
from app.models.application import Application
from app.models.interview import Interview
from app.models.learning_progress import LearningProgress

__all__ = [
    "Base",
    "User",
    "Profile",
    "Skill",
    "Resume",
    "Prediction",
    "Project",
    "Application",
    "Interview",
    "LearningProgress",
]
