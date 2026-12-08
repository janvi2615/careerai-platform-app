"""Email Delivery Service for CareerAI.

Supports:
1. Real SMTP dispatch (when SMTP_HOST, SMTP_USER, SMTP_PASSWORD are provided).
2. Console preview / local testing fallback with explicit notification when credentials are not yet configured.
"""
import os
import smtplib
import logging
import secrets
from datetime import datetime, timedelta, timezone
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from typing import Optional, Dict, Any

logger = logging.getLogger("careerai.email")

SMTP_HOST = os.getenv("SMTP_HOST", "")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER", "")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")
SMTP_FROM = os.getenv("SMTP_FROM", "noreply@careerai.com")
SMTP_TLS = os.getenv("SMTP_TLS", "true").lower() in ("true", "1", "yes")
APP_URL = os.getenv("APP_URL", "http://localhost:3000")


def is_smtp_configured() -> bool:
    """Returns True if external SMTP server credentials are provided."""
    return bool(SMTP_HOST and SMTP_USER and SMTP_PASSWORD)


def generate_verification_credentials() -> Dict[str, Any]:
    """Generates a secure 32-byte token and a 6-digit numeric OTP code."""
    token = secrets.token_urlsafe(32)
    otp_code = f"{secrets.randbelow(900000) + 100000}"
    expires_at = datetime.now(timezone.utc) + timedelta(minutes=15)
    return {
        "token": token,
        "otp_code": otp_code,
        "expires_at": expires_at,
    }


def generate_password_reset_credentials() -> Dict[str, Any]:
    """Generates a secure password reset token valid for 60 minutes."""
    token = secrets.token_urlsafe(32)
    expires_at = datetime.now(timezone.utc) + timedelta(hours=1)
    return {
        "token": token,
        "expires_at": expires_at,
    }


def send_email_dispatch(
    to_email: str,
    subject: str,
    text_content: str,
    html_content: str,
) -> bool:
    """Sends email via live SMTP server if configured; returns True on success."""
    if not is_smtp_configured():
        logger.info(
            "[EMAIL SERVICE] SMTP not configured. Live dispatch skipped. Logging message content for local testing."
        )
        return False

    try:
        msg = MIMEMultipart("alternative")
        msg["Subject"] = subject
        msg["From"] = SMTP_FROM
        msg["To"] = to_email

        part1 = MIMEText(text_content, "plain")
        part2 = MIMEText(html_content, "html")
        msg.attach(part1)
        msg.attach(part2)

        server = smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=10)
        if SMTP_TLS:
            server.starttls()
        server.login(SMTP_USER, SMTP_PASSWORD)
        server.sendmail(SMTP_FROM, [to_email], msg.as_string())
        server.quit()
        logger.info("Successfully dispatched email to %s via SMTP", to_email)
        return True
    except Exception as exc:
        logger.error("Failed to send email via SMTP to %s: %s", to_email, str(exc))
        return False


