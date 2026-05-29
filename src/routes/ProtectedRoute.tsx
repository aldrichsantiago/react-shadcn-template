import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/features/auth/hooks/useAuth"; // Hook from auth feature folder
import { Spinner } from "@/components/ui/spinner";       // Global UI primitive

export function ProtectedRoute() {
    const { isAuthenticated, isLoading } = useAuth();
    const location = useLocation();

    // Don't flash login screens while checking user token sessions
    if (isLoading) {
        return (
            <div className="flex h-screen w-screen items-center justify-center">
                <Spinner className="h-8 w-8" />
            </div>
        );
    }

    // Kick unauthenticated users out to login page, preserving target path history
    if (!isAuthenticated) {
        return <Navigate to="/auth/login" state={{ from: location }} replace />;
    }

    // Render child routes nested inside this wrapper cleanly
    return <Outlet />;
}