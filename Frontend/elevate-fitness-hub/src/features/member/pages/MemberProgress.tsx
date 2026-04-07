import StatCard from "@/components/shared/StatCard";
import { Scale, Ruler, Camera, TrendingDown, Plus } from "lucide-react";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";

const weightData = [
  { week: "W1", weight: 185 }, { week: "W2", weight: 183 }, { week: "W3", weight: 182 },
  { week: "W4", weight: 180 }, { week: "W5", weight: 179 }, { week: "W6", weight: 177 },
  { week: "W7", weight: 176 }, { week: "W8", weight: 175 },
];

const bodyFatData = [
  { week: "W1", bf: 22 }, { week: "W2", bf: 21.5 }, { week: "W3", bf: 21 },
  { week: "W4", bf: 20.5 }, { week: "W5", bf: 20 }, { week: "W6", bf: 19.5 },
  { week: "W7", bf: 19 }, { week: "W8", bf: 18.5 },
];

const measurements = [
  { part: "Chest", current: '42"', previous: '42.5"', change: '-0.5"' },
  { part: "Waist", current: '32"', previous: '34"', change: '-2"' },
  { part: "Hips", current: '38"', previous: '39"', change: '-1"' },
  { part: "Arms (L)", current: '15"', previous: '14.5"', change: '+0.5"' },
  { part: "Arms (R)", current: '15.2"', previous: '14.8"', change: '+0.4"' },
  { part: "Thighs (L)", current: '24"', previous: '24.5"', change: '-0.5"' },
  { part: "Thighs (R)", current: '24.2"', previous: '24.6"', change: '-0.4"' },
];

const photoTimeline = [
  { date: "Jan 15, 2026", label: "Week 1 — Starting point", weight: "185 lbs" },
  { date: "Feb 12, 2026", label: "Week 4 — First milestone", weight: "180 lbs" },
  { date: "Mar 12, 2026", label: "Week 8 — Current", weight: "175 lbs" },
];

const tooltipStyle = {
  background: "hsl(225, 20%, 8%)", border: "1px solid hsl(225, 12%, 16%)",
  borderRadius: "8px", color: "hsl(0, 0%, 96%)", fontSize: "12px",
  boxShadow: "0 8px 32px -4px rgba(0,0,0,0.4)",
};

export default function MemberProgress() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Progress Tracking</h2>
          <p className="text-sm text-muted-foreground mt-1">8 weeks of tracked progress</p>
        </div>
        <Button size="sm" className="text-xs gap-1.5 bg-primary text-primary-foreground"><Plus className="w-3.5 h-3.5" /> Log Entry</Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Current Weight" value="175 lbs" change="-10 lbs total" changeType="positive" icon={<Scale className="w-4 h-4" />} />
        <StatCard label="Body Fat" value="18.5%" change="-3.5% total" changeType="positive" icon={<TrendingDown className="w-4 h-4" />} />
        <StatCard label="Muscle Mass" value="145 lbs" change="+3 lbs" changeType="positive" icon={<Ruler className="w-4 h-4" />} />
        <StatCard label="Progress Photos" value="12" change="3 milestones" changeType="neutral" icon={<Camera className="w-4 h-4" />} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-6">Weight Trend</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weightData}>
                <defs>
                  <linearGradient id="progWeightGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(220, 90%, 56%)" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="hsl(220, 90%, 56%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 12%, 13%)" vertical={false} />
                <XAxis dataKey="week" stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} domain={["dataMin - 2", "dataMax + 2"]} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="weight" stroke="hsl(220, 90%, 56%)" fill="url(#progWeightGrad)" strokeWidth={2} dot={{ fill: "hsl(220, 90%, 56%)", r: 3, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-6">Body Fat %</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={bodyFatData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 12%, 13%)" vertical={false} />
                <XAxis dataKey="week" stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} domain={[17, 23]} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="bf" stroke="hsl(16, 90%, 55%)" strokeWidth={2} dot={{ fill: "hsl(16, 90%, 55%)", r: 4, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-4">Body Measurements</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 text-xs text-muted-foreground">
              <span className="w-24">Area</span>
              <span className="w-16 text-center">Previous</span>
              <span className="w-16 text-center">Current</span>
              <span className="w-16 text-right">Change</span>
            </div>
            {measurements.map((m) => (
              <div key={m.part} className="flex items-center justify-between p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
                <span className="text-sm font-medium w-24">{m.part}</span>
                <span className="text-xs text-muted-foreground w-16 text-center">{m.previous}</span>
                <span className="text-sm font-medium w-16 text-center">{m.current}</span>
                <span className={`text-xs font-medium w-16 text-right ${m.change.startsWith("+") ? "text-success" : "text-primary"}`}>{m.change}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-4">Photo Timeline</h3>
          <div className="space-y-4">
            {photoTimeline.map((p, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  {i < photoTimeline.length - 1 && <div className="w-px flex-1 bg-border/30 mt-1" />}
                </div>
                <div className="pb-4">
                  <div className="w-full h-28 rounded-lg bg-secondary/30 border border-border/20 flex items-center justify-center mb-2">
                    <Camera className="w-6 h-6 text-muted-foreground/30" />
                  </div>
                  <p className="text-sm font-medium">{p.label}</p>
                  <p className="text-2xs text-muted-foreground">{p.date} • {p.weight}</p>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="w-full mt-2 text-xs gap-1.5"><Camera className="w-3.5 h-3.5" /> Upload Progress Photo</Button>
        </div>
      </div>
    </div>
  );
}
