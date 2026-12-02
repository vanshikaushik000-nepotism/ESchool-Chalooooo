from fastapi import APIRouter, Header, Query, HTTPException
from typing import Optional
from app.schemas import UserProfile
from app.database import get_database
from app.local_store import get_local_user, update_local_user_profile

router = APIRouter(prefix="/api/user", tags=["user"])

@router.get("", response_model=UserProfile)
async def get_user_profile(
    email: Optional[str] = Query(None),
    x_user_email: Optional[str] = Header(None)
):
    target_email = (email or x_user_email or "").strip().lower()
    if not target_email:
        raise HTTPException(status_code=400, detail="User email is required")

    database = get_database()
    if database is not None:
        try:
            user = await database.users.find_one({"email": target_email}, {"_id": 0})
            if user:
                return UserProfile(**{k: user.get(k, "") for k in UserProfile.model_fields.keys()})
        except Exception as e:
            print(f"MongoDB get user profile error: {e}")

    # Check local store
    local_u = get_local_user(target_email)
    if local_u:
        return UserProfile(**{k: local_u.get(k, "") for k in UserProfile.model_fields.keys()})

    raise HTTPException(status_code=404, detail="Student profile not found")

@router.put("", response_model=UserProfile)
async def update_user_profile(user: UserProfile):
    updated_data = user.model_dump()
    
    # Save to local store
    update_local_user_profile(updated_data)

    database = get_database()
    if database is not None:
        try:
            query = {}
            if user.email:
                query["email"] = user.email.strip().lower()
            else:
                query["id"] = user.id

            await database.users.update_one(
                query,
                {"$set": updated_data},
                upsert=True
            )
        except Exception as e:
            print(f"MongoDB update user profile error: {e}")
            
    return updated_data
