"""Server-side CLI procedure to initialize or promote the CareerAI administrator account.

Usage:
  # Create a new administrator account:
  python3 backend/init_admin.py --email admin@careerai.com --password "SecureAdminPass123!" --name "Platform Administrator"

  # Promote an existing registered student account to administrator:
  python3 backend/init_admin.py --promote janvirathore2603@gmail.com

  # List current system administrators:
  python3 backend/init_admin.py --list
"""
import sys
import os
import argparse
import logging
from datetime import datetime, timezone

# Ensure backend directory is in path
sys.path.insert(0, os.path.join(os.path.dirname(__file__)))

from app.db.session import get_session_factory, Base, get_engine
from app.models.user import User
from app.models.profile import Profile
from app.models.audit_log import AuditLog
from app.core.security import hash_password

logging.basicConfig(level=logging.INFO, format="%(message)s")
logger = logging.getLogger("careerai.admin_init")


def list_admins(session):
    admins = session.query(User).filter(User.role == "admin").all()
    print("\n=== CAREERAI SYSTEM ADMINISTRATORS ===")
    if not admins:
        print("No administrator accounts currently provisioned.")
    for a in admins:
        name = a.profile.full_name if a.profile else "N/A"
        print(f"ID: {a.id} | Email: {a.email} | Name: {name} | Active: {a.is_active} | Verified: {a.is_verified}")
    print("======================================\n")


def promote_user(session, email: str):
    user = session.query(User).filter(User.email == email.strip().lower()).first()
    if not user:
        print(f"Error: User with email '{email}' does not exist.")
        sys.exit(1)

    if user.role == "admin":
        print(f"User '{email}' is already an administrator.")
        return

    user.role = "admin"
    user.is_verified = True
    user.verified_at = user.verified_at or datetime.now(timezone.utc)
    user.is_active = True

    audit = AuditLog(
        user_id=user.id,
        target_user_id=user.id,
        action="admin_promoted_via_cli",
        details=f"User {user.email} promoted to admin role via trusted CLI script",
        ip_address="127.0.0.1 (CLI)",
    )
    session.add(audit)
    session.commit()
    print(f"✓ Successfully promoted '{email}' to System Administrator.")


def create_admin(session, email: str, password: str, name: str):
    email = email.strip().lower()
    if len(password) < 8:
        print("Error: Password must be at least 8 characters long.")
        sys.exit(1)

    existing = session.query(User).filter(User.email == email).first()
    if existing:
        print(f"User with email '{email}' already exists. Promoting to admin...")
        promote_user(session, email)
        return

    hashed = hash_password(password)
    user = User(
        email=email,
        password_hash=hashed,
        is_verified=True,
        verified_at=datetime.now(timezone.utc),
        role="admin",
        is_active=True,
    )
    session.add(user)
    session.flush()

    profile = Profile(
        user_id=user.id,
        full_name=name.strip() if name else "CareerAI Administrator",
        degree="B.Tech",
        branch="Computer Science Engineering",
        academic_year="2024–2028",
        cgpa=9.0,
        career_target="Platform Administrator",
        profile_photo_url="/screen.png",
    )
    session.add(profile)

    audit = AuditLog(
        user_id=user.id,
        target_user_id=user.id,
        action="admin_created_via_cli",
        details=f"Administrator account {user.email} created via server-side CLI procedure",
        ip_address="127.0.0.1 (CLI)",
    )
    session.add(audit)
    session.commit()
    print(f"✓ Successfully provisioned new administrator account for '{email}' (User ID: {user.id}).")


def main():
    parser = argparse.ArgumentParser(description="CareerAI Initial Administrator Setup Procedure")
    parser.add_argument("--email", help="Administrator email address")
    parser.add_argument("--password", help="Administrator password (min 8 chars)")
    parser.add_argument("--name", default="Platform Administrator", help="Administrator full name")
    parser.add_argument("--promote", help="Promote an existing email to administrator")
    parser.add_argument("--list", action="store_true", help="List all administrator accounts")

    args = parser.parse_args()

    engine = get_engine()
    if not engine:
        print("Error: Could not connect to database engine.")
        sys.exit(1)

    factory = get_session_factory()
    session = factory()

    try:
        if args.list:
            list_admins(session)
        elif args.promote:
            promote_user(session, args.promote)
        elif args.email and args.password:
            create_admin(session, args.email, args.password, args.name)
        else:
            parser.print_help()
    finally:
        session.close()


if __name__ == "__main__":
    main()
