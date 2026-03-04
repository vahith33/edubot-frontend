"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";

export default function DashboardLayout({ children }) {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
        // Redirect to sign-in if not authenticated
        if (status === "unauthenticated") {
            router.push("/sign-in");
        }
    }, [status, router]);

    // Show loading state while checking session
    if (status === "loading") {
        return (
            <div className="min-h-screen bg-[#F8F9FC] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm text-text-gray font-medium">Loading...</p>
                </div>
            </div>
        );
    }

    // Don't render dashboard if unauthenticated
    if (status === "unauthenticated") {
        return null;
    }

    return (
        <div className="min-h-screen bg-[#F8F9FC]">
            <Sidebar userRole={session?.user?.role} />
            <div className="ml-[200px]">
                <TopBar user={session?.user} />
                <main className="p-8">{children}</main>
            </div>
        </div>
    );
}
