import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { Session, User } from "@supabase/supabase-js";
import { queryClient } from "@/app/providers/queryClient";
import * as authSession from "@/features/auth/services/authSessionService";
import * as profileService from "@/features/auth/services/profileService";
import { queryKeys } from "@/lib/queryKeys";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import type { AppRole } from "@/lib/auth/redirects";

interface Profile {
  id: string;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
  phone: string | null;
  role: AppRole;
  gender: string | null;
  date_of_birth: string | null;
  emergency_contact: string | null;
  avatar_url: string | null;
}

interface SignUpResult {
  error: string | null;
  requiresEmailConfirmation: boolean;
}

interface AuthContextType {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  role: AppRole | null;
  loading: boolean;
  signUp: (email: string, password: string, firstName: string, lastName: string) => Promise<SignUpResult>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: string | null }>;
  updateProfile: (data: Partial<Profile>) => Promise<{ error: string | null }>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async (userId: string) => {
    const { data, error } = await profileService.fetchProfileByUserId(userId);

    if (error) {
      console.error("[Auth] Failed to fetch profile:", error);
      return;
    }

    setProfile(data as Profile);
  }, []);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);

      if (newSession?.user) {
        setTimeout(() => {
          fetchProfile(newSession.user.id).catch((error) => {
            console.error("[Auth] Deferred profile fetch failed:", error);
          });
        }, 0);
      } else {
        setProfile(null);
      }

      if (event === "INITIAL_SESSION") {
        setLoading(false);
      }
    });

    supabase.auth.getSession().then(({ data: { session: initialSession } }) => {
      setSession(initialSession);
      setUser(initialSession?.user ?? null);
      if (initialSession?.user) {
        fetchProfile(initialSession.user.id).catch((error) => {
          console.error("[Auth] Initial profile fetch failed:", error);
        });
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [fetchProfile]);

  const signUp = async (email: string, password: string, firstName: string, lastName: string): Promise<SignUpResult> => {
    try {
      const { data, error } = await authSession.signUpWithPassword(email, password, {
        data: { first_name: firstName, last_name: lastName },
        emailRedirectTo: window.location.origin,
      });

      if (error) {
        console.error("[Auth] signUp failed:", error);
        return { error: error.message, requiresEmailConfirmation: false };
      }

      return {
        error: null,
        requiresEmailConfirmation: !data.session,
      };
    } catch (error) {
      console.error("[Auth] Unexpected signUp error:", error);
      return {
        error: error instanceof Error ? error.message : "Unexpected signup error",
        requiresEmailConfirmation: false,
      };
    }
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await authSession.signInWithPassword(email, password);
    return { error: error?.message ?? null };
  };

  const signOut = async () => {
    await authSession.signOutClient();
    setProfile(null);
  };

  const resetPassword = async (email: string) => {
    const { error } = await authSession.resetPasswordForEmail(email, `${window.location.origin}/reset-password`);
    return { error: error?.message ?? null };
  };

  const updateProfile = async (data: Partial<Profile>) => {
    if (!user) return { error: "Not authenticated" };
    const { error } = await profileService.updateProfileByUserId(
      user.id,
      data as Database["public"]["Tables"]["profiles"]["Update"],
    );
    if (!error) {
      await fetchProfile(user.id);
      await queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile(user.id) });
      await queryClient.invalidateQueries({ queryKey: queryKeys.member.profileSummary(user.id) });
    }
    return { error: error?.message ?? null };
  };

  const refreshProfile = async () => {
    if (user) await fetchProfile(user.id);
  };

  const role = profile?.role ?? null;

  return (
    <AuthContext.Provider
      value={{ session, user, profile, role, loading, signUp, signIn, signOut, resetPassword, updateProfile, refreshProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export { getRoleRedirect } from "@/lib/auth/redirects";
