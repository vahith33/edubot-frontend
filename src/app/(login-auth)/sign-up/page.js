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
import { registerUser } from "@/lib/api";

export default function RegisterPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [agreeTerms, setAgreeTerms] = useState(true);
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
        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }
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
        if (!formData.confirmPassword.trim()) {
            newErrors.confirmPassword = "Please confirm your password";
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }
        if (!agreeTerms) {
            newErrors.terms = "You must agree to the Terms & Privacy";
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
            // Step 1: Register the user via FastAPI backend
            await registerUser({
                email: formData.email,
                password: formData.password,
                full_name: formData.name,
                role: "student", // Default role for new registrations
            });

            // Step 2: Auto sign-in after successful registration
            const result = await signIn("credentials", {
                email: formData.email,
                password: formData.password,
                redirect: false,
            });

            if (result?.ok) {
                router.push("/dashboard");
                router.refresh();
            } else {
                // Registration succeeded but auto-login failed → redirect to sign-in
                router.push("/sign-in");
            }
        } catch (error) {
            setSubmitError(error.message || "Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignUp = () => {
        console.log("Google Sign Up clicked");
    };

    return (
        <AuthLayout
            imageSrc="/images/register-bg.png"
            imageAlt="Students studying in classroom"
        >
            <div>
                {/* Header */}
                <h2 className="text-2xl font-bold text-text-dark mb-1">Register</h2>
                <p className="text-sm text-text-gray mb-6">
                    Please enter your details to sign up
                </p>

                {/* Google Button */}
                <GoogleButton onClick={handleGoogleSignUp} />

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
                        label="Name"
                        type="text"
                        id="register-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        error={errors.name}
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

                    <AuthInput
                        label="Email Address"
                        type="email"
                        id="register-email"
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
                        id="register-password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        error={errors.password}
                        showToggle={true}
                        onToggle={() => setShowPassword(!showPassword)}
                        toggleState={showPassword}
                    />

                    <AuthInput
                        label="Confirm Password"
                        type="password"
                        id="register-confirm-password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        error={errors.confirmPassword}
                        showToggle={true}
                        onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
                        toggleState={showConfirmPassword}
                    />

                    {/* Terms & Privacy */}
                    <div className="mb-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={agreeTerms}
                                onChange={(e) => {
                                    setAgreeTerms(e.target.checked);
                                    if (errors.terms) {
                                        setErrors((prev) => ({ ...prev, terms: "" }));
                                    }
                                }}
                                className="w-4 h-4 rounded border-border-gray text-primary focus:ring-primary accent-primary cursor-pointer"
                            />
                            <span className="text-sm text-text-dark">
                                I Agree to{" "}
                                <Link
                                    href="#"
                                    className="text-primary hover:text-primary-dark font-medium transition-colors"
                                >
                                    Terms & Privacy
                                </Link>
                            </span>
                        </label>
                        {errors.terms && (
                            <p className="mt-1 text-xs text-red-500">{errors.terms}</p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <AuthButton id="register-submit" loading={loading}>
                        Sign Up
                    </AuthButton>
                </form>

                {/* Switch to Login */}
                <p className="text-center text-sm text-text-gray mt-5">
                    Already have an account?{" "}
                    <Link
                        href="/sign-in"
                        className="text-primary hover:text-primary-dark font-medium transition-colors"
                    >
                        Sign In
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}
