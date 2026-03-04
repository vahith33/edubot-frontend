/**
 * EduBot - NextAuth API Route Handler
 *
 * This is the core NextAuth configuration that connects the
 * Next.js frontend to the FastAPI backend via Credentials Provider.
 *
 * Flow:
 *   1. User submits email + password on /sign-in
 *   2. NextAuth calls authorize() → sends POST to FastAPI /auth/login
 *   3. FastAPI validates credentials, returns JWT + role
 *   4. NextAuth stores user info in its own JWT session
 *   5. Session is available via useSession() across the app
 */

import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";

export const authOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                try {
                    const res = await fetch(`${BACKEND_URL}/auth/login`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            email: credentials.email,
                            password: credentials.password,
                        }),
                    });

                    const data = await res.json();

                    if (!res.ok) {
                        // Return null → NextAuth shows "Invalid credentials"
                        throw new Error(data.detail || "Invalid credentials");
                    }

                    // Return the user object — NextAuth persists this in session
                    return {
                        id: data.user.id,
                        email: data.user.email,
                        name: data.user.full_name,
                        role: data.role,
                        accessToken: data.access_token,
                    };
                } catch (error) {
                    throw new Error(error.message || "Authentication failed");
                }
            },
        }),
    ],

    callbacks: {
        /**
         * JWT callback — runs every time a JWT is created or updated.
         * On initial sign-in, `user` is populated with the authorize() return.
         * We persist role + accessToken inside the NextAuth JWT.
         */
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.role = user.role;
                token.accessToken = user.accessToken;
            }
            return token;
        },

        /**
         * Session callback — shapes the session object available
         * to useSession() on the client. We expose role + accessToken
         * so the frontend can make authorized API calls.
         */
        async session({ session, token }) {
            if (token) {
                session.user.id = token.id;
                session.user.role = token.role;
                session.user.accessToken = token.accessToken;
            }
            return session;
        },
    },

    pages: {
        signIn: "/sign-in",
        error: "/sign-in",
    },

    session: {
        strategy: "jwt",
        maxAge: 60 * 60, // 1 hour — matches FastAPI token expiry
    },

    secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
