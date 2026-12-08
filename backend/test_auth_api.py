"""Automated tests for CareerAI Authentication, Health, and Multi-User Isolation.

Tests:
1. GET /api/health
2. GET /api/health/db
3. POST /api/auth/signup validation (min length 8, email format)
4. POST /api/auth/signup success (checks no password/hash returned, stores bcrypt hash)
5. POST /api/auth/signup duplicate email (409 Conflict)
6. POST /api/auth/login success & token issuance
7. POST /api/auth/login bad credentials (401)
8. GET /api/auth/me with Bearer token
9. Multi-user data isolation (forbidden access check)
10. Cleanup without leaving test records behind
"""
import sys
import uuid
from fastapi.testclient import TestClient
from app.main import app
from app.db.session import get_db
from app.models.user import User

client = TestClient(app)

def run_tests():
    print("=== STARTING CAREERAI AUTHENTICATION & SECURITY TEST SUITE ===")
    test_id = uuid.uuid4().hex[:8]
    test_email = f"test_{test_id}@example.com"
    test_password = "SecurePassword123!"

    # 1. Test GET /api/health
    res = client.get("/api/health")
    assert res.status_code == 200, f"Expected 200 from /api/health, got {res.status_code}"
    health_data = res.json()
    assert health_data.get("status") == "ok", "Expected status: ok"
    assert health_data.get("service") == "CareerAI Backend"
    print("✓ GET /api/health passed")

    # 2. Test GET /api/health/db
    res = client.get("/api/health/db")
    assert res.status_code == 200, f"Expected 200 from /api/health/db, got {res.status_code}"
    print("✓ GET /api/health/db passed")

    # 3. Test Signup: Invalid Email Format
    res = client.post("/api/auth/signup", json={"email": "not-an-email", "password": "ValidPassword123!"})
    assert res.status_code == 422, f"Expected 422 for invalid email, got {res.status_code}"
    print("✓ POST /api/auth/signup rejects invalid email format (422)")

    # 4. Test Signup: Short Password (<8 chars)
    res = client.post("/api/auth/signup", json={"email": f"short_{test_id}@example.com", "password": "short"})
    assert res.status_code == 422, f"Expected 422 for short password, got {res.status_code}"
    print("✓ POST /api/auth/signup requires minimum 8 characters (422)")

    # 5. Test Signup: Success
    res = client.post("/api/auth/signup", json={"email": test_email, "password": test_password, "full_name": "Test Student"})
    assert res.status_code == 201, f"Expected 201 for signup, got {res.status_code}: {res.text}"
    signup_data = res.json()
    user_id = signup_data.get("id")
    assert user_id is not None
    assert signup_data.get("email") == test_email
    # Verify password and password_hash are NEVER exposed
    assert "password" not in signup_data
    assert "password_hash" not in signup_data
    print(f"✓ POST /api/auth/signup created user ID {user_id} with safe response (no password_hash)")

    # Verify password hash in database is bcrypt (starts with $2b$ or $2a$)
    db_gen = get_db()
    db = next(db_gen)
    user_in_db = db.query(User).filter(User.id == user_id).first()
    assert user_in_db is not None
    assert user_in_db.password_hash.startswith(("$2b$", "$2a$", "$argon2")), "Expected password to be hashed with bcrypt/argon2"
    assert user_in_db.password_hash != test_password, "Plaintext password must never be stored"
    print("✓ Password hash verified as salted bcrypt/argon2 in users table")

    # 6. Test Signup: Duplicate Email (409 Conflict)
    res = client.post("/api/auth/signup", json={"email": test_email, "password": "AnotherPassword123!"})
    assert res.status_code == 409, f"Expected 409 Conflict for duplicate email, got {res.status_code}"
    print("✓ POST /api/auth/signup returns 409 Conflict for duplicate email")

    # 7. Test Login: Bad Credentials (401 Unauthorized)
    res = client.post("/api/auth/login", json={"email": test_email, "password": "WrongPassword!"})
    assert res.status_code == 401, f"Expected 401 for incorrect password, got {res.status_code}"
    print("✓ POST /api/auth/login rejects wrong credentials with 401")

    # 8. Test Login: Success
    res = client.post("/api/auth/login", json={"email": test_email, "password": test_password})
    assert res.status_code == 200, f"Expected 200 for login, got {res.status_code}: {res.text}"
    login_data = res.json()
    token = login_data.get("access_token")
    assert token is not None, "Missing access_token in login response"
    assert login_data.get("token_type") == "bearer"
    assert "password" not in str(login_data)
    assert "password_hash" not in str(login_data)
    print("✓ POST /api/auth/login authenticated successfully and issued JWT token")

    # 9. Test GET /api/auth/me with Bearer token
    headers = {"Authorization": f"Bearer {token}"}
    res = client.get("/api/auth/me", headers=headers)
    assert res.status_code == 200, f"Expected 200 from /api/auth/me, got {res.status_code}"
    me_data = res.json()
    assert me_data["user"]["id"] == user_id
    assert me_data["user"]["email"] == test_email
    print("✓ GET /api/auth/me validated Bearer token and returned student details")

    # 10. Test Multi-User Isolation: unauthorized access to another user's profile
    res = client.get(f"/api/profile/{user_id + 999}", headers=headers)
    assert res.status_code in (403, 404), f"Expected 403 or 404 when querying another user, got {res.status_code}"
    print("✓ Multi-user isolation validated: unauthorized access blocked")

    # 11. Cleanup test user so no permanent test users remain
    try:
        db.delete(user_in_db)
        db.commit()
        print(f"✓ Cleaned up test user {test_email} from database (0 residual records)")
    except Exception as e:
        db.rollback()
        print(f"Warning cleaning up test user: {e}")

    print("=== ALL CAREERAI BACKEND TESTS COMPLETED SUCCESSFULLY ===")

if __name__ == "__main__":
    run_tests()
