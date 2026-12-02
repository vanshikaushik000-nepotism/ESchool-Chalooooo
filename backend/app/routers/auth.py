import time
import random
from fastapi import APIRouter, HTTPException, Header
from typing import Optional
from app.schemas import UserRegister, UserLogin, AuthResponse, UserProfile
from app.database import get_database
from app.auth_utils import hash_password, verify_password, generate_token, extract_email_from_token
from app.local_store import get_local_user, save_local_user

router = APIRouter(prefix="/api/auth", tags=["auth"])

def make_user_profile(user_dict: dict) -> UserProfile:
    return UserProfile(
        name=user_dict.get("name", ""),
        id=user_dict.get("id", ""),
        grade=user_dict.get("grade", ""),
        stream=user_dict.get("stream", ""),
        rank=user_dict.get("rank", "Active Student"),
        gpa=str(user_dict.get("gpa", "4.00")),
        avatar=user_dict.get("avatar") or f"https://api.dicebear.com/7.x/initials/svg?seed={user_dict.get('name', 'Student')}&backgroundColor=bdf532,7b5cff,49fbeb",
        email=user_dict.get("email", ""),
        attendance=str(user_dict.get("attendance", "100%"))
    )

@router.post("/register", response_model=AuthResponse)
async def register(req: UserRegister):
    email = req.email.strip().lower()
    if not email or "@" not in email:
        raise HTTPException(status_code=400, detail="Please enter a valid school email address.")
    if len(req.password) < 6:
        raise HTTPException(status_code=400, detail="Password must be at least 6 characters long.")
    if not req.name.strip():
        raise HTTPException(status_code=400, detail="Full name is required.")
    if not req.grade:
        raise HTTPException(status_code=400, detail="Please select your Grade / Class.")
    if not req.stream:
        raise HTTPException(status_code=400, detail="Please select your Academic Stream.")

    student_id = req.id or f"STU-{time.strftime('%Y')}-{random.randint(1000, 9999)}"
    avatar_url = f"https://api.dicebear.com/7.x/initials/svg?seed={req.name.strip().replace(' ', '+')}&backgroundColor=bdf532,7b5cff,49fbeb"
    password_hash = hash_password(req.password)

    user_doc = {
        "name": req.name.strip(),
        "id": student_id,
        "grade": req.grade.strip(),
        "stream": req.stream.strip(),
        "rank": f"Rank #{random.randint(1, 5)}",
        "gpa": "3.90",
        "avatar": avatar_url,
        "email": email,
        "attendance": "100%",
        "password_hash": password_hash,
        "created_at": time.time()
    }

    # Save in persistent local store
    save_local_user(user_doc)

    # If MongoDB Atlas is connected, also save in MongoDB
    database = get_database()
    if database is not None:
        try:
            existing = await database.users.find_one({"email": email})
            if existing:
                raise HTTPException(status_code=400, detail="An account with this email already exists. Please log in.")

            await database.users.insert_one(dict(user_doc))

            # Initialize welcome notification specifically for this student
            welcome_notif = [{
                "id": int(time.time() * 1000),
                "title": f"Welcome, {req.name.strip()}!",
                "time": "Just now",
                "type": "System",
                "priority": "High",
                "unread": True,
                "message": f"Your student account is set up for {req.grade} ({req.stream}). Add your tasks to get started.",
                "user_email": email
            }]
            await database.notifications.insert_many(welcome_notif)

        except HTTPException:
            raise
        except Exception as e:
            print(f"MongoDB register warning: {e}")

    token = generate_token(email)
    profile = make_user_profile(user_doc)
    return AuthResponse(
        user=profile,
        token=token,
        message="Account created successfully! Welcome to ESchool Chalooooo."
    )

@router.post("/login", response_model=AuthResponse)
async def login(req: UserLogin):
    identifier = req.email.strip().lower()
    clean_pw = req.password.strip()

    if not identifier:
        raise HTTPException(status_code=400, detail="Email or Student ID is required.")
    if not clean_pw:
        raise HTTPException(status_code=400, detail="Password is required.")

    user = None
    database = get_database()

    # 1. Try fetching from MongoDB Atlas if online
    if database is not None:
        try:
            user = await database.users.find_one({
                "$or": [
                    {"email": identifier},
                    {"id": req.email.strip()}
                ]
            })
        except Exception as e:
            print(f"MongoDB login query error: {e}")

    # 2. Try fetching from local file store if not in MongoDB
    if not user:
        user = get_local_user(identifier)

    # 3. If account not found
    if not user:
        raise HTTPException(
            status_code=401, 
            detail="No student account found with this email or ID. Please click 'Create Account' to sign up first."
        )

    # Verify password against student's actual password
    pw_hash = user.get("password_hash", "")
    is_valid = False

    if pw_hash and verify_password(clean_pw, pw_hash):
        is_valid = True

    if not is_valid:
        raise HTTPException(status_code=401, detail="Incorrect password. Please verify your password and try again.")

    token = generate_token(user["email"])
    profile = make_user_profile(user)
    return AuthResponse(
        user=profile,
        token=token,
        message=f"Welcome back, {profile.name}!"
    )

@router.get("/me", response_model=UserProfile)
async def get_current_user(
    authorization: Optional[str] = Header(None),
    x_user_email: Optional[str] = Header(None)
):
    email = None
    if x_user_email:
        email = x_user_email.strip().lower()
    elif authorization and authorization.startswith("Bearer "):
        token = authorization.split("Bearer ", 1)[1].strip()
        email = extract_email_from_token(token)

    if not email:
        raise HTTPException(status_code=401, detail="Not authenticated")

    database = get_database()
    if database is not None:
        try:
            user = await database.users.find_one({"email": email}, {"_id": 0})
            if user:
                return make_user_profile(user)
        except Exception:
            pass

    local_u = get_local_user(email)
    if local_u:
        return make_user_profile(local_u)

    raise HTTPException(status_code=404, detail="Student account not found")
