"use client";

import { useState } from "react";
import Link from "next/link";
import AuthLayout from "@/components/auth/AuthLayout";
import AuthButton from "@/components/auth/AuthButton";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [submitError, setSubmitError] = useState("");

    const handleChange = (e) => {
        setEmail(e.target.value);
        if (error) setError("");
        if (submitError) setSubmitError("");
    };

    const validate = () => {
        if (!email.trim()) {
            return "Email address is required";
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return "Please enter a valid email address";
        }
        return "";
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationError = validate();
        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);
        setSubmitError("");

        try {
            // Simulated API call
            await new Promise((resolve) => setTimeout(resolve, 2000));
            console.log("Password reset email sent to:", email);
        } catch (err) {
            setSubmitError("Failed to send reset email. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            imageSrc="/images/forgot-password-bg.png"
            imageAlt="Teacher reading to students in classroom"
        >
            <div>
                {/* Card Container */}
                <div className="border border-input-border rounded-xl p-6 shadow-sm">
                    {/* Header */}
                    <h2 className="text-xl font-bold text-text-dark mb-1">
                        Forgot Password?
                    </h2>
                    <p className="text-sm text-text-gray mb-5 leading-relaxed">
                        If you forgot your password, well, then we&apos;ll email you
                        instructions to reset your password.
                    </p>

                    {/* Error Message */}
                    {submitError && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-sm text-red-600">{submitError}</p>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} noValidate>
                        {/* Email Field */}
                        <div className="mb-5">
                            <label
                                htmlFor="forgot-email"
                                className="block text-sm font-semibold text-text-dark mb-1.5"
                            >
                                Email Address
                            </label>
                            <div className="relative">
                                <input
                                    type="email"
                                    id="forgot-email"
                                    name="email"
                                    value={email}
                                    onChange={handleChange}
                                    className={`w-full py-2.5 px-3 pr-10 text-sm text-text-dark bg-white border ${error ? "border-red-500" : "border-input-border"
                                        } rounded-lg focus:border-primary focus:outline-none transition-colors duration-200 placeholder:text-text-light`}
                                />
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-text-light">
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
                                            d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                                        />
                                    </svg>
                                </span>
                            </div>
                            {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
                        </div>

                        {/* Submit Button */}
                        <AuthButton id="forgot-submit" loading={loading}>
                            Sign In
                        </AuthButton>
                    </form>

                    {/* Return to Login */}
                    <p className="text-center text-sm text-text-gray mt-4">
                        Return to{" "}
                        <Link
                            href="/sign-in"
                            className="text-primary hover:text-primary-dark font-medium transition-colors"
                        >
                            Log in
                        </Link>
                    </p>
                </div>
            </div>
        </AuthLayout>
    );
}
