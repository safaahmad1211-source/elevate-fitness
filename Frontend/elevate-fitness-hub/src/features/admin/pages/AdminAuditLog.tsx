import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Shield, Filter, Download, Clock, User, Settings, CreditCard, Calendar, Dumbbell } from "lucide-react";

const logs = [
  { id: 1, action: "Member Created", details: "New member Lisa Chen (Premium plan) registered", user: "System", role: "system", timestamp: "Apr 4, 2026 14:32", category: "members", icon: <User className="w-3.5 h-3.5" /> },
  { id: 2, action: "Payment Processed", details: "Monthly subscription $59.00 for Alex Thompson", user: "Stripe Webhook", role: "system", timestamp: "Apr 4, 2026 14:15", category: "billing", icon: <CreditCard className="w-3.5 h-3.5" /> },
  { id: 3, action: "Class Cancelled", details: "HIIT Blast (Apr 5, 7:00 AM) cancelled by Marcus Johnson", user: "Marcus Johnson", role: "trainer", timestamp: "Apr 4, 2026 13:45", category: "classes", icon: <Calendar className="w-3.5 h-3.5" /> },
  { id: 4, action: "Role Updated", details: "Emily Watson role changed from Member to Trainer", user: "Admin", role: "admin", timestamp: "Apr 4, 2026 12:20", category: "security", icon: <Shield className="w-3.5 h-3.5" /> },
  { id: 5, action: "Workout Assigned", details: "Full Body Strength assigned to Jessica Martinez", user: "Alex Rivera", role: "trainer", timestamp: "Apr 4, 2026 11:05", category: "workouts", icon: <Dumbbell className="w-3.5 h-3.5" /> },
  { id: 6, action: "Settings Changed", details: "Branch operating hours updated for Downtown location", user: "Admin", role: "admin", timestamp: "Apr 4, 2026 10:30", category: "settings", icon: <Settings className="w-3.5 h-3.5" /> },
  { id: 7, action: "Membership Cancelled", details: "Robert Wilson cancelled Basic plan (reason: moving)", user: "Robert Wilson", role: "member", timestamp: "Apr 3, 2026 18:22", category: "members", icon: <User className="w-3.5 h-3.5" /> },
  { id: 8, action: "Failed Payment", details: "Payment of $99.00 failed for David Kim — card declined", user: "Stripe Webhook", role: "system", timestamp: "Apr 3, 2026 16:10", category: "billing", icon: <CreditCard className="w-3.5 h-3.5" /> },
  { id: 9, action: "Class Created", details: "New class 'Kettlebell Flow' added to Saturday schedule", user: "Admin", role: "admin", timestamp: "Apr 3, 2026 14:50", category: "classes", icon: <Calendar className="w-3.5 h-3.5" /> },
  { id: 10, action: "Login Attempt Failed", details: "3 failed login attempts from IP 192.168.1.100", user: "Unknown", role: "system", timestamp: "Apr 3, 2026 09:15", category: "security", icon: <Shield className="w-3.5 h-3.5" /> },
];

const categoryStyles: Record<string, string> = {
  members: "text-primary bg-primary/10",
  billing: "text-success bg-success/10",
  classes: "text-info bg-info/10",
  security: "text-destructive bg-destructive/10",
  workouts: "text-accent bg-accent/10",
  settings: "text-warning bg-warning/10",
};

const roleStyles: Record<string, string> = {
  admin: "text-destructive bg-destructive/10",
  trainer: "text-primary bg-primary/10",
  member: "text-success bg-success/10",
  system: "text-muted-foreground bg-secondary",
};

export default function AdminAuditLog() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filtered = logs.filter(l => {
    const matchesSearch = l.action.toLowerCase().includes(search.toLowerCase()) || l.details.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "all" || l.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ["all", "members", "billing", "classes", "security", "workouts", "settings"];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Audit Log</h2>
          <p className="text-sm text-muted-foreground mt-1">Complete activity tracking across all systems</p>
        </div>
        <Button size="sm" variant="outline" className="text-xs gap-1.5">
          <Download className="w-3.5 h-3.5" /> Export
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search activity..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-secondary/50 border-border/50 h-9 text-sm" />
        </div>
        <div className="flex gap-1 p-1 bg-secondary/30 rounded-lg overflow-x-auto">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategoryFilter(c)} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap capitalize ${categoryFilter === c ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map((log) => (
          <div key={log.id} className="glass-card p-4 flex items-start gap-4 hover:border-border/80 transition-all">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${categoryStyles[log.category]}`}>
              {log.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="text-sm font-medium">{log.action}</p>
                <span className={`text-2xs px-2 py-0.5 rounded-full font-medium ${roleStyles[log.role]}`}>{log.role}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{log.details}</p>
              <div className="flex items-center gap-3 mt-1.5 text-2xs text-muted-foreground">
                <span className="flex items-center gap-1"><User className="w-3 h-3" />{log.user}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{log.timestamp}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-2 pt-4">
        <Button variant="outline" size="sm" className="text-xs" disabled>Previous</Button>
        <span className="text-xs text-muted-foreground">Page 1 of 12</span>
        <Button variant="outline" size="sm" className="text-xs">Next</Button>
      </div>
    </div>
  );
}
