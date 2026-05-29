import { AppRouter } from "@/routes";
import { AuthProvider } from "@/features/auth/hooks/useAuth";
import { Toaster } from "@/components/ui/sonner"

export default function App() {
  return (
    // 1. Root Authentication layer managing runtime user memory
    <AuthProvider>

      {/* 2. Core client router mount point */}
      <AppRouter />

      {/* 3. Global portal anchors for popup alerts / notifications */}
      <Toaster />

    </AuthProvider>
  );
}