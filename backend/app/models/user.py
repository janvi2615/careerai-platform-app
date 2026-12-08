"""SQLAlchemy ORM Model for Users."""
from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.db.session import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    is_verified = Column(Boolean, default=False, nullable=False, index=True)
    verified_at = Column(DateTime(timezone=True), nullable=True)
    role = Column(String(50), default="student", nullable=False, index=True)  # "student" or "admin"
    is_active = Column(Boolean, default=True, nullable=False, index=True)
    suspended_reason = Column(String(255), nullable=True)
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
    verification_tokens = relationship(
        "EmailVerification",
        back_populates="user",
        cascade="all, delete-orphan",
        order_by="EmailVerification.created_at.desc()",
    )
    password_resets = relationship(
        "PasswordReset",
        back_populates="user",
        cascade="all, delete-orphan",
        order_by="PasswordReset.created_at.desc()",
    )
    audit_logs = relationship(
        "AuditLog",
        foreign_keys="AuditLog.user_id",
        back_populates="user",
        order_by="AuditLog.created_at.desc()",
    )

    def __repr__(self) -> str:
        return f"<User(id={self.id}, email='{self.email}', role='{self.role}')>"
