import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Calendar, Clock, Users, CheckCircle2, XCircle, ChevronLeft, ChevronRight } from "lucide-react";

const bookings = [
  { id: "BK-1201", member: "Alex Thompson", class: "HIIT Blast", date: "Apr 4, 2026", time: "7:00 AM", trainer: "Marcus J.", status: "Confirmed", checkedIn: true },
  { id: "BK-1200", member: "Sarah Williams", class: "Power Yoga", date: "Apr 4, 2026", time: "6:30 AM", trainer: "Sarah C.", status: "Confirmed", checkedIn: true },
  { id: "BK-1199", member: "David Kim", class: "CrossFit WOD", date: "Apr 4, 2026", time: "5:30 PM", trainer: "Marcus J.", status: "Confirmed", checkedIn: false },
  { id: "BK-1198", member: "Jessica Martinez", class: "Spin Cycle", date: "Apr 4, 2026", time: "7:00 PM", trainer: "Alex R.", status: "Confirmed", checkedIn: false },
  { id: "BK-1197", member: "Maria Santos", class: "HIIT Blast", date: "Apr 4, 2026", time: "7:00 AM", trainer: "Marcus J.", status: "Cancelled", checkedIn: false },
  { id: "BK-1196", member: "Robert Chen", class: "Pilates Core", date: "Apr 5, 2026", time: "9:00 AM", trainer: "Rachel K.", status: "Confirmed", checkedIn: false },
  { id: "BK-1195", member: "Lisa Park", class: "Recovery Stretch", date: "Apr 6, 2026", time: "10:00 AM", trainer: "Sarah C.", status: "Waitlisted", checkedIn: false },
  { id: "BK-1194", member: "Michael Brown", class: "Strength Basics", date: "Apr 7, 2026", time: "12:00 PM", trainer: "Alex R.", status: "Confirmed", checkedIn: false },
  { id: "BK-1193", member: "Emma Wilson", class: "HIIT Blast", date: "Apr 7, 2026", time: "7:00 AM", trainer: "Marcus J.", status: "No-show", checkedIn: false },
];

const statusStyles: Record<string, string> = {
  Confirmed: "text-success bg-success/10",
  Cancelled: "text-destructive bg-destructive/10",
  Waitlisted: "text-warning bg-warning/10",
  "No-show": "text-muted-foreground bg-secondary",
};

export default function AdminBookings() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const filtered = bookings.filter((b) => {
    const matchesSearch = b.member.toLowerCase().includes(search.toLowerCase()) || b.class.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === "All" || b.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const todayCount = bookings.filter(b => b.date === "Apr 4, 2026").length;
  const checkedInCount = bookings.filter(b => b.checkedIn).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Bookings</h2>
          <p className="text-sm text-muted-foreground mt-1">{todayCount} bookings today • {checkedInCount} checked in</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Today's Bookings", value: todayCount.toString() },
          { label: "Checked In", value: checkedInCount.toString() },
          { label: "No-shows (MTD)", value: "12" },
          { label: "Avg. Attendance", value: "87%" },
        ].map((s, i) => (
          <div key={i} className="glass-card p-4">
            <p className="metric-label">{s.label}</p>
            <p className="text-xl font-bold font-display mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search bookings..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 bg-secondary/50 border-border/50 h-9 text-sm" />
        </div>
        <div className="flex gap-1.5">
          {["All", "Confirmed", "Cancelled", "Waitlisted", "No-show"].map((s) => (
            <button key={s} onClick={() => setFilterStatus(s)} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${filterStatus === s ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left p-4 metric-label">Booking</th>
                <th className="text-left p-4 metric-label">Member</th>
                <th className="text-left p-4 metric-label hidden sm:table-cell">Class</th>
                <th className="text-left p-4 metric-label hidden md:table-cell">Date & Time</th>
                <th className="text-left p-4 metric-label hidden lg:table-cell">Trainer</th>
                <th className="text-left p-4 metric-label">Status</th>
                <th className="text-left p-4 metric-label hidden lg:table-cell">Check-in</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id} className="border-b border-border/20 hover:bg-secondary/20 transition-colors">
                  <td className="p-4 text-xs font-mono text-muted-foreground">{b.id}</td>
                  <td className="p-4 font-medium">{b.member}</td>
                  <td className="p-4 hidden sm:table-cell text-xs">{b.class}</td>
                  <td className="p-4 hidden md:table-cell text-xs text-muted-foreground">{b.date} • {b.time}</td>
                  <td className="p-4 hidden lg:table-cell text-xs text-muted-foreground">{b.trainer}</td>
                  <td className="p-4"><span className={`text-2xs px-2.5 py-1 rounded-full font-medium ${statusStyles[b.status]}`}>{b.status}</span></td>
                  <td className="p-4 hidden lg:table-cell">
                    {b.status === "Confirmed" && (
                      b.checkedIn
                        ? <CheckCircle2 className="w-4 h-4 text-success" />
                        : <Button variant="outline" size="sm" className="text-2xs h-7 px-2">Check In</Button>
                    )}
                    {b.status === "No-show" && <XCircle className="w-4 h-4 text-muted-foreground" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-4 border-t border-border/30">
          <p className="text-xs text-muted-foreground">Showing {filtered.length} of {bookings.length}</p>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" disabled><ChevronLeft className="w-4 h-4" /></Button>
            <button className="w-8 h-8 rounded-md bg-primary/10 text-primary text-xs font-medium">1</button>
            <Button variant="ghost" size="icon" className="h-8 w-8"><ChevronRight className="w-4 h-4" /></Button>
          </div>
        </div>
      </div>
    </div>
  );
}
