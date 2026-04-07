import { Scale, TrendingDown, Camera } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";

const clients = [
  { name: "Alex Thompson", data: [{ w: "W1", v: 185 }, { w: "W4", v: 180 }, { w: "W8", v: 175 }], change: "-10 lbs", bf: "18.5%", trend: "positive" },
  { name: "Jessica Martinez", data: [{ w: "W1", v: 140 }, { w: "W4", v: 137 }, { w: "W8", v: 135 }], change: "-5 lbs", bf: "22%", trend: "positive" },
  { name: "David Kim", data: [{ w: "W1", v: 172 }, { w: "W4", v: 176 }, { w: "W8", v: 180 }], change: "+8 lbs", bf: "14%", trend: "positive" },
  { name: "Maria Santos", data: [{ w: "W1", v: 167 }, { w: "W4", v: 166 }, { w: "W8", v: 165 }], change: "-2 lbs", bf: "28%", trend: "slow" },
];

const tooltipStyle = { background: "hsl(225, 20%, 8%)", border: "1px solid hsl(225, 12%, 16%)", borderRadius: "8px", color: "hsl(0, 0%, 96%)", fontSize: "12px" };

export default function TrainerProgress() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold font-display">Progress Review</h2>
        <p className="text-sm text-muted-foreground mt-1">Monitor client progress and add coaching notes</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {clients.map((c, i) => (
          <div key={i} className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                  {c.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="font-semibold text-sm">{c.name}</p>
                  <p className="text-2xs text-muted-foreground">BF: {c.bf} • {c.change}</p>
                </div>
              </div>
              <span className={`text-2xs px-2 py-0.5 rounded-full font-medium ${c.trend === "positive" ? "text-success bg-success/10" : "text-warning bg-warning/10"}`}>
                {c.trend === "positive" ? "On Track" : "Needs Attention"}
              </span>
            </div>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={c.data}>
                  <XAxis dataKey="w" stroke="hsl(220, 10%, 40%)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="v" stroke="hsl(220, 90%, 56%)" strokeWidth={2} dot={{ fill: "hsl(220, 90%, 56%)", r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <Button variant="outline" size="sm" className="w-full mt-3 text-xs">Add Note</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
