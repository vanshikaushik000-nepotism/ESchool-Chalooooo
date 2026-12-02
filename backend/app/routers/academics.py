from fastapi import APIRouter, Header, Query
from typing import List, Optional
import time
from app.schemas import CourseItem, TimetableItem
from app.database import get_database
from app.local_store import get_local_courses, save_local_courses, get_local_timetable, save_local_timetable

router = APIRouter(prefix="/api/academics", tags=["academics"])

# ---- COURSES ----
@router.get("/courses", response_model=List[CourseItem])
async def get_courses(
    user_email: Optional[str] = Query(None),
    x_user_email: Optional[str] = Header(None)
):
    target_email = (user_email or x_user_email or "").strip().lower()
    if not target_email:
        return []

    database = get_database()
    if database is not None:
        try:
            cursor = database.courses.find({"user_email": target_email}, {"_id": 0})
            courses = await cursor.to_list(length=100)
            return courses
        except Exception as e:
            print(f"MongoDB get_courses error: {e}")

    return get_local_courses(target_email)

@router.post("/courses", response_model=CourseItem)
async def create_course(
    course: CourseItem,
    x_user_email: Optional[str] = Header(None)
):
    effective_email = (course.user_email or x_user_email or "").strip().lower()
    new_course = course.model_dump()
    new_course["id"] = int(time.time() * 1000)
    new_course["user_email"] = effective_email

    if effective_email:
        curr = get_local_courses(effective_email)
        curr.append(new_course)
        save_local_courses(effective_email, curr)

    database = get_database()
    if database is not None:
        try:
            await database.courses.insert_one(dict(new_course))
        except Exception as e:
            print(f"MongoDB insert course error: {e}")

    return new_course

@router.delete("/courses/{course_id}", response_model=dict)
async def delete_course(
    course_id: int,
    x_user_email: Optional[str] = Header(None)
):
    effective_email = (x_user_email or "").strip().lower()
    if effective_email:
        curr = get_local_courses(effective_email)
        curr = [c for c in curr if c.get("id") != course_id]
        save_local_courses(effective_email, curr)

    database = get_database()
    if database is not None:
        try:
            await database.courses.delete_one({"id": course_id})
        except Exception as e:
            print(f"MongoDB delete course error: {e}")

    return {"status": "success", "id": course_id}

# ---- TIMETABLE ----
@router.get("/timetable", response_model=List[TimetableItem])
async def get_timetable(
    user_email: Optional[str] = Query(None),
    x_user_email: Optional[str] = Header(None)
):
    target_email = (user_email or x_user_email or "").strip().lower()
    if not target_email:
        return []

    database = get_database()
    if database is not None:
        try:
            cursor = database.timetable.find({"user_email": target_email}, {"_id": 0})
            items = await cursor.to_list(length=200)
            return items
        except Exception as e:
            print(f"MongoDB get_timetable error: {e}")

    return get_local_timetable(target_email)

@router.post("/timetable", response_model=TimetableItem)
async def create_timetable_item(
    item: TimetableItem,
    x_user_email: Optional[str] = Header(None)
):
    effective_email = (item.user_email or x_user_email or "").strip().lower()
    new_item = item.model_dump()
    new_item["id"] = int(time.time() * 1000)
    new_item["user_email"] = effective_email

    if effective_email:
        curr = get_local_timetable(effective_email)
        curr.append(new_item)
        save_local_timetable(effective_email, curr)

    database = get_database()
    if database is not None:
        try:
            await database.timetable.insert_one(dict(new_item))
        except Exception as e:
            print(f"MongoDB insert timetable error: {e}")

    return new_item

@router.delete("/timetable/{item_id}", response_model=dict)
async def delete_timetable_item(
    item_id: int,
    x_user_email: Optional[str] = Header(None)
):
    effective_email = (x_user_email or "").strip().lower()
    if effective_email:
        curr = get_local_timetable(effective_email)
        curr = [i for i in curr if i.get("id") != item_id]
        save_local_timetable(effective_email, curr)

    database = get_database()
    if database is not None:
        try:
            await database.timetable.delete_one({"id": item_id})
        except Exception as e:
            print(f"MongoDB delete timetable error: {e}")

    return {"status": "success", "id": item_id}

