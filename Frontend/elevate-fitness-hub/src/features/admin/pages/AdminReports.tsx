import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell } from "recharts";
import { Download, TrendingUp, Users, DollarSign, Calendar } from "lucide-react";

const monthlyRevenue = [
  { month: "Jul", revenue: 38000 }, { month: "Aug", revenue: 40500 }, { month: "Sep", revenue: 41200 },
  { month: "Oct", revenue: 42500 }, { month: "Nov", revenue: 44800 }, { month: "Dec", revenue: 46200 },
  { month: "Jan", revenue: 48500 }, { month: "Feb", revenue: 52100 }, { month: "Mar", revenue: 55800 },
];

const retentionData = [
  { month: "Oct", rate: 88 }, { month: "Nov", rate: 89 }, { month: "Dec", rate: 87 },
  { month: "Jan", rate: 90 }, { month: "Feb", rate: 91 }, { month: "Mar", rate: 92 },
];

const attendanceByDay = [
  { day: "Mon", attendance: 145 }, { day: "Tue", attendance: 132 }, { day: "Wed", attendance: 164 },
  { day: "Thu", attendance: 128 }, { day: "Fri", attendance: 158 }, { day: "Sat", attendance: 186 }, { day: "Sun", attendance: 95 },
];

const revenueByPlan = [
  { name: "Basic", value: 5220, color: "hsl(220, 10%, 40%)" },
  { name: "Premium", value: 12390, color: "hsl(220, 90%, 56%)" },
  { name: "VIP", value: 9108, color: "hsl(16, 90%, 55%)" },
  { name: "Add-ons", value: 3200, color: "hsl(152, 69%, 40%)" },
];

const tooltipStyle = {
  background: "hsl(225, 20%, 8%)", border: "1px solid hsl(225, 12%, 16%)",
  borderRadius: "8px", color: "hsl(0, 0%, 96%)", fontSize: "12px",
  boxShadow: "0 8px 32px -4px rgba(0,0,0,0.4)",
};

export default function AdminReports() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Reports & Analytics</h2>
          <p className="text-sm text-muted-foreground mt-1">Business intelligence and performance metrics</p>
        </div>
        <Button variant="outline" size="sm" className="text-xs gap-1.5"><Download className="w-3.5 h-3.5" /> Download PDF</Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Annual Revenue", value: "$485,200", change: "+18.3% YoY", icon: <DollarSign className="w-4 h-4" /> },
          { label: "Member Retention", value: "92%", change: "+4% vs Q3", icon: <Users className="w-4 h-4" /> },
          { label: "Avg. LTV", value: "$1,450", change: "+$120 YoY", icon: <TrendingUp className="w-4 h-4" /> },
          { label: "Class Utilization", value: "84%", change: "Across all classes", icon: <Calendar className="w-4 h-4" /> },
        ].map((s, i) => (
          <div key={i} className="glass-card p-5">
            <div className="flex items-start justify-between mb-3">
              <p className="metric-label">{s.label}</p>
              <div className="w-9 h-9 rounded-lg bg-primary/8 flex items-center justify-center text-primary/70">{s.icon}</div>
            </div>
            <p className="stat-value">{s.value}</p>
            <p className="text-xs text-success mt-1 font-medium">{s.change}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-6">Monthly Revenue</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyRevenue}>
                <defs>
                  <linearGradient id="repRevGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(220, 90%, 56%)" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="hsl(220, 90%, 56%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 12%, 13%)" vertical={false} />
                <XAxis dataKey="month" stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]} />
                <Area type="monotone" dataKey="revenue" stroke="hsl(220, 90%, 56%)" fill="url(#repRevGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-6">Member Retention Rate</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={retentionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 12%, 13%)" vertical={false} />
                <XAxis dataKey="month" stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} domain={[80, 100]} tickFormatter={(v) => `${v}%`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v}%`, "Retention"]} />
                <Line type="monotone" dataKey="rate" stroke="hsl(152, 69%, 40%)" strokeWidth={2} dot={{ fill: "hsl(152, 69%, 40%)", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-6">Attendance by Day</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceByDay} barSize={24}>
                <XAxis dataKey="day" stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="attendance" fill="hsl(220, 90%, 56%)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-4">Revenue by Plan</h3>
          <div className="h-40 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={revenueByPlan} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value" stroke="none">
                  {revenueByPlan.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {revenueByPlan.map((p, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="text-muted-foreground">{p.name}</span>
                </div>
                <span className="font-medium">${p.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-4">Key Insights</h3>
          <div className="space-y-3">
            {[
              { insight: "Saturday has highest attendance (186 avg). Consider adding more weekend classes.", type: "success" },
              { insight: "VIP plan has highest LTV at $2,180. Focus upselling Premium → VIP.", type: "info" },
              { insight: "Sunday attendance is low (95 avg). Review Sunday class schedule.", type: "warning" },
              { insight: "Retention improved 4% after introducing progress tracking feature.", type: "success" },
            ].map((ins, i) => (
              <div key={i} className={`p-3 rounded-lg text-xs leading-relaxed ${
                ins.type === "success" ? "bg-success/5 text-success border border-success/10" :
                ins.type === "info" ? "bg-info/5 text-info border border-info/10" :
                "bg-warning/5 text-warning border border-warning/10"
              }`}>
                {ins.insight}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
