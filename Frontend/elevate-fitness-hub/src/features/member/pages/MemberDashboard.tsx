import { Link } from "react-router-dom";
import {
  Calendar,
  Dumbbell,
  Apple,
  TrendingUp,
  Bell,
  Target,
  Flame,
  Droplets,
  ArrowRight,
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
import { Button } from "@/components/ui/button";
import {
  useMemberProfileSummaryQuery,
  useActiveMembershipQuery,
  useProgressEntriesQuery,
  useWeeklyWorkoutLogsQuery,
  useStartOfWeekIsoDate,
} from "@/features/member/hooks/useMemberDashboardQueries";
import type { MembershipInfo, ProgressEntry } from "@/features/member/types";

const upcomingClasses = [
  { name: "HIIT Blast", time: "Today, 7:00 AM", trainer: "Marcus J.", spots: 2 },
  { name: "Power Yoga", time: "Tomorrow, 6:30 AM", trainer: "Sarah C.", spots: 5 },
  { name: "Spin Cycle", time: "Thu, 7:00 PM", trainer: "Alex R.", spots: 8 },
];

const notifications = [
  { text: "Your trainer updated your workout plan", time: "2h ago", unread: true },
  { text: "New HIIT class added to the schedule", time: "5h ago", unread: true },
  { text: "Payment processed successfully", time: "1d ago", unread: false },
];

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
  const { data: profile, isLoading: loadingProfile } = useMemberProfileSummaryQuery();
  const memberId =
    typeof profile?.id === "number" ? profile.id : undefined;
  const { data: membership, isLoading: loadingMembership } = useActiveMembershipQuery(memberId);
  const { data: progressRaw, isLoading: loadingProgress } = useProgressEntriesQuery(memberId);
  const weekStart = useStartOfWeekIsoDate();
  const { data: workoutsData, isLoading: loadingWorkouts } = useWeeklyWorkoutLogsQuery(memberId, weekStart);

  const progressEntries = (progressRaw ?? []) as ProgressEntry[];
  const membershipTyped = membership as MembershipInfo | null;
  const weeklyCompleted = workoutsData?.length ?? 0;

  const firstName = profile?.first_name?.trim() || "Member";

  const latestWeight =
    progressEntries.length > 0 ? progressEntries[progressEntries.length - 1].weight : null;

  const weightChartData = progressEntries.map((entry) => ({
    date: new Date(entry.progress_date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    weight: entry.weight,
  }));

  const weightChange =
    progressEntries.length > 1
      ? progressEntries[progressEntries.length - 1].weight - progressEntries[0].weight
      : null;

  const weightChangeLabel =
    weightChange === null ? "No trend yet" : `${weightChange > 0 ? "+" : ""}${weightChange} kg change`;

  const totalWeightLossLabel =
    weightChange === null ? "No trend yet" : `${weightChange > 0 ? "+" : ""}${weightChange} kg`;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">
            Welcome back, {loadingProfile ? "..." : firstName} 👋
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
          value={loadingMembership ? "Loading..." : membershipTyped?.membership_plan?.name || "No Plan"}
          change={loadingMembership ? "Please wait" : membershipTyped?.status || "Inactive"}
          changeType={membershipTyped?.status === "active" ? "positive" : "neutral"}
          icon={<Target className="w-4.5 h-4.5" />}
        />
        <StatCard
          label="This Week"
          value={loadingWorkouts ? "Loading..." : `${weeklyCompleted}/5`}
          change="Workouts completed"
          changeType="positive"
          icon={<Dumbbell className="w-4.5 h-4.5" />}
        />
        <StatCard
          label="Calories Today"
          value="1,850"
          change="of 2,100 target"
          changeType="neutral"
          icon={<Flame className="w-4.5 h-4.5" />}
        />
        <StatCard
          label="Weight"
          value={loadingProgress ? "Loading..." : latestWeight !== null ? `${latestWeight} kg` : "No data"}
          change={loadingProgress ? "Please wait" : weightChangeLabel}
          changeType={weightChange !== null && weightChange < 0 ? "positive" : "neutral"}
          icon={<TrendingUp className="w-4.5 h-4.5" />}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold font-display text-[15px]">Weight Progress</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {loadingProgress ? "Loading trend..." : "Real progress data"}
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span
                className={`font-semibold ${weightChange !== null && weightChange < 0 ? "text-success" : "text-muted-foreground"
                  }`}
              >
                {loadingProgress ? "..." : totalWeightLossLabel}
              </span>
              <span className="text-2xs text-muted-foreground">overall change</span>
            </div>
          </div>

          <div className="h-56">
            {loadingProgress ? (
              <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
                Loading progress...
              </div>
            ) : weightChartData.length === 0 ? (
              <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
                No progress data yet
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weightChartData}>
                  <defs>
                    <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(220, 90%, 56%)" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="hsl(220, 90%, 56%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 12%, 13%)" vertical={false} />
                  <XAxis
                    dataKey="date"
                    stroke="hsl(220, 10%, 40%)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="hsl(220, 10%, 40%)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    domain={["dataMin - 2", "dataMax + 2"]}
                  />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area
                    type="monotone"
                    dataKey="weight"
                    stroke="hsl(220, 90%, 56%)"
                    fill="url(#weightGrad)"
                    strokeWidth={2}
                    dot={{ fill: "hsl(220, 90%, 56%)", r: 3, strokeWidth: 0 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold font-display text-[15px]">Today's Macros</h3>
              <p className="text-xs text-muted-foreground mt-0.5">1,850 of 2,100 kcal</p>
            </div>
          </div>

          <div className="space-y-5 mt-4">
            {[
              { label: "Protein", current: 145, target: 180, unit: "g", color: "bg-primary" },
              { label: "Carbs", current: 180, target: 260, unit: "g", color: "bg-success" },
              { label: "Fat", current: 52, target: 70, unit: "g", color: "bg-accent" },
            ].map((m, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-muted-foreground">{m.label}</span>
                  <span className="text-xs font-medium">
                    {m.current}/{m.target}
                    {m.unit}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <div
                    className={`h-full rounded-full ${m.color} transition-all duration-700`}
                    style={{ width: `${(m.current / m.target) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-border/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Water Intake</p>
                <p className="text-sm font-semibold flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-info" /> 6/8 glasses
                </p>
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: 8 }, (_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-6 rounded-full ${i < 6 ? "bg-info/60" : "bg-secondary"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold font-display text-[15px]">Upcoming Classes</h3>
            <Link to="/member/classes">
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-foreground gap-1">
                View All <ArrowRight className="w-3 h-3" />
              </Button>
            </Link>
          </div>

          <div className="space-y-2">
            {upcomingClasses.map((c, i) => (
              <div
                key={i}
                className="p-3.5 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors flex items-center justify-between group"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/8 flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{c.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {c.time} • {c.trainer}
                    </p>
                  </div>
                </div>
                <span className="text-2xs text-muted-foreground">{c.spots} spots left</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold font-display text-[15px] flex items-center gap-2">
              <Bell className="w-4 h-4 text-primary" /> Notifications
            </h3>
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-foreground">
              Mark all read
            </Button>
          </div>

          <div className="space-y-1">
            {notifications.map((n, i) => (
              <div
                key={i}
                className={`flex items-center justify-between p-3 rounded-lg transition-colors ${n.unread ? "bg-primary/4 hover:bg-primary/6" : "hover:bg-secondary/30"
                  }`}
              >
                <div className="flex items-center gap-3">
                  {n.unread && <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />}
                  <p className={`text-sm ${n.unread ? "font-medium" : "text-muted-foreground"}`}>{n.text}</p>
                </div>
                <span className="text-2xs text-muted-foreground whitespace-nowrap ml-4">{n.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
