import StatCard from "@/components/shared/StatCard";
import { Users, DollarSign, TrendingUp, Calendar, ArrowUpRight, ArrowDownRight, MoreHorizontal, Activity, CreditCard, UserPlus } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell } from "recharts";
import { Button } from "@/components/ui/button";

const revenueData = [
  { month: "Jan", revenue: 42000, members: 320 },
  { month: "Feb", revenue: 45000, members: 345 },
  { month: "Mar", revenue: 48000, members: 378 },
  { month: "Apr", revenue: 51000, members: 410 },
  { month: "May", revenue: 55000, members: 445 },
  { month: "Jun", revenue: 58000, members: 482 },
];

const planDistribution = [
  { name: "Basic", value: 180, color: "hsl(220, 10%, 40%)" },
  { name: "Premium", value: 210, color: "hsl(220, 90%, 56%)" },
  { name: "VIP", value: 92, color: "hsl(16, 90%, 55%)" },
];

const weeklyAttendance = [
  { day: "Mon", value: 145 }, { day: "Tue", value: 132 }, { day: "Wed", value: 164 },
  { day: "Thu", value: 128 }, { day: "Fri", value: 158 }, { day: "Sat", value: 186 }, { day: "Sun", value: 95 },
];

const recentActivity = [
  { action: "New member signup", detail: "Sarah Williams — Premium Plan", time: "10 min ago", icon: <UserPlus className="w-3.5 h-3.5" />, color: "text-success" },
  { action: "Payment received", detail: "$99.00 from David Kim", time: "1h ago", icon: <CreditCard className="w-3.5 h-3.5" />, color: "text-primary" },
  { action: "Class fully booked", detail: "HIIT Blast — Mon 7:00 AM", time: "2h ago", icon: <Calendar className="w-3.5 h-3.5" />, color: "text-warning" },
  { action: "Trainer assigned", detail: "Marcus J. → Jessica M.", time: "3h ago", icon: <Users className="w-3.5 h-3.5" />, color: "text-info" },
  { action: "Membership renewed", detail: "James Mitchell — VIP Plan", time: "5h ago", icon: <Activity className="w-3.5 h-3.5" />, color: "text-accent" },
];

const topClasses = [
  { name: "HIIT Blast", trainer: "Marcus J.", capacity: 94, enrolled: 28, max: 30 },
  { name: "Power Yoga", trainer: "Sarah C.", capacity: 87, enrolled: 26, max: 30 },
  { name: "Spin Cycle", trainer: "Alex R.", capacity: 80, enrolled: 20, max: 25 },
  { name: "CrossFit WOD", trainer: "Mike T.", capacity: 72, enrolled: 18, max: 25 },
];

const tooltipStyle = {
  background: "hsl(225, 20%, 8%)",
  border: "1px solid hsl(225, 12%, 16%)",
  borderRadius: "8px",
  color: "hsl(0, 0%, 96%)",
  fontSize: "12px",
  boxShadow: "0 8px 32px -4px rgba(0,0,0,0.4)",
};

export default function AdminDashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Admin Overview</h2>
          <p className="text-muted-foreground text-sm mt-1">Key metrics and business performance.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="text-xs font-medium">Export</Button>
          <Button size="sm" className="text-xs font-medium bg-primary text-primary-foreground">Generate Report</Button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Members" value="482" change="+37 this month" changeType="positive" icon={<Users className="w-4.5 h-4.5" />} />
        <StatCard label="Revenue (MTD)" value="$58,400" change="+12.4% vs last month" changeType="positive" icon={<DollarSign className="w-4.5 h-4.5" />} />
        <StatCard label="Growth Rate" value="8.3%" change="Monthly average" changeType="positive" icon={<TrendingUp className="w-4.5 h-4.5" />} />
        <StatCard label="Classes Today" value="12" change="94% avg capacity" changeType="neutral" icon={<Calendar className="w-4.5 h-4.5" />} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold font-display text-[15px]">Revenue Overview</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Monthly revenue for 2026</p>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><MoreHorizontal className="w-4 h-4" /></Button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 12%, 13%)" vertical={false} />
                <XAxis dataKey="month" stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]} cursor={{ fill: "hsl(225, 12%, 10%)" }} />
                <Bar dataKey="revenue" fill="hsl(220, 90%, 56%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Plan Distribution */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold font-display text-[15px]">Plan Distribution</h3>
              <p className="text-xs text-muted-foreground mt-0.5">482 total members</p>
            </div>
          </div>
          <div className="h-48 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={planDistribution} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value" stroke="none">
                  {planDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {planDistribution.map((p, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="text-muted-foreground text-xs">{p.name}</span>
                </div>
                <span className="font-medium text-xs">{p.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Weekly Attendance */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold font-display text-[15px]">Weekly Attendance</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Average daily check-ins</p>
            </div>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyAttendance}>
                <defs>
                  <linearGradient id="attendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(152, 69%, 40%)" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="hsl(152, 69%, 40%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 12%, 13%)" vertical={false} />
                <XAxis dataKey="day" stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="value" stroke="hsl(152, 69%, 40%)" fill="url(#attendGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Classes */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold font-display text-[15px]">Top Classes</h3>
              <p className="text-xs text-muted-foreground mt-0.5">By enrollment capacity</p>
            </div>
          </div>
          <div className="space-y-4">
            {topClasses.map((c, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <div>
                    <span className="text-sm font-medium">{c.name}</span>
                    <span className="text-xs text-muted-foreground ml-2">{c.trainer}</span>
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">{c.enrolled}/{c.max}</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full rounded-full bg-primary/70 transition-all duration-500" style={{ width: `${c.capacity}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold font-display text-[15px]">Recent Activity</h3>
          <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-foreground">View All</Button>
        </div>
        <div className="space-y-1">
          {recentActivity.map((a, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg bg-secondary flex items-center justify-center ${a.color}`}>
                  {a.icon}
                </div>
                <div>
                  <p className="text-sm font-medium">{a.action}</p>
                  <p className="text-xs text-muted-foreground">{a.detail}</p>
                </div>
              </div>
              <span className="text-2xs text-muted-foreground whitespace-nowrap ml-4">{a.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
