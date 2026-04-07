import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, Search, Plus, Star, Award, Calendar, MoreHorizontal } from "lucide-react";

const trainers = [
  { id: "T-001", name: "Alex Rivera", email: "alex.r@fitforge.com", specialty: "Strength & Conditioning", status: "Active", clients: 8, rating: 4.9, certifications: ["NASM-CPT", "CSCS"], schedule: "Mon-Fri", joined: "Mar 2022" },
  { id: "T-002", name: "Sarah Chen", email: "sarah.c@fitforge.com", specialty: "Yoga & Flexibility", status: "Active", clients: 6, rating: 5.0, certifications: ["RYT-500", "Pilates"], schedule: "Mon-Sat", joined: "Jun 2021" },
  { id: "T-003", name: "Marcus Johnson", email: "marcus.j@fitforge.com", specialty: "HIIT & CrossFit", status: "Active", clients: 10, rating: 4.8, certifications: ["CF-L3", "NASM-PES"], schedule: "Mon-Fri", joined: "Jan 2020" },
  { id: "T-004", name: "Emily Watson", email: "emily.w@fitforge.com", specialty: "Nutrition & Weight Loss", status: "Active", clients: 7, rating: 4.9, certifications: ["RD", "ACE-CPT"], schedule: "Tue-Sat", joined: "Sep 2022" },
  { id: "T-005", name: "Mike Torres", email: "mike.t@fitforge.com", specialty: "Boxing & MMA", status: "On Leave", clients: 0, rating: 4.7, certifications: ["NASM-CPT", "Boxing Coach"], schedule: "—", joined: "Feb 2023" },
  { id: "T-006", name: "Rachel Kim", email: "rachel.k@fitforge.com", specialty: "Pilates & Recovery", status: "Active", clients: 5, rating: 4.9, certifications: ["PMA-CPT", "FMS L2"], schedule: "Mon-Thu", joined: "Aug 2023" },
];

const statusStyles: Record<string, string> = {
  Active: "text-success bg-success/10",
  "On Leave": "text-warning bg-warning/10",
  Inactive: "text-muted-foreground bg-secondary",
};

export default function AdminTrainers() {
  const [search, setSearch] = useState("");

  const filtered = trainers.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase()) || t.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Trainers</h2>
          <p className="text-sm text-muted-foreground mt-1">{trainers.length} trainers • {trainers.filter(t => t.status === "Active").length} active</p>
        </div>
        <Button size="sm" className="text-xs gap-1.5 bg-primary text-primary-foreground"><Plus className="w-3.5 h-3.5" /> Add Trainer</Button>
      </div>

      <div className="relative max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search trainers..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 bg-secondary/50 border-border/50 h-9 text-sm" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((t) => (
          <div key={t.id} className="glass-card p-5 group hover:border-border/80 transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-primary/8 flex items-center justify-center text-sm font-bold text-primary">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-primary font-medium">{t.specialty}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center p-2 rounded-lg bg-secondary/30">
                <p className="text-lg font-bold font-display">{t.clients}</p>
                <p className="text-2xs text-muted-foreground">Clients</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-secondary/30">
                <p className="text-lg font-bold font-display flex items-center justify-center gap-0.5">
                  <Star className="w-3 h-3 text-accent fill-accent" />{t.rating}
                </p>
                <p className="text-2xs text-muted-foreground">Rating</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-secondary/30">
                <span className={`text-2xs px-2 py-0.5 rounded-full font-medium ${statusStyles[t.status]}`}>{t.status}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1 mb-3">
              {t.certifications.map((c, i) => (
                <span key={i} className="inline-flex items-center gap-1 text-2xs px-2 py-0.5 rounded-md bg-secondary text-muted-foreground">
                  <Award className="w-2.5 h-2.5" />{c}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border/30">
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{t.schedule}</span>
              <span>Since {t.joined}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
