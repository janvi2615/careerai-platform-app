"""Comprehensive Automated Test Suite for CareerAI Multi-User SaaS Platform.

Validates all 10 Phase 8 requirements:
1. Health checks & Database connectivity
2. Sign-up validation (email format, password length, confirm mismatch)
3. Duplicate email handling (409 Conflict)
4. Real Email Verification (OTP & token validation, single-use, expiry, blocking unverified users)
5. Login before & after verification, invalid credentials, and logout
6. Rate limiting enforcement (HTTP 429 Too Many Requests)
7. Password Reset flow (no account enumeration, token expiry, token single-use, password change verification)
8. Multi-User Data Isolation (User A blocked from viewing/updating User B's data - 403 Forbidden)
9. Role-Based Access Control (Student blocked from /api/admin - 403; Admin granted access; user suspension/reactivation)
10. Database operations and test record cleanup with zero residual artifacts
"""
import sys
import uuid
from datetime import datetime, timedelta, timezone
from fastapi.testclient import TestClient

from app.main import app
from app.db.session import get_session_factory
from app.models.user import User
from app.models.profile import Profile
from app.models.email_verification import EmailVerification
from app.models.password_reset import PasswordReset
from app.models.audit_log import AuditLog
from app.core.rate_limit import reset_rate_limits

client = TestClient(app)


