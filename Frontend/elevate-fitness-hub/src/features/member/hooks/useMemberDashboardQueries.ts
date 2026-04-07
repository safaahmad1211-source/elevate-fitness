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
    queryKey: queryKeys.member.profileSummary(userId ?? ""),
    queryFn: async () => {
      const { data, error } = await memberData.fetchMemberProfileSummary(userId!);
      if (error) throw error;
      return data;
    },
    enabled: !!userId,
  });
}

export function useActiveMembershipQuery(memberId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.member.activeMembership(memberId ?? ""),
    queryFn: async () => {
      const { data, error } = await memberData.fetchActiveMembership(memberId!);
      if (error) throw error;
      return data;
    },
    enabled: !!memberId,
  });
}

export function useProgressEntriesQuery(memberId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.member.progressEntries(memberId ?? ""),
    queryFn: async () => {
      const { data, error } = await memberData.fetchProgressEntries(memberId!);
      if (error) throw error;
      return data;
    },
    enabled: !!memberId,
  });
}

export function useWeeklyWorkoutLogsQuery(memberId: string | undefined, weekStartIsoDate: string) {
  return useQuery({
    queryKey: queryKeys.member.weeklyWorkouts(memberId ?? "", weekStartIsoDate),
    queryFn: async () => {
      const { data, error } = await memberData.fetchWeeklyWorkoutLogs(memberId!, weekStartIsoDate);
      if (error) throw error;
      return data;
    },
    enabled: !!memberId && !!weekStartIsoDate,
  });
}
