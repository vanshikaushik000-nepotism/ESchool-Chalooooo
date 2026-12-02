from fastapi import APIRouter, HTTPException, Header, Query
from typing import List, Optional
import time
from app.schemas import TaskItem, TaskCreate
from app.database import get_database
from app.local_store import get_local_tasks, save_local_tasks

router = APIRouter(prefix="/api/tasks", tags=["tasks"])

@router.get("", response_model=List[TaskItem])
async def get_tasks(
    user_email: Optional[str] = Query(None),
    x_user_email: Optional[str] = Header(None)
):
    target_email = (user_email or x_user_email or "").strip().lower()
    database = get_database()
    
    if database is not None and target_email:
        try:
            tasks_cursor = database.tasks.find({"user_email": target_email}, {"_id": 0})
            tasks = await tasks_cursor.to_list(length=200)
            return tasks
        except Exception as e:
            print(f"MongoDB get_tasks error: {e}")

    # Fallback to local store
    if target_email:
        return get_local_tasks(target_email)

    return []

@router.post("", response_model=TaskItem)
async def create_task(
    task: TaskCreate,
    x_user_email: Optional[str] = Header(None)
):
    effective_email = (task.user_email or x_user_email or "").strip().lower()
    new_task = {
        "id": int(time.time() * 1000),
        "title": task.title,
        "subject": task.subject,
        "dueDate": task.dueDate,
        "priority": task.priority,
        "completed": False,
        "category": task.category,
        "user_email": effective_email or None
    }

    if effective_email:
        curr_tasks = get_local_tasks(effective_email)
        curr_tasks.insert(0, new_task)
        save_local_tasks(effective_email, curr_tasks)

    database = get_database()
    if database is not None:
        try:
            await database.tasks.insert_one(dict(new_task))
        except Exception as e:
            print(f"MongoDB insert task error: {e}")

    return new_task

@router.patch("/{task_id}/toggle", response_model=dict)
async def toggle_task(
    task_id: int,
    x_user_email: Optional[str] = Header(None)
):
    effective_email = (x_user_email or "").strip().lower()
    new_state = False

    if effective_email:
        curr_tasks = get_local_tasks(effective_email)
        for t in curr_tasks:
            if t.get("id") == task_id:
                t["completed"] = not t.get("completed", False)
                new_state = t["completed"]
                break
        save_local_tasks(effective_email, curr_tasks)

    database = get_database()
    if database is not None:
        try:
            task = await database.tasks.find_one({"id": task_id})
            if task:
                new_state = not task.get("completed", False)
                await database.tasks.update_one({"id": task_id}, {"$set": {"completed": new_state}})
        except Exception as e:
            print(f"MongoDB toggle task error: {e}")

    return {"status": "success", "id": task_id, "completed": new_state}

@router.delete("/{task_id}", response_model=dict)
async def delete_task(
    task_id: int,
    x_user_email: Optional[str] = Header(None)
):
    effective_email = (x_user_email or "").strip().lower()
    if effective_email:
        curr_tasks = get_local_tasks(effective_email)
        curr_tasks = [t for t in curr_tasks if t.get("id") != task_id]
        save_local_tasks(effective_email, curr_tasks)

    database = get_database()
    if database is not None:
        try:
            await database.tasks.delete_one({"id": task_id})
        except Exception as e:
            print(f"MongoDB delete task error: {e}")

    return {"status": "success", "id": task_id}
