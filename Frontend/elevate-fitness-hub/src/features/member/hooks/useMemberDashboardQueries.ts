import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { queryKeys } from "@/lib/queryKeys";
import * as memberData from "../services/memberDataService";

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
  const userId = useMemberDashboardUserId();

  return useQuery({
    queryKey: queryKeys.member.profileSummary(String(userId ?? "")),
    queryFn: async () => {
      const { data, error } = await memberData.fetchMemberProfileSummary(
        String(userId!)
      );
      if (error) throw error;
      return data;
    },
    enabled: userId !== null,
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