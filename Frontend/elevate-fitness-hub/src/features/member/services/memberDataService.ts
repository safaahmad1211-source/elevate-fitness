import { supabase } from "@/integrations/supabase/client";

export async function fetchMemberProfileSummary(userId: string) {
  return supabase
    .from("profiles")
    .select("id, first_name, last_name, email, role, avatar_url")
    .eq("id", userId)
    .single();
}

export async function fetchActiveMembership(memberId: string) {
  return supabase
    .from("memberships")
    .select(`
      status,
      membership_plan:membership_plans (
        name
      )
    `)
    .eq("member_id", memberId)
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
}

export async function fetchProgressEntries(memberId: string) {
  return supabase
    .from("progress_entries")
    .select("id, weight, progress_date")
    .eq("member_id", memberId)
    .order("progress_date", { ascending: true });
}

export async function fetchWeeklyWorkoutLogs(memberId: string, weekStartIsoDate: string) {
  return supabase
    .from("workout_logs")
    .select("id, completed_at, member_id")
    .eq("member_id", memberId)
    .gte("completed_at", weekStartIsoDate);
}
