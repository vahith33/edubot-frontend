"""
EduBot Backend - Role-Protected Dashboard Routes

Each dashboard endpoint is guarded by the `require_role`
dependency, ensuring that only users with the matching role
can access it. Unauthorized access returns HTTP 403.
"""

from fastapi import APIRouter, Depends

from app.core.dependencies import require_role
from app.models.user import UserRole

router = APIRouter(tags=["Dashboards"])


# ── Student Dashboard ────────────────────────────────────
@router.get(
    "/student/dashboard",
    summary="Student dashboard",
    description="Accessible only to users with the **student** role.",
)
async def student_dashboard(
    current_user: dict = Depends(require_role(UserRole.STUDENT)),
):
    return {
        "message": f"Welcome to the Student Dashboard, {current_user['full_name']}!",
        "role": "student",
        "user": current_user,
        "dashboard_data": {
            "enrolled_courses": 5,
            "pending_assignments": 3,
            "upcoming_exams": 2,
            "gpa": 3.75,
        },
    }


# ── Staff Dashboard ──────────────────────────────────────
@router.get(
    "/staff/dashboard",
    summary="Staff dashboard",
    description="Accessible only to users with the **staff** role.",
)
async def staff_dashboard(
    current_user: dict = Depends(require_role(UserRole.STAFF)),
):
    return {
        "message": f"Welcome to the Staff Dashboard, {current_user['full_name']}!",
        "role": "staff",
        "user": current_user,
        "dashboard_data": {
            "courses_taught": 4,
            "total_students": 120,
            "pending_reviews": 8,
            "announcements": 2,
        },
    }


# ── Admin Dashboard ──────────────────────────────────────
@router.get(
    "/admin/dashboard",
    summary="Admin dashboard",
    description="Accessible only to users with the **admin** role.",
)
async def admin_dashboard(
    current_user: dict = Depends(require_role(UserRole.ADMIN)),
):
    return {
        "message": f"Welcome to the Admin Dashboard, {current_user['full_name']}!",
        "role": "admin",
        "user": current_user,
        "dashboard_data": {
            "total_users": 350,
            "total_courses": 45,
            "system_health": "operational",
            "pending_approvals": 12,
        },
    }
