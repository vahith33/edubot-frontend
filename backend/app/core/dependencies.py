"""
EduBot Backend - FastAPI Dependencies

Reusable dependency functions injected into route handlers via
Depends(). Provides current-user extraction from the
Authorization header and role-based access guards.
"""

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.security import decode_access_token
from app.models.user import UserRole
from app.services.user_service import user_service

# Bearer token extraction scheme (appears in Swagger UI lock icon)
bearer_scheme = HTTPBearer()


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme),
) -> dict:
    """
    Extract and validate the JWT from the Authorization header.

    Returns the full user dict (minus password) or raises 401.
    """
    token = credentials.credentials
    payload = decode_access_token(token)

    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"},
        )

    email: str | None = payload.get("sub")
    if email is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token payload missing subject",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user = user_service.get_user_by_email(email)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User no longer exists",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Return a safe copy without the hashed password
    return {k: v for k, v in user.items() if k != "hashed_password"}


def require_role(required_role: UserRole):
    """
    Factory that returns a dependency enforcing a specific role.

    Usage in a route:
        @router.get("/admin/dashboard",
                     dependencies=[Depends(require_role(UserRole.ADMIN))])
    """

    async def role_checker(
        current_user: dict = Depends(get_current_user),
    ) -> dict:
        if current_user.get("role") != required_role.value:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Access denied. Required role: {required_role.value}",
            )
        return current_user

    return role_checker
