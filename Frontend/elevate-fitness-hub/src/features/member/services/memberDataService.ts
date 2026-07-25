import type { AuthUser } from "@/lib/auth/types";
import type { MemberProfileSummary } from "@/features/member/types";
import { laravelAuthedRequest } from "@/lib/api/laravelClient";

export type MemberDashboardResponse = {
  user: AuthUser;
  membership: {
    status: string;
    plan_name: string | null;
    start_date: string | null;
    end_date: string | null;
    days_remaining: number;
    auto_renew: boolean;
  } | null;
  progress: {
    latest_weight: number | null;
    last_recorded_at: string | null;
    chart: Array<{
      date: string;
      weight: number | null;
    }>;
  };
  workouts: {
    completed_this_week: number;
    recent: Array<{
      id: number;
      workout_name: string;
      workout_type: string | null;
      duration_minutes: number;
      calories_burned: number | null;
      completed_at: string;
    }>;
  };
  stats: {
    total_workouts: number;
    monthly_calories_burned: number;
  };
  nutrition: null;
};

export async function fetchMemberProfileSummary(
  user: MemberProfileSummary | null
): Promise<{ data: MemberProfileSummary | null; error: null }> {
  return {
    data: user,
    error: null,
  };
}

export async function fetchMemberDashboard(
  token: string
): Promise<MemberDashboardResponse> {
  return laravelAuthedRequest<MemberDashboardResponse>("/member/dashboard", {
    token,
  });
}

export async function fetchActiveMembership(_memberId?: number | string) {
  return {
    data: null,
    error: null,
  };
}

export async function fetchProgressEntries(_memberId?: number | string) {
  return {
    data: [],
    error: null,
  };
}

export async function fetchWeeklyWorkoutLogs(_memberId?: number | string) {
  return {
    data: [],
    error: null,
  };
}