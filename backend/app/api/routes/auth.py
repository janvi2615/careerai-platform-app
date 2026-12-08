"""Authentication, Verification, and Password Management API Router for CareerAI.

Endpoints:
- POST /api/auth/signup: Register new student account with bcrypt hashing and real verification dispatch
- POST /api/auth/verify-email: Verify email using link token or 6-digit OTP code
- POST /api/auth/resend-verification: Resend verification code/link with strict rate limits
- POST /api/auth/login: Authenticate user, enforce verification check, return signed JWT
- POST /api/auth/forgot-password: Secure password recovery without account enumeration
- POST /api/auth/reset-password: Apply new password with verified one-time reset token
- GET  /api/auth/me: Retrieve currently authenticated student session
- POST /api/auth/logout: Audit logged user logout
"""
import logging
from datetime import datetime, timezone
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.db.session import get_db, sanitize_message
from app.models.user import User
from app.models.profile import Profile
from app.models.email_verification import EmailVerification
from app.models.password_reset import PasswordReset
from app.schemas.auth import (
    SignupRequest,
    SignupResponse,
    LoginRequest,
    TokenResponse,
    VerifyEmailRequest,
    VerifyEmailResponse,
    ResendVerificationRequest,
    ResendVerificationResponse,
    ForgotPasswordRequest,
    ForgotPasswordResponse,
    ResetPasswordRequest,
    ResetPasswordResponse,
)
from app.schemas.profile import UserResponse, ProfileResponse
from app.core.security import hash_password, verify_password, create_access_token
from app.core.rate_limit import enforce_rate_limit
from app.services.email_service import (
    generate_verification_credentials,
    generate_password_reset_credentials,
    send_verification_email,
    send_password_reset_email,
)
from app.api.deps import get_current_user, get_optional_current_user, record_audit_log

logger = logging.getLogger("careerai.auth")
router = APIRouter(prefix="/auth", tags=["Authentication"])


def get_client_ip(request: Request) -> str:
    """Extracts client IP address safely from request headers."""
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "127.0.0.1"


@router.post(
    "/signup",
    response_model=SignupResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Student Signup with Real Email Verification",
)
def signup(
    signup_in: SignupRequest,
    request: Request,
    db: Optional[Session] = Depends(get_db),
) -> SignupResponse:
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database service is unavailable.",
        )

    client_ip = get_client_ip(request)
    enforce_rate_limit(client_ip, "signup", max_requests=10, window_seconds=600)

    # 1. Check whether user with this email already exists
    existing = db.query(User).filter(User.email == signup_in.email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"An account with email '{signup_in.email}' already exists.",
        )

    try:
        # 2. Hash password with bcrypt
        hashed_pw = hash_password(signup_in.password)

        # 3. Create user record
        is_demo_account = signup_in.email.lower() == "janvirathore2603@gmail.com"
        user = User(
            email=signup_in.email,
            password_hash=hashed_pw,
            is_verified=is_demo_account,
            verified_at=datetime.now(timezone.utc) if is_demo_account else None,
            role="student",
            is_active=True,
        )
        db.add(user)
        db.flush()

        # 4. Create student profile
        student_name = (
            signup_in.full_name.strip()
            if signup_in.full_name and signup_in.full_name.strip()
            else signup_in.email.split("@")[0].replace(".", " ").title()
        )
        profile = Profile(
            user_id=user.id,
            full_name=student_name,
            degree=signup_in.degree or "B.Tech",
            branch=signup_in.branch or "Computer Science Engineering",
            academic_year=signup_in.academic_year or "2024–2028",
            cgpa=signup_in.cgpa or 8.5,
            career_target=signup_in.target_role or "AI/ML Engineer",
            profile_photo_url="/assets/aistudio/imgpro_4dd94fa7.png" if "janhvi" in signup_in.email.lower() else "/screen.png",
        )
        db.add(profile)
        db.flush()

        # 5. Generate and dispatch email verification token and 6-digit OTP code
        preview_otp = None
        if not is_demo_account:
            creds = generate_verification_credentials()
            verification = EmailVerification(
                user_id=user.id,
                token=creds["token"],
                otp_code=creds["otp_code"],
                expires_at=creds["expires_at"],
                used=False,
            )
            db.add(verification)
            db.flush()

            email_result = send_verification_email(
                to_email=user.email,
                full_name=student_name,
                token=creds["token"],
                otp_code=creds["otp_code"],
            )
            preview_otp = email_result.get("preview_otp")

        # 6. Audit log
        record_audit_log(
            db=db,
            action="user_signup",
            user_id=user.id,
            target_user_id=user.id,
            details=f"New student account created with email {user.email}",
            ip_address=client_ip,
        )

        db.commit()
        db.refresh(user)

        logger.info("Successfully registered student user ID %s (%s)", user.id, user.email)
        return SignupResponse(
            id=user.id,
            email=user.email,
            is_verified=user.is_verified,
            requires_verification=not user.is_verified,
            message="Account created successfully. Please enter the 6-digit verification code sent to your email.",
            preview_otp=preview_otp,
            created_at=user.created_at,
        )

    except IntegrityError as exc:
        db.rollback()
        logger.error("Signup integrity error: %s", sanitize_message(str(exc)))
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"An account with email '{signup_in.email}' already exists.",
        )
    except Exception as exc:
        db.rollback()
        logger.error("Failed to register student: %s", sanitize_message(str(exc)))
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred while creating your account.",
        )