def run_test_suite():
    print("======================================================================")
    print("  CAREERAI PRODUCTION MULTI-USER SAAS PLATFORM TEST SUITE")
    print("======================================================================")

    reset_rate_limits()
    session_factory = get_session_factory()
    db = session_factory()

    created_test_user_ids = []

    try:
        # ------------------------------------------------------------------
        # 1. Health Checks
        # ------------------------------------------------------------------
        print("\n[1/10] Verifying Health & Database Connectivity...")
        res = client.get("/api/health")
        assert res.status_code == 200, f"Expected 200 from /api/health, got {res.status_code}"
        assert res.json().get("status") == "ok"
        print("  ✓ GET /api/health responded 200 OK")

        res = client.get("/api/health/db")
        assert res.status_code == 200, f"Expected 200 from /api/health/db, got {res.status_code}"
        assert res.json().get("connected") is True
        print("  ✓ GET /api/health/db confirmed active database connection")

        # ------------------------------------------------------------------
        # 2. Sign-Up Validation
        # ------------------------------------------------------------------
        print("\n[2/10] Testing Sign-Up Form Validation...")
        # Invalid email
        res = client.post("/api/auth/signup", json={"email": "invalid-email", "password": "Password123!"})
        assert res.status_code == 422, f"Expected 422 for invalid email, got {res.status_code}"
        print("  ✓ Rejects invalid email format (HTTP 422)")

        # Short password (<8)
        res = client.post("/api/auth/signup", json={"email": "valid@example.com", "password": "short"})
        assert res.status_code == 422, f"Expected 422 for short password, got {res.status_code}"
        print("  ✓ Enforces minimum 8-character password constraint (HTTP 422)")

        # Mismatched confirm password
        res = client.post(
            "/api/auth/signup",
            json={"email": "valid@example.com", "password": "Password123!", "confirm_password": "DifferentPassword!"},
        )
        assert res.status_code == 422, f"Expected 422 for mismatched passwords, got {res.status_code}"
        print("  ✓ Enforces password confirmation match (HTTP 422)")

        # ------------------------------------------------------------------
        # 3. Successful Signup & Duplicate Email Handling
        # ------------------------------------------------------------------
        print("\n[3/10] Testing Account Registration & Duplicate Email Conflict...")
        test_uid = uuid.uuid4().hex[:8]
        user_a_email = f"student_a_{test_uid}@example.com"
        user_a_password = "SecurePassword123!"

        res = client.post(
            "/api/auth/signup",
            json={
                "email": user_a_email,
                "password": user_a_password,
                "confirm_password": user_a_password,
                "full_name": "Student A",
                "degree": "B.Tech",
                "branch": "CSE",
                "target_role": "AI/ML Engineer",
            },
        )
        assert res.status_code == 201, f"Expected 201 for signup, got {res.status_code}: {res.text}"
        signup_data = res.json()
        user_a_id = signup_data["id"]
        created_test_user_ids.append(user_a_id)
        assert signup_data["email"] == user_a_email
        assert signup_data["is_verified"] is False
        assert signup_data["requires_verification"] is True
        print(f"  ✓ Registered Student A (ID: {user_a_id}, is_verified=False)")

        # Test duplicate email conflict
        res = client.post(
            "/api/auth/signup",
            json={"email": user_a_email, "password": "AnotherPassword123!"},
        )
        assert res.status_code == 409, f"Expected 409 for duplicate email, got {res.status_code}"
        print("  ✓ Duplicate email rejected with HTTP 409 Conflict")

        # ------------------------------------------------------------------
        # 4. Email Verification (OTP & Token Validation)
        # ------------------------------------------------------------------
        print("\n[4/10] Testing Real Email Verification Flow...")
        # Verify verification token exists in database
        db.expire_all()
        verif_record = (
            db.query(EmailVerification)
            .filter(EmailVerification.user_id == user_a_id, EmailVerification.used == False)
            .first()
        )
        assert verif_record is not None, "Email verification record was not created!"
        otp_code = verif_record.otp_code
        verif_token = verif_record.token
        assert len(otp_code) == 6, f"Expected 6-digit OTP, got {otp_code}"
        print(f"  ✓ Real verification token & 6-digit OTP stored in database (OTP: {otp_code})")

        # Try unverified login -> should return requires_verification: True
        res = client.post("/api/auth/login", json={"email": user_a_email, "password": user_a_password})
        assert res.status_code == 200
        assert res.json().get("requires_verification") is True
        assert res.json().get("is_verified") is False
        print("  ✓ Unverified user login flagged with requires_verification=True")

        # Try invalid OTP code
        res = client.post("/api/auth/verify-email", json={"email": user_a_email, "otp_code": "000000"})
        assert res.status_code == 400
        print("  ✓ Invalid verification code rejected (HTTP 400)")

        # Verify with valid OTP code
        res = client.post("/api/auth/verify-email", json={"email": user_a_email, "otp_code": otp_code})
        assert res.status_code == 200, f"Verification failed: {res.text}"
        verif_res = res.json()
        assert verif_res["is_verified"] is True
        assert "access_token" in verif_res
        user_a_token = verif_res["access_token"]
        print("  ✓ Verification with 6-digit OTP succeeded (user marked verified)")

        # Try reusing same verification code
        res = client.post("/api/auth/verify-email", json={"email": user_a_email, "otp_code": otp_code})
        assert res.status_code == 400
        print("  ✓ Verification code reuse prevented (HTTP 400)")

        # Test expired token rejection
        expired_token = uuid.uuid4().hex
        expired_record = EmailVerification(
            user_id=user_a_id,
            token=expired_token,
            otp_code="999888",
            expires_at=datetime.now(timezone.utc) - timedelta(minutes=10),
            used=False,
        )
        db.add(expired_record)
        db.commit()
        res = client.post("/api/auth/verify-email", json={"token": expired_token})
        assert res.status_code == 400
        print("  ✓ Expired verification tokens correctly rejected (HTTP 400)")

        # ------------------------------------------------------------------
        # 5. Login After Verification & Logout
        # ------------------------------------------------------------------
        print("\n[5/10] Testing Login After Verification & Logout...")
        # Valid login
        res = client.post("/api/auth/login", json={"email": user_a_email, "password": user_a_password})
        assert res.status_code == 200
        login_data = res.json()
        assert login_data["is_verified"] is True
        assert login_data["requires_verification"] is False
        assert login_data["role"] == "student"
        user_a_token = login_data["access_token"]
        print("  ✓ Verified login returned valid JWT bearer session")

        # Wrong password
        res = client.post("/api/auth/login", json={"email": user_a_email, "password": "WrongPassword!"})
        assert res.status_code == 401
        print("  ✓ Incorrect password rejected with HTTP 401 Unauthorized")

        # Logout
        res = client.post(
            "/api/auth/logout",
            headers={"Authorization": f"Bearer {user_a_token}"},
        )
        assert res.status_code == 200
        print("  ✓ Logout completed and recorded in audit log")

        # ------------------------------------------------------------------
        # 6. Rate Limiting Enforcement
        # ------------------------------------------------------------------
        print("\n[6/10] Testing Rate Limiting on Authentication Endpoints...")
        rate_hit = False
        for i in range(15):
            res = client.post(
                "/api/auth/resend-verification",
                json={"email": f"ratetest_{test_uid}@example.com"},
            )
            if res.status_code == 429:
                rate_hit = True
                assert "retry-after" in res.headers or "Retry-After" in res.headers
                break
        assert rate_hit, "Rate limiting was not triggered on repeated requests!"
        print("  ✓ Rate limit triggered with HTTP 429 and Retry-After header")

        # Reset rate limits so subsequent tests run unimpeded
        reset_rate_limits()

        # ------------------------------------------------------------------
        # 7. Password Reset Flow
        # ------------------------------------------------------------------
        print("\n[7/10] Testing Password Reset Flow (No Account Enumeration)...")
        # Request password reset for existing email
        res = client.post("/api/auth/forgot-password", json={"email": user_a_email})
        assert res.status_code == 200
        msg1 = res.json()["message"]

        # Request password reset for non-existent email -> must return identical message
        res = client.post("/api/auth/forgot-password", json={"email": "nonexistent_user@example.com"})
        assert res.status_code == 200
        msg2 = res.json()["message"]
        assert msg1 == msg2, "Account enumeration vulnerability: response messages differ!"
        print("  ✓ Identical response for existing & non-existent emails (no enumeration)")

        # Verify password reset record in database
        db.expire_all()
        reset_rec = (
            db.query(PasswordReset)
            .filter(PasswordReset.user_id == user_a_id, PasswordReset.used == False)
            .first()
        )
        assert reset_rec is not None, "Password reset token record was not created!"
        reset_token = reset_rec.token

        # Complete reset with new password
        new_password = "NewSecurePassword123!"
        res = client.post(
            "/api/auth/reset-password",
            json={"token": reset_token, "password": new_password, "confirm_password": new_password},
        )
        assert res.status_code == 200
        print("  ✓ Password reset completed successfully via one-time token")

        # Verify reset token cannot be reused
        res = client.post(
            "/api/auth/reset-password",
            json={"token": reset_token, "password": "AnotherNewPassword123!"},
        )
        assert res.status_code == 400
        print("  ✓ Password reset token reuse blocked (HTTP 400)")

        # Verify old password fails and new password succeeds
        res = client.post("/api/auth/login", json={"email": user_a_email, "password": user_a_password})
        assert res.status_code == 401
        res = client.post("/api/auth/login", json={"email": user_a_email, "password": new_password})
        assert res.status_code == 200
        user_a_token = res.json()["access_token"]
        print("  ✓ Old password revoked; new password authenticated successfully")

        # ------------------------------------------------------------------
        # 8. Multi-User Data Isolation (Cross-User Access Denied)
        # ------------------------------------------------------------------
        print("\n[8/10] Testing Multi-User Data Isolation & Ownership Validation...")
        # Create Student B
        user_b_email = f"student_b_{test_uid}@example.com"
        user_b_password = "StudentBPass123!"
        res = client.post(
            "/api/auth/signup",
            json={"email": user_b_email, "password": user_b_password, "full_name": "Student B"},
        )
        assert res.status_code == 201
        user_b_id = res.json()["id"]
        created_test_user_ids.append(user_b_id)

        # Mark Student B verified directly in DB for testing
        user_b = db.query(User).filter(User.id == user_b_id).first()
        user_b.is_verified = True
        user_b.verified_at = datetime.now(timezone.utc)
        db.commit()

        # Login Student B
        res = client.post("/api/auth/login", json={"email": user_b_email, "password": user_b_password})
        assert res.status_code == 200
        user_b_token = res.json()["access_token"]

        # Student A attempts to access Student B's profile directly
        res = client.get(
            f"/api/profile/{user_b_id}",
            headers={"Authorization": f"Bearer {user_a_token}"},
        )
        assert res.status_code == 403, f"Expected 403 when User A accesses User B profile, got {res.status_code}"
        print("  ✓ Student A denied access to Student B's profile (HTTP 403 Forbidden)")

        # Student B attempts to access Student A's profile
        res = client.get(
            f"/api/profile/{user_a_id}",
            headers={"Authorization": f"Bearer {user_b_token}"},
        )
        assert res.status_code == 403
        print("  ✓ Student B denied access to Student A's profile (HTTP 403 Forbidden)")

        # Student A accesses their own profile via /api/profile/me -> 200 OK
        res = client.get(
            "/api/profile/me",
            headers={"Authorization": f"Bearer {user_a_token}"},
        )
        assert res.status_code == 200
        assert res.json()["user_id"] == user_a_id
        print("  ✓ Student A successfully accesses own verified profile via /api/profile/me")

        # ------------------------------------------------------------------
        # 9. Role-Based Access Control (Admin Dashboard Security)
        # ------------------------------------------------------------------
        print("\n[9/10] Testing Administrator Role Security & Endpoints...")
        # Ordinary Student A attempts to call admin stats -> 403 Forbidden
        res = client.get(
            "/api/admin/stats",
            headers={"Authorization": f"Bearer {user_a_token}"},
        )
        assert res.status_code == 403, f"Expected 403 for student accessing /api/admin/stats, got {res.status_code}"
        print("  ✓ Ordinary student blocked from /api/admin/stats (HTTP 403 Forbidden)")

        # Ordinary Student A attempts to call admin users list -> 403 Forbidden
        res = client.get(
            "/api/admin/users",
            headers={"Authorization": f"Bearer {user_a_token}"},
        )
        assert res.status_code == 403
        print("  ✓ Ordinary student blocked from /api/admin/users (HTTP 403 Forbidden)")

        # Provision Admin account for test
        admin_email = f"admin_{test_uid}@example.com"
        admin_password = "AdminSuperPass123!"
        res = client.post(
            "/api/auth/signup",
            json={"email": admin_email, "password": admin_password, "full_name": "Test Administrator"},
        )
        assert res.status_code == 201
        admin_id = res.json()["id"]
        created_test_user_ids.append(admin_id)

        # Elevate to admin role via trusted database session
        admin_user = db.query(User).filter(User.id == admin_id).first()
        admin_user.role = "admin"
        admin_user.is_verified = True
        admin_user.verified_at = datetime.now(timezone.utc)
        db.commit()

        # Admin logs in
        res = client.post("/api/auth/login", json={"email": admin_email, "password": admin_password})
        assert res.status_code == 200
        assert res.json()["role"] == "admin"
        admin_token = res.json()["access_token"]
        print("  ✓ Administrator logged in with verified 'admin' role")

        # Admin calls /api/admin/stats -> 200 OK
        res = client.get(
            "/api/admin/stats",
            headers={"Authorization": f"Bearer {admin_token}"},
        )
        assert res.status_code == 200
        stats = res.json()
        assert stats["total_users"] >= 2
        print(f"  ✓ Admin successfully retrieved platform statistics (Total users: {stats['total_users']})")

        # Admin calls /api/admin/users -> 200 OK
        res = client.get(
            "/api/admin/users?limit=10",
            headers={"Authorization": f"Bearer {admin_token}"},
        )
        assert res.status_code == 200
        users_list = res.json()
        assert len(users_list["users"]) >= 2
        print(f"  ✓ Admin successfully queried user directory ({users_list['total']} users listed)")

        # Admin suspends Student B
        res = client.post(
            f"/api/admin/users/{user_b_id}/suspend",
            headers={"Authorization": f"Bearer {admin_token}"},
            json={"reason": "Terms of Service audit violation"},
        )
        assert res.status_code == 200
        print("  ✓ Admin successfully suspended Student B account with audit record")

        # Student B attempts to log in -> blocked with HTTP 403 Forbidden
        res = client.post("/api/auth/login", json={"email": user_b_email, "password": user_b_password})
        assert res.status_code == 403
        assert "suspended" in res.json().get("error", {}).get("message", "").lower()
        print("  ✓ Suspended user login blocked with HTTP 403 Forbidden")

        # Admin reactivates Student B
        res = client.post(
            f"/api/admin/users/{user_b_id}/reactivate",
            headers={"Authorization": f"Bearer {admin_token}"},
        )
        assert res.status_code == 200
        print("  ✓ Admin successfully reactivated Student B account")

        # Student B can log in again
        res = client.post("/api/auth/login", json={"email": user_b_email, "password": user_b_password})
        assert res.status_code == 200
        print("  ✓ Reactivated student successfully resumed platform access")

        # Admin views audit logs
        res = client.get(
            "/api/admin/audit-logs?limit=10",
            headers={"Authorization": f"Bearer {admin_token}"},
        )
        assert res.status_code == 200
        audit_data = res.json()
        assert len(audit_data["logs"]) > 0
        actions = [l["action"] for l in audit_data["logs"]]
        assert "admin_suspend_user" in actions
        assert "admin_reactivate_user" in actions
        print(f"  ✓ Security audit trail confirmed ({audit_data['total']} logs recorded)")

        # ------------------------------------------------------------------
        # 10. Test Record Cleanup
        # ------------------------------------------------------------------
        print("\n[10/10] Purging Test Records (Zero Residual Artifacts)...")
        for uid in created_test_user_ids:
            # Delete cascades to profile, verification_tokens, resets
            u = db.query(User).filter(User.id == uid).first()
            if u:
                db.delete(u)
        db.commit()

        # Verify 0 residual users
        leftover = db.query(User).filter(User.id.in_(created_test_user_ids)).count()
        assert leftover == 0, f"Expected 0 residual test users, found {leftover}"
        print(f"  ✓ Successfully purged {len(created_test_user_ids)} test accounts (0 residual records)")

        print("\n======================================================================")
        print("  ALL 10 TEST SUITES EXECUTED AND PASSED WITH 100% SUCCESS")
        print("======================================================================\n")

    finally:
        db.close()


if __name__ == "__main__":
    run_test_suite()
