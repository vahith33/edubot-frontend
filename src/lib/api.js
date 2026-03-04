/**
 * EduBot - API Utility Library
 *
 * Centralized functions for calling the FastAPI backend.
 * All functions accept the session's accessToken for
 * authenticated requests.
 */

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";

/**
 * Generic authenticated fetch wrapper.
 */
async function authFetch(endpoint, token, options = {}) {
    const res = await fetch(`${BACKEND_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            ...options.headers,
        },
    });

    if (!res.ok) {
        const error = await res.json().catch(() => ({ detail: "Request failed" }));
        throw new Error(error.detail || `HTTP ${res.status}`);
    }

    return res.json();
}

/**
 * Register a new user via POST /auth/register.
 * This endpoint is public — no token needed.
 */
export async function registerUser({ email, password, full_name, role = "student" }) {
    const res = await fetch(`${BACKEND_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, full_name, role }),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.detail || "Registration failed");
    }

    return data;
}

/**
 * Get the current user's profile via GET /auth/me.
 */
export async function getCurrentUser(token) {
    return authFetch("/auth/me", token);
}

/**
 * Get role-specific dashboard data.
 * @param {"student"|"staff"|"admin"} role
 * @param {string} token - JWT access token
 */
export async function getDashboardData(role, token) {
    return authFetch(`/${role}/dashboard`, token);
}
