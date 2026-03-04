"""
EduBot Backend - User Service (Business Logic Layer)

All user-related business logic lives here, keeping route
handlers thin. Uses an in-memory dict as a temporary data
store — swap for a real DB adapter later without touching
route or dependency code.
"""

import uuid
from typing import Optional

from app.core.security import hash_password, verify_password
from app.models.user import UserRole


class UserService:
    """
    Manages the in-memory user store.

    Attributes
    ----------
    _users : dict[str, dict]
        email → user-dict mapping.
    """

    def __init__(self) -> None:
        self._users: dict[str, dict] = {}
        self._seed_mock_users()

    # ── Public API ───────────────────────────────────────

    def register(
        self,
        email: str,
        password: str,
        full_name: str,
        role: UserRole = UserRole.STUDENT,
    ) -> dict:
        """
        Create a new user account.

        Raises
        ------
        ValueError
            If the email is already registered.
        """
        if email.lower() in self._users:
            raise ValueError("A user with this email already exists")

        user = {
            "id": str(uuid.uuid4()),
            "email": email.lower(),
            "full_name": full_name,
            "role": role.value,
            "hashed_password": hash_password(password),
        }
        self._users[email.lower()] = user
        return self._safe_user(user)

    def authenticate(self, email: str, password: str) -> Optional[dict]:
        """
        Validate credentials and return the user dict (no password)
        or None when credentials are invalid.
        """
        user = self._users.get(email.lower())
        if user is None:
            return None
        if not verify_password(password, user["hashed_password"]):
            return None
        return self._safe_user(user)

    def get_user_by_email(self, email: str) -> Optional[dict]:
        """Look up a user by email. Returns the raw dict (with hash)."""
        return self._users.get(email.lower())

    def get_safe_user_by_email(self, email: str) -> Optional[dict]:
        """Look up a user by email. Returns a safe dict (no hash)."""
        user = self._users.get(email.lower())
        if user is None:
            return None
        return self._safe_user(user)

    # ── Internal helpers ─────────────────────────────────

    @staticmethod
    def _safe_user(user: dict) -> dict:
        """Return a copy of the user dict without the hashed password."""
        return {k: v for k, v in user.items() if k != "hashed_password"}

    def _seed_mock_users(self) -> None:
        """
        Pre-populate the store with one user per role so that the
        API is immediately testable without calling /register first.
        """
        mock_users = [
            {
                "id": "mock-student-001",
                "email": "student@example.com",
                "full_name": "Demo Student",
                "role": UserRole.STUDENT.value,
                "hashed_password": hash_password("student123"),
            },
            {
                "id": "mock-staff-001",
                "email": "staff@example.com",
                "full_name": "Demo Staff",
                "role": UserRole.STAFF.value,
                "hashed_password": hash_password("staff123"),
            },
            {
                "id": "mock-admin-001",
                "email": "admin@example.com",
                "full_name": "Demo Admin",
                "role": UserRole.ADMIN.value,
                "hashed_password": hash_password("admin123"),
            },
        ]
        for u in mock_users:
            self._users[u["email"]] = u


# ── Singleton instance ───────────────────────────────────
# Import this in other modules:  from app.services.user_service import user_service
user_service = UserService()
