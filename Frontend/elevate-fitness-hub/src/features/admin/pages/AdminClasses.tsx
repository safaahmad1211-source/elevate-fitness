import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, Clock, Users, Search, Plus, Zap, Flame, MoreHorizontal } from "lucide-react";

const classes = [
  { id: "CL-001", name: "HIIT Blast", trainer: "Marcus Johnson", schedule: "Mon/Wed/Fri", time: "7:00 AM", duration: "45 min", capacity: 20, enrolled: 18, level: "Advanced", status: "Active", room: "Studio A" },
  { id: "CL-002", name: "Power Yoga", trainer: "Sarah Chen", schedule: "Tue/Thu", time: "6:30 AM", duration: "60 min", capacity: 18, enrolled: 15, level: "All Levels", status: "Active", room: "Studio B" },
  { id: "CL-003", name: "CrossFit WOD", trainer: "Marcus Johnson", schedule: "Mon-Fri", time: "5:30 PM", duration: "60 min", capacity: 15, enrolled: 14, level: "Intermediate", status: "Active", room: "CrossFit Area" },
  { id: "CL-004", name: "Spin Cycle", trainer: "Alex Rivera", schedule: "Tue/Thu", time: "7:00 PM", duration: "45 min", capacity: 20, enrolled: 12, level: "All Levels", status: "Active", room: "Spin Room" },
  { id: "CL-005", name: "Boxing Fundamentals", trainer: "Mike Torres", schedule: "Wed/Fri", time: "6:00 PM", duration: "60 min", capacity: 10, enrolled: 8, level: "Beginner", status: "Paused", room: "Ring Area" },
  { id: "CL-006", name: "Pilates Core", trainer: "Rachel Kim", schedule: "Sat", time: "9:00 AM", duration: "50 min", capacity: 18, enrolled: 16, level: "All Levels", status: "Active", room: "Studio B" },
  { id: "CL-007", name: "Strength Basics", trainer: "Alex Rivera", schedule: "Mon/Wed", time: "12:00 PM", duration: "45 min", capacity: 12, enrolled: 6, level: "Beginner", status: "Active", room: "Weight Room" },
  { id: "CL-008", name: "Recovery Stretch", trainer: "Sarah Chen", schedule: "Sun", time: "10:00 AM", duration: "40 min", capacity: 20, enrolled: 9, level: "All Levels", status: "Active", room: "Studio B" },
];

const levelStyles: Record<string, string> = {
  Beginner: "text-success bg-success/10",
  Intermediate: "text-warning bg-warning/10",
  Advanced: "text-accent bg-accent/10",
  "All Levels": "text-primary bg-primary/10",
};

const statusStyles: Record<string, string> = {
  Active: "text-success bg-success/10",
  Paused: "text-warning bg-warning/10",
  Cancelled: "text-destructive bg-destructive/10",
};

export default function AdminClasses() {
  const [search, setSearch] = useState("");
  const [filterLevel, setFilterLevel] = useState("All");

  const filtered = classes.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.trainer.toLowerCase().includes(search.toLowerCase());
    const matchesLevel = filterLevel === "All" || c.level === filterLevel;
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Classes & Scheduling</h2>
          <p className="text-sm text-muted-foreground mt-1">{classes.length} classes • {classes.filter(c => c.status === "Active").length} active</p>
        </div>
        <Button size="sm" className="text-xs gap-1.5 bg-primary text-primary-foreground"><Plus className="w-3.5 h-3.5" /> Create Class</Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search classes..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 bg-secondary/50 border-border/50 h-9 text-sm" />
        </div>
        <div className="flex gap-1.5">
          {["All", "Beginner", "Intermediate", "Advanced", "All Levels"].map((l) => (
            <button key={l} onClick={() => setFilterLevel(l)} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${filterLevel === l ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}>
              {l === "All" ? "All" : l}
            </button>
          ))}
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total Capacity", value: classes.reduce((s, c) => s + c.capacity, 0).toString(), sub: "spots/week" },
          { label: "Total Enrolled", value: classes.reduce((s, c) => s + c.enrolled, 0).toString(), sub: "active members" },
          { label: "Avg. Fill Rate", value: `${Math.round(classes.reduce((s, c) => s + (c.enrolled / c.capacity) * 100, 0) / classes.length)}%`, sub: "across classes" },
          { label: "Trainers Assigned", value: new Set(classes.map(c => c.trainer)).size.toString(), sub: "active trainers" },
        ].map((s, i) => (
          <div key={i} className="glass-card p-4">
            <p className="metric-label">{s.label}</p>
            <p className="text-xl font-bold font-display mt-1">{s.value}</p>
            <p className="text-2xs text-muted-foreground">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Class grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((c) => {
          const fillRate = Math.round((c.enrolled / c.capacity) * 100);
          return (
            <div key={c.id} className="glass-card p-5 group hover:border-border/80 transition-all duration-200">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-sm">{c.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{c.trainer}</p>
                </div>
                <span className={`text-2xs px-2 py-0.5 rounded-full font-medium ${levelStyles[c.level]}`}>{c.level}</span>
              </div>

              <div className="space-y-2 text-xs text-muted-foreground mb-4">
                <div className="flex items-center gap-2"><Calendar className="w-3 h-3" /> {c.schedule}</div>
                <div className="flex items-center gap-2"><Clock className="w-3 h-3" /> {c.time} • {c.duration}</div>
                <div className="flex items-center gap-2"><Users className="w-3 h-3" /> {c.room}</div>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium">{c.enrolled}/{c.capacity} enrolled</span>
                  <span className={`text-xs font-medium ${fillRate >= 90 ? "text-accent" : fillRate >= 70 ? "text-warning" : "text-success"}`}>{fillRate}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-500 ${fillRate >= 90 ? "bg-accent" : fillRate >= 70 ? "bg-warning" : "bg-success"}`} style={{ width: `${fillRate}%` }} />
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/30">
                <span className={`text-2xs px-2 py-0.5 rounded-full font-medium ${statusStyles[c.status]}`}>{c.status}</span>
                <Button variant="ghost" size="sm" className="text-xs h-7 opacity-0 group-hover:opacity-100 transition-opacity">Edit</Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
