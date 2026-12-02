from pydantic import BaseModel, Field
from typing import Optional, List

class TaskItem(BaseModel):
    id: int
    title: str
    subject: str
    dueDate: str
    priority: str
    completed: bool = False
    category: str
    user_email: Optional[str] = None

class TaskCreate(BaseModel):
    title: str
    subject: str
    dueDate: str
    priority: str
    category: str
    user_email: Optional[str] = None

class NotificationItem(BaseModel):
    id: int
    title: str
    time: str
    type: str
    priority: str
    unread: bool = True
    message: str
    user_email: Optional[str] = None

class CourseItem(BaseModel):
    id: int
    code: str
    subject: str
    grade: str
    letter: str
    progress: int = 100
    teacher: Optional[str] = ""
    credits: Optional[int] = 3
    user_email: Optional[str] = None

class TimetableItem(BaseModel):
    id: int
    day: str
    time: str
    subject: str
    code: Optional[str] = ""
    room: Optional[str] = ""
    instructor: Optional[str] = ""
    status: Optional[str] = "Upcoming"
    user_email: Optional[str] = None

class UserProfile(BaseModel):
    name: str = ""
    id: str = ""
    grade: str = ""
    stream: str = ""
    rank: str = "Active Student"
    gpa: str = ""
    avatar: str = ""
    email: str = ""
    attendance: str = "100%"
    phone: Optional[str] = ""
    guardianName: Optional[str] = ""
    guardianPhone: Optional[str] = ""
    weeklyFocusHours: Optional[str] = "0.0"
    subscriptionPlan: Optional[str] = "free"
    billingCycle: Optional[str] = "monthly"

class UserRegister(BaseModel):
    name: str
    email: str
    password: str
    grade: str
    stream: str
    id: Optional[str] = None
    gpa: Optional[str] = ""

class UserLogin(BaseModel):
    email: str
    password: str

class AuthResponse(BaseModel):
    user: UserProfile
    token: str
    message: str
