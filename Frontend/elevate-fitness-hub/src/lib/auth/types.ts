// src/lib/auth/types.ts

export type AppRole = "admin" | "trainer" | "member";

export type AuthUser = {
    id: number;
    name: string;
    email: string;
    role: AppRole;
};

export type AuthContextType = {
    user: AuthUser | null;
    token: string | null;
    role: AppRole | null;
    isAuthenticated: boolean;
    setAuth: (token: string, user: AuthUser) => void;
    clearAuth: () => void;
};