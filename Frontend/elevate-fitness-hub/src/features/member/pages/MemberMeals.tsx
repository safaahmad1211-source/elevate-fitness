import { useState } from "react";
import { Apple, Check, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";

const meals = [
  { meal: "Breakfast", time: "7:00 AM", items: [
    { name: "Oatmeal with blueberries", cal: 300, p: 10, c: 52, f: 6 },
    { name: "2 scrambled eggs", cal: 180, p: 14, c: 2, f: 12 },
    { name: "Black coffee", cal: 5, p: 0, c: 1, f: 0 },
  ], completed: true },
  { meal: "Snack", time: "10:00 AM", items: [
    { name: "Greek yogurt (plain)", cal: 150, p: 15, c: 8, f: 6 },
    { name: "Almonds (1 oz)", cal: 160, p: 6, c: 6, f: 14 },
  ], completed: true },
  { meal: "Lunch", time: "1:00 PM", items: [
    { name: "Grilled chicken breast (6 oz)", cal: 280, p: 42, c: 0, f: 8 },
    { name: "Brown rice (1 cup)", cal: 215, p: 5, c: 45, f: 2 },
    { name: "Steamed broccoli (1 cup)", cal: 55, p: 4, c: 11, f: 0 },
  ], completed: true },
  { meal: "Pre-Workout", time: "4:00 PM", items: [
    { name: "Banana", cal: 105, p: 1, c: 27, f: 0 },
    { name: "Whey protein shake", cal: 120, p: 24, c: 3, f: 1 },
  ], completed: false },
  { meal: "Dinner", time: "7:30 PM", items: [
    { name: "Salmon fillet (6 oz)", cal: 350, p: 35, c: 0, f: 22 },
    { name: "Sweet potato (medium)", cal: 115, p: 2, c: 27, f: 0 },
    { name: "Mixed greens salad", cal: 85, p: 3, c: 10, f: 4 },
  ], completed: false },
];

const totals = meals.reduce(
  (acc, m) => {
    m.items.forEach((item) => {
      acc.cal += item.cal;
      acc.p += item.p;
      acc.c += item.c;
      acc.f += item.f;
    });
    return acc;
  },
  { cal: 0, p: 0, c: 0, f: 0 }
);

const targets = { cal: 2100, p: 180, c: 260, f: 70 };

export default function MemberMeals() {
  const [tab, setTab] = useState<"today" | "week">("today");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Meal Plan</h2>
          <p className="text-muted-foreground text-sm mt-1">Maintenance plan — 2,100 cal target</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-4 gap-3">
        {[
          { label: "Calories", current: totals.cal, target: targets.cal, unit: "kcal", color: "bg-primary" },
          { label: "Protein", current: totals.p, target: targets.p, unit: "g", color: "bg-primary" },
          { label: "Carbs", current: totals.c, target: targets.c, unit: "g", color: "bg-success" },
          { label: "Fat", current: totals.f, target: targets.f, unit: "g", color: "bg-accent" },
        ].map((m, i) => {
          const pct = Math.min(Math.round((m.current / m.target) * 100), 100);
          return (
            <div key={i} className="glass-card p-4">
              <p className="metric-label">{m.label}</p>
              <div className="flex items-baseline gap-1 mt-1.5">
                <p className="text-xl font-bold font-display">{m.current.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">/ {m.target}{m.unit}</p>
              </div>
              <div className="h-1.5 rounded-full bg-secondary mt-2 overflow-hidden">
                <div className={`h-full rounded-full ${m.color} transition-all duration-700`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Water tracker */}
      <div className="glass-card p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Droplets className="w-5 h-5 text-info" />
          <div>
            <p className="text-sm font-semibold">Water Intake</p>
            <p className="text-xs text-muted-foreground">6 of 8 glasses (750ml each)</p>
          </div>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className={`w-3 h-8 rounded-full transition-colors ${i < 6 ? "bg-info/50" : "bg-secondary"}`} />
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {meals.map((m, i) => {
          const mealCal = m.items.reduce((s, item) => s + item.cal, 0);
          const mealP = m.items.reduce((s, item) => s + item.p, 0);
          const mealC = m.items.reduce((s, item) => s + item.c, 0);
          const mealF = m.items.reduce((s, item) => s + item.f, 0);

          return (
            <div key={i} className={`glass-card p-5 ${m.completed ? "border-success/10" : ""}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  {m.completed ? (
                    <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
                      <Check className="w-4 h-4 text-success" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-lg bg-primary/8 flex items-center justify-center">
                      <Apple className="w-4 h-4 text-primary" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold text-sm">{m.meal}</h3>
                    <span className="text-2xs text-muted-foreground">{m.time}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-semibold text-primary">{mealCal} cal</span>
                  <p className="text-2xs text-muted-foreground">P: {mealP}g • C: {mealC}g • F: {mealF}g</p>
                </div>
              </div>
              <div className="space-y-1 ml-11">
                {m.items.map((item, j) => (
                  <div key={j} className="flex items-center justify-between text-sm py-1">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-muted-foreground/40" />{item.name}
                    </span>
                    <span className="text-xs text-muted-foreground">{item.cal} cal</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
