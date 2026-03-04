"""
EduBot Backend - FastAPI Application Factory

Creates and configures the FastAPI application instance:
  • CORS middleware (allows Next.js frontend requests)
  • Auth routes   (/auth/*)
  • Dashboard routes (/student/*, /staff/*, /admin/*)
  • Health-check root endpoint
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.routes import auth, dashboard


def create_app() -> FastAPI:
    """Build and return a fully configured FastAPI instance."""

    settings = get_settings()

    app = FastAPI(
        title="EduBot Backend API",
        description=(
            "Production-ready authentication API for the EduBot platform.\n\n"
            "## Features\n"
            "- 🔐 JWT-based authentication (NextAuth compatible)\n"
            "- 👥 Role-based access control (student / staff / admin)\n"
            "- 🔑 bcrypt password hashing\n"
            "- 📄 Auto-generated OpenAPI documentation"
        ),
        version="1.0.0",
        docs_url="/docs",
        redoc_url="/redoc",
    )

    # ── CORS ─────────────────────────────────────────────
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[
            settings.frontend_url,        # Next.js dev server
            "http://localhost:3000",
            "http://127.0.0.1:3000",
        ],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # ── Routes ───────────────────────────────────────────
    app.include_router(auth.router)
    app.include_router(dashboard.router)

    # ── Root health check ────────────────────────────────
    @app.get("/", tags=["Health"])
    async def health_check():
        return {
            "status": "healthy",
            "service": "EduBot Backend API",
            "version": "1.0.0",
        }

    return app


# Application instance used by uvicorn
app = create_app()
