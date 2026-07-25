import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { AuthContextType, AuthUser, AppRole } from "@/lib/auth/types";
import { ApiError } from "@/lib/api/apiClient";
import { fetchCurrentUser } from "@/features/auth/services/laravelAuthService";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getStoredUser(): AuthUser | null {
  const rawUser = localStorage.getItem("user");
  if (!rawUser) return null;

  try {
    const parsed = JSON.parse(rawUser) as AuthUser;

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

function isValidAuthUser(value: unknown): value is AuthUser {
  if (!value || typeof value !== "object") return false;

  const user = value as AuthUser;

  return (
    typeof user.id === "number" &&
    typeof user.email === "string" &&
    typeof user.role === "string" &&
    typeof user.first_name === "string" &&
    typeof user.last_name === "string"
  );
}

function extractAuthUser(data: unknown): AuthUser | null {
  if (typeof data === "object" && data !== null && "user" in data) {
    const nestedUser = (data as { user: unknown }).user;
    if (isValidAuthUser(nestedUser)) return nestedUser;
  }

  return isValidAuthUser(data) ? data : null;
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

function isUnauthorizedStatus(status: number): boolean {
  return status === 401 || status === 403;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(getStoredUser);
  const [token, setToken] = useState<string | null>(getStoredToken);
  const [isInitializing, setIsInitializing] = useState(true);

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

  useEffect(() => {
    let cancelled = false;

    async function syncMe() {
      if (!token) {
        if (!cancelled) {
          setUser(null);
          setIsInitializing(false);
        }
        return;
      }

      try {
        const data = await fetchCurrentUser(token);
        const nextUser = extractAuthUser(data);

        if (!nextUser) {
          if (!cancelled) {
            clearAuth();
            setIsInitializing(false);
          }
          return;
        }

        if (!cancelled) {
          localStorage.setItem("user", JSON.stringify(nextUser));
          setUser(nextUser);
          setIsInitializing(false);
        }
      } catch (error) {
        if (cancelled) return;

        if (error instanceof ApiError && isUnauthorizedStatus(error.status)) {
          clearAuth();
          setIsInitializing(false);
          return;
        }

        if (import.meta.env.DEV) {
          const status =
            error instanceof ApiError ? error.status : "network/unknown";
          console.warn(
            `[auth] Failed to revalidate session (status: ${status}). Keeping stored auth until the API is reachable.`
          );
        }

        setIsInitializing(false);
      }
    }

    void syncMe();

    return () => {
      cancelled = true;
    };
  }, [token]);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      token,
      role: user?.role ?? null,
      isAuthenticated: !!token && !!user,
      isInitializing,
      setAuth,
      clearAuth,
    }),
    [token, user, isInitializing]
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
