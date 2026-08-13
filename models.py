from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime


class Todo(Base):
    __tablename__ = "todos"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(200), nullable=False)

    description = Column(String(500), nullable=True)

    completed = Column(Boolean, default=False)

    # High | Medium | Low
    priority = Column(String(20), default="Medium")

    # Fibonacci Story Points
    story_points = Column(Integer, default=1)

    # Todo | In Progress | Done
    status = Column(String(30), default="Todo")

    assignee = Column(String(100), default="Unassigned")

    sprint = Column(String(50), default="Sprint 1")

    due_date = Column(String(50), nullable=True)

    # Example:
    # React,Frontend,API
    tags = Column(String(300), nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)

    updated_at = Column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow
    )
    created_by = Column(
    Integer,
    ForeignKey("users.id"),
    nullable=False
    )

    owner = relationship(
    "User",
    back_populates="tasks"
    )   
    
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    username = Column(String(100), unique=True, nullable=False)

    email = Column(String(150), unique=True, nullable=False)

    hashed_password = Column(String(255), nullable=False)

    is_active = Column(Boolean, default=True)

    role = Column(
    String(20),
    default="user"
    )

    tasks = relationship(
    "Todo",
    back_populates="owner"
    )