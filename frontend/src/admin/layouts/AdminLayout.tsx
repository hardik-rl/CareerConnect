import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";
import { useState } from "react";
import { useHeader } from "../context/HeaderContext";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { title, subtitle } = useHeader();

    return (
        <div className="min-h-screen bg-[#f9fafc]">
            <AdminSidebar isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="lg:ml-[250px] min-h-screen print:ml-0">
                <AdminHeader
                    onMenuClick={() => setSidebarOpen(true)}
                    title={title}
                    subtitle={subtitle}
                />

                <main className="bg-[#f9fafc]">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;