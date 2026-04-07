import { Button } from "@/components/ui/button";
import { Dumbbell, Users, Plus, Edit2, ChevronRight } from "lucide-react";

const plans = [
  { name: "Push/Pull/Legs", client: "Alex Thompson", type: "Hypertrophy", weeks: "6 weeks", progress: 75, status: "Active" },
  { name: "Full Body Strength", client: "Jessica Martinez", type: "Toning", weeks: "8 weeks", progress: 40, status: "Active" },
  { name: "Upper/Lower Split", client: "David Kim", type: "Muscle Gain", weeks: "12 weeks", progress: 55, status: "Active" },
  { name: "Fat Loss Circuit", client: "Maria Santos", type: "Weight Loss", weeks: "4 weeks", progress: 20, status: "Needs Update" },
  { name: "Endurance Program", client: "James Mitchell", type: "Cardio", weeks: "8 weeks", progress: 60, status: "Active" },
];

const statusStyles: Record<string, string> = { Active: "text-success bg-success/10", "Needs Update": "text-warning bg-warning/10" };

export default function TrainerWorkouts() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Workout Plans</h2>
          <p className="text-sm text-muted-foreground mt-1">{plans.length} active plans assigned</p>
        </div>
        <Button size="sm" className="text-xs gap-1.5 bg-primary text-primary-foreground"><Plus className="w-3.5 h-3.5" /> Create Plan</Button>
      </div>
      <div className="space-y-3">
        {plans.map((p, i) => (
          <div key={i} className="glass-card p-5 flex items-center justify-between group hover:border-border/80 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center"><Dumbbell className="w-4 h-4 text-primary" /></div>
              <div>
                <p className="font-semibold text-sm">{p.name}</p>
                <p className="text-2xs text-muted-foreground">{p.client} • {p.type} • {p.weeks}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-24 hidden sm:block">
                <div className="flex items-center justify-between mb-1"><span className="text-2xs font-medium">{p.progress}%</span></div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full rounded-full bg-primary/60" style={{ width: `${p.progress}%` }} />
                </div>
              </div>
              <span className={`text-2xs px-2 py-0.5 rounded-full font-medium ${statusStyles[p.status]}`}>{p.status}</span>
              <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"><Edit2 className="w-3.5 h-3.5" /></Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
