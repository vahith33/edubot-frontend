"""
EduBot Backend - Core Configuration Module

Loads environment variables and provides a centralized Settings
object used across all modules. Uses pydantic-settings pattern
for type-safe configuration with .env file support.
"""

from functools import lru_cache
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Application-wide settings loaded from environment variables."""

    # ── JWT ──────────────────────────────────────────────
    # No default! App will crash if .env is missing this — that's intentional.
    # A secret key must NEVER be hardcoded in source code.
    jwt_secret_key: str
    jwt_algorithm: str = "HS256"
    jwt_access_token_expire_minutes: int = 60

    # ── CORS ─────────────────────────────────────────────
    frontend_url: str = "http://localhost:3000"

    # ── Server ───────────────────────────────────────────
    host: str = "0.0.0.0"
    port: int = 8000
    debug: bool = True

    model_config = {
        "env_file": ".env",
        "env_file_encoding": "utf-8",
        "case_sensitive": False,
    }


@lru_cache()
def get_settings() -> Settings:
    """
    Return a cached Settings instance.

    Using lru_cache ensures the .env file is read only once,
    and the same Settings object is reused for every call.
    """
    return Settings()
