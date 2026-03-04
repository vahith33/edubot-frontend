"use client";

import Link from "next/link";
import AuthLayout from "@/components/auth/AuthLayout";

export default function ResetSuccessPage() {
    return (
        <AuthLayout
            imageSrc="/images/login-bg.png"
            imageAlt="Student holding books in classroom"
        >
            <div>
                {/* Card Container */}
                <div className="border border-input-border rounded-xl p-6 shadow-sm text-center">
                    {/* Green Checkmark Icon */}
                    <div className="flex justify-center mb-4">
                        <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-8 w-8 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.5}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>
                    </div>

                    {/* Success Text */}
                    <h2 className="text-xl font-bold text-text-dark mb-1">Success</h2>
                    <p className="text-sm text-text-gray mb-5">
                        Your Password Reset Successfully
                    </p>

                    {/* Back to Login Button */}
                    <Link
                        href="/sign-in"
                        className="block w-full py-3 px-4 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-lg transition-all duration-200 text-center"
                    >
                        Back to Log in
                    </Link>
                </div>
            </div>
        </AuthLayout>
    );
}
