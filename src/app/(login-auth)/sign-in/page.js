"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import AuthLayout from "@/components/auth/AuthLayout";
import AuthInput from "@/components/auth/AuthInput";
import AuthButton from "@/components/auth/AuthButton";
import GoogleButton from "@/components/auth/GoogleButton";
import Divider from "@/components/auth/Divider";

export default function LoginPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [submitError, setSubmitError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
        if (submitError) setSubmitError("");
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.email.trim()) {
            newErrors.email = "Email address is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }
        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setLoading(true);
        setSubmitError("");

        try {
            // Call NextAuth signIn with credentials
            const result = await signIn("credentials", {
                email: formData.email,
                password: formData.password,
                redirect: false, // Handle redirect manually
            });

            if (result?.error) {
                setSubmitError(result.error || "Invalid email or password. Please try again.");
            } else if (result?.ok) {
                // Successful login — redirect to dashboard
                router.push("/dashboard");
                router.refresh();
            }
        } catch (error) {
            setSubmitError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = () => {
        console.log("Google Sign In clicked");
    };

    return (
        <AuthLayout
            imageSrc="/images/login-bg.png"
            imageAlt="Student holding books in classroom"
        >
            <div>
                {/* Header */}
                <h2 className="text-2xl font-bold text-text-dark mb-1">Welcome</h2>
                <p className="text-sm text-text-gray mb-6">
                    Please enter your details to sign in
                </p>

                {/* Google Button */}
                <GoogleButton onClick={handleGoogleSignIn} />

                {/* Divider */}
                <Divider />

                {/* Error Message */}
                {submitError && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-600">{submitError}</p>
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} noValidate>
                    <AuthInput
                        label="Email Address"
                        type="email"
                        id="login-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        error={errors.email}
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
                                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                                />
                            </svg>
                        }
                    />

                    <AuthInput
                        label="Password"
                        type="password"
                        id="login-password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        error={errors.password}
                        showToggle={true}
                        onToggle={() => setShowPassword(!showPassword)}
                        toggleState={showPassword}
                    />

                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between mb-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="w-4 h-4 rounded border-border-gray text-primary focus:ring-primary accent-primary cursor-pointer"
                            />
                            <span className="text-sm text-text-dark">Remember Me</span>
                        </label>
                        <Link
                            href="/forgot-password"
                            className="text-sm text-primary hover:text-primary-dark font-medium transition-colors"
                        >
                            Forgot Password?
                        </Link>
                    </div>

                    {/* Submit Button */}
                    <AuthButton id="login-submit" loading={loading}>
                        Sign In
                    </AuthButton>
                </form>

                {/* Switch to Register */}
                <p className="text-center text-sm text-text-gray mt-5">
                    Don&apos;t have an account?{" "}
                    <Link
                        href="/sign-up"
                        className="text-primary hover:text-primary-dark font-medium transition-colors"
                    >
                        Create Account
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}
