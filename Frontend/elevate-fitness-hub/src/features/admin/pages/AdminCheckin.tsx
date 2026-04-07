import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import StatCard from "@/components/shared/StatCard";
import { QrCode, Search, UserCheck, Users, Clock, Activity, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

const recentCheckins = [
  { name: "Alex Thompson", plan: "Premium", time: "2:32 PM", method: "QR Code", status: "checked-in" },
  { name: "Jessica Martinez", plan: "VIP", time: "2:28 PM", method: "QR Code", status: "checked-in" },
  { name: "David Kim", plan: "Premium", time: "2:15 PM", method: "Manual", status: "checked-in" },
  { name: "Maria Santos", plan: "Basic", time: "1:50 PM", method: "QR Code", status: "checked-in" },
  { name: "James Mitchell", plan: "Premium", time: "1:42 PM", method: "QR Code", status: "checked-in" },
  { name: "Lisa Chen", plan: "VIP", time: "1:30 PM", method: "QR Code", status: "checked-in" },
  { name: "Robert Wilson", plan: "Basic", time: "12:45 PM", method: "Manual", status: "flagged", note: "Membership expired" },
  { name: "Amanda Garcia", plan: "Premium", time: "12:20 PM", method: "QR Code", status: "checked-out" },
];

const statusStyles: Record<string, { style: string; label: string; icon: React.ReactNode }> = {
  "checked-in": { style: "text-success bg-success/10", label: "In Gym", icon: <CheckCircle2 className="w-3 h-3" /> },
  "checked-out": { style: "text-muted-foreground bg-secondary", label: "Left", icon: <XCircle className="w-3 h-3" /> },
  flagged: { style: "text-warning bg-warning/10", label: "Flagged", icon: <AlertTriangle className="w-3 h-3" /> },
};

const hourlyFlow = [
  { hour: "5AM", in: 12, out: 0 }, { hour: "6AM", in: 28, out: 5 }, { hour: "7AM", in: 45, out: 15 },
  { hour: "8AM", in: 32, out: 22 }, { hour: "9AM", in: 18, out: 25 }, { hour: "10AM", in: 12, out: 18 },
  { hour: "11AM", in: 8, out: 10 }, { hour: "12PM", in: 22, out: 8 }, { hour: "1PM", in: 15, out: 14 },
  { hour: "2PM", in: 6, out: 12 },
];

export default function AdminCheckin() {
  const [search, setSearch] = useState("");

  const currentInGym = recentCheckins.filter(c => c.status === "checked-in").length;
  const filtered = recentCheckins.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">QR Check-in System</h2>
          <p className="text-sm text-muted-foreground mt-1">Real-time attendance and access control</p>
        </div>
        <Button size="sm" className="text-xs gap-1.5 bg-primary text-primary-foreground">
          <UserCheck className="w-3.5 h-3.5" /> Manual Check-in
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Currently In Gym" value={String(currentInGym)} change="Downtown branch" changeType="neutral" icon={<Users className="w-4 h-4" />} />
        <StatCard label="Today's Check-ins" value="142" change="+12% vs avg" changeType="positive" icon={<UserCheck className="w-4 h-4" />} />
        <StatCard label="Avg. Visit Duration" value="68 min" change="+5 min" changeType="positive" icon={<Clock className="w-4 h-4" />} />
        <StatCard label="Peak Capacity" value="78%" change="at 7:00 AM" changeType="neutral" icon={<Activity className="w-4 h-4" />} />
      </div>

      {/* QR Scanner Placeholder */}
      <div className="glass-card p-8 text-center border-dashed border-2 border-primary/20">
        <div className="w-20 h-20 rounded-2xl bg-primary/8 flex items-center justify-center mx-auto mb-4">
          <QrCode className="w-10 h-10 text-primary" />
        </div>
        <h3 className="font-semibold font-display text-lg mb-2">QR Code Scanner</h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto mb-4">
          Point the scanner at a member's QR code to automatically check them in. Each member has a unique QR code in their mobile app.
        </p>
        <Button variant="outline" className="text-xs gap-1.5"><QrCode className="w-3.5 h-3.5" /> Activate Scanner</Button>
      </div>

      {/* Recent Activity */}
      <div className="glass-card overflow-hidden">
        <div className="p-5 border-b border-border/30 flex items-center justify-between">
          <h3 className="font-semibold font-display text-[15px]">Live Activity Feed</h3>
          <div className="relative max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 bg-secondary/50 border-border/50 h-8 text-xs w-48" />
          </div>
        </div>
        <div className="divide-y divide-border/20">
          {filtered.map((c, i) => {
            const s = statusStyles[c.status];
            return (
              <div key={i} className="flex items-center justify-between px-5 py-3 hover:bg-secondary/20 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                    {c.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{c.name}</p>
                    <p className="text-2xs text-muted-foreground">{c.plan} · {c.method}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">{c.time}</span>
                  <span className={`text-2xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1 ${s.style}`}>
                    {s.icon} {s.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
