"""Administrator API Router for CareerAI.

Protected strictly by get_current_admin dependency (role == 'admin').
Provides:
- GET  /api/admin/stats: User counts, verification ratios, platform activity
- GET  /api/admin/users: Paginated, searchable user directory with profile details
- POST /api/admin/users/{user_id}/suspend: Suspend student account with audit reason
- POST /api/admin/users/{user_id}/reactivate: Reactivate suspended student account
- POST /api/admin/users/{user_id}/verify: Manual verification override by administrator
- POST /api/admin/users/{user_id}/role: Update user role (student <-> admin)
- GET  /api/admin/audit-logs: Audit trail of all administrative and security events
"""
import logging
from typing import Optional, List
from pydantic import BaseModel, Field
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status, Query, Request
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.db.session import get_db
from app.models.user import User
from app.models.profile import Profile
from app.models.audit_log import AuditLog
from app.api.deps import get_current_admin, record_audit_log

logger = logging.getLogger("careerai.admin")
router = APIRouter(prefix="/admin", tags=["Administrator"])


def get_client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "127.0.0.1"


# --- Schemas ---

class SuspendRequest(BaseModel):
    reason: str = Field(..., min_length=3, max_length=255, description="Administrative justification")


class RoleUpdateRequest(BaseModel):
    role: str = Field(..., pattern="^(student|admin)$", description="New user role")


class AdminUserItem(BaseModel):
    id: int
    email: str
    role: str
    is_verified: bool
    is_active: bool
    suspended_reason: Optional[str] = None
    full_name: Optional[str] = None
    degree: Optional[str] = None
    target_role: Optional[str] = None
    cgpa: Optional[float] = None
    created_at: Optional[datetime] = None
    verified_at: Optional[datetime] = None


class AdminUserListResponse(BaseModel):
    users: List[AdminUserItem]
    total: int
    page: int
    limit: int
    total_pages: int


class PlatformStatsResponse(BaseModel):
    total_users: int
    verified_users: int
    unverified_users: int
    active_users: int
    suspended_users: int
    admin_users: int
    verification_rate_percent: float


class AuditLogItem(BaseModel):
    id: int
    user_id: Optional[int] = None
    target_user_id: Optional[int] = None
    action: str
    details: Optional[str] = None
    ip_address: Optional[str] = None
    created_at: Optional[datetime] = None


class AuditLogListResponse(BaseModel):
    logs: List[AuditLogItem]
    total: int
    page: int
    limit: int


# --- Endpoints ---

@router.get(
    "/stats",
    response_model=PlatformStatsResponse,
    summary="Platform User & Verification Statistics",
)
def get_platform_stats(
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
) -> PlatformStatsResponse:
    total_users = db.query(func.count(User.id)).scalar() or 0
    verified_users = db.query(func.count(User.id)).filter(User.is_verified == True).scalar() or 0
    unverified_users = total_users - verified_users
    active_users = db.query(func.count(User.id)).filter(User.is_active == True).scalar() or 0
    suspended_users = total_users - active_users
    admin_users = db.query(func.count(User.id)).filter(User.role == "admin").scalar() or 0

    rate = round((verified_users / total_users * 100), 1) if total_users > 0 else 0.0

    return PlatformStatsResponse(
        total_users=total_users,
        verified_users=verified_users,
        unverified_users=unverified_users,
        active_users=active_users,
        suspended_users=suspended_users,
        admin_users=admin_users,
        verification_rate_percent=rate,
    )


