"""SQLAlchemy ORM Model for Mock and Real Interviews."""
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.db.session import Base


class Interview(Base):
    __tablename__ = "interviews"

    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        index=True,
        nullable=False,
    )
    company = Column(String(255), nullable=False)
    role = Column(String(255), nullable=False)
    interview_type = Column(String(100), nullable=True)
    score = Column(Float, nullable=True)
    interview_date = Column(DateTime(timezone=True), nullable=True)

    # Relationship back to User
    user = relationship("User", back_populates="interviews")

    def __repr__(self) -> str:
        return (
            f"<Interview(id={self.id}, user_id={self.user_id}, "
            f"company='{self.company}', role='{self.role}', type='{self.interview_type}')>"
        )
