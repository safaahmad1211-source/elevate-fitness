import { Button } from "@/components/ui/button";
import { Plus, Dumbbell, Users, Copy, MoreHorizontal } from "lucide-react";

const workoutPlans = [
  {
    name: "Push/Pull/Legs Split",
    type: "Hypertrophy",
    difficulty: "Intermediate",
    duration: "6 weeks",
    days: 6,
    assignedTo: 12,
    exercises: 45,
    description: "Classic PPL split optimized for muscle growth with progressive overload.",
  },
  {
    name: "Full Body Strength",
    type: "Strength",
    difficulty: "Beginner",
    duration: "8 weeks",
    days: 3,
    assignedTo: 8,
    exercises: 24,
    description: "Compound-focused full body program for building foundational strength.",
  },
  {
    name: "Upper/Lower Power",
    type: "Powerlifting",
    difficulty: "Advanced",
    duration: "12 weeks",
    days: 4,
    assignedTo: 5,
    exercises: 32,
    description: "Periodized upper/lower split with peaking protocol for max strength.",
  },
  {
    name: "Athletic Performance",
    type: "Conditioning",
    difficulty: "Intermediate",
    duration: "8 weeks",
    days: 5,
    assignedTo: 6,
    exercises: 40,
    description: "Sport-specific conditioning combining strength, speed, and agility.",
  },
  {
    name: "Fat Loss Circuit",
    type: "Weight Loss",
    difficulty: "All Levels",
    duration: "4 weeks",
    days: 4,
    assignedTo: 15,
    exercises: 28,
    description: "High-volume circuit training designed to maximize caloric expenditure.",
  },
];

const difficultyStyles: Record<string, string> = {
  Beginner: "text-success bg-success/10",
  Intermediate: "text-warning bg-warning/10",
  Advanced: "text-accent bg-accent/10",
  "All Levels": "text-primary bg-primary/10",
};

export default function AdminWorkouts() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Workout Plans</h2>
          <p className="text-sm text-muted-foreground mt-1">{workoutPlans.length} templates • {workoutPlans.reduce((s, w) => s + w.assignedTo, 0)} active assignments</p>
        </div>
        <Button size="sm" className="text-xs gap-1.5 bg-primary text-primary-foreground"><Plus className="w-3.5 h-3.5" /> Create Plan</Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {workoutPlans.map((w, i) => (
          <div key={i} className="glass-card p-5 group hover:border-border/80 transition-all duration-200 flex flex-col">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-sm">{w.name}</h3>
                <p className="text-xs text-primary font-medium mt-0.5">{w.type}</p>
              </div>
              <span className={`text-2xs px-2 py-0.5 rounded-full font-medium ${difficultyStyles[w.difficulty]}`}>{w.difficulty}</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">{w.description}</p>
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="text-center p-2 rounded-lg bg-secondary/30">
                <p className="text-sm font-bold font-display">{w.days}</p>
                <p className="text-2xs text-muted-foreground">Days/wk</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-secondary/30">
                <p className="text-sm font-bold font-display">{w.exercises}</p>
                <p className="text-2xs text-muted-foreground">Exercises</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-secondary/30">
                <p className="text-sm font-bold font-display">{w.duration}</p>
                <p className="text-2xs text-muted-foreground">Duration</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-border/30">
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground"><Users className="w-3 h-3" /> {w.assignedTo} assigned</span>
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
