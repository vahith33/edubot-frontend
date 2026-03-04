"use client";

import { useState } from "react";
import AuthLayout from "@/components/auth/AuthLayout";
import AuthButton from "@/components/auth/AuthButton";

export default function VerifyEmailPage() {
    const [resending, setResending] = useState(false);
    const [resent, setResent] = useState(false);

    const handleResendLink = async () => {
        setResending(true);
        try {
            // Simulated API call
            await new Promise((resolve) => setTimeout(resolve, 2000));
            setResent(true);
            console.log("Resend link sent");
        } catch (error) {
            console.error("Failed to resend link");
        } finally {
            setResending(false);
        }
    };

    const handleSkip = async () => {
        console.log("Skip verification clicked");
    };

    return (
        <AuthLayout
            imageSrc="/images/register-bg.png"
            imageAlt="Student studying in classroom"
        >
            <div>
                {/* Card Container */}
                <div className="border border-input-border rounded-xl p-6 shadow-sm text-center">
                    {/* Header */}
                    <h2 className="text-xl font-bold text-text-dark mb-2">
                        Verify your Email
                    </h2>

                    {/* Description */}
                    <p className="text-sm text-text-gray mb-4 leading-relaxed">
                        We&apos;ve sent a link to your email{" "}
                        <span className="text-text-dark">ter4@example.com</span>. Please
                        follow the link inside to continue
                    </p>

                    {/* Resend Link */}
                    <p className="text-sm text-text-gray mb-5">
                        Didn&apos;t receive an email?{" "}
                        <button
                            type="button"
                            onClick={handleResendLink}
                            disabled={resending}
                            className="text-primary hover:text-primary-dark font-medium transition-colors disabled:opacity-50"
                        >
                            {resending ? "Sending..." : resent ? "Link Sent!" : "Resend Link"}
                        </button>
                    </p>

                    {/* Skip Button */}
                    <AuthButton id="verify-skip" onClick={handleSkip}>
                        Skip Now
                    </AuthButton>
                </div>
            </div>
        </AuthLayout>
    );
}
