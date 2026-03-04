"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import AuthLayout from "@/components/auth/AuthLayout";
import AuthButton from "@/components/auth/AuthButton";

const OTP_LENGTH = 4;
const OTP_EXPIRY_SECONDS = 10 * 60; // 10 minutes

export default function VerifyOtpPage() {
    const [otp, setOtp] = useState(new Array(OTP_LENGTH).fill(""));
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [timeLeft, setTimeLeft] = useState(OTP_EXPIRY_SECONDS);
    const [isExpired, setIsExpired] = useState(false);
    const inputRefs = useRef([]);

    // Countdown timer
    useEffect(() => {
        if (timeLeft <= 0) {
            setIsExpired(true);
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setIsExpired(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    // Format time as MM:SS
    const formatTime = useCallback((seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, "0")}:${secs
            .toString()
            .padStart(2, "0")}`;
    }, []);

    // Focus first input on mount
    useEffect(() => {
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (index, value) => {
        // Only allow single digits
        if (value && !/^\d$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (error) setError("");

        // Auto-focus next input
        if (value && index < OTP_LENGTH - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        // Move to previous input on backspace if current is empty
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }

        // Move to next input on right arrow
        if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
            inputRefs.current[index + 1]?.focus();
        }

        // Move to previous input on left arrow
        if (e.key === "ArrowLeft" && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasteData = e.clipboardData.getData("text").trim();
        const digits = pasteData.replace(/\D/g, "").slice(0, OTP_LENGTH);

        if (digits.length > 0) {
            const newOtp = [...otp];
            for (let i = 0; i < digits.length; i++) {
                newOtp[i] = digits[i];
            }
            setOtp(newOtp);

            // Focus the next empty input or the last one
            const nextEmptyIndex = newOtp.findIndex((val) => val === "");
            if (nextEmptyIndex !== -1) {
                inputRefs.current[nextEmptyIndex]?.focus();
            } else {
                inputRefs.current[OTP_LENGTH - 1]?.focus();
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const otpValue = otp.join("");

        if (otpValue.length !== OTP_LENGTH) {
            setError("Please enter the complete verification code");
            return;
        }

        if (isExpired) {
            setError("OTP has expired. Please request a new one.");
            return;
        }

        setLoading(true);
        setError("");

        try {
            // Simulated API call
            await new Promise((resolve) => setTimeout(resolve, 2000));
            console.log("OTP verified:", otpValue);
        } catch (err) {
            setError("Invalid verification code. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleResendOtp = async () => {
        try {
            // Reset timer
            setTimeLeft(OTP_EXPIRY_SECONDS);
            setIsExpired(false);
            setOtp(new Array(OTP_LENGTH).fill(""));
            setError("");

            // Focus first input
            inputRefs.current[0]?.focus();

            // Simulated API call
            await new Promise((resolve) => setTimeout(resolve, 1000));
            console.log("OTP resent");
        } catch (err) {
            setError("Failed to resend OTP. Please try again.");
        }
    };

    return (
        <AuthLayout
            imageSrc="/images/verify-otp-bg.png"
            imageAlt="Students in a vibrant classroom"
        >
            <div>
                {/* Card Container */}
                <div className="border border-input-border rounded-xl p-6 shadow-sm">
                    {/* Header */}
                    <h2 className="text-xl font-bold text-text-dark mb-1">
                        Login with your Email Address
                    </h2>
                    <p className="text-sm text-text-gray mb-6 leading-relaxed">
                        We sent a verification code to your email. Enter the
                        code from the email in the field below
                    </p>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-sm text-red-600">{error}</p>
                        </div>
                    )}

                    {/* OTP Form */}
                    <form onSubmit={handleSubmit} noValidate>
                        {/* OTP Inputs */}
                        <div className="flex justify-center gap-4 mb-4">
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(el) =>
                                        (inputRefs.current[index] = el)
                                    }
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    id={`otp-input-${index}`}
                                    value={digit}
                                    onChange={(e) =>
                                        handleChange(index, e.target.value)
                                    }
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    onPaste={index === 0 ? handlePaste : undefined}
                                    className={`w-16 h-16 text-center text-xl font-semibold text-text-dark bg-white border ${
                                        error
                                            ? "border-red-500"
                                            : "border-input-border"
                                    } rounded-lg focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-200`}
                                    autoComplete="one-time-code"
                                />
                            ))}
                        </div>

                        {/* Timer */}
                        <p className="text-center text-sm mb-5">
                            {isExpired ? (
                                <span className="text-red-500 font-medium">
                                    OTP has expired.{" "}
                                    <button
                                        type="button"
                                        onClick={handleResendOtp}
                                        className="text-primary hover:text-primary-dark font-medium transition-colors underline"
                                    >
                                        Resend OTP
                                    </button>
                                </span>
                            ) : (
                                <span className="text-red-500 font-medium">
                                    Otp will expire in {formatTime(timeLeft)}
                                </span>
                            )}
                        </p>

                        {/* Submit Button */}
                        <AuthButton id="verify-otp-submit" loading={loading}>
                            Verify My Account
                        </AuthButton>
                    </form>
                </div>
            </div>
        </AuthLayout>
    );
}
