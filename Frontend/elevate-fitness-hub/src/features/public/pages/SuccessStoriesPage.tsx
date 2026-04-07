import SectionHeader from "@/components/shared/SectionHeader";
import { Star, TrendingUp, ArrowRight, Calendar, Dumbbell, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const stories = [
  { name: "Jessica Martinez", age: 28, duration: "4 months", achievement: "Lost 30 lbs", text: "I never thought I could stick to a fitness routine, but the trainers and the community at FitForge made all the difference. The personalized meal plans were a game-changer. I went from avoiding mirrors to feeling confident in anything I wear.", before: "185 lbs", after: "155 lbs", plan: "Premium", trainer: "Emily Watson", goal: "Weight Loss" },
  { name: "David Kim", age: 34, duration: "6 months", achievement: "+15 lbs muscle", text: "As a hardgainer, I struggled for years. The combination of structured workouts and nutrition coaching finally helped me break through my plateau. The progress tracking kept me accountable.", before: "145 lbs", after: "160 lbs", plan: "VIP", trainer: "Marcus Johnson", goal: "Muscle Gain" },
  { name: "Maria Santos", age: 42, duration: "8 months", achievement: "Lost 45 lbs", text: "After my second child, I thought getting back in shape was impossible. FitForge proved me wrong. The progress tracking kept me motivated every single day, and the community support was incredible.", before: "210 lbs", after: "165 lbs", plan: "Premium", trainer: "Alex Rivera", goal: "Body Recomp" },
  { name: "James Mitchell", age: 31, duration: "3 months", achievement: "Lost 20 lbs", text: "The group classes and the energy of the community pushed me beyond what I thought possible. Best investment in my health I've ever made. The HIIT classes are addictive!", before: "220 lbs", after: "200 lbs", plan: "Premium", trainer: "Marcus Johnson", goal: "Fat Loss" },
  { name: "Amanda Foster", age: 26, duration: "5 months", achievement: "First marathon", text: "From barely running a mile to completing my first marathon. The progressive training plan and nutrition coaching gave me the endurance I never thought possible.", before: "Sedentary", after: "Marathon finisher", plan: "VIP", trainer: "Alex Rivera", goal: "Endurance" },
  { name: "Robert Chen", age: 55, duration: "12 months", achievement: "Body fat 32%→18%", text: "At 55, I decided to prioritize my health. The trainers at FitForge understood my limitations and built a program that transformed my body and energy levels safely.", before: "32% BF", after: "18% BF", plan: "VIP", trainer: "Emily Watson", goal: "Health" },
];

const metrics = [
  { value: "92%", label: "Goal Achievement Rate" },
  { value: "4.9/5", label: "Average Satisfaction" },
  { value: "30 lbs", label: "Avg. Weight Lost" },
  { value: "85%", label: "Member Retention" },
];

export default function SuccessStoriesPage() {
  return (
    <div className="section-padding">
      <div className="container-tight">
        <SectionHeader badge="Transformations" title="Real Results, Real People" description="Hear from members who transformed their lives with FitForge. These are not paid testimonials — they're real stories from real people." />

        {/* Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12 max-w-3xl mx-auto">
          {metrics.map((m, i) => (
            <div key={i} className="glass-card p-4 text-center">
              <p className="text-2xl font-extrabold font-display gradient-text">{m.value}</p>
              <p className="text-2xs text-muted-foreground mt-1 uppercase tracking-wider">{m.label}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {stories.map((s, i) => (
            <div key={i} className="glass-card p-6 flex flex-col">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 text-accent fill-accent" />)}
              </div>

              <Quote className="w-5 h-5 text-primary/20 mb-2" />
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">"{s.text}"</p>

              <div className="space-y-3">
                <div className="flex gap-3 text-xs">
                  <span className="px-3 py-1.5 rounded-lg bg-secondary text-muted-foreground">Before: {s.before}</span>
                  <span className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary font-medium">After: {s.after}</span>
                </div>

                <div className="pt-3 border-t border-border/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">{s.name}</p>
                      <p className="text-2xs text-muted-foreground">Age {s.age} · {s.duration}</p>
                    </div>
                    <div className="flex items-center gap-1 text-success text-sm font-bold">
                      <TrendingUp className="w-4 h-4" />{s.achievement}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-2 text-2xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Dumbbell className="w-3 h-3" />{s.goal}</span>
                    <span>Coach: {s.trainer}</span>
                    <span className="px-1.5 py-0.5 rounded bg-primary/8 text-primary font-medium">{s.plan}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="glass-card p-10 max-w-2xl mx-auto">
            <h3 className="text-2xl font-extrabold font-display mb-3">Your Transformation Starts Today</h3>
            <p className="text-muted-foreground mb-6">Join 10,000+ members and write your own success story.</p>
            <Link to="/signup">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 font-semibold shadow-lg shadow-primary/20">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
