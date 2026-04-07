import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, Search, MoreHorizontal, Plus, Filter, Download, Mail, Phone, ChevronLeft, ChevronRight } from "lucide-react";

const allMembers = [
  { id: "M-001", name: "Alex Thompson", email: "alex@email.com", phone: "+1 555-0101", plan: "Premium", status: "Active", joined: "Jan 15, 2025", trainer: "Marcus J.", lastVisit: "Today", visits: 48 },
  { id: "M-002", name: "Jessica Martinez", email: "jessica@email.com", phone: "+1 555-0102", plan: "VIP", status: "Active", joined: "Oct 3, 2024", trainer: "Sarah C.", lastVisit: "Yesterday", visits: 112 },
  { id: "M-003", name: "David Kim", email: "david@email.com", phone: "+1 555-0103", plan: "VIP", status: "Active", joined: "Mar 20, 2025", trainer: "Marcus J.", lastVisit: "Today", visits: 35 },
  { id: "M-004", name: "Maria Santos", email: "maria@email.com", phone: "+1 555-0104", plan: "Premium", status: "Active", joined: "Jun 8, 2024", trainer: "Alex R.", lastVisit: "3 days ago", visits: 89 },
  { id: "M-005", name: "James Mitchell", email: "james@email.com", phone: "+1 555-0105", plan: "Basic", status: "Expired", joined: "Aug 12, 2024", trainer: "—", lastVisit: "2 weeks ago", visits: 22 },
  { id: "M-006", name: "Sarah Williams", email: "sarah.w@email.com", phone: "+1 555-0106", plan: "Premium", status: "Active", joined: "Feb 1, 2026", trainer: "Sarah C.", lastVisit: "Today", visits: 18 },
  { id: "M-007", name: "Robert Chen", email: "robert.c@email.com", phone: "+1 555-0107", plan: "VIP", status: "Active", joined: "Nov 15, 2024", trainer: "Marcus J.", lastVisit: "Yesterday", visits: 67 },
  { id: "M-008", name: "Lisa Park", email: "lisa.p@email.com", phone: "+1 555-0108", plan: "Basic", status: "Frozen", joined: "Jul 22, 2024", trainer: "—", lastVisit: "1 month ago", visits: 31 },
  { id: "M-009", name: "Michael Brown", email: "m.brown@email.com", phone: "+1 555-0109", plan: "Premium", status: "Active", joined: "Apr 5, 2025", trainer: "Alex R.", lastVisit: "Today", visits: 29 },
  { id: "M-010", name: "Emma Wilson", email: "emma.w@email.com", phone: "+1 555-0110", plan: "Basic", status: "Pending", joined: "Mar 28, 2026", trainer: "—", lastVisit: "Never", visits: 0 },
];

const statusStyles: Record<string, string> = {
  Active: "text-success bg-success/10",
  Expired: "text-destructive bg-destructive/10",
  Frozen: "text-warning bg-warning/10",
  Pending: "text-info bg-info/10",
};

const planStyles: Record<string, string> = {
  Basic: "text-muted-foreground bg-secondary",
  Premium: "text-primary bg-primary/10",
  VIP: "text-accent bg-accent/10",
};

export default function AdminMembers() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterPlan, setFilterPlan] = useState("All");

  const filtered = allMembers.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === "All" || m.status === filterStatus;
    const matchesPlan = filterPlan === "All" || m.plan === filterPlan;
    return matchesSearch && matchesStatus && matchesPlan;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Members</h2>
          <p className="text-sm text-muted-foreground mt-1">{allMembers.length} total members • {allMembers.filter(m => m.status === "Active").length} active</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="text-xs gap-1.5"><Download className="w-3.5 h-3.5" /> Export</Button>
          <Button size="sm" className="text-xs gap-1.5 bg-primary text-primary-foreground"><Plus className="w-3.5 h-3.5" /> Add Member</Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search by name or email..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 bg-secondary/50 border-border/50 h-9 text-sm" />
        </div>
        <div className="flex gap-1.5">
          {["All", "Active", "Expired", "Frozen", "Pending"].map((s) => (
            <button key={s} onClick={() => setFilterStatus(s)} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${filterStatus === s ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}>
              {s}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          {["All", "Basic", "Premium", "VIP"].map((p) => (
            <button key={p} onClick={() => setFilterPlan(p)} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${filterPlan === p ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}>
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left p-4 metric-label">Member</th>
                <th className="text-left p-4 metric-label hidden sm:table-cell">Plan</th>
                <th className="text-left p-4 metric-label hidden md:table-cell">Trainer</th>
                <th className="text-left p-4 metric-label">Status</th>
                <th className="text-left p-4 metric-label hidden lg:table-cell">Last Visit</th>
                <th className="text-left p-4 metric-label hidden lg:table-cell">Visits</th>
                <th className="text-left p-4 metric-label hidden xl:table-cell">Joined</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id} className="border-b border-border/30 hover:bg-secondary/20 transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary/8 flex items-center justify-center shrink-0 text-xs font-bold text-primary">
                        {m.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium truncate">{m.name}</p>
                        <p className="text-2xs text-muted-foreground truncate">{m.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 hidden sm:table-cell">
                    <span className={`text-2xs px-2 py-0.5 rounded-full font-medium ${planStyles[m.plan]}`}>{m.plan}</span>
                  </td>
                  <td className="p-4 hidden md:table-cell text-muted-foreground text-xs">{m.trainer}</td>
                  <td className="p-4">
                    <span className={`text-2xs px-2.5 py-1 rounded-full font-medium ${statusStyles[m.status]}`}>{m.status}</span>
                  </td>
                  <td className="p-4 hidden lg:table-cell text-xs text-muted-foreground">{m.lastVisit}</td>
                  <td className="p-4 hidden lg:table-cell text-xs font-medium">{m.visits}</td>
                  <td className="p-4 hidden xl:table-cell text-xs text-muted-foreground">{m.joined}</td>
                  <td className="p-4">
                    <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-border/30">
          <p className="text-xs text-muted-foreground">Showing {filtered.length} of {allMembers.length} members</p>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" disabled><ChevronLeft className="w-4 h-4" /></Button>
            <button className="w-8 h-8 rounded-md bg-primary/10 text-primary text-xs font-medium">1</button>
            <button className="w-8 h-8 rounded-md text-muted-foreground text-xs hover:bg-secondary">2</button>
            <Button variant="ghost" size="icon" className="h-8 w-8"><ChevronRight className="w-4 h-4" /></Button>
          </div>
        </div>
      </div>
    </div>
  );
}
