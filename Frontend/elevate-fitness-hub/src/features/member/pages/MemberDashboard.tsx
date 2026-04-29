import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  Dumbbell,
  Apple,
  TrendingUp,
  Target,
  Flame,
  Droplets,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import StatCard from "@/components/shared/StatCard";
import { useAuth } from "@/contexts/AuthContext";
import {
  fetchMemberDashboard,
  type MemberDashboardResponse,
} from "@/features/member/services/memberDataService";

const quickActions = [
  { label: "Book a Class", icon: <Calendar className="w-4 h-4" />, path: "/member/classes" },
  { label: "Log Workout", icon: <Dumbbell className="w-4 h-4" />, path: "/member/workouts" },
  { label: "View Meal Plan", icon: <Apple className="w-4 h-4" />, path: "/member/meals" },
  { label: "Track Progress", icon: <TrendingUp className="w-4 h-4" />, path: "/member/progress" },
];

const tooltipStyle = {
  background: "hsl(225, 20%, 8%)",
  border: "1px solid hsl(225, 12%, 16%)",
  borderRadius: "8px",
  color: "hsl(0, 0%, 96%)",
  fontSize: "12px",
  boxShadow: "0 8px 32px -4px rgba(0,0,0,0.4)",
};

export default function MemberDashboard() {
  const { token, clearAuth } = useAuth();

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

        const message =
          err instanceof Error ? err.message : "Failed to load dashboard.";
        setError(message);

        if (message.toLowerCase().includes("unauthenticated")) {
          clearAuth();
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
  }, [token, clearAuth]);

  const firstName = data?.user?.first_name?.trim() || "Member";

  const fullName = useMemo(() => {
    if (!data?.user) return "Member";

    return [data.user.first_name, data.user.last_name]
      .filter((value): value is string => Boolean(value && value.trim()))
      .join(" ")
      .trim() || "Member";
  }, [data]);

  const latestWeight = data?.progress.latest_weight ?? null;
  const progressChart = data?.progress.chart ?? [];
  const weeklyCompleted = data?.workouts.completed_this_week ?? 0;

  const weightChartData = progressChart.map((entry) => ({
    date: new Date(entry.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    weight: entry.weight,
  }));

  const firstWeight =
    progressChart.length > 0 ? progressChart[0]?.weight ?? null : null;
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

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-2xl font-bold font-display">Loading dashboard...</h2>
          <p className="text-muted-foreground text-sm mt-1">
            Please wait while we load your real member data.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-2xl font-bold font-display">Dashboard unavailable</h2>
          <p className="text-sm text-destructive mt-1">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">
            Welcome back, {firstName} 👋
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            Here's your fitness overview for today.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {quickActions.map((a, i) => (
          <Link key={i} to={a.path} className="interactive-card p-4 flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-primary/8 flex items-center justify-center text-primary group-hover:bg-primary/15 transition-colors">
              {a.icon}
            </div>
            <span className="text-sm font-medium">{a.label}</span>
          </Link>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Membership"
          value={data?.membership?.plan_name || "No active plan"}
          change={data?.membership?.status || "Inactive"}
          changeType={data?.membership?.status === "active" ? "positive" : "neutral"}
          icon={<Target className="w-4.5 h-4.5" />}
        />

        <StatCard
          label="This Week"
          value={`${weeklyCompleted}`}
          change="Workouts completed"
          changeType={weeklyCompleted > 0 ? "positive" : "neutral"}
          icon={<Dumbbell className="w-4.5 h-4.5" />}
        />

        <StatCard
          label="Calories This Month"
          value={
            typeof data?.stats.monthly_calories_burned === "number"
              ? `${data.stats.monthly_calories_burned}`
              : "Not connected"
          }
          change="From real workout logs"
          changeType="neutral"
          icon={<Flame className="w-4.5 h-4.5" />}
        />

        <StatCard
          label="Weight"
          value={latestWeight !== null ? `${latestWeight} kg` : "No data"}
          change={weightChangeLabel}
          changeType={weightChange !== null && weightChange < 0 ? "positive" : "neutral"}
          icon={<TrendingUp className="w-4.5 h-4.5" />}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="glass-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold font-display text-[15px]">Weight Progress</h3>
              <p className="text-xs text-muted-foreground">Real progress data</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold">{totalWeightLossLabel}</p>
              <p className="text-2xs text-muted-foreground">overall change</p>
            </div>
          </div>

          <div className="h-[260px]">
            {weightChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weightChartData}>
                  <defs>
                    <linearGradient id="weightFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="currentColor" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="currentColor" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="date" tickLine={false} axisLine={false} fontSize={12} />
                  <YAxis tickLine={false} axisLine={false} fontSize={12} domain={["dataMin - 1", "dataMax + 1"]} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area
                    type="monotone"
                    dataKey="weight"
                    stroke="hsl(var(--primary))"
                    fillOpacity={1}
                    fill="url(#weightFill)"
                    strokeWidth={2.5}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-muted-foreground">
                No progress data yet
              </div>
            )}
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold font-display text-[15px]">Nutrition Snapshot</h3>
              <p className="text-xs text-muted-foreground">{fullName}</p>
            </div>
            <Apple className="w-4 h-4 text-primary" />
          </div>

          <div className="rounded-lg border border-border/40 bg-secondary/20 p-4">
            <p className="text-sm font-medium">Not connected yet</p>
            <p className="text-xs text-muted-foreground mt-1">
              Nutrition tracking is still using placeholder UI and should be migrated after the member dashboard data flow is stable.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-border/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Water Intake</p>
                <p className="text-sm font-semibold flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-info" /> Not connected
                </p>
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: 8 }, (_, i) => (
                  <div
                    key={i}
                    className="w-2 h-6 rounded-full bg-secondary"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}