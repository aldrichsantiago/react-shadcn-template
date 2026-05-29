import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

// 1. Type Declarations for Explicit Identity Schemas
interface User {
    id: string;
    name: string;
    email: string;
    avatarUrl?: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (token: string, userData: User) => Promise<void>;
    logout: () => void;
}

// 2. Instantiate Base React Context Structure
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 3. Concrete State Provider Component Setup
export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        async function initializeSession() {
            try {
                const storedToken = localStorage.getItem("auth_token");
                const storedUser = localStorage.getItem("auth_user");

                if (storedToken && storedUser) {
                    // In production, execute a lightweight 'me/profile' validation ping to your API here
                    setUser(JSON.parse(storedUser));
                }
            } catch (error) {
                console.error("Session restoration failed:", error);
                localStorage.removeItem("auth_token");
                localStorage.removeItem("auth_user");
            } finally {
                // Halt loading screens only after memory lookup evaluation completes
                setIsLoading(false);
            }
        }

        initializeSession();
    }, []);

    const login = async (token: string, userData: User) => {
        setIsLoading(true);
        // Simulating slight network latency for token storage handling
        localStorage.setItem("auth_token", token);
        localStorage.setItem("auth_user", JSON.stringify(userData));
        setUser(userData);
        setIsLoading(false);
    };

    const logout = () => {
        localStorage.removeItem("auth_token");
        localStorage.removeItem("auth_user");
        setUser(null);
    };

    const value = {
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 4. Consumer Hook Guard Assembly
export function useAuth() {
    const context = useContext(AuthContext);

    // Explicitly throw runtime errors if dev attempts loading hooks out of provider boundaries
    if (context === undefined) {
        throw new Error("useAuth must be executed within an explicit <AuthProvider /> block");
    }

    return context;
}