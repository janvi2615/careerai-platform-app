"""SQLAlchemy ORM Model for Student Profiles."""
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.db.session import Base


class Profile(Base):
    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        index=True,
        nullable=False,
    )
    full_name = Column(String(255), nullable=False)
    degree = Column(String(100), nullable=True, default="B.Tech")
    branch = Column(String(255), nullable=True, default="Computer Science Engineering (CSE) – Core")
    academic_year = Column(String(50), nullable=True, default="2024–2028")
    cgpa = Column(Float, nullable=True, default=8.5)
    career_target = Column(String(100), nullable=True, default="AI/ML Engineer")
    profile_photo_url = Column(String(500), nullable=True, default="/screen.png")
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )

    # Relationship back to User
    user = relationship("User", back_populates="profile")

    # Compatibility properties for existing service layer
    @property
    def name(self) -> str:
        return self.full_name

    @name.setter
    def name(self, val: str):
        self.full_name = val

    @property
    def target_role(self) -> str:
        return self.career_target or "AI/ML Engineer"

    @target_role.setter
    def target_role(self, val: str):
        self.career_target = val

    @property
    def avatar_url(self) -> str:
        return self.profile_photo_url or "/screen.png"

    @avatar_url.setter
    def avatar_url(self, val: str):
        self.profile_photo_url = val

    def __repr__(self) -> str:
        return f"<Profile(id={self.id}, user_id={self.user_id}, full_name='{self.full_name}')>"


# Alias for backward compatibility with initial service layer
StudentProfileModel = Profile
