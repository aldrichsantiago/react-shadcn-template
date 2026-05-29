import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./sidebar";
import { TopNav } from "./top-nav";

export function MainLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="flex h-screen w-screen overflow-hidden bg-background font-sans antialiased">
            {/* Persistent App Sidebar */}
            <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

            {/* Main Content Area Window */}
            <div className="flex flex-1 flex-col overflow-hidden">
                {/* Top Navbar Header */}
                <TopNav onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

                {/* Scrollable Main View Container */}
                <main className="flex-1 overflow-y-auto bg-muted/30">
                    <div className="container mx-auto max-w-7xl">
                        {/* The active route view (e.g. DashboardView) is swapped in here */}
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}