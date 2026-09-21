"""SQLAlchemy ORM Model for Student Learning Progress."""
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.db.session import Base


class LearningProgress(Base):
    __tablename__ = "learning_progress"

    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        index=True,
        nullable=False,
    )
    topic = Column(String(255), nullable=False)
    progress_percentage = Column(Float, default=0.0, nullable=False)
    completed = Column(Boolean, default=False, nullable=False)
    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )

    # Relationship back to User
    user = relationship("User", back_populates="learning_progress")

    def __repr__(self) -> str:
        return (
            f"<LearningProgress(id={self.id}, user_id={self.user_id}, "
            f"topic='{self.topic}', progress={self.progress_percentage}%, completed={self.completed})>"
        )
