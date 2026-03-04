import "./globals.css";
import AuthProvider from "@/providers/AuthProvider";

export const metadata = {
    title: "EduBot - Authentication",
    description: "EduBot authentication portal - Sign in or create an account",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="min-h-screen bg-white antialiased">
                <AuthProvider>{children}</AuthProvider>
            </body>
        </html>
    );
}
