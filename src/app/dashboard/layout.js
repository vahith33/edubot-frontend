import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";

export const metadata = {
    title: "EduBot - Dashboard",
    description: "EduBot Admin Dashboard - Manage teachers, students, and universities",
};

export default function DashboardLayout({ children }) {
    return (
        <div className="min-h-screen bg-[#F8F9FC]">
            <Sidebar />
            <div className="ml-[200px]">
                <TopBar />
                <main className="p-8">{children}</main>
            </div>
        </div>
    );
}
