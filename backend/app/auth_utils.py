import hashlib
import secrets
import base64
import time

def hash_password(password: str) -> str:
    """Hash password with PBKDF2-HMAC-SHA256 and a random 16-byte salt."""
    salt = secrets.token_hex(16)
    pw_hash = hashlib.pbkdf2_hmac(
        'sha256',
        password.encode('utf-8'),
        salt.encode('utf-8'),
        100000
    ).hex()
    return f"{salt}:{pw_hash}"

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify plain password against stored salt:hash string."""
    if not hashed_password or ":" not in hashed_password:
        return False
    try:
        salt, expected_hash = hashed_password.split(":", 1)
        test_hash = hashlib.pbkdf2_hmac(
            'sha256',
            plain_password.encode('utf-8'),
            salt.encode('utf-8'),
            100000
        ).hex()
        return secrets.compare_digest(test_hash, expected_hash)
    except Exception:
        return False

def generate_token(email: str) -> str:
    """Generate a lightweight token for API requests."""
    timestamp = str(int(time.time()))
    entropy = secrets.token_hex(8)
    raw = f"{email}|{timestamp}|{entropy}"
    return base64.urlsafe_b64encode(raw.encode('utf-8')).decode('utf-8')

def extract_email_from_token(token: str) -> str:
    """Extract user email from token safely."""
    try:
        raw = base64.urlsafe_b64decode(token.encode('utf-8')).decode('utf-8')
        parts = raw.split("|")
        return parts[0]
    except Exception:
        return ""

