import SectionHeader from "@/components/shared/SectionHeader";
import { Apple, Flame, Beef, Droplets, Target, BookOpen, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const guides = [
  { icon: <Flame className="w-6 h-6" />, title: "Fat Loss", desc: "Caloric deficit strategies, cardio programming, and sustainable approaches to losing body fat while preserving lean muscle mass.", tips: ["Track daily intake consistently", "High protein meals (1g/lb)", "Progressive cardio increase", "Sleep 7-9 hours nightly", "Manage stress levels"], color: "text-accent" },
  { icon: <Beef className="w-6 h-6" />, title: "Muscle Gain", desc: "Caloric surplus planning, protein timing, and training nutrition to maximize hypertrophy and strength gains.", tips: ["Caloric surplus of 300-500 cal", "1.2-1.6g protein per lb", "Pre/post workout nutrition", "Progressive overload training", "Rest days are growth days"], color: "text-primary" },
  { icon: <Droplets className="w-6 h-6" />, title: "Hydration & Recovery", desc: "Water intake guidelines, electrolyte balance, and hydration strategies for optimal performance and recovery.", tips: ["Half your weight in oz daily", "Electrolytes during training", "Limit caffeine after 2PM", "Hydrate before meals", "Monitor urine color"], color: "text-info" },
  { icon: <Target className="w-6 h-6" />, title: "Sports Performance", desc: "Periodized nutrition for athletes, pre-competition fueling, and recovery optimization strategies.", tips: ["Carb cycling for events", "Race-day nutrition plan", "Anti-inflammatory foods", "Supplement strategically", "Track performance metrics"], color: "text-success" },
];

const sampleMeals = [
  { meal: "Breakfast (7:00 AM)", items: "Oatmeal with blueberries, 2 scrambled eggs, black coffee", cal: "485 cal", macros: "P: 24g · C: 55g · F: 18g" },
  { meal: "Snack (10:00 AM)", items: "Greek yogurt with almonds and honey", cal: "310 cal", macros: "P: 21g · C: 14g · F: 20g" },
  { meal: "Lunch (1:00 PM)", items: "Grilled chicken breast, brown rice, steamed broccoli, olive oil", cal: "550 cal", macros: "P: 42g · C: 45g · F: 12g" },
  { meal: "Pre-Workout (4:00 PM)", items: "Banana with whey protein shake", cal: "225 cal", macros: "P: 25g · C: 30g · F: 1g" },
  { meal: "Dinner (7:30 PM)", items: "Salmon fillet, sweet potato, mixed greens salad, avocado", cal: "630 cal", macros: "P: 38g · C: 37g · F: 28g" },
];

const principles = [
  "Eat whole, minimally processed foods",
  "Prioritize protein at every meal",
  "Include 5+ servings of vegetables daily",
  "Time nutrients around your training",
  "Stay consistent — perfection is not required",
  "Allow flexible meals 10-20% of the time",
];

export default function NutritionPage() {
  return (
    <div className="section-padding">
      <div className="container-tight">
        <SectionHeader badge="Nutrition" title="Fuel Your Performance" description="Evidence-based nutrition guidance designed to complement your training and accelerate results." />

        {/* Core Principles */}
        <div className="glass-card p-6 mb-12 max-w-3xl mx-auto">
          <h3 className="font-semibold font-display text-lg mb-4 flex items-center gap-2"><BookOpen className="w-5 h-5 text-primary" /> Our Nutrition Philosophy</h3>
          <div className="grid sm:grid-cols-2 gap-2">
            {principles.map((p, i) => (
              <div key={i} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" />{p}
              </div>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 mb-16">
          {guides.map((g, i) => (
            <div key={i} className="glass-card-hover p-6">
              <div className={`w-12 h-12 rounded-xl bg-secondary flex items-center justify-center ${g.color} mb-4`}>{g.icon}</div>
              <h3 className="font-semibold font-display text-lg mb-2">{g.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{g.desc}</p>
              <ul className="space-y-2">
                {g.tips.map((t, j) => (
                  <li key={j} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />{t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <SectionHeader badge="Sample Plan" title="Daily Meal Plan" description="A balanced 2,200 calorie day optimized for fat loss with muscle preservation." />
        <div className="max-w-3xl mx-auto space-y-3 mb-12">
          {sampleMeals.map((m, i) => (
            <div key={i} className="glass-card p-4 flex items-center justify-between hover:border-border/80 transition-all">
              <div className="flex items-center gap-3 min-w-0">
                <Apple className="w-4 h-4 text-primary shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{m.meal}</p>
                  <p className="text-xs text-muted-foreground truncate">{m.items}</p>
                </div>
              </div>
              <div className="text-right shrink-0 ml-4">
                <p className="text-sm font-bold text-primary">{m.cal}</p>
                <p className="text-2xs text-muted-foreground">{m.macros}</p>
              </div>
            </div>
          ))}
          <div className="glass-card p-4 bg-primary/5 border-primary/20">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold font-display">Daily Total</span>
              <div className="text-right">
                <span className="text-lg font-bold font-display text-primary">2,200 cal</span>
                <p className="text-2xs text-muted-foreground">P: 150g · C: 181g · F: 79g</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold font-display mb-2">Get Your Custom Nutrition Plan</h3>
            <p className="text-sm text-muted-foreground mb-5">Work with our registered dietitians to create a personalized plan based on your goals, preferences, and lifestyle.</p>
            <Link to="/signup">
              <Button className="bg-primary text-primary-foreground gap-2 font-semibold shadow-lg shadow-primary/20">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
