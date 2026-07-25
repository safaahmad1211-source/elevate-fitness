import { useEffect, useMemo, useState } from "react";
import { fetchMemberDashboard, type MemberDashboardResponse } from "../services/memberDataService";

type UseMemberDashboardDataOptions = {
    token: string | null;
    onUnauthenticated: () => void;
};

export function useMemberDashboardData({ token, onUnauthenticated }: UseMemberDashboardDataOptions) {
    const [data, setData] = useState<MemberDashboardResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;

        async function loadDashboard() {
            if (!token) {
                setError("You are not authenticated.");
                setIsLoading(false);
                return;
            }

            try {
                setIsLoading(true);
                setError(null);

                const result = await fetchMemberDashboard(token);

                if (!active) return;
                setData(result);
            } catch (err) {
                if (!active) return;

                const message = err instanceof Error ? err.message : "Failed to load dashboard.";
                setError(message);

                if (message.toLowerCase().includes("unauthenticated")) {
                    onUnauthenticated();
                }
            } finally {
                if (active) {
                    setIsLoading(false);
                }
            }
        }

        loadDashboard();

        return () => {
            active = false;
        };
    }, [token, onUnauthenticated]);

    const firstName = data?.user?.first_name?.trim() || "Member";
    const fullName = useMemo(() => {
        if (!data?.user) return "Member";

        return [data.user.first_name, data.user.last_name]
            .filter((value): value is string => Boolean(value && value.trim()))
            .join(" ")
            .trim() || "Member";
    }, [data]);

    const progressChart = data?.progress.chart ?? [];
    const latestWeight = data?.progress.latest_weight ?? null;
    const weeklyCompleted = data?.workouts.completed_this_week ?? 0;

    const weightChartData = progressChart.map((entry) => ({
        date: new Date(entry.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
        }),
        weight: entry.weight,
    }));

    const firstWeight = progressChart.length > 0 ? progressChart[0]?.weight ?? null : null;
    const lastWeight =
        progressChart.length > 0
            ? progressChart[progressChart.length - 1]?.weight ?? null
            : null;

    const weightChange =
        firstWeight !== null && lastWeight !== null ? lastWeight - firstWeight : null;
    const weightChangeLabel =
        weightChange === null
            ? "No trend yet"
            : `${weightChange > 0 ? "+" : ""}${weightChange.toFixed(1)} kg change`;
    const totalWeightLossLabel =
        weightChange === null
            ? "No trend yet"
            : `${weightChange > 0 ? "+" : ""}${weightChange.toFixed(1)} kg`;

    return {
        data,
        error,
        isLoading,
        firstName,
        fullName,
        latestWeight,
        weeklyCompleted,
        weightChartData,
        weightChange,
        weightChangeLabel,
        totalWeightLossLabel,
    };
}
