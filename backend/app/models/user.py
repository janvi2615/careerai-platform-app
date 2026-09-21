"""SQLAlchemy ORM Model for Users."""
from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.db.session import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )

    # Relationships
    profile = relationship(
        "Profile",
        back_populates="user",
        uselist=False,
        cascade="all, delete-orphan",
    )
    skills = relationship(
        "Skill",
        back_populates="user",
        cascade="all, delete-orphan",
        order_by="Skill.id",
    )
    resumes = relationship(
        "Resume",
        back_populates="user",
        cascade="all, delete-orphan",
        order_by="Resume.created_at.desc()",
    )
    predictions = relationship(
        "Prediction",
        back_populates="user",
        cascade="all, delete-orphan",
        order_by="Prediction.created_at.desc()",
    )
    projects = relationship(
        "Project",
        back_populates="user",
        cascade="all, delete-orphan",
        order_by="Project.id",
    )
    applications = relationship(
        "Application",
        back_populates="user",
        cascade="all, delete-orphan",
        order_by="Application.applied_at.desc()",
    )
    interviews = relationship(
        "Interview",
        back_populates="user",
        cascade="all, delete-orphan",
        order_by="Interview.interview_date.desc()",
    )
    learning_progress = relationship(
        "LearningProgress",
        back_populates="user",
        cascade="all, delete-orphan",
        order_by="LearningProgress.id",
    )

    def __repr__(self) -> str:
        return f"<User(id={self.id}, email='{self.email}')>"