def send_verification_email(
    to_email: str,
    full_name: str,
    token: str,
    otp_code: str,
) -> Dict[str, Any]:
    """Dispatches email verification OTP and verification link to student."""
    verify_url = f"{APP_URL}?verify_token={token}&email={to_email}"
    subject = "Verify your CareerAI Student Account"

    text_body = f"""Hello {full_name},

Thank you for registering on CareerAI – Smart Placement & Career Intelligence Platform.

Please verify your student email address using your 6-digit verification code:
CODE: {otp_code}

Alternatively, you can verify your account by clicking the link below:
{verify_url}

This verification code will expire in 15 minutes.
If you did not create a CareerAI account, please disregard this message.
"""

    html_body = f"""<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {{ font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #020617; color: #f8fafc; margin: 0; padding: 20px; }}
    .container {{ max-width: 540px; margin: 0 auto; background-color: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 32px; }}
    .logo {{ color: #818cf8; font-size: 24px; font-weight: 800; letter-spacing: -0.5px; margin-bottom: 24px; }}
    .code-box {{ background-color: #1e1b4b; border: 2px dashed #6366f1; border-radius: 12px; padding: 20px; text-align: center; margin: 24px 0; }}
    .code {{ font-family: monospace; font-size: 32px; font-weight: 800; letter-spacing: 8px; color: #a5b4fc; }}
    .btn {{ display: inline-block; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #ffffff !important; padding: 12px 28px; border-radius: 8px; font-weight: 600; text-decoration: none; margin: 16px 0; }}
    .footer {{ font-size: 12px; color: #64748b; margin-top: 24px; border-top: 1px solid #1e293b; padding-top: 16px; }}
  </style>
</head>
<body>
  <div class="container">
    <div class="logo">CareerAI <span style="font-size: 12px; background: rgba(99,102,241,0.2); padding: 3px 8px; border-radius: 6px; border: 1px solid rgba(99,102,241,0.4);">VERIFY</span></div>
    <h2 style="color: #ffffff; margin-top: 0;">Verify Your Student Account</h2>
    <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">
      Welcome to CareerAI, <strong>{full_name}</strong>! Enter this 6-digit verification code to activate your placement intelligence dashboard:
    </p>
    <div class="code-box">
      <div class="code">{otp_code}</div>
      <div style="color: #94a3b8; font-size: 12px; margin-top: 8px;">Expires in 15 minutes</div>
    </div>
    <div style="text-align: center;">
      <a href="{verify_url}" class="btn">Verify Account Directly</a>
    </div>
    <div class="footer">
      If you did not request this verification, please safely ignore this email.
    </div>
  </div>
</body>
</html>"""

    sent = send_email_dispatch(to_email, subject, text_body, html_body)

    # In development or preview environments where SMTP credentials have not been configured,
    # log details and provide preview metadata for frictionless verification testing.
    logger.info(
        "[EMAIL DISPATCH] Verification email generated for %s (OTP: %s, Token: %s..., Sent via SMTP: %s)",
        to_email,
        otp_code,
        token[:10],
        sent,
    )

    return {
        "sent": sent,
        "provider": "smtp" if sent else "development_console",
        "preview_otp": otp_code if not sent else None,
        "preview_token": token if not sent else None,
        "message": "Verification code dispatched to your email address."
        if sent
        else "Verification code generated. (SMTP credentials not yet configured in environment; code logged to server console).",
    }


def send_password_reset_email(
    to_email: str,
    token: str,
) -> Dict[str, Any]:
    """Dispatches password reset instructions with secure one-time link."""
    reset_url = f"{APP_URL}?reset_token={token}&email={to_email}"
    subject = "Reset your CareerAI Password"

    text_body = f"""Hello,

We received a request to reset your CareerAI password.
Click the link below to set a new password:

{reset_url}

This link is valid for 60 minutes and can only be used once.
If you did not request a password reset, you can safely ignore this email.
"""

    html_body = f"""<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {{ font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #020617; color: #f8fafc; margin: 0; padding: 20px; }}
    .container {{ max-width: 540px; margin: 0 auto; background-color: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 32px; }}
    .logo {{ color: #818cf8; font-size: 24px; font-weight: 800; letter-spacing: -0.5px; margin-bottom: 24px; }}
    .btn {{ display: inline-block; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #ffffff !important; padding: 12px 28px; border-radius: 8px; font-weight: 600; text-decoration: none; margin: 20px 0; }}
    .footer {{ font-size: 12px; color: #64748b; margin-top: 24px; border-top: 1px solid #1e293b; padding-top: 16px; }}
  </style>
</head>
<body>
  <div class="container">
    <div class="logo">CareerAI <span style="font-size: 12px; background: rgba(99,102,241,0.2); padding: 3px 8px; border-radius: 6px; border: 1px solid rgba(99,102,241,0.4);">RESET</span></div>
    <h2 style="color: #ffffff; margin-top: 0;">Password Reset Request</h2>
    <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">
      We received a request to reset the password for your CareerAI account. Click the button below to choose a new password:
    </p>
    <div style="text-align: center;">
      <a href="{reset_url}" class="btn">Reset My Password</a>
    </div>
    <p style="color: #94a3b8; font-size: 12px;">This reset link expires in 60 minutes and can only be used once.</p>
    <div class="footer">
      If you did not request a password reset, no action is needed. Your account remains secure.
    </div>
  </div>
</body>
</html>"""

    sent = send_email_dispatch(to_email, subject, text_body, html_body)

    logger.info(
        "[EMAIL DISPATCH] Password reset link generated for %s (Token: %s..., Sent via SMTP: %s)",
        to_email,
        token[:10],
        sent,
    )

    return {
        "sent": sent,
        "provider": "smtp" if sent else "development_console",
        "preview_token": token if not sent else None,
        "message": "If an account with this email exists, password reset instructions have been sent.",
    }
