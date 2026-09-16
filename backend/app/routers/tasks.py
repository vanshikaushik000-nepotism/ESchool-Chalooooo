from fastapi import APIRouter, HTTPException
from typing import List
import time
from app.schemas import TaskItem, TaskCreate
from app.database import get_database

router = APIRouter(prefix="/api/tasks", tags=["tasks"])

INITIAL_TASKS = [
    {"id": 1, "title": "Complete Physics Ch. 8 Exercises", "subject": "Physics", "dueDate": "Today, 8:00 PM", "priority": "Urgent", "completed": False, "category": "Homework"},
    {"id": 2, "title": "Draft Literature Review Essay", "subject": "English", "dueDate": "Tomorrow, 5:00 PM", "priority": "High", "completed": False, "category": "Assignment"},
    {"id": 3, "title": "Review Calculus Derivative Shortcuts", "subject": "Mathematics", "dueDate": "Mar 12", "priority": "Normal", "completed": True, "category": "Study"},
    {"id": 4, "title": "Prepare Chemistry Lab Equipment List", "subject": "Chemistry", "dueDate": "Mar 14", "priority": "Normal", "completed": False, "category": "Lab"},
    {"id": 5, "title": "Update Student Resume Projects Section", "subject": "Career", "dueDate": "Mar 18", "priority": "Low", "completed": False, "category": "Personal"},
]

@router.get("", response_model=List[TaskItem])
async def get_tasks():
    database = get_database()
    if database is None:
        return INITIAL_TASKS
    try:
        tasks_cursor = database.tasks.find({}, {"_id": 0})
        tasks = await tasks_cursor.to_list(length=100)
        if not tasks:
            # Seed initial tasks if collection is empty
            await database.tasks.insert_many([dict(t) for t in INITIAL_TASKS])
            return INITIAL_TASKS
        return tasks
    except Exception:
        return INITIAL_TASKS

@router.post("", response_model=TaskItem)
async def create_task(task: TaskCreate):
    database = get_database()
    new_task = {
        "id": int(time.time() * 1000),
        "title": task.title,
        "subject": task.subject,
        "dueDate": task.dueDate,
        "priority": task.priority,
        "completed": False,
        "category": task.category
    }
    if database is not None:
        try:
            await database.tasks.insert_one(dict(new_task))
        except Exception as e:
            print(f"MongoDB insert task error: {e}")
    return new_task

@router.patch("/{task_id}/toggle", response_model=dict)
async def toggle_task(task_id: int):
    database = get_database()
    if database is not None:
        try:
            task = await database.tasks.find_one({"id": task_id})
            if task:
                new_state = not task.get("completed", False)
                await database.tasks.update_one({"id": task_id}, {"$set": {"completed": new_state}})
                return {"status": "success", "id": task_id, "completed": new_state}
        except Exception as e:
            print(f"MongoDB toggle task error: {e}")
    return {"status": "success", "id": task_id}

@router.delete("/{task_id}", response_model=dict)
async def delete_task(task_id: int):
    database = get_database()
    if database is not None:
        try:
            await database.tasks.delete_one({"id": task_id})
        except Exception as e:
            print(f"MongoDB delete task error: {e}")
    return {"status": "success", "id": task_id}
