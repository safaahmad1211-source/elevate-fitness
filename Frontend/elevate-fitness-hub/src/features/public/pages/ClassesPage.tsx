import SectionHeader from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import { Clock, Flame, Users, Zap, Filter, Star, Calendar, MapPin, ChevronRight } from "lucide-react";
import { useState } from "react";

const categories = ["All", "HIIT", "Strength", "Yoga", "Cardio", "Boxing", "Dance"];

const classes = [
  { name: "HIIT Blast", trainer: "Marcus Johnson", time: "Mon/Wed/Fri 7:00 AM", duration: "45 min", level: "Advanced", spots: 8, category: "HIIT", rating: 4.9, reviews: 120, desc: "High-intensity intervals combining bodyweight and weighted movements for maximum calorie burn.", location: "Downtown" },
  { name: "Power Yoga", trainer: "Sarah Chen", time: "Tue/Thu 6:30 AM", duration: "60 min", level: "All Levels", spots: 15, category: "Yoga", rating: 5.0, reviews: 95, desc: "Flowing vinyasa sequences to build strength, flexibility, and mindfulness.", location: "All Locations" },
  { name: "CrossFit WOD", trainer: "Marcus Johnson", time: "Mon-Fri 5:30 PM", duration: "60 min", level: "Intermediate", spots: 12, category: "Strength", rating: 4.8, reviews: 180, desc: "Constantly varied functional movements performed at high intensity.", location: "Downtown" },
  { name: "Spin Cycle", trainer: "Alex Rivera", time: "Tue/Thu 7:00 PM", duration: "45 min", level: "All Levels", spots: 20, category: "Cardio", rating: 4.7, reviews: 88, desc: "Rhythm-based indoor cycling with dynamic resistance changes and motivating playlists.", location: "Midtown" },
  { name: "Boxing Fundamentals", trainer: "Alex Rivera", time: "Wed/Fri 6:00 PM", duration: "60 min", level: "Beginner", spots: 10, category: "Boxing", rating: 4.9, reviews: 67, desc: "Learn proper boxing technique, footwork, and combinations in a supportive environment.", location: "Brooklyn" },
  { name: "Pilates Core", trainer: "Sarah Chen", time: "Sat 9:00 AM", duration: "50 min", level: "All Levels", spots: 18, category: "Yoga", rating: 4.8, reviews: 72, desc: "Core-focused Pilates movements to strengthen your trunk, improve posture, and reduce back pain.", location: "All Locations" },
  { name: "Zumba Dance", trainer: "Maria Lopez", time: "Mon/Wed 6:00 PM", duration: "50 min", level: "Beginner", spots: 25, category: "Dance", rating: 4.6, reviews: 54, desc: "Latin-inspired dance fitness class combining international music with easy-to-follow choreography.", location: "Midtown" },
  { name: "Strength Circuit", trainer: "Alex Rivera", time: "Tue/Thu 12:00 PM", duration: "45 min", level: "Intermediate", spots: 14, category: "Strength", rating: 4.8, reviews: 110, desc: "Rotation-based strength training hitting all major muscle groups with minimal rest.", location: "Downtown" },
];

const levelColor: Record<string, string> = {
  Beginner: "text-success bg-success/10",
  Intermediate: "text-warning bg-warning/10",
  Advanced: "text-destructive bg-destructive/10",
  "All Levels": "text-primary bg-primary/10",
};

export default function ClassesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? classes : classes.filter(c => c.category === activeCategory);

  return (
    <div className="section-padding">
      <div className="container-tight">
        <SectionHeader badge="Classes" title="Group Fitness Classes" description="From high-intensity training to mindful movement — 30+ class formats across 3 locations." />

        {/* Filters */}
        <div className="flex gap-2 mb-8 flex-wrap justify-center">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${activeCategory === cat ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((c, i) => (
            <div key={i} className="glass-card-hover p-5 flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <span className={`text-2xs font-medium px-2.5 py-1 rounded-full ${levelColor[c.level]}`}>{c.level}</span>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-accent fill-accent" />
                  <span className="text-xs font-medium">{c.rating}</span>
                  <span className="text-2xs text-muted-foreground">({c.reviews})</span>
                </div>
              </div>
              <h3 className="text-base font-semibold font-display">{c.name}</h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed flex-1">{c.desc}</p>
              <div className="mt-3 pt-3 border-t border-border/20 space-y-1.5">
                <p className="text-xs text-muted-foreground flex items-center gap-1.5"><Users className="w-3 h-3" /> {c.trainer}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{c.duration}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{c.location}</span>
                </div>
                <p className="text-2xs text-muted-foreground"><Calendar className="w-3 h-3 inline mr-1" />{c.time}</p>
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className="text-2xs text-muted-foreground flex items-center gap-1"><Users className="w-3 h-3" />{c.spots} spots left</span>
                <Button size="sm" variant="outline" className="text-xs h-7">Book Class</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
