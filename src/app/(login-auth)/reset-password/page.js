"use client";

import { useState } from "react";
import Link from "next/link";
import AuthLayout from "@/components/auth/AuthLayout";
import AuthButton from "@/components/auth/AuthButton";

export default function ResetPasswordPage() {
    const [formData, setFormData] = useState({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
    });
    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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
        if (!formData.oldPassword.trim()) {
            newErrors.oldPassword = "Old password is required";
        }
        if (!formData.newPassword.trim()) {
            newErrors.newPassword = "New password is required";
        } else if (formData.newPassword.length < 6) {
            newErrors.newPassword = "Password must be at least 6 characters";
        }
        if (!formData.confirmPassword.trim()) {
            newErrors.confirmPassword = "Please confirm your new password";
        } else if (formData.newPassword !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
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
            // Simulated API call
            await new Promise((resolve) => setTimeout(resolve, 2000));
            console.log("Password changed successfully");
        } catch (error) {
            setSubmitError("Failed to change password. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const EyeOpenIcon = () => (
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
                d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
            />
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
        </svg>
    );

    const EyeClosedIcon = () => (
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
                d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
            />
        </svg>
    );

    const PasswordField = ({
        label,
        id,
        name,
        value,
        showPassword,
        onToggle,
        error,
    }) => (
        <div className="mb-4">
            <label
                htmlFor={id}
                className="block text-sm font-semibold text-text-dark mb-1.5"
            >
                {label}
            </label>
            <div className="relative">
                <input
                    type={showPassword ? "text" : "password"}
                    id={id}
                    name={name}
                    value={value}
                    onChange={handleChange}
                    className={`w-full py-2.5 px-3 pr-10 text-sm text-text-dark bg-white border ${error ? "border-red-500" : "border-input-border"
                        } rounded-lg focus:border-primary focus:outline-none transition-colors duration-200`}
                />
                <button
                    type="button"
                    onClick={onToggle}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-light hover:text-text-gray transition-colors"
                >
                    {showPassword ? <EyeOpenIcon /> : <EyeClosedIcon />}
                </button>
            </div>
            {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </div>
    );

    return (
        <AuthLayout
            imageSrc="/images/reset-password-bg.png"
            imageAlt="University building exterior"
        >
            <div>
                {/* Card Container */}
                <div className="border border-input-border rounded-xl p-6 shadow-sm">
                    {/* Header */}
                    <h2 className="text-xl font-bold text-text-dark mb-1">
                        Reset Password?
                    </h2>
                    <p className="text-sm text-text-gray mb-5 leading-relaxed">
                        Enter New Password & Confirm Password to get inside
                    </p>

                    {/* Error Message */}
                    {submitError && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-sm text-red-600">{submitError}</p>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} noValidate>
                        <PasswordField
                            label="Old Password"
                            id="reset-old-password"
                            name="oldPassword"
                            value={formData.oldPassword}
                            showPassword={showOldPassword}
                            onToggle={() => setShowOldPassword(!showOldPassword)}
                            error={errors.oldPassword}
                        />

                        <PasswordField
                            label="New Password"
                            id="reset-new-password"
                            name="newPassword"
                            value={formData.newPassword}
                            showPassword={showNewPassword}
                            onToggle={() => setShowNewPassword(!showNewPassword)}
                            error={errors.newPassword}
                        />

                        <PasswordField
                            label="New Confirm Password"
                            id="reset-confirm-password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            showPassword={showConfirmPassword}
                            onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
                            error={errors.confirmPassword}
                        />

                        {/* Submit Button */}
                        <div className="mt-5">
                            <AuthButton id="reset-submit" loading={loading}>
                                Change Password
                            </AuthButton>
                        </div>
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