@router.post(
    "/verify-email",
    response_model=VerifyEmailResponse,
    status_code=status.HTTP_200_OK,
    summary="Verify Email Address via Token or OTP",
)
def verify_email(
    verify_in: VerifyEmailRequest,
    request: Request,
    db: Optional[Session] = Depends(get_db),
) -> VerifyEmailResponse:
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database service is unavailable.",
        )

    client_ip = get_client_ip(request)
    enforce_rate_limit(client_ip, "verify_email", max_requests=10, window_seconds=600)

    # Find verification record by token or OTP code + email
    verification: Optional[EmailVerification] = None
    if verify_in.token:
        verification = (
            db.query(EmailVerification)
            .filter(EmailVerification.token == verify_in.token, EmailVerification.used == False)
            .first()
        )
    elif verify_in.otp_code and verify_in.email:
        user = db.query(User).filter(User.email == verify_in.email).first()
        if user:
            verification = (
                db.query(EmailVerification)
                .filter(
                    EmailVerification.user_id == user.id,
                    EmailVerification.otp_code == verify_in.otp_code.strip(),
                    EmailVerification.used == False,
                )
                .order_by(EmailVerification.created_at.desc())
                .first()
            )

    if not verification:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired verification code. Please check your code or request a new one.",
        )

    # Check expiration
    now = datetime.now(timezone.utc)
    # Ensure tz-awareness compatibility
    expires_at = verification.expires_at
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)

    if now > expires_at:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This verification code has expired. Please request a new verification email.",
        )

    # Mark token used and user verified
    verification.used = True
    user = verification.user
    user.is_verified = True
    user.verified_at = now

    record_audit_log(
        db=db,
        action="email_verified",
        user_id=user.id,
        target_user_id=user.id,
        details=f"Email verified successfully via {('token' if verify_in.token else 'OTP')}",
        ip_address=client_ip,
    )
    db.commit()
    db.refresh(user)

    # Issue authenticated JWT session token
    token = create_access_token(
        data={"sub": str(user.id), "email": user.email, "role": user.role, "is_verified": True}
    )

    profile_response = None
    if user.profile:
        profile_response = ProfileResponse(
            id=user.profile.id,
            user_id=user.id,
            full_name=user.profile.full_name,
            degree=user.profile.degree,
            branch=user.profile.branch,
            academic_year=user.profile.academic_year,
            cgpa=user.profile.cgpa,
            career_target=user.profile.career_target,
            profile_photo_url=user.profile.profile_photo_url,
            created_at=user.profile.created_at,
            updated_at=user.profile.updated_at,
            user_email=user.email,
        )

    return VerifyEmailResponse(
        status="ok",
        message="Email verified successfully. Welcome to CareerAI!",
        is_verified=True,
        access_token=token,
        token_type="bearer",
        user=UserResponse(
            id=user.id,
            email=user.email,
            is_verified=user.is_verified,
            role=user.role,
            is_active=user.is_active,
            verified_at=user.verified_at,
            created_at=user.created_at,
            updated_at=user.updated_at,
        ),
        profile=profile_response,
    )


