import { Menu, Bell, Search, Command } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/features/auth/hooks/useAuth"; // Pulling state from domain feature

interface TopNavProps {
    onToggleSidebar: () => void;
}

export function TopNav({ onToggleSidebar }: TopNavProps) {
    const { user, logout } = useAuth();

    return (
        <header className="flex h-16 w-full items-center justify-between border-b bg-card px-4 md:px-6">

            {/* Left Area: Sidebar Toggle & Omnibox Search */}
            <div className="flex flex-1 items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onToggleSidebar}
                    className="lg:hidden" // Only expose alternative mobile toggle if sidebar auto-hides
                >
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle Sidebar</span>
                </Button>

                {/* Global Application Search Bar Layout Container */}
                <div className="relative hidden max-w-sm flex-1 sm:block">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder="Search dashboard... (Ctrl + K)"
                        className="pl-9 pr-12 h-9 bg-muted/40 focus-visible:bg-background"
                    />
                    <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:flex">
                        <span className="text-xs"><Command className="h-2.5 w-2.5" /></span>K
                    </kbd>
                </div>
            </div>

            {/* Right Area: Action Utilities & User Identity Management */}
            <div className="flex items-center gap-4">

                {/* Mock Notification Trigger Badge */}
                <Button variant="ghost" size="icon" className="relative h-9 w-9 rounded-full">
                    <Bell className="h-5 w-5 text-muted-foreground" />
                    <span className="absolute right-2.5 top-2.5 flex h-2 w-2 rounded-full bg-destructive" />
                    <span className="sr-only">View notifications</span>
                </Button>

                <span className="h-5 w-px bg-border" aria-hidden="true" />

                {/* User Account Session Navigation Dropdown Menu Container */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="relative h-9 w-9 rounded-full ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={user?.avatarUrl} alt={user?.name ?? "User Avatar"} />
                                <AvatarFallback className="bg-primary/10 text-primary font-medium text-xs">
                                    {user?.name ? user.name.substring(0, 2).toUpperCase() : "US"}
                                </AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent className="w-56" align="end" forceMount>
                        <DropdownMenuLabel className="font-normal">
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium leading-none">{user?.name ?? "John Doe"}</p>
                                <p className="text-xs leading-none text-muted-foreground">
                                    {user?.email ?? "john.doe@acme.com"}
                                </p>
                            </div>
                        </DropdownMenuLabel>

                        <DropdownMenuSeparator />

                        <DropdownMenuItem className="cursor-pointer">Profile Settings</DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer">Billing & Subscription</DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer">Security Keys</DropdownMenuItem>

                        <DropdownMenuSeparator />

                        <DropdownMenuItem
                            className="text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer"
                            onClick={logout}
                        >
                            Log out
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

            </div>
        </header>
    );
}