import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

export async function fetchProfileByUserId(userId: string) {
  return supabase.from("profiles").select("*").eq("id", userId).single();
}

export async function fetchProfileRole(userId: string) {
  return supabase.from("profiles").select("role").eq("id", userId).maybeSingle();
}

export async function updateProfileByUserId(userId: string, patch: Database["public"]["Tables"]["profiles"]["Update"]) {
  return supabase.from("profiles").update(patch).eq("id", userId);
}
