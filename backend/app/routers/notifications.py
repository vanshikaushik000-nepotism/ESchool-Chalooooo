from fastapi import APIRouter, Header, Query
from typing import List, Optional
import time
from app.schemas import NotificationItem
from app.database import get_database

router = APIRouter(prefix="/api/notifications", tags=["notifications"])

@router.get("", response_model=List[NotificationItem])
async def get_notifications(
    user_email: Optional[str] = Query(None),
    x_user_email: Optional[str] = Header(None)
):
    target_email = (user_email or x_user_email or "").strip().lower()
    if not target_email:
        return []

    database = get_database()
    if database is not None:
        try:
            cursor = database.notifications.find({"user_email": target_email}, {"_id": 0})
            notifs = await cursor.to_list(length=100)
            return notifs
        except Exception as e:
            print(f"MongoDB get_notifications error: {e}")

    # Default starter welcome notification for student
    return [{
        "id": 1,
        "title": "Welcome to ESchool Chalooooo!",
        "time": "Today",
        "type": "System",
        "priority": "High",
        "unread": True,
        "message": "Your personal student performance dashboard is active. You can now track your classes, manage assignments, and prepare for tests.",
        "user_email": target_email
    }]

@router.patch("/read-all", response_model=dict)
async def mark_all_read(
    user_email: Optional[str] = Query(None),
    x_user_email: Optional[str] = Header(None)
):
    target_email = (user_email or x_user_email or "").strip().lower()
    database = get_database()
    if database is not None and target_email:
        try:
            await database.notifications.update_many({"user_email": target_email}, {"$set": {"unread": False}})
        except Exception as e:
            print(f"MongoDB mark_all_read error: {e}")
    return {"status": "success"}

@router.patch("/{notification_id}/toggle", response_model=dict)
async def toggle_notification(notification_id: int):
    database = get_database()
    if database is not None:
        try:
            n = await database.notifications.find_one({"id": notification_id})
            if n:
                new_unread = not n.get("unread", False)
                await database.notifications.update_one({"id": notification_id}, {"$set": {"unread": new_unread}})
                return {"status": "success", "id": notification_id, "unread": new_unread}
        except Exception as e:
            print(f"MongoDB toggle_notification error: {e}")
    return {"status": "success", "id": notification_id}