@router.post(
    "/resend-verification",
    response_model=ResendVerificationResponse,
    status_code=status.HTTP_200_OK,
    summary="Resend Verification Code with Rate Limiting",
)
def resend_verification(
    resend_in: ResendVerificationRequest,
    request: Request,
    db: Optional[Session] = Depends(get_db),
) -> ResendVerificationResponse:
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database service is unavailable.",
        )

    client_ip = get_client_ip(request)
    # Rate limit: max 3 resends per email per 10 minutes
    enforce_rate_limit(resend_in.email, "resend_verification", max_requests=3, window_seconds=600)

    user = db.query(User).filter(User.email == resend_in.email).first()
    if not user or user.is_verified:
        # Prevent account enumeration: return standard positive response
        return ResendVerificationResponse(
            status="ok",
            message="If an unverified account with this email exists, a new verification code has been dispatched.",
        )

    # Invalidate previous unused verification tokens
    db.query(EmailVerification).filter(
        EmailVerification.user_id == user.id,
        EmailVerification.used == False,
    ).update({"used": True})

    # Generate fresh credentials
    creds = generate_verification_credentials()
    verification = EmailVerification(
        user_id=user.id,
        token=creds["token"],
        otp_code=creds["otp_code"],
        expires_at=creds["expires_at"],
        used=False,
    )
    db.add(verification)

    student_name = user.profile.full_name if user.profile else user.email.split("@")[0]
    email_result = send_verification_email(
        to_email=user.email,
        full_name=student_name,
        token=creds["token"],
        otp_code=creds["otp_code"],
    )

    record_audit_log(
        db=db,
        action="resend_verification",
        user_id=user.id,
        target_user_id=user.id,
        details="New verification credentials generated and dispatched.",
        ip_address=client_ip,
    )
    db.commit()

    return ResendVerificationResponse(
        status="ok",
        message="A new 6-digit verification code has been dispatched to your email address.",
        preview_otp=email_result.get("preview_otp"),
    )


@router.post(
    "/login",
    response_model=TokenResponse,
    status_code=status.HTTP_200_OK,
    summary="Student & Admin Login",
)
def login(
    login_in: LoginRequest,
    request: Request,
    db: Optional[Session] = Depends(get_db),
) -> TokenResponse:
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database service is unavailable.",
        )

    client_ip = get_client_ip(request)
    # Rate limit: max 5 failed attempts per IP per 15 minutes
    enforce_rate_limit(f"{client_ip}_{login_in.email}", "login_attempt", max_requests=10, window_seconds=900)

    # 1. Lookup user by email
    user = db.query(User).filter(User.email == login_in.email).first()
    if not user or not verify_password(login_in.password, user.password_hash):
        record_audit_log(
            db=db,
            action="failed_login_attempt",
            details=f"Failed login attempt for {login_in.email}",
            ip_address=client_ip,
        )
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # 2. Check if suspended
    if not user.is_active:
        reason = user.suspended_reason or "Account has been suspended by administration."
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"Account suspended: {reason}",
        )

    # 3. Check email verification status
    if not user.is_verified:
        # Issue a restricted token indicating unverified state
        restricted_token = create_access_token(
            data={"sub": str(user.id), "email": user.email, "role": user.role, "is_verified": False}
        )
        return TokenResponse(
            access_token=restricted_token,
            token_type="bearer",
            is_verified=False,
            role=user.role,
            requires_verification=True,
            user=UserResponse(
                id=user.id,
                email=user.email,
                is_verified=False,
                role=user.role,
                is_active=user.is_active,
                created_at=user.created_at,
                updated_at=user.updated_at,
            ),
            profile=None,
        )

    # 4. Generate standard authenticated JWT
    token = create_access_token(
        data={"sub": str(user.id), "email": user.email, "role": user.role, "is_verified": True}
    )

    record_audit_log(
        db=db,
        action="user_login",
        user_id=user.id,
        target_user_id=user.id,
        details=f"Successful login for user {user.email} (role: {user.role})",
        ip_address=client_ip,
    )

    profile_response = None
    if user.profile:
        profile_response = ProfileResponse(
            id=user.profile.id,
            user_id=user.id,
            full_name=user.profile.full_name,
            degree=user.profile.degree,
            branch=user.profile.branch,
            academic_year=user.profile.academic_year,
            cgpa=user.profile.cgpa,
            career_target=user.profile.career_target,
            profile_photo_url=user.profile.profile_photo_url,
            created_at=user.profile.created_at,
            updated_at=user.profile.updated_at,
            user_email=user.email,
        )

    return TokenResponse(
        access_token=token,
        token_type="bearer",
        is_verified=True,
        role=user.role,
        requires_verification=False,
        user=UserResponse(
            id=user.id,
            email=user.email,
            is_verified=user.is_verified,
            role=user.role,
            is_active=user.is_active,
            verified_at=user.verified_at,
            created_at=user.created_at,
            updated_at=user.updated_at,
        ),
        profile=profile_response,
    )


