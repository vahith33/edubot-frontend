"""
EduBot Backend - Authentication Routes

Handles user registration, login (NextAuth-compatible), and
the /auth/me endpoint for session validation.

All business logic is delegated to UserService — handlers
remain thin and focused on HTTP concerns only.
"""

from fastapi import APIRouter, Depends, HTTPException, status

from app.core.dependencies import get_current_user
from app.core.security import create_access_token
from app.models.user import (
    MessageResponse,
    TokenResponse,
    UserLoginRequest,
    UserRegisterRequest,
    UserResponse,
)
from app.services.user_service import user_service

router = APIRouter(prefix="/auth", tags=["Authentication"])


# ── POST /auth/register ─────────────────────────────────
@router.post(
    "/register",
    response_model=MessageResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Register a new user",
    description="Creates a new user account with the specified role. "
    "Passwords are hashed with bcrypt before storage.",
)
async def register(payload: UserRegisterRequest):
    try:
        user = user_service.register(
            email=payload.email,
            password=payload.password,
            full_name=payload.full_name,
            role=payload.role,
        )
        return MessageResponse(
            message="User registered successfully",
            user=UserResponse(**user),
        )
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(exc),
        )


# ── POST /auth/login ────────────────────────────────────
@router.post(
    "/login",
    response_model=TokenResponse,
    summary="Log in and receive a JWT",
    description="Validates credentials and returns a JWT access token "
    "along with the user's role. Designed for NextAuth "
    "Credentials Provider integration.",
)
async def login(payload: UserLoginRequest):
    user = user_service.authenticate(
        email=payload.email,
        password=payload.password,
    )
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Encode both subject (email) and role in the JWT claims
    access_token = create_access_token(
        data={"sub": user["email"], "role": user["role"]},
    )

    return TokenResponse(
        access_token=access_token,
        token_type="bearer",
        role=user["role"],
        user=UserResponse(**user),
    )


# ── GET /auth/me ─────────────────────────────────────────
@router.get(
    "/me",
    response_model=UserResponse,
    summary="Get the current user's profile",
    description="Returns the authenticated user's profile. "
    "Requires a valid Bearer token in the Authorization header.",
)
async def me(current_user: dict = Depends(get_current_user)):
    return UserResponse(**current_user)
