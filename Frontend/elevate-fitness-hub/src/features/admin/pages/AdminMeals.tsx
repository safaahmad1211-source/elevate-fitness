import { Button } from "@/components/ui/button";
import { Plus, Apple, Users, Copy, MoreHorizontal } from "lucide-react";

const mealPlans = [
  {
    name: "Fat Loss - 1,800 cal",
    type: "Weight Loss",
    calories: 1800,
    protein: 160,
    carbs: 150,
    fat: 60,
    meals: 5,
    assignedTo: 18,
    description: "High protein, moderate carb plan optimized for fat loss while preserving muscle mass.",
  },
  {
    name: "Muscle Gain - 2,800 cal",
    type: "Bulking",
    calories: 2800,
    protein: 200,
    carbs: 320,
    fat: 80,
    meals: 6,
    assignedTo: 10,
    description: "Caloric surplus plan with emphasis on quality protein and complex carbs for lean mass gain.",
  },
  {
    name: "Maintenance - 2,100 cal",
    type: "Maintenance",
    calories: 2100,
    protein: 156,
    carbs: 210,
    fat: 65,
    meals: 5,
    assignedTo: 14,
    description: "Balanced macronutrient profile for maintaining current body composition.",
  },
  {
    name: "Keto - 1,900 cal",
    type: "Low Carb",
    calories: 1900,
    protein: 140,
    carbs: 30,
    fat: 140,
    meals: 4,
    assignedTo: 6,
    description: "High fat, very low carb plan for members following a ketogenic approach.",
  },
  {
    name: "Athlete Performance - 3,200 cal",
    type: "Performance",
    calories: 3200,
    protein: 220,
    carbs: 400,
    fat: 85,
    meals: 6,
    assignedTo: 4,
    description: "High-calorie performance plan with carb timing around training sessions.",
  },
];

const typeStyles: Record<string, string> = {
  "Weight Loss": "text-accent bg-accent/10",
  Bulking: "text-success bg-success/10",
  Maintenance: "text-primary bg-primary/10",
  "Low Carb": "text-warning bg-warning/10",
  Performance: "text-info bg-info/10",
};

export default function AdminMeals() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Meal Plans</h2>
          <p className="text-sm text-muted-foreground mt-1">{mealPlans.length} templates • {mealPlans.reduce((s, m) => s + m.assignedTo, 0)} active assignments</p>
        </div>
        <Button size="sm" className="text-xs gap-1.5 bg-primary text-primary-foreground"><Plus className="w-3.5 h-3.5" /> Create Plan</Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mealPlans.map((m, i) => (
          <div key={i} className="glass-card p-5 group hover:border-border/80 transition-all duration-200 flex flex-col">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-sm">{m.name}</h3>
                <span className={`text-2xs px-2 py-0.5 rounded-full font-medium mt-1 inline-block ${typeStyles[m.type]}`}>{m.type}</span>
              </div>
              <Apple className="w-4 h-4 text-primary/50" />
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">{m.description}</p>

            <div className="grid grid-cols-4 gap-2 mb-4">
              <div className="text-center p-2 rounded-lg bg-secondary/30">
                <p className="text-xs font-bold font-display">{m.calories}</p>
                <p className="text-2xs text-muted-foreground">kcal</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-secondary/30">
                <p className="text-xs font-bold font-display text-primary">{m.protein}g</p>
                <p className="text-2xs text-muted-foreground">Protein</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-secondary/30">
                <p className="text-xs font-bold font-display text-success">{m.carbs}g</p>
                <p className="text-2xs text-muted-foreground">Carbs</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-secondary/30">
                <p className="text-xs font-bold font-display text-accent">{m.fat}g</p>
                <p className="text-2xs text-muted-foreground">Fat</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border/30">
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground"><Users className="w-3 h-3" /> {m.assignedTo} assigned</span>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="icon" className="h-7 w-7"><Copy className="w-3 h-3" /></Button>
                <Button variant="ghost" size="icon" className="h-7 w-7"><MoreHorizontal className="w-3 h-3" /></Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
