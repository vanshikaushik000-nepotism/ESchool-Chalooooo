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

class TaskCreate(BaseModel):
    title: str
    subject: str
    dueDate: str
    priority: str
    category: str

class NotificationItem(BaseModel):
    id: int
    title: str
    time: str
    type: str
    priority: str
    unread: bool = True
    message: str

class UserProfile(BaseModel):
    name: str = "Alex Rivera"
    id: str = "STU-2026-8942"
    grade: str = "Grade 11-A"
    stream: str = "Advanced Science & Tech"
    rank: str = "#3 in Class"
    gpa: str = "3.92"
    avatar: str = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    email: str = "alex.rivera@eschool.edu"
    attendance: str = "96.8%"
