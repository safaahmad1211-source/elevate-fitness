import { useState } from "react";
import { Users, TrendingUp, Calendar, Search, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const clients = [
  { name: "Alex Thompson", email: "alex@email.com", plan: "Premium", progress: "On track", nextSession: "Today 7:00 AM", goal: "Weight loss", weight: "175 lbs", change: "-10 lbs", streak: 12 },
  { name: "Jessica Martinez", email: "jessica@email.com", plan: "VIP", progress: "Excellent", nextSession: "Tomorrow 9:00 AM", goal: "Toning", weight: "135 lbs", change: "-5 lbs", streak: 18 },
  { name: "David Kim", email: "david@email.com", plan: "VIP", progress: "On track", nextSession: "Today 2:00 PM", goal: "Muscle gain", weight: "180 lbs", change: "+8 lbs", streak: 9 },
  { name: "Maria Santos", email: "maria@email.com", plan: "Premium", progress: "Needs attention", nextSession: "Wed 10:00 AM", goal: "Weight loss", weight: "165 lbs", change: "-2 lbs", streak: 3 },
  { name: "James Mitchell", email: "james@email.com", plan: "Premium", progress: "On track", nextSession: "Thu 4:00 PM", goal: "Endurance", weight: "190 lbs", change: "-4 lbs", streak: 7 },
  { name: "Sarah Williams", email: "sarah.w@email.com", plan: "Premium", progress: "Excellent", nextSession: "Fri 8:00 AM", goal: "Strength", weight: "145 lbs", change: "+3 lbs", streak: 15 },
  { name: "Robert Chen", email: "robert.c@email.com", plan: "VIP", progress: "On track", nextSession: "Today 4:30 PM", goal: "Body recomp", weight: "170 lbs", change: "-3 lbs", streak: 10 },
  { name: "Lisa Park", email: "lisa.p@email.com", plan: "Premium", progress: "Needs attention", nextSession: "Mon 11:00 AM", goal: "Weight loss", weight: "155 lbs", change: "0 lbs", streak: 1 },
];

const progressColor: Record<string, string> = {
  "Excellent": "text-success bg-success/10",
  "On track": "text-primary bg-primary/10",
  "Needs attention": "text-warning bg-warning/10",
};

export default function TrainerClients() {
  const [search, setSearch] = useState("");
  const filtered = clients.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">My Clients</h2>
          <p className="text-sm text-muted-foreground mt-1">{clients.length} active clients</p>
        </div>
      </div>

      <div className="relative max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search clients..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 bg-secondary/50 border-border/50 h-9 text-sm" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {filtered.map((c, i) => (
          <div key={i} className="glass-card p-5 group hover:border-border/80 transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                  {c.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="font-semibold text-sm">{c.name}</p>
                  <p className="text-2xs text-muted-foreground">{c.plan} • {c.goal}</p>
                </div>
              </div>
              <span className={`text-2xs px-2 py-0.5 rounded-full font-medium ${progressColor[c.progress]}`}>{c.progress}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="text-center p-2 rounded-lg bg-secondary/30">
                <p className="text-sm font-bold font-display">{c.weight}</p>
                <p className="text-2xs text-muted-foreground">Weight</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-secondary/30">
                <p className={`text-sm font-bold font-display ${c.change.startsWith("+") ? "text-success" : c.change.startsWith("-") ? "text-primary" : "text-muted-foreground"}`}>{c.change}</p>
                <p className="text-2xs text-muted-foreground">Change</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-secondary/30">
                <p className="text-sm font-bold font-display">{c.streak}</p>
                <p className="text-2xs text-muted-foreground">Streak</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-border/30">
              <span className="text-2xs text-muted-foreground flex items-center gap-1"><Calendar className="w-3 h-3" /> {c.nextSession}</span>
              <Button variant="outline" size="sm" className="text-xs h-7 opacity-0 group-hover:opacity-100 transition-opacity">View Details</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
