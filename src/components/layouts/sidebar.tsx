import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Settings, Users, FolderKanban, Menu } from "lucide-react";

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
}

const navItems = [
    { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
    { label: "Projects", to: "/projects", icon: FolderKanban },
    { label: "Team", to: "/users", icon: Users },
    { label: "Settings", to: "/settings", icon: Settings },
];

export function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
    return (
        <aside
            className={cn(
                "relative flex flex-col border-r bg-card transition-all duration-300 ease-in-out h-full",
                isOpen ? "w-64" : "w-16"
            )}
        >
            {/* Brand Header */}
            <div className="flex h-16 items-center justify-between px-4 border-b">
                {isOpen && <span className="font-bold tracking-tight text-lg">Acme Corp</span>}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(!isOpen)}
                    className={cn(!isOpen && "mx-auto")}
                >
                    <Menu className="h-4 w-4" />
                </Button>
            </div>

            {/* Navigation Links List */}
            <nav className="flex-1 space-y-1 p-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                                isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground",
                                !isOpen && "justify-center px-2"
                            )
                        }
                    >
                        <item.icon className="h-4 w-4 shrink-0" />
                        {isOpen && <span>{item.label}</span>}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}