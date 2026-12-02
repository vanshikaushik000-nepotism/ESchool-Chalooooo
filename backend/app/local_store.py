import json
import os
from pathlib import Path
from typing import Dict, Any, List, Optional

STORE_PATH = Path(__file__).resolve().parent / "local_store.json"

def load_data() -> Dict[str, Any]:
    if not STORE_PATH.exists():
        initial = {
            "users": {},
            "tasks": {},
            "notifications": {},
            "courses": {},
            "timetable": {}
        }
        save_data(initial)
        return initial
    try:
        with open(STORE_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
            if "courses" not in data:
                data["courses"] = {}
            if "timetable" not in data:
                data["timetable"] = {}
            return data
    except Exception:
        return {"users": {}, "tasks": {}, "notifications": {}, "courses": {}, "timetable": {}}

def save_data(data: Dict[str, Any]):
    try:
        with open(STORE_PATH, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2)
    except Exception as e:
        print(f"Error saving local store: {e}")

def get_local_user(identifier: str) -> Optional[Dict[str, Any]]:
    clean_id = (identifier or "").strip().lower()
    data = load_data()
    users = data.get("users", {})
    if clean_id in users:
        return users[clean_id]
    for u in users.values():
        if (u.get("id") or "").strip().lower() == clean_id:
            return u
    return None

def save_local_user(user_doc: Dict[str, Any]):
    email = (user_doc.get("email") or "").strip().lower()
    if not email:
        return
    data = load_data()
    if "users" not in data:
        data["users"] = {}
    data["users"][email] = user_doc
    save_data(data)

def update_local_user_profile(user_dict: Dict[str, Any]) -> Dict[str, Any]:
    email = (user_dict.get("email") or "").strip().lower()
    user_id = (user_dict.get("id") or "").strip().lower()
    data = load_data()
    users = data.get("users", {})

    target_key = None
    if email in users:
        target_key = email
    else:
        for k, u in users.items():
            if (u.get("id") or "").strip().lower() == user_id:
                target_key = k
                break

    if target_key:
        users[target_key].update(user_dict)
        save_data(data)
        return users[target_key]
    else:
        users[email] = user_dict
        save_data(data)
        return user_dict

def get_local_tasks(user_email: str) -> List[Dict[str, Any]]:
    clean = (user_email or "").strip().lower()
    data = load_data()
    return data.get("tasks", {}).get(clean, [])

def save_local_tasks(user_email: str, tasks: List[Dict[str, Any]]):
    clean = (user_email or "").strip().lower()
    if not clean:
        return
    data = load_data()
    if "tasks" not in data:
        data["tasks"] = {}
    data["tasks"][clean] = tasks
    save_data(data)

def get_local_courses(user_email: str) -> List[Dict[str, Any]]:
    clean = (user_email or "").strip().lower()
    data = load_data()
    return data.get("courses", {}).get(clean, [])

def save_local_courses(user_email: str, courses: List[Dict[str, Any]]):
    clean = (user_email or "").strip().lower()
    if not clean:
        return
    data = load_data()
    if "courses" not in data:
        data["courses"] = {}
    data["courses"][clean] = courses
    save_data(data)

def get_local_timetable(user_email: str) -> List[Dict[str, Any]]:
    clean = (user_email or "").strip().lower()
    data = load_data()
    return data.get("timetable", {}).get(clean, [])

def save_local_timetable(user_email: str, timetable: List[Dict[str, Any]]):
    clean = (user_email or "").strip().lower()
    if not clean:
        return
    data = load_data()
    if "timetable" not in data:
        data["timetable"] = {}
    data["timetable"][clean] = timetable
    save_data(data)
