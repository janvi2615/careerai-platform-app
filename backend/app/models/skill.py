"""SQLAlchemy ORM Model for Skills."""
from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.db.session import Base


class Skill(Base):
    __tablename__ = "skills"

    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        index=True,
        nullable=False,
    )
    skill_name = Column(String(100), nullable=False, index=True)
    category = Column(String(100), nullable=True)
    proficiency_level = Column(String(50), nullable=True)

    # Relationship back to User
    user = relationship("User", back_populates="skills")

    def __repr__(self) -> str:
        return f"<Skill(id={self.id}, user_id={self.user_id}, skill_name='{self.skill_name}')>"
