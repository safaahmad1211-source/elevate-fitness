import SectionHeader from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import { Users, Award, Star, Calendar, MessageSquare, Dumbbell, Clock, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const trainers = [
  { name: "Alex Rivera", specialty: "Strength & Conditioning", bio: "Former collegiate athlete with a passion for helping clients build functional strength and athletic performance. Certified in corrective exercise and sports performance.", exp: "8 years", certs: ["NASM-CPT", "CSCS", "FMS Level 2"], rating: 4.9, reviews: 142, clients: "120+", availability: "Mon-Fri", classes: ["CrossFit WOD", "Strength Circuit", "Boxing Fundamentals"] },
  { name: "Sarah Chen", specialty: "Yoga & Flexibility", bio: "Registered yoga teacher specializing in vinyasa flow and therapeutic movement. She brings a holistic approach combining Eastern and Western practices.", exp: "6 years", certs: ["RYT-500", "Pilates Certified", "Mobility Specialist"], rating: 5.0, reviews: 95, clients: "95+", availability: "Mon-Sat", classes: ["Power Yoga", "Pilates Core", "Recovery Stretch"] },
  { name: "Marcus Johnson", specialty: "HIIT & CrossFit", bio: "CrossFit Level 3 trainer and competitive athlete who brings energy and discipline to every session. Former national-level competitor with a focus on functional fitness.", exp: "10 years", certs: ["CF-L3", "NASM-PES", "Precision Nutrition L1"], rating: 4.8, reviews: 215, clients: "150+", availability: "Mon-Fri", classes: ["HIIT Blast", "CrossFit WOD", "Bootcamp"] },
  { name: "Emily Watson", specialty: "Nutrition & Weight Loss", bio: "Registered dietitian and certified trainer combining exercise science with evidence-based nutrition coaching. Specializes in sustainable body transformation.", exp: "7 years", certs: ["RD", "ACE-CPT", "PN Level 2"], rating: 4.9, reviews: 128, clients: "110+", availability: "Tue-Sat", classes: ["Fat Loss Circuit", "Nutrition Workshop"] },
  { name: "Maria Lopez", specialty: "Dance & Group Fitness", bio: "Professional dancer turned fitness instructor, bringing joy and rhythm to every workout. Expert in Latin dance fitness and group motivation.", exp: "5 years", certs: ["Zumba Master", "ACE-GFI", "Les Mills"], rating: 4.7, reviews: 78, clients: "80+", availability: "Mon-Sat", classes: ["Zumba Dance", "Dance Cardio", "Body Pump"] },
  { name: "Mike Thompson", specialty: "Boxing & MMA", bio: "Former amateur boxer with a passion for teaching combat sports fundamentals. Focuses on technique, conditioning, and mental toughness.", exp: "9 years", certs: ["USA Boxing Coach", "NASM-CPT", "First Aid"], rating: 4.8, reviews: 96, clients: "90+", availability: "Mon-Fri", classes: ["Boxing Fundamentals", "MMA Conditioning"] },
];

export default function TrainersPage() {
  return (
    <div className="section-padding">
      <div className="container-tight">
        <SectionHeader badge="Our Team" title="Meet Your Trainers" description="Certified professionals with the expertise and passion to guide your transformation. Over 150 trainers across 3 locations." />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {trainers.map((t, i) => (
            <div key={i} className="glass-card-hover p-6 flex flex-col">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                  <Users className="w-7 h-7 text-muted-foreground/40" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold font-display text-lg">{t.name}</h3>
                  <p className="text-sm text-primary font-medium">{t.specialty}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-0.5">
                      <Star className="w-3 h-3 text-accent fill-accent" />
                      <span className="text-xs font-bold">{t.rating}</span>
                    </div>
                    <span className="text-2xs text-muted-foreground">({t.reviews} reviews)</span>
                    <span className="text-2xs text-muted-foreground">· {t.exp}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{t.bio}</p>

              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {t.certs.map((c, j) => (
                    <span key={j} className="inline-flex items-center gap-1 text-2xs px-2 py-0.5 rounded-md bg-secondary text-muted-foreground">
                      <Award className="w-3 h-3" />{c}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-2xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{t.clients} clients</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{t.availability}</span>
                </div>

                <div>
                  <p className="text-2xs text-muted-foreground mb-1.5">Classes:</p>
                  <div className="flex flex-wrap gap-1">
                    {t.classes.map((c, j) => (
                      <span key={j} className="text-2xs px-2 py-0.5 rounded-md bg-primary/8 text-primary">{c}</span>
                    ))}
                  </div>
                </div>
              </div>

              <Button className="w-full mt-4" size="sm" variant="outline">
                <MessageSquare className="w-3.5 h-3.5 mr-1.5" /> Book Session
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="font-semibold font-display text-xl mb-2">Want to join our team?</h3>
            <p className="text-sm text-muted-foreground mb-4">We're always looking for passionate, certified fitness professionals.</p>
            <Link to="/contact"><Button variant="outline" className="gap-2">Apply Now <ChevronRight className="w-4 h-4" /></Button></Link>
          </div>
        </div>
      </div>
    </div>
  );
}
