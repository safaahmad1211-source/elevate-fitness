import { supabase } from "@/integrations/supabase/client";

export async function signUpWithPassword(
  email: string,
  password: string,
  options: { data: { first_name: string; last_name: string }; emailRedirectTo: string },
) {
  return supabase.auth.signUp({
    email,
    password,
    options: {
      data: options.data,
      emailRedirectTo: options.emailRedirectTo,
    },
  });
}

export async function signInWithPassword(email: string, password: string) {
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signOutClient() {
  return supabase.auth.signOut();
}

export async function resetPasswordForEmail(email: string, redirectTo: string) {
  return supabase.auth.resetPasswordForEmail(email, { redirectTo });
}

export async function updateUserPassword(password: string) {
  return supabase.auth.updateUser({ password });
}

export async function getAuthUserId() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  return { userId: user?.id ?? null, error };
}
