from fastapi import APIRouter
from app.schemas import UserProfile
from app.database import get_database

router = APIRouter(prefix="/api/user", tags=["user"])

DEFAULT_USER = {
    "name": "Alex Rivera",
    "id": "STU-2026-8942",
    "grade": "Grade 11-A",
    "stream": "Advanced Science & Tech",
    "rank": "#3 in Class",
    "gpa": "3.92",
    "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    "email": "alex.rivera@eschool.edu",
    "attendance": "96.8%"
}

@router.get("", response_model=UserProfile)
async def get_user_profile():
    database = get_database()
    if database is None:
        return DEFAULT_USER
    try:
        user = await database.users.find_one({"id": DEFAULT_USER["id"]}, {"_id": 0})
        if not user:
            await database.users.insert_one(dict(DEFAULT_USER))
            return DEFAULT_USER
        return user
    except Exception:
        return DEFAULT_USER

@router.put("", response_model=UserProfile)
async def update_user_profile(user: UserProfile):
    database = get_database()
    updated_data = user.model_dump()
    if database is not None:
        try:
            await database.users.update_one(
                {"id": user.id},
                {"$set": updated_data},
                upsert=True
            )
        except Exception as e:
            print(f"MongoDB update user profile error: {e}")
    return updated_data
