"""Pydantic schemas for Authentication, Email Verification, and Password Reset endpoints."""
import re
from typing import Optional
from datetime import datetime
from pydantic import BaseModel, Field, field_validator, model_validator, ConfigDict
from app.schemas.profile import UserResponse, ProfileResponse


class SignupRequest(BaseModel):
    """Schema for POST /api/auth/signup request."""
    email: str = Field(..., description="User's email address", example="user@example.com")
    password: str = Field(..., min_length=8, description="Password (minimum 8 characters)", example="StrongPass123!")
    confirm_password: Optional[str] = Field(default=None, description="Password confirmation")
    full_name: Optional[str] = Field(default=None, max_length=255, description="Full name of student", example="Janhvi Rathore")
    degree: Optional[str] = Field(default="B.Tech", max_length=100, example="B.Tech")
    branch: Optional[str] = Field(default="Computer Science Engineering (CSE) – Core", max_length=255, example="Computer Science Engineering (CSE) – Core")
    academic_year: Optional[str] = Field(default="2024–2028", max_length=50, example="2024–2028")
    cgpa: Optional[float] = Field(default=8.5, ge=0.0, le=10.0, example=8.5)
    target_role: Optional[str] = Field(default="AI/ML Engineer", max_length=100, example="AI/ML Engineer")

    @field_validator("email")
    @classmethod
    def validate_email_format(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("Email is required and cannot be empty.")
        v = v.strip().lower()
        email_regex = r"^[\w\.-]+@([\w\.-]+\.)+[\w-]{2,4}$"
        if not re.match(email_regex, v):
            raise ValueError(f"'{v}' is not a valid email address.")
        return v

    @field_validator("password")
    @classmethod
    def validate_password_strength(cls, v: str) -> str:
        if not v or len(v) < 8:
            raise ValueError("Password must be at least 8 characters long.")
        return v

    @model_validator(mode="after")
    def validate_password_match(self) -> "SignupRequest":
        if self.confirm_password is not None and self.password != self.confirm_password:
            raise ValueError("Passwords do not match.")
        return self


class SignupResponse(BaseModel):
    """Schema for POST /api/auth/signup response."""
    id: int = Field(..., description="Unique generated user ID", example=1)
    email: str = Field(..., description="Registered email address", example="user@example.com")
    is_verified: bool = Field(default=False, description="Whether email has been verified")
    requires_verification: bool = Field(default=True, description="Whether user must verify email before accessing career features")
    message: str = Field(default="Account created. Verification code sent to email.", description="Status message")
    preview_otp: Optional[str] = Field(default=None, description="Diagnostic OTP preview when running in dev/preview mode")
    created_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


class LoginRequest(BaseModel):
    """Schema for POST /api/auth/login request."""
    email: str = Field(..., description="User's email address", example="user@example.com")
    password: str = Field(..., description="User password", example="StrongPass123!")

    @field_validator("email")
    @classmethod
    def validate_email_format(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("Email is required.")
        return v.strip().lower()


class TokenResponse(BaseModel):
    """Schema for token return upon authentication."""
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
    is_verified: bool = True
    role: str = "student"
    requires_verification: bool = False
    profile: Optional[ProfileResponse] = None


class VerifyEmailRequest(BaseModel):
    """Schema for verifying email via 6-digit OTP or secure link token."""
    token: Optional[str] = Field(default=None, description="Verification token from link")
    otp_code: Optional[str] = Field(default=None, description="6-digit OTP verification code")
    email: Optional[str] = Field(default=None, description="Email address associated with OTP")

    @model_validator(mode="after")
    def check_at_least_one(self) -> "VerifyEmailRequest":
        if not self.token and not (self.otp_code and self.email):
            raise ValueError("Either 'token' or both 'otp_code' and 'email' must be provided.")
        return self


class VerifyEmailResponse(BaseModel):
    """Response after verifying email."""
    status: str = "ok"
    message: str
    is_verified: bool = True
    access_token: Optional[str] = None
    token_type: Optional[str] = "bearer"
    user: Optional[UserResponse] = None
    profile: Optional[ProfileResponse] = None


class ResendVerificationRequest(BaseModel):
    """Schema for requesting a new verification code/link."""
    email: str

    @field_validator("email")
    @classmethod
    def validate_email_format(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("Email is required.")
        return v.strip().lower()


class ResendVerificationResponse(BaseModel):
    """Response for resend verification."""
    status: str = "ok"
    message: str
    preview_otp: Optional[str] = None


class ForgotPasswordRequest(BaseModel):
    """Schema for password recovery request."""
    email: str

    @field_validator("email")
    @classmethod
    def validate_email_format(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("Email is required.")
        return v.strip().lower()


class ForgotPasswordResponse(BaseModel):
    """Schema for password recovery response."""
    status: str = "ok"
    message: str = "If an account with this email exists, password reset instructions have been dispatched."
    preview_token: Optional[str] = None


class ResetPasswordRequest(BaseModel):
    """Schema for setting a new password using a reset token."""
    token: str = Field(..., description="Password reset token from email")
    password: str = Field(..., min_length=8, description="New password (minimum 8 characters)")
    confirm_password: Optional[str] = Field(default=None, description="Confirm new password")

    @model_validator(mode="after")
    def validate_passwords_match(self) -> "ResetPasswordRequest":
        if self.confirm_password is not None and self.password != self.confirm_password:
            raise ValueError("Passwords do not match.")
        return self


class ResetPasswordResponse(BaseModel):
    """Schema for reset password response."""
    status: str = "ok"
    message: str = "Password reset successfully. You may now log in with your new credentials."
