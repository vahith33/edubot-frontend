import Image from "next/image";

export default function AuthLayout({ imageSrc, imageAlt, children }) {
    return (
        <div className="min-h-screen flex flex-col lg:flex-row">
            {/* Left Side - Image */}
            <div className="hidden lg:block lg:w-1/2 relative">
                <div className="absolute inset-0">
                    <Image
                        src={imageSrc}
                        alt={imageAlt}
                        fill
                        className="object-cover object-center"
                        priority
                    />
                </div>
                {/* Blue-purple overlay */}
                <div className="absolute inset-0 bg-primary/40" />
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex flex-col min-h-screen">
                <div className="flex-1 flex flex-col justify-center items-center px-6 sm:px-12 lg:px-16">
                    {/* Logo */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-text-dark tracking-tight">
                            EduBot
                        </h1>
                    </div>

                    {/* Form Content */}
                    <div className="w-full max-w-[380px]">
                        {children}
                    </div>
                </div>

                {/* Footer */}
                <div className="py-6 text-center">
                    <p className="text-xs text-text-gray">
                        Copyright © 2025 - Codework
                    </p>
                </div>
            </div>
        </div>
    );
}
