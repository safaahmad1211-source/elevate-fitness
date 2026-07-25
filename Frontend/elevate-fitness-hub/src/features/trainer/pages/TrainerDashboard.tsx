import StatCard from "@/components/shared/StatCard";
import { Users, Calendar, AlertTriangle, Clock, ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  chartTooltipStyle,
  clientAlerts,
  recentClients,
  todaySchedule,
  weeklyLoad,
} from "@/features/trainer/dashboard/data";

export default function TrainerDashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Good morning, Coach 💪</h2>
          <p className="text-muted-foreground text-sm mt-1">You have 5 sessions scheduled for today.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/trainer/messages">
            <Button variant="outline" size="sm" className="text-xs font-medium gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" /> Messages
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Clients" value="24" change="+3 this month" changeType="positive" icon={<Users className="w-4.5 h-4.5" />} />
        <StatCard label="Today's Sessions" value="5" change="Next: 7:00 AM" changeType="neutral" icon={<Calendar className="w-4.5 h-4.5" />} />
        <StatCard label="This Week" value="22" change="Sessions completed" changeType="positive" icon={<Clock className="w-4.5 h-4.5" />} />
        <StatCard label="Alerts" value="3" change="Need attention" changeType="negative" icon={<AlertTriangle className="w-4.5 h-4.5" />} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold font-display text-[15px]">Today's Schedule</h3>
              <p className="text-xs text-muted-foreground mt-0.5">5 sessions remaining</p>
            </div>
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-foreground">Full Calendar</Button>
          </div>
          <div className="space-y-2">
            {todaySchedule.map((s, i) => (
              <div key={i} className="flex items-center justify-between p-3.5 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors group">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono text-muted-foreground w-16 shrink-0">{s.time}</span>
                  <div className="w-0.5 h-8 rounded-full bg-primary/30" />
                  <div>
                    <p className="text-sm font-medium">{s.client}</p>
                    <p className="text-xs text-muted-foreground">{s.type}</p>
                  </div>
                </div>
                <span className={`text-2xs px-2.5 py-1 rounded-full font-medium ${
                  s.status === "confirmed" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                }`}>{s.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="space-y-4">
          <div className="glass-card p-6">
            <h3 className="font-semibold font-display text-[15px] mb-4">Client Alerts</h3>
            <div className="space-y-2">
              {clientAlerts.map((a, i) => (
                <div key={i} className="p-3.5 rounded-lg bg-secondary/30 hover:bg-secondary/40 transition-colors">
                  <p className="text-sm font-medium">{a.client}</p>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
                    {a.type === "warning" && <AlertTriangle className="w-3 h-3 text-warning" />}
                    {a.type === "info" && <Clock className="w-3 h-3 text-info" />}
                    {a.type === "success" && <CheckCircle2 className="w-3 h-3 text-success" />}
                    {a.alert}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Load */}
          <div className="glass-card p-6">
            <h3 className="font-semibold font-display text-[15px] mb-4">Weekly Load</h3>
            <div className="h-28">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[...weeklyLoad]} barSize={16}>
                  <XAxis dataKey="day" stroke="hsl(220, 10%, 40%)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Bar dataKey="sessions" fill="hsl(220, 90%, 56%)" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Client Progress Overview */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-semibold font-display text-[15px]">Client Progress</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Recent activity from your clients</p>
          </div>
          <Link to="/trainer/clients">
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-foreground gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Button>
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {recentClients.map((c, i) => (
            <div key={i} className="p-4 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                    {c.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{c.name}</p>
                    <p className="text-2xs text-muted-foreground">{c.goal} • {c.lastSeen}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-primary">{c.progress}%</span>
              </div>
              <div className="h-1 rounded-full bg-secondary overflow-hidden">
                <div className="h-full rounded-full bg-primary/60 transition-all duration-700" style={{ width: `${c.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
