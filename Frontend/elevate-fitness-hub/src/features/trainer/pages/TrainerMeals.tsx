import { Button } from "@/components/ui/button";
import { Apple, Users, Plus, Edit2 } from "lucide-react";

const plans = [
  { name: "Fat Loss 1,800 cal", client: "Alex Thompson", type: "Weight Loss", macros: "P:160g C:150g F:60g", status: "Active" },
  { name: "Toning 1,600 cal", client: "Jessica Martinez", type: "Lean", macros: "P:140g C:120g F:55g", status: "Active" },
  { name: "Muscle Gain 2,800 cal", client: "David Kim", type: "Bulking", macros: "P:200g C:320g F:80g", status: "Active" },
  { name: "Maintenance 2,100 cal", client: "Maria Santos", type: "Maintenance", macros: "P:156g C:210g F:65g", status: "Needs Update" },
  { name: "Endurance 2,400 cal", client: "James Mitchell", type: "Performance", macros: "P:170g C:280g F:70g", status: "Active" },
];

const statusStyles: Record<string, string> = { Active: "text-success bg-success/10", "Needs Update": "text-warning bg-warning/10" };

export default function TrainerMeals() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Meal Plans</h2>
          <p className="text-sm text-muted-foreground mt-1">{plans.length} active meal plans</p>
        </div>
        <Button size="sm" className="text-xs gap-1.5 bg-primary text-primary-foreground"><Plus className="w-3.5 h-3.5" /> Create Plan</Button>
      </div>
      <div className="space-y-3">
        {plans.map((p, i) => (
          <div key={i} className="glass-card p-5 flex items-center justify-between group hover:border-border/80 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-success/8 flex items-center justify-center"><Apple className="w-4 h-4 text-success" /></div>
              <div>
                <p className="font-semibold text-sm">{p.name}</p>
                <p className="text-2xs text-muted-foreground">{p.client} • {p.type}</p>
                <p className="text-2xs text-muted-foreground font-mono mt-0.5">{p.macros}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-2xs px-2 py-0.5 rounded-full font-medium ${statusStyles[p.status]}`}>{p.status}</span>
              <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"><Edit2 className="w-3.5 h-3.5" /></Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