@router.get(
    "/users",
    response_model=AdminUserListResponse,
    summary="List Registered Users with Search and Filtering",
)
def list_users(
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=20, ge=1, le=100),
    search: Optional[str] = Query(default=None),
    role: Optional[str] = Query(default=None),
    is_verified: Optional[bool] = Query(default=None),
    is_active: Optional[bool] = Query(default=None),
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
) -> AdminUserListResponse:
    query = db.query(User).outerjoin(Profile, User.id == Profile.user_id)

    if search and search.strip():
        term = f"%{search.strip()}%"
        query = query.filter((User.email.ilike(term)) | (Profile.full_name.ilike(term)))

    if role:
        query = query.filter(User.role == role)
    if is_verified is not None:
        query = query.filter(User.is_verified == is_verified)
    if is_active is not None:
        query = query.filter(User.is_active == is_active)

    total = query.count()
    offset = (page - 1) * limit
    users = query.order_by(User.created_at.desc()).offset(offset).limit(limit).all()

    items = []
    for u in users:
        items.append(
            AdminUserItem(
                id=u.id,
                email=u.email,
                role=u.role,
                is_verified=u.is_verified,
                is_active=u.is_active,
                suspended_reason=u.suspended_reason,
                full_name=u.profile.full_name if u.profile else None,
                degree=u.profile.degree if u.profile else None,
                target_role=u.profile.career_target if u.profile else None,
                cgpa=u.profile.cgpa if u.profile else None,
                created_at=u.created_at,
                verified_at=u.verified_at,
            )
        )

    total_pages = max(1, (total + limit - 1) // limit)
    return AdminUserListResponse(
        users=items,
        total=total,
        page=page,
        limit=limit,
        total_pages=total_pages,
    )


@router.post(
    "/users/{user_id}/suspend",
    summary="Suspend a User Account",
)
def suspend_user(
    user_id: int,
    payload: SuspendRequest,
    request: Request,
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
) -> dict:
    if admin.id == user_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Administrators cannot suspend their own account.",
        )

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found.")

    user.is_active = False
    user.suspended_reason = payload.reason.strip()

    record_audit_log(
        db=db,
        action="admin_suspend_user",
        user_id=admin.id,
        target_user_id=user.id,
        details=f"Admin suspended {user.email}: {payload.reason}",
        ip_address=get_client_ip(request),
    )
    db.commit()

    return {"status": "ok", "message": f"Account for {user.email} suspended successfully."}


@router.post(
    "/users/{user_id}/reactivate",
    summary="Reactivate a Suspended User Account",
)
def reactivate_user(
    user_id: int,
    request: Request,
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
) -> dict:
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found.")

    user.is_active = True
    user.suspended_reason = None

    record_audit_log(
        db=db,
        action="admin_reactivate_user",
        user_id=admin.id,
        target_user_id=user.id,
        details=f"Admin reactivated account {user.email}",
        ip_address=get_client_ip(request),
    )
    db.commit()

    return {"status": "ok", "message": f"Account for {user.email} reactivated successfully."}


@router.post(
    "/users/{user_id}/verify",
    summary="Administrator Manual Verification Override",
)
def verify_user_override(
    user_id: int,
    request: Request,
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
) -> dict:
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found.")

    user.is_verified = True
    user.verified_at = func.now()

    record_audit_log(
        db=db,
        action="admin_manual_verification",
        user_id=admin.id,
        target_user_id=user.id,
        details=f"Admin manually verified {user.email}",
        ip_address=get_client_ip(request),
    )
    db.commit()

    return {"status": "ok", "message": f"Account for {user.email} manually marked as verified."}


@router.post(
    "/users/{user_id}/role",
    summary="Update User Role",
)
def update_user_role(
    user_id: int,
    payload: RoleUpdateRequest,
    request: Request,
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
) -> dict:
    if admin.id == user_id and payload.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Administrators cannot demote themselves.",
        )

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found.")

    prev_role = user.role
    user.role = payload.role

    record_audit_log(
        db=db,
        action="admin_role_change",
        user_id=admin.id,
        target_user_id=user.id,
        details=f"Admin changed role of {user.email} from '{prev_role}' to '{payload.role}'",
        ip_address=get_client_ip(request),
    )
    db.commit()

    return {"status": "ok", "message": f"Role for {user.email} updated to '{payload.role}'."}


@router.get(
    "/audit-logs",
    response_model=AuditLogListResponse,
    summary="View Security & Administrative Audit Logs",
)
def get_audit_logs(
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=25, ge=1, le=100),
    action: Optional[str] = Query(default=None),
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
) -> AuditLogListResponse:
    query = db.query(AuditLog)
    if action:
        query = query.filter(AuditLog.action == action)

    total = query.count()
    offset = (page - 1) * limit
    logs = query.order_by(AuditLog.created_at.desc()).offset(offset).limit(limit).all()

    items = [
        AuditLogItem(
            id=log.id,
            user_id=log.user_id,
            target_user_id=log.target_user_id,
            action=log.action,
            details=log.details,
            ip_address=log.ip_address,
            created_at=log.created_at,
        )
        for log in logs
    ]

    return AuditLogListResponse(
        logs=items,
        total=total,
        page=page,
        limit=limit,
    )
