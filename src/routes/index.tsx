import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { MainLayout } from "@/components/layouts/main-layout";
import { AuthLayout } from "@/components/layouts/auth-layout";
import { ProtectedRoute } from "./ProtectedRoute";
import LoginForm from "@/features/auth/components/login-form";
import RegisterForm from "@/features/auth/components/register-form";

// Lazy load views for optimal code-splitting and faster initial bundle load
// import HomeView from "./views/HomeView";
// const LoginView = React.lazy(() => import("./views/LoginView"));
// const DashboardView = React.lazy(() => import("./views/DashboardView"));
// const SettingsView = React.lazy(() => import("./views/SettingsView"));

const router = createBrowserRouter([
    // Public Auth Routes
    {
        element: <AuthLayout />,
        children: [
            { path: "/auth/login", element: <><LoginForm /></> },
            { path: "/auth/register", element: <><RegisterForm /></> },
        ],
    },
    // Protected Application Routes
    {
        element: <ProtectedRoute />,
        children: [
            {
                element: <MainLayout />, // Provides global Sidebar / Navbar shell
                children: [
                    { path: "/", element: <></> },
                    { path: "/dashboard", element: <></> },
                    { path: "/settings", element: <></> },
                ],
            },
        ],
    },
    // Fallback Catch-All Redirect
    { path: "*", element: <Navigate to="/" replace /> },
]);

export function AppRouter() {
    return <RouterProvider router={router} />;
}