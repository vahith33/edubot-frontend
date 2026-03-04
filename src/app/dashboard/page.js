"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { getDashboardData } from "@/lib/api";
import StatCard from "@/components/dashboard/StatCard";
import UserRegistrationChart from "@/components/dashboard/UserRegistrationChart";
import RecentEnrolled from "@/components/dashboard/RecentEnrolled";
import UpcomingClass from "@/components/dashboard/UpcomingClass";

export default function DashboardPage() {
    const { data: session } = useSession();
    const [dashboardData, setDashboardData] = useState(null);
    const userName = session?.user?.name || "User";
    const userRole = session?.user?.role || "student";
    const userInitial = userName.charAt(0).toUpperCase();

    useEffect(() => {
        async function fetchDashboard() {
            if (session?.user?.accessToken && session?.user?.role) {
                try {
                    const data = await getDashboardData(
                        session.user.role,
                        session.user.accessToken
                    );
                    setDashboardData(data.dashboard_data);
                } catch (err) {
                    console.error("Failed to fetch dashboard data:", err);
                }
            }
        }
        fetchDashboard();
    }, [session]);

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-primary/20">
                        {userInitial}
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-text-dark">
                            Welcome Back {userName}
                        </h2>
                        <p className="text-sm text-text-gray">
                            Here overview dashboard
                            <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary capitalize">
                                {userRole}
                            </span>
                        </p>
                    </div>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-all duration-200 shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 4.5v15m7.5-7.5h-15"
                        />
                    </svg>
                    Add User
                </button>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <StatCard
                    title="Teacher"
                    count={dashboardData?.courses_taught || dashboardData?.total_courses || 5000}
                    color="blue"
                    icon={
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.5}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"
                            />
                        </svg>
                    }
                />
                <StatCard
                    title="University"
                    count={dashboardData?.total_users || 50}
                    color="purple"
                    icon={
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.5}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z"
                            />
                        </svg>
                    }
                />
                <StatCard
                    title="Admin"
                    count={dashboardData?.pending_approvals || 50}
                    color="indigo"
                    icon={
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.5}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                            />
                        </svg>
                    }
                />
            </div>

            {/* User Registration Chart */}
            <UserRegistrationChart />

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <RecentEnrolled />
                <UpcomingClass />
            </div>
        </div>
    );
}
