"""
EduBot Backend - User Models (Pydantic Schemas)

Defines request / response shapes for the auth endpoints.
These models drive automatic validation AND populate the
Swagger documentation with clear examples.
"""

from enum import Enum
from typing import Optional

from pydantic import BaseModel, EmailStr, Field


# ── Role enum ────────────────────────────────────────────
class UserRole(str, Enum):
    """Allowed user roles in the EduBot system."""
    STUDENT = "student"
    STAFF = "staff"
    ADMIN = "admin"


# ── Request schemas ──────────────────────────────────────
class UserRegisterRequest(BaseModel):
    """Payload for POST /auth/register."""
    email: EmailStr = Field(..., examples=["newuser@example.com"])
    password: str = Field(
        ..., min_length=6, max_length=128,
        examples=["SecurePass123!"],
    )
    full_name: str = Field(
        ..., min_length=1, max_length=100,
        examples=["John Doe"],
    )
    role: UserRole = Field(
        default=UserRole.STUDENT,
        examples=["student"],
    )


class UserLoginRequest(BaseModel):
    """Payload for POST /auth/login."""
    email: EmailStr = Field(..., examples=["student@example.com"])
    password: str = Field(..., examples=["student123"])


# ── Response schemas ─────────────────────────────────────
class TokenResponse(BaseModel):
    """Returned on successful login — compatible with NextAuth."""
    access_token: str
    token_type: str = "bearer"
    role: str
    user: "UserResponse"


class UserResponse(BaseModel):
    """Public-facing user representation (no password)."""
    id: str
    email: str
    full_name: str
    role: str


class MessageResponse(BaseModel):
    """Generic message envelope."""
    message: str
    user: Optional[UserResponse] = None


# Rebuild forward ref
TokenResponse.model_rebuild()