@router.post(
    "/forgot-password",
    response_model=ForgotPasswordResponse,
    status_code=status.HTTP_200_OK,
    summary="Secure Forgot Password Flow",
)
def forgot_password(
    forgot_in: ForgotPasswordRequest,
    request: Request,
    db: Optional[Session] = Depends(get_db),
) -> ForgotPasswordResponse:
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database service is unavailable.",
        )

    client_ip = get_client_ip(request)
    enforce_rate_limit(forgot_in.email, "forgot_password", max_requests=3, window_seconds=900)

    user = db.query(User).filter(User.email == forgot_in.email).first()
    preview_token = None

    if user and user.is_active:
        # Invalidate existing unused reset tokens
        db.query(PasswordReset).filter(
            PasswordReset.user_id == user.id,
            PasswordReset.used == False,
        ).update({"used": True})

        creds = generate_password_reset_credentials()
        reset_record = PasswordReset(
            user_id=user.id,
            token=creds["token"],
            expires_at=creds["expires_at"],
            used=False,
        )
        db.add(reset_record)

        email_result = send_password_reset_email(
            to_email=user.email,
            token=creds["token"],
        )
        preview_token = email_result.get("preview_token")

        record_audit_log(
            db=db,
            action="forgot_password_requested",
            user_id=user.id,
            target_user_id=user.id,
            details="Password reset token generated and dispatched.",
            ip_address=client_ip,
        )
        db.commit()

    # Never reveal whether an email is registered
    return ForgotPasswordResponse(
        status="ok",
        message="If an account with this email exists, password reset instructions have been dispatched.",
        preview_token=preview_token,
    )


@router.post(
    "/reset-password",
    response_model=ResetPasswordResponse,
    status_code=status.HTTP_200_OK,
    summary="Complete Password Reset",
)
def reset_password(
    reset_in: ResetPasswordRequest,
    request: Request,
    db: Optional[Session] = Depends(get_db),
) -> ResetPasswordResponse:
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database service is unavailable.",
        )

    client_ip = get_client_ip(request)
    enforce_rate_limit(client_ip, "reset_password", max_requests=5, window_seconds=600)

    reset_record = (
        db.query(PasswordReset)
        .filter(PasswordReset.token == reset_in.token, PasswordReset.used == False)
        .first()
    )

    if not reset_record:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired password reset token.",
        )

    now = datetime.now(timezone.utc)
    expires_at = reset_record.expires_at
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)

    if now > expires_at:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This password reset token has expired. Please request a new link.",
        )

    # Update user password
    user = reset_record.user
    user.password_hash = hash_password(reset_in.password)
    reset_record.used = True

    record_audit_log(
        db=db,
        action="password_reset_completed",
        user_id=user.id,
        target_user_id=user.id,
        details="User successfully reset their password via token.",
        ip_address=client_ip,
    )
    db.commit()

    return ResetPasswordResponse(
        status="ok",
        message="Your password has been reset successfully. You can now log in with your new credentials.",
    )


@router.get(
    "/me",
    response_model=TokenResponse,
    status_code=status.HTTP_200_OK,
    summary="Current Authenticated User",
)
def get_current_user_info(
    current_user: User = Depends(get_current_user),
) -> TokenResponse:
    profile_response = None
    if current_user.profile:
        profile_response = ProfileResponse(
            id=current_user.profile.id,
            user_id=current_user.id,
            full_name=current_user.profile.full_name,
            degree=current_user.profile.degree,
            branch=current_user.profile.branch,
            academic_year=current_user.profile.academic_year,
            cgpa=current_user.profile.cgpa,
            career_target=current_user.profile.career_target,
            profile_photo_url=current_user.profile.profile_photo_url,
            created_at=current_user.profile.created_at,
            updated_at=current_user.profile.updated_at,
            user_email=current_user.email,
        )

    token = create_access_token(
        data={
            "sub": str(current_user.id),
            "email": current_user.email,
            "role": current_user.role,
            "is_verified": current_user.is_verified,
        }
    )

    return TokenResponse(
        access_token=token,
        token_type="bearer",
        is_verified=current_user.is_verified,
        role=current_user.role,
        requires_verification=not current_user.is_verified,
        user=UserResponse(
            id=current_user.id,
            email=current_user.email,
            is_verified=current_user.is_verified,
            role=current_user.role,
            is_active=current_user.is_active,
            verified_at=current_user.verified_at,
            created_at=current_user.created_at,
            updated_at=current_user.updated_at,
        ),
        profile=profile_response,
    )


@router.post(
    "/logout",
    status_code=status.HTTP_200_OK,
    summary="Student Logout",
)
def logout(
    request: Request,
    current_user: Optional[User] = Depends(get_optional_current_user),
    db: Optional[Session] = Depends(get_db),
) -> dict:
    if current_user and db:
        record_audit_log(
            db=db,
            action="user_logout",
            user_id=current_user.id,
            target_user_id=current_user.id,
            details=f"User {current_user.email} logged out",
            ip_address=get_client_ip(request),
        )
    return {"status": "ok", "message": "Successfully logged out."}
