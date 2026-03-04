"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";

const tabs = ["All", "Teacher", "University", "Admin"];

export default function TopBar({ user }) {
    const [activeTab, setActiveTab] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const handleLogout = async () => {
        await signOut({ callbackUrl: "/sign-in" });
    };

    return (
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-40">
            {/* Tabs */}
            <nav className="flex items-center gap-6">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`text-sm font-medium pb-1 transition-all duration-200 ${
                            activeTab === tab
                                ? "text-text-dark border-b-2 border-primary"
                                : "text-text-gray hover:text-text-dark"
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-4">
                {/* Search */}
                <div className="relative">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-gray"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                        />
                    </svg>
                    <input
                        type="text"
                        placeholder="search.."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-text-dark placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all w-[180px]"
                    />
                </div>

                {/* Notification Bell */}
                <button className="relative p-2 text-text-gray hover:text-text-dark hover:bg-gray-50 rounded-lg transition-colors">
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
                            d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
                        />
                    </svg>
                    {/* Notification dot */}
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* User Info */}
                {user && (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                            {user.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                        <div className="hidden sm:block">
                            <p className="text-xs font-medium text-text-dark leading-tight">{user.name}</p>
                            <p className="text-[10px] text-text-gray capitalize">{user.role}</p>
                        </div>
                    </div>
                )}

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className="px-5 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-all duration-200 shadow-sm hover:shadow-md"
                >
                    Log out
                </button>
            </div>
        </header>
    );
}
