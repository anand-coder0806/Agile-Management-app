from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

from database import get_db
from models import Todo, User
from security import get_current_user, require_admin

router = APIRouter()


class ToDoCreate(BaseModel):
    title: str
    description: Optional[str] = None
    completed: bool = False
    priority: str = "Medium"
    story_points: int = 1
    status: str = "Todo"
    assignee: str = "Unassigned"
    sprint: str = "Sprint 1"
    due_date: Optional[str] = None
    tags: Optional[str] = None


class ToDoResponse(ToDoCreate):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


@router.get("/", response_model=List[ToDoResponse])
def get_todos(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role == "admin":
        return db.query(Todo).all()

    return (
        db.query(Todo)
        .filter(Todo.created_by == current_user.id)
        .all()
    )

@router.get("/admin/users")
def get_all_users(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):

    users = db.query(User).all()

    return [
        {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "role": user.role
        }
        for user in users
    ]


@router.get("/{todo_id}", response_model=ToDoResponse)
def get_todo(
    todo_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    todo = (
        db.query(Todo)
        .filter(
            Todo.id == todo_id,
            Todo.created_by == current_user.id
        )
        .first()
    )

    if not todo:
        raise HTTPException(
            status_code=404,
            detail="Todo not found"
        )

    return todo


@router.post("/", response_model=ToDoResponse)
def create_todo(
    todo: ToDoCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    new_todo = Todo(
        title=todo.title,
        description=todo.description,
        completed=todo.completed,
        priority=todo.priority,
        story_points=todo.story_points,
        status=todo.status,
        assignee=todo.assignee,
        sprint=todo.sprint,
        due_date=todo.due_date,
        tags=todo.tags,
        created_by=current_user.id
    )

    db.add(new_todo)
    db.commit()
    db.refresh(new_todo)

    return new_todo


@router.put("/{todo_id}", response_model=ToDoResponse)
def update_todo(
    todo_id: int,
    todo: ToDoCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    db_todo = (
        db.query(Todo)
        .filter(
            Todo.id == todo_id,
            Todo.created_by == current_user.id
        )
        .first()
    )

    if not db_todo:
        raise HTTPException(
            status_code=404,
            detail="Todo not found"
        )

    db_todo.title = todo.title
    db_todo.description = todo.description
    db_todo.completed = todo.completed
    db_todo.priority = todo.priority
    db_todo.story_points = todo.story_points
    db_todo.status = todo.status
    db_todo.assignee = todo.assignee
    db_todo.sprint = todo.sprint
    db_todo.due_date = todo.due_date
    db_todo.tags = todo.tags

    db.commit()
    db.refresh(db_todo)

    return db_todo


@router.delete("/{todo_id}")
def delete_todo(
    todo_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    todo = (
        db.query(Todo)
        .filter(
            Todo.id == todo_id,
            Todo.created_by == current_user.id
        )
        .first()
    )

    if not todo:
        raise HTTPException(
            status_code=404,
            detail="Todo not found"
        )

    db.delete(todo)
    db.commit()

    return {
        "message": "Todo deleted successfully"
    }


class StatusUpdate(BaseModel):
    status: str


@router.patch("/{todo_id}/status")
def update_status(
    todo_id: int,
    data: StatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    db_todo = (
        db.query(Todo)
        .filter(
            Todo.id == todo_id,
            Todo.created_by == current_user.id
        )
        .first()
    )

    if not db_todo:
        raise HTTPException(
            status_code=404,
            detail="Todo not found"
        )

    valid_status = ["Todo", "In Progress", "Done"]

    if data.status not in valid_status:
        raise HTTPException(
            status_code=400,
            detail="Invalid status"
        )

    db_todo.status = data.status
    db_todo.completed = data.status == "Done"

    db.commit()
    db.refresh(db_todo)

    return {
        "message": "Status updated successfully",
        "todo": db_todo
    }

