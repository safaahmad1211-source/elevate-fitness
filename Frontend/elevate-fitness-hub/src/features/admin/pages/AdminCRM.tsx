import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import StatCard from "@/components/shared/StatCard";
import {
  Users, UserPlus, ArrowRight, Search, Filter, MoreHorizontal,
  Phone, Mail, Calendar, TrendingUp, Target, Zap, Clock, ChevronRight,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const pipelineStages = [
  { stage: "New Lead", count: 34, value: "$4,080", color: "bg-info" },
  { stage: "Contacted", count: 22, value: "$2,640", color: "bg-primary" },
  { stage: "Trial Booked", count: 15, value: "$1,800", color: "bg-warning" },
  { stage: "Trial Complete", count: 8, value: "$960", color: "bg-accent" },
  { stage: "Converted", count: 6, value: "$720", color: "bg-success" },
];

const leads = [
  { id: 1, name: "Sarah Williams", email: "sarah.w@email.com", phone: "+1 555-0234", source: "Website", stage: "New Lead", assignedTo: "Alex R.", createdAt: "Apr 3, 2026", score: 85, lastActivity: "Visited pricing page" },
  { id: 2, name: "Michael Brown", email: "m.brown@email.com", phone: "+1 555-0345", source: "Instagram", stage: "Contacted", assignedTo: "Sarah C.", createdAt: "Apr 2, 2026", score: 72, lastActivity: "Replied to email" },
  { id: 3, name: "Emily Davis", email: "emily.d@email.com", phone: "+1 555-0456", source: "Referral", stage: "Trial Booked", assignedTo: "Marcus J.", createdAt: "Apr 1, 2026", score: 90, lastActivity: "Trial: Apr 5 at 10am" },
  { id: 4, name: "Robert Wilson", email: "r.wilson@email.com", phone: "+1 555-0567", source: "Google Ads", stage: "New Lead", assignedTo: "—", createdAt: "Apr 3, 2026", score: 45, lastActivity: "Form submission" },
  { id: 5, name: "Lisa Chen", email: "l.chen@email.com", phone: "+1 555-0678", source: "Walk-in", stage: "Trial Complete", assignedTo: "Alex R.", createdAt: "Mar 28, 2026", score: 95, lastActivity: "Loved the trial session" },
  { id: 6, name: "James Taylor", email: "j.taylor@email.com", phone: "+1 555-0789", source: "Facebook", stage: "Contacted", assignedTo: "Sarah C.", createdAt: "Mar 30, 2026", score: 60, lastActivity: "No response yet" },
  { id: 7, name: "Amanda Garcia", email: "a.garcia@email.com", phone: "+1 555-0890", source: "Referral", stage: "Converted", assignedTo: "Marcus J.", createdAt: "Mar 20, 2026", score: 98, lastActivity: "Signed Premium plan" },
];

const conversionData = [
  { month: "Oct", leads: 28, converted: 6 },
  { month: "Nov", leads: 35, converted: 9 },
  { month: "Dec", leads: 22, converted: 5 },
  { month: "Jan", leads: 40, converted: 12 },
  { month: "Feb", leads: 38, converted: 10 },
  { month: "Mar", leads: 45, converted: 14 },
];

const sourceData = [
  { name: "Website", value: 35, color: "hsl(220, 90%, 56%)" },
  { name: "Social Media", value: 25, color: "hsl(16, 90%, 55%)" },
  { name: "Referral", value: 22, color: "hsl(152, 69%, 40%)" },
  { name: "Google Ads", value: 12, color: "hsl(38, 92%, 50%)" },
  { name: "Walk-in", value: 6, color: "hsl(200, 90%, 55%)" },
];

const stageStyles: Record<string, string> = {
  "New Lead": "text-info bg-info/10",
  Contacted: "text-primary bg-primary/10",
  "Trial Booked": "text-warning bg-warning/10",
  "Trial Complete": "text-accent bg-accent/10",
  Converted: "text-success bg-success/10",
};

const scoreColor = (s: number) => s >= 80 ? "text-success" : s >= 50 ? "text-warning" : "text-destructive";

const tooltipStyle = {
  background: "hsl(225, 20%, 8%)", border: "1px solid hsl(225, 12%, 16%)",
  borderRadius: "8px", color: "hsl(0, 0%, 96%)", fontSize: "12px",
};

const automations = [
  { name: "Welcome Email", trigger: "New Lead Created", status: "Active", sent: 234 },
  { name: "Follow-up Sequence", trigger: "No response 48h", status: "Active", sent: 156 },
  { name: "Trial Reminder", trigger: "Trial in 24h", status: "Active", sent: 89 },
  { name: "Win-back Campaign", trigger: "Trial no-show", status: "Paused", sent: 42 },
  { name: "Referral Request", trigger: "30 days post-signup", status: "Active", sent: 178 },
];

export default function AdminCRM() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"pipeline" | "leads" | "automations">("pipeline");
  const filtered = leads.filter(l => l.name.toLowerCase().includes(search.toLowerCase()) || l.stage.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">CRM & Lead Management</h2>
          <p className="text-sm text-muted-foreground mt-1">Track leads from first contact to conversion</p>
        </div>
        <Button size="sm" className="text-xs gap-1.5 bg-primary text-primary-foreground">
          <UserPlus className="w-3.5 h-3.5" /> Add Lead
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Leads" value="85" change="+12 this week" changeType="positive" icon={<Users className="w-4 h-4" />} />
        <StatCard label="Conversion Rate" value="31%" change="+4.2% vs last month" changeType="positive" icon={<Target className="w-4 h-4" />} />
        <StatCard label="Avg. Lead Score" value="72" change="+5 points" changeType="positive" icon={<TrendingUp className="w-4 h-4" />} />
        <StatCard label="Avg. Close Time" value="12 days" change="-2 days" changeType="positive" icon={<Clock className="w-4 h-4" />} />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-secondary/30 rounded-lg w-fit">
        {(["pipeline", "leads", "automations"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors capitalize ${tab === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
            {t}
          </button>
        ))}
      </div>

      {tab === "pipeline" && (
        <div className="space-y-6">
          {/* Pipeline Funnel */}
          <div className="glass-card p-6">
            <h3 className="font-semibold font-display text-[15px] mb-5">Sales Pipeline</h3>
            <div className="flex gap-3">
              {pipelineStages.map((s, i) => (
                <div key={i} className="flex-1 text-center">
                  <div className={`h-24 rounded-xl flex flex-col items-center justify-center ${s.color}/8 border border-current/5 mb-3`}>
                    <p className="text-2xl font-bold font-display">{s.count}</p>
                    <p className="text-2xs text-muted-foreground">{s.value}</p>
                  </div>
                  <p className="text-xs font-medium">{s.stage}</p>
                  {i < pipelineStages.length - 1 && (
                    <div className="hidden" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            <div className="glass-card p-6">
              <h3 className="font-semibold font-display text-[15px] mb-5">Lead Conversion Trend</h3>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={conversionData}>
                    <XAxis dataKey="month" stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="leads" fill="hsl(220, 90%, 56%)" radius={[4, 4, 0, 0]} opacity={0.3} />
                    <Bar dataKey="converted" fill="hsl(152, 69%, 40%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-semibold font-display text-[15px] mb-5">Lead Sources</h3>
              <div className="flex items-center gap-6">
                <div className="h-48 w-48 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={sourceData} innerRadius={45} outerRadius={75} dataKey="value" paddingAngle={3}>
                        {sourceData.map((entry, idx) => <Cell key={idx} fill={entry.color} />)}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2.5 flex-1">
                  {sourceData.map((s, i) => (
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
        </div>
      )}

      {tab === "leads" && (
        <div className="space-y-4">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search leads..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-secondary/50 border-border/50 h-9 text-sm" />
          </div>
          <div className="glass-card overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left p-4 metric-label">Lead</th>
                  <th className="text-left p-4 metric-label hidden md:table-cell">Source</th>
                  <th className="text-left p-4 metric-label">Stage</th>
                  <th className="text-left p-4 metric-label hidden lg:table-cell">Score</th>
                  <th className="text-left p-4 metric-label hidden lg:table-cell">Assigned</th>
                  <th className="text-left p-4 metric-label hidden xl:table-cell">Last Activity</th>
                  <th className="p-4 w-10" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((l) => (
                  <tr key={l.id} className="border-b border-border/20 hover:bg-secondary/20 transition-colors">
                    <td className="p-4">
                      <p className="font-medium text-sm">{l.name}</p>
                      <p className="text-2xs text-muted-foreground">{l.email}</p>
                    </td>
                    <td className="p-4 text-xs text-muted-foreground hidden md:table-cell">{l.source}</td>
                    <td className="p-4"><span className={`text-2xs px-2.5 py-1 rounded-full font-medium ${stageStyles[l.stage]}`}>{l.stage}</span></td>
                    <td className="p-4 hidden lg:table-cell"><span className={`text-sm font-bold ${scoreColor(l.score)}`}>{l.score}</span></td>
                    <td className="p-4 text-xs text-muted-foreground hidden lg:table-cell">{l.assignedTo}</td>
                    <td className="p-4 text-xs text-muted-foreground hidden xl:table-cell">{l.lastActivity}</td>
                    <td className="p-4"><Button variant="ghost" size="icon" className="h-7 w-7"><MoreHorizontal className="w-3.5 h-3.5" /></Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "automations" && (
        <div className="space-y-4">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold font-display text-[15px]">Marketing Automations</h3>
              <Button size="sm" variant="outline" className="text-xs gap-1.5"><Zap className="w-3.5 h-3.5" /> Create Workflow</Button>
            </div>
            <div className="space-y-2">
              {automations.map((a, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-lg bg-primary/8 flex items-center justify-center">
                      <Zap className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{a.name}</p>
                      <p className="text-2xs text-muted-foreground">Trigger: {a.trigger}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-muted-foreground">{a.sent} sent</span>
                    <span className={`text-2xs px-2 py-0.5 rounded-full font-medium ${a.status === "Active" ? "text-success bg-success/10" : "text-muted-foreground bg-secondary"}`}>{a.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
