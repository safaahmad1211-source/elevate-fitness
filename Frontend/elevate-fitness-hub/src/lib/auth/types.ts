// src/lib/auth/types.ts

export type AppRole = "admin" | "trainer" | "member";

export type AuthUser = {
    id: number;
    email: string;
    role: AppRole;
    first_name: string;
    last_name: string;
    avatar_url?: string | null;
};

export type AuthContextType = {
    user: AuthUser | null;
    token: string | null;
    role: AppRole | null;
    isAuthenticated: boolean;
    isInitializing: boolean;
    setAuth: (token: string, user: AuthUser) => void;
    clearAuth: () => void;
};