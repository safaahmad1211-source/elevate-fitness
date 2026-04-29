import { createContext, useContext, useMemo, useState } from "react";
import type { AuthContextType, AuthUser, AppRole } from "@/lib/auth/types";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getStoredUser(): AuthUser | null {
  const rawUser = localStorage.getItem("user");
  if (!rawUser) return null;

  try {
    const parsed = JSON.parse(rawUser) as AuthUser;

    // Basic shape protection so broken old localStorage data does not poison the app
    if (
      typeof parsed?.id !== "number" ||
      typeof parsed?.email !== "string" ||
      typeof parsed?.role !== "string" ||
      typeof parsed?.first_name !== "string" ||
      typeof parsed?.last_name !== "string"
    ) {
      localStorage.removeItem("user");
      return null;
    }

    return parsed;
  } catch {
    localStorage.removeItem("user");
    return null;
  }
}

function getStoredToken(): string | null {
  return localStorage.getItem("token");
}

export function getRoleRedirect(role: AppRole): string {
  switch (role) {
    case "admin":
      return "/admin";
    case "trainer":
      return "/trainer";
    case "member":
      return "/member";
    default:
      return "/login";
  }
}

export function getUserDisplayName(user: AuthUser | null): string {
  if (!user) return "";
  return `${user.first_name} ${user.last_name}`.trim();
}

export function getUserInitials(user: AuthUser | null): string {
  if (!user) return "U";

  const first = user.first_name?.[0] ?? "";
  const last = user.last_name?.[0] ?? "";
  const initials = `${first}${last}`.toUpperCase();

  return initials || "U";
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(getStoredUser);
  const [token, setToken] = useState<string | null>(getStoredToken);

  const setAuth = (nextToken: string, nextUser: AuthUser) => {
    localStorage.setItem("token", nextToken);
    localStorage.setItem("user", JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  };

  const clearAuth = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      token,
      role: user?.role ?? null,
      isAuthenticated: !!token && !!user,
      setAuth,
      clearAuth,
    }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return ctx;
}