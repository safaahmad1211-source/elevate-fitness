import { Button } from "@/components/ui/button";
import { Check, X, Plus, Edit2, Users } from "lucide-react";

const plans = [
  {
    name: "Basic", price: "$29", period: "/month", status: "Active", members: 180, color: "border-border",
    features: [
      { text: "Full gym access", included: true },
      { text: "Locker room & showers", included: true },
      { text: "Free WiFi", included: true },
      { text: "Fitness assessment", included: true },
      { text: "Group classes", included: false },
      { text: "Personal trainer", included: false },
      { text: "Nutrition plan", included: false },
      { text: "Recovery suite", included: false },
    ],
  },
  {
    name: "Premium", price: "$59", period: "/month", status: "Active", members: 210, color: "border-primary/30",
    features: [
      { text: "Full gym access", included: true },
      { text: "Locker room & showers", included: true },
      { text: "Free WiFi", included: true },
      { text: "Fitness assessment", included: true },
      { text: "Group classes", included: true },
      { text: "Progress tracking", included: true },
      { text: "Nutrition plan", included: true },
      { text: "Recovery suite", included: false },
    ],
  },
  {
    name: "VIP", price: "$99", period: "/month", status: "Active", members: 92, color: "border-accent/30",
    features: [
      { text: "Full gym access", included: true },
      { text: "Locker room & showers", included: true },
      { text: "Free WiFi", included: true },
      { text: "Fitness assessment", included: true },
      { text: "Group classes", included: true },
      { text: "Personal trainer", included: true },
      { text: "Nutrition plan", included: true },
      { text: "Recovery suite", included: true },
    ],
  },
];

export default function AdminPlans() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Membership Plans</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage pricing tiers and plan features</p>
        </div>
        <Button size="sm" className="text-xs gap-1.5 bg-primary text-primary-foreground"><Plus className="w-3.5 h-3.5" /> Create Plan</Button>
      </div>

      {/* Revenue summary */}
      <div className="grid grid-cols-3 gap-4">
        {plans.map((p, i) => (
          <div key={i} className="glass-card p-5">
            <p className="metric-label">{p.name} Revenue</p>
            <p className="text-2xl font-bold font-display mt-1">${(parseInt(p.price.replace("$", "")) * p.members).toLocaleString()}</p>
            <p className="text-2xs text-muted-foreground mt-0.5">{p.members} members × {p.price}/mo</p>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {plans.map((p, i) => (
          <div key={i} className={`glass-card p-6 ${p.color} flex flex-col`}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold font-display">{p.name}</h3>
                <div className="mt-2">
                  <span className="text-3xl font-extrabold font-display">{p.price}</span>
                  <span className="text-muted-foreground text-sm">{p.period}</span>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8"><Edit2 className="w-3.5 h-3.5" /></Button>
            </div>

            <div className="flex items-center gap-2 mb-4 text-xs">
              <Users className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="font-medium">{p.members} active members</span>
              <span className={`ml-auto px-2 py-0.5 rounded-full text-2xs font-medium text-success bg-success/10`}>{p.status}</span>
            </div>

            <ul className="space-y-2.5 flex-1 mb-5">
              {p.features.map((f, j) => (
                <li key={j} className={`flex items-center gap-2.5 text-sm ${f.included ? "" : "text-muted-foreground/40"}`}>
                  {f.included ? <Check className="w-3.5 h-3.5 text-success shrink-0" /> : <X className="w-3.5 h-3.5 text-muted-foreground/30 shrink-0" />}
                  {f.text}
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-border/30 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 text-xs">Edit Features</Button>
              <Button variant="outline" size="sm" className="text-xs text-destructive border-destructive/20">Deactivate</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
