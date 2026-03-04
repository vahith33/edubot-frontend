/**
 * EduBot - NextAuth Session Provider (Client Component)
 *
 * Wraps the entire app with SessionProvider so that
 * useSession() / getSession() are available everywhere.
 */

"use client";

import { SessionProvider } from "next-auth/react";

export default function AuthProvider({ children }) {
    return <SessionProvider>{children}</SessionProvider>;
}
