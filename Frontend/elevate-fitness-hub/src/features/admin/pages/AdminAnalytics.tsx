import StatCard from "@/components/shared/StatCard";
import { Button } from "@/components/ui/button";
import {
  TrendingUp, Users, DollarSign, Activity, Calendar, Download,
  ArrowUpRight, ArrowDownRight, Target, Zap, Clock, BarChart3,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

const memberGrowth = [
  { month: "Jul", total: 820, new: 45, churned: 12 },
  { month: "Aug", total: 853, new: 52, churned: 19 },
  { month: "Sep", total: 890, new: 56, churned: 19 },
  { month: "Oct", total: 935, new: 62, churned: 17 },
  { month: "Nov", total: 980, new: 65, churned: 20 },
  { month: "Dec", total: 960, new: 30, churned: 50 },
  { month: "Jan", total: 1010, new: 72, churned: 22 },
  { month: "Feb", total: 1065, new: 78, churned: 23 },
  { month: "Mar", total: 1128, new: 85, churned: 22 },
];

const retentionCohort = [
  { cohort: "Jan '26", m1: 100, m2: 88, m3: 82, m4: null },
  { cohort: "Feb '26", m1: 100, m2: 91, m3: 85, m4: null },
  { cohort: "Mar '26", m1: 100, m2: 89, m3: null, m4: null },
];

const revenueBreakdown = [
  { name: "Subscriptions", value: 68, color: "hsl(220, 90%, 56%)" },
  { name: "Personal Training", value: 18, color: "hsl(16, 90%, 55%)" },
  { name: "Class Packs", value: 8, color: "hsl(152, 69%, 40%)" },
  { name: "Merchandise", value: 4, color: "hsl(38, 92%, 50%)" },
  { name: "Other", value: 2, color: "hsl(200, 90%, 55%)" },
];

const hourlyAttendance = [
  { hour: "5AM", count: 18 }, { hour: "6AM", count: 45 }, { hour: "7AM", count: 72 },
  { hour: "8AM", count: 58 }, { hour: "9AM", count: 35 }, { hour: "10AM", count: 28 },
  { hour: "11AM", count: 22 }, { hour: "12PM", count: 48 }, { hour: "1PM", count: 32 },
  { hour: "2PM", count: 18 }, { hour: "3PM", count: 15 }, { hour: "4PM", count: 25 },
  { hour: "5PM", count: 65 }, { hour: "6PM", count: 78 }, { hour: "7PM", count: 62 },
  { hour: "8PM", count: 38 }, { hour: "9PM", count: 22 }, { hour: "10PM", count: 12 },
];

const engagementMetrics = [
  { metric: "App Sessions / Member", value: "4.2/week", change: "+18%", positive: true },
  { metric: "Class Attendance Rate", value: "76%", change: "+5%", positive: true },
  { metric: "Workout Completion", value: "68%", change: "+12%", positive: true },
  { metric: "Meal Plan Adherence", value: "54%", change: "-3%", positive: false },
  { metric: "Avg. Visit Duration", value: "72 min", change: "+8 min", positive: true },
  { metric: "Trainer Rating", value: "4.8/5", change: "+0.1", positive: true },
];

const churnReasons = [
  { reason: "Price too high", pct: 28 },
  { reason: "Moved away", pct: 22 },
  { reason: "Not using enough", pct: 18 },
  { reason: "Schedule conflicts", pct: 15 },
  { reason: "Switched to competitor", pct: 10 },
  { reason: "Other", pct: 7 },
];

const tooltipStyle = {
  background: "hsl(225, 20%, 8%)", border: "1px solid hsl(225, 12%, 16%)",
  borderRadius: "8px", color: "hsl(0, 0%, 96%)", fontSize: "12px",
};

export default function AdminAnalytics() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Analytics & Insights</h2>
          <p className="text-sm text-muted-foreground mt-1">Deep-dive into business performance</p>
        </div>
        <Button size="sm" variant="outline" className="text-xs gap-1.5">
          <Download className="w-3.5 h-3.5" /> Export Report
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Monthly Revenue" value="$67,400" change="+14.2% MoM" changeType="positive" icon={<DollarSign className="w-4 h-4" />} />
        <StatCard label="Active Members" value="1,128" change="+63 this month" changeType="positive" icon={<Users className="w-4 h-4" />} />
        <StatCard label="Retention Rate" value="89.2%" change="+1.8%" changeType="positive" icon={<Target className="w-4 h-4" />} />
        <StatCard label="Churn Rate" value="2.1%" change="-0.3%" changeType="positive" icon={<Activity className="w-4 h-4" />} />
      </div>

      {/* Member Growth */}
      <div className="glass-card p-6">
        <h3 className="font-semibold font-display text-[15px] mb-5">Member Growth & Churn</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={memberGrowth}>
              <defs>
                <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(220, 90%, 56%)" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="hsl(220, 90%, 56%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 12%, 13%)" vertical={false} />
              <XAxis dataKey="month" stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Area type="monotone" dataKey="total" stroke="hsl(220, 90%, 56%)" fill="url(#growthGrad)" strokeWidth={2} name="Total Members" />
              <Area type="monotone" dataKey="new" stroke="hsl(152, 69%, 40%)" fill="hsl(152, 69%, 40%)" fillOpacity={0.1} strokeWidth={2} name="New" />
              <Area type="monotone" dataKey="churned" stroke="hsl(0, 72%, 51%)" fill="hsl(0, 72%, 51%)" fillOpacity={0.1} strokeWidth={2} name="Churned" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Hourly Attendance */}
        <div className="glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-5">Peak Hours (Avg. Daily Attendance)</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyAttendance}>
                <XAxis dataKey="hour" stroke="hsl(220, 10%, 40%)" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" radius={[3, 3, 0, 0]}>
                  {hourlyAttendance.map((entry, idx) => (
                    <Cell key={idx} fill={entry.count > 60 ? "hsl(16, 90%, 55%)" : entry.count > 40 ? "hsl(220, 90%, 56%)" : "hsl(220, 90%, 56%)"} opacity={entry.count > 60 ? 1 : 0.4} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Breakdown */}
        <div className="glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-5">Revenue Breakdown</h3>
          <div className="flex items-center gap-6">
            <div className="h-48 w-48 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={revenueBreakdown} innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={3}>
                    {revenueBreakdown.map((entry, idx) => <Cell key={idx} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2.5 flex-1">
              {revenueBreakdown.map((s, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                    <span className="text-xs">{s.name}</span>
                  </div>
                  <span className="text-xs font-semibold">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Engagement */}
        <div className="glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-5">Engagement Metrics</h3>
          <div className="space-y-2">
            {engagementMetrics.map((m, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
                <span className="text-sm">{m.metric}</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold">{m.value}</span>
                  <span className={`text-xs font-medium flex items-center gap-0.5 ${m.positive ? "text-success" : "text-destructive"}`}>
                    {m.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {m.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Churn */}
        <div className="glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-5">Churn Reasons</h3>
          <div className="space-y-3">
            {churnReasons.map((r, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm">{r.reason}</span>
                  <span className="text-xs font-semibold">{r.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full rounded-full bg-destructive/60 transition-all duration-700" style={{ width: `${r.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Retention Cohort */}
      <div className="glass-card p-6">
        <h3 className="font-semibold font-display text-[15px] mb-5">Retention Cohort Analysis</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left p-3 metric-label">Cohort</th>
                <th className="text-center p-3 metric-label">Month 1</th>
                <th className="text-center p-3 metric-label">Month 2</th>
                <th className="text-center p-3 metric-label">Month 3</th>
              </tr>
            </thead>
            <tbody>
              {retentionCohort.map((c, i) => (
                <tr key={i} className="border-b border-border/20">
                  <td className="p-3 font-medium">{c.cohort}</td>
                  {[c.m1, c.m2, c.m3].map((v, j) => (
                    <td key={j} className="p-3 text-center">
                      {v !== null ? (
                        <span className={`inline-flex px-3 py-1 rounded-md text-xs font-bold ${v >= 85 ? "bg-success/15 text-success" : v >= 70 ? "bg-warning/15 text-warning" : "bg-destructive/15 text-destructive"}`}>
                          {v}%
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
