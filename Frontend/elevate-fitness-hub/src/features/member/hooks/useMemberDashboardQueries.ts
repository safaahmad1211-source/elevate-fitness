import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { queryKeys } from "@/lib/queryKeys";
import * as memberData from "../services/memberDataService";
import type { MemberProfileSummary } from "../types";

export function useMemberDashboardUserId() {
  const { user } = useAuth();
  return user?.id ?? null;
}

export function useStartOfWeekIsoDate() {
  return useMemo(() => {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);
    return startOfWeek.toISOString().split("T")[0];
  }, []);
}

export function useMemberProfileSummaryQuery() {
  const { user } = useAuth();

  const profileUser: MemberProfileSummary | null = user
    ? {
      id: user.id,
      first_name:
        "first_name" in user
          ? (user as { first_name?: string | null }).first_name ?? null
          : null,
      last_name:
        "last_name" in user
          ? (user as { last_name?: string | null }).last_name ?? null
          : null,
      email: user.email,
      role: user.role,
      avatar_url:
        "avatar_url" in user
          ? (user as { avatar_url?: string | null }).avatar_url ?? null
          : null,
    }
    : null;

  return useQuery({
    queryKey: queryKeys.member.profileSummary(String(user?.id ?? "")),
    queryFn: async () => {
      const { data, error } = await memberData.fetchMemberProfileSummary(profileUser);
      if (error) throw error;
      return data;
    },
    enabled: user !== null,
  });
}

export function useActiveMembershipQuery(memberId: number | undefined) {
  return useQuery({
    queryKey: queryKeys.member.activeMembership(String(memberId ?? "")),
    queryFn: async () => {
      const { data, error } = await memberData.fetchActiveMembership(
        String(memberId!)
      );
      if (error) throw error;
      return data;
    },
    enabled: memberId !== undefined,
  });
}

export function useProgressEntriesQuery(memberId: number | undefined) {
  return useQuery({
    queryKey: queryKeys.member.progressEntries(String(memberId ?? "")),
    queryFn: async () => {
      const { data, error } = await memberData.fetchProgressEntries(
        String(memberId!)
      );
      if (error) throw error;
      return data;
    },
    enabled: memberId !== undefined,
  });
}

export function useWeeklyWorkoutLogsQuery(
  memberId: number | undefined,
  weekStartIsoDate: string
) {
  return useQuery({
    queryKey: queryKeys.member.weeklyWorkouts(
      String(memberId ?? ""),
      weekStartIsoDate
    ),
    queryFn: async () => {
      const { data, error } = await memberData.fetchWeeklyWorkoutLogs(
        String(memberId!),
        weekStartIsoDate
      );
      if (error) throw error;
      return data;
    },
    enabled: memberId !== undefined && !!weekStartIsoDate,
  });
}