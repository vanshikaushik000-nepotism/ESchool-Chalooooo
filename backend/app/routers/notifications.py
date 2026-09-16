from fastapi import APIRouter
from typing import List
from app.schemas import NotificationItem
from app.database import get_database

router = APIRouter(prefix="/api/notifications", tags=["notifications"])

INITIAL_NOTIFICATIONS = [
    {"id": 1, "title": "Calculus III Midterm Schedule Released", "time": "10 mins ago", "type": "Exams", "priority": "High", "unread": True, "message": "Your Calculus III Midterm examination is scheduled for March 15 at 09:00 AM in Room 302."},
    {"id": 2, "title": "Physics Lab Report #4 Submission Due", "time": "1 hour ago", "type": "Assignments", "priority": "Urgent", "unread": True, "message": "Don't forget to submit your lab report on Electromagnetic Induction before 11:59 PM today."},
    {"id": 3, "title": "AI Study Assistant Recommendation", "time": "3 hours ago", "type": "System", "priority": "Normal", "unread": True, "message": "New practice flashcards generated for Organic Chemistry based on your last quiz results."},
    {"id": 4, "title": "Weekly Performance Report Ready", "time": "Yesterday", "type": "System", "priority": "Normal", "unread": True, "message": "Great job! Your study consistency score increased by +14% this week."},
    {"id": 5, "title": "Robotics Club Meeting Location Changed", "time": "2 days ago", "type": "Events", "priority": "Normal", "unread": False, "message": "Today's robotics club workshop moved to Innovation Lab B."},
]

@router.get("", response_model=List[NotificationItem])
async def get_notifications():
    database = get_database()
    if database is None:
        return INITIAL_NOTIFICATIONS
    try:
        cursor = database.notifications.find({}, {"_id": 0})
        notifications = await cursor.to_list(length=100)
        if not notifications:
            await database.notifications.insert_many([dict(n) for n in INITIAL_NOTIFICATIONS])
            return INITIAL_NOTIFICATIONS
        return notifications
    except Exception:
        return INITIAL_NOTIFICATIONS

@router.patch("/read-all", response_model=dict)
async def mark_all_read():
    database = get_database()
    if database is not None:
        try:
            await database.notifications.update_many({}, {"$set": {"unread": False}})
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
