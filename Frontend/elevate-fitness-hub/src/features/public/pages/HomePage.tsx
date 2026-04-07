import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/shared/SectionHeader";
import heroImg from "@/assets/hero-gym.jpg";
import {
  Dumbbell, Users, Calendar, Apple, TrendingUp, Star,
  ArrowRight, Zap, Shield, Clock, ChevronRight, Play,
  Target, Award, BarChart3, Heart, Smartphone, MapPin,
  CheckCircle2, Sparkles, Trophy,
} from "lucide-react";

const services = [
  { icon: <Dumbbell className="w-5 h-5" />, title: "Personal Training", desc: "1-on-1 coaching tailored to your specific goals and timeline with certified experts", color: "text-primary" },
  { icon: <Calendar className="w-5 h-5" />, title: "Group Classes", desc: "HIIT, Yoga, CrossFit, Spinning, Boxing and 30+ class formats every week", color: "text-info" },
  { icon: <Apple className="w-5 h-5" />, title: "Nutrition Coaching", desc: "Custom meal plans, macro tracking, dietitian consultations, and dietary guidance", color: "text-success" },
  { icon: <TrendingUp className="w-5 h-5" />, title: "Progress Analytics", desc: "AI-powered body composition tracking, progress photos, and performance insights", color: "text-accent" },
  { icon: <Heart className="w-5 h-5" />, title: "Recovery & Wellness", desc: "Infrared sauna, cold plunge, massage therapy, and guided meditation sessions", color: "text-destructive" },
  { icon: <Smartphone className="w-5 h-5" />, title: "Mobile App", desc: "Book classes, track workouts, scan QR check-in, and message trainers on the go", color: "text-warning" },
];

const stats = [
  { value: "10K+", label: "Active Members" },
  { value: "150+", label: "Expert Trainers" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "500K+", label: "Workouts Logged" },
  { value: "3", label: "Locations" },
  { value: "30+", label: "Class Types" },
];

const plans = [
  { name: "Basic", price: "$29", period: "/mo", features: ["Gym access (single location)", "Locker room & showers", "Free WiFi", "Fitness assessment"], popular: false },
  { name: "Premium", price: "$59", period: "/mo", features: ["All locations access", "Unlimited group classes", "Nutrition plan", "Progress tracking", "Recovery suite"], popular: true },
  { name: "VIP", price: "$99", period: "/mo", features: ["Everything in Premium", "Weekly personal trainer", "Priority class booking", "Quarterly body assessment", "Guest passes (2/mo)"], popular: false },
];

const trainers = [
  { name: "Alex Rivera", specialty: "Strength & Conditioning", exp: "8 years", rating: "4.9", clients: "120+" },
  { name: "Sarah Chen", specialty: "Yoga & Flexibility", exp: "6 years", rating: "5.0", clients: "95+" },
  { name: "Marcus Johnson", specialty: "HIIT & CrossFit", exp: "10 years", rating: "4.8", clients: "150+" },
  { name: "Emily Watson", specialty: "Nutrition & Weight Loss", exp: "7 years", rating: "4.9", clients: "110+" },
];

const testimonials = [
  { name: "Jessica M.", result: "Lost 30 lbs in 4 months", text: "FitForge completely transformed my approach to fitness. The trainers are incredible and the tracking tools kept me accountable.", avatar: "JM", plan: "Premium" },
  { name: "David K.", result: "Gained 15 lbs muscle", text: "The combination of personalized workouts and nutrition coaching made all the difference. Best investment I've made.", avatar: "DK", plan: "VIP" },
  { name: "Maria S.", result: "Marathon ready in 6 months", text: "From couch to marathon. The progress tracking and community support kept me motivated every single day.", avatar: "MS", plan: "Premium" },
  { name: "James M.", result: "Body fat from 28% to 16%", text: "The science-based approach and data-driven coaching gave me results I never thought possible at my age.", avatar: "JM", plan: "VIP" },
];

const howItWorks = [
  { step: "01", title: "Sign Up & Assess", desc: "Create your account, complete a fitness assessment, and set your goals with a certified trainer.", icon: <Target className="w-5 h-5" /> },
  { step: "02", title: "Get Your Plan", desc: "Receive a personalized workout plan, nutrition guide, and class schedule tailored to your lifestyle.", icon: <Sparkles className="w-5 h-5" /> },
  { step: "03", title: "Train & Track", desc: "Follow your program, attend classes, log workouts, and track your progress in real-time.", icon: <BarChart3 className="w-5 h-5" /> },
  { step: "04", title: "Transform", desc: "See real results with weekly check-ins, progress photos, and plan adjustments by your coach.", icon: <Trophy className="w-5 h-5" /> },
];

const brands = ["CrossFit", "Nike Training", "Peloton", "NASM", "ACE", "Precision Nutrition"];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[92vh] flex items-center">
        <img src={heroImg} alt="FitForge gym hero" className="absolute inset-0 w-full h-full object-cover opacity-15" width={1920} height={1080} />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
        <div className="relative container-tight px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/8 border border-primary/15 text-xs font-medium text-primary mb-8 animate-fade-in">
              <Zap className="w-3.5 h-3.5" />
              <span>New: AI-Powered Progress Analytics & QR Check-in</span>
              <ArrowRight className="w-3 h-3" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold font-display leading-[1.05] animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Transform Your Body.{" "}
              <span className="gradient-text">Elevate Your Life.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed animate-fade-in" style={{ animationDelay: "0.2s" }}>
              The premium fitness platform combining world-class training, personalized nutrition, and intelligent progress tracking — trusted by 10,000+ members.
            </p>
            <div className="flex flex-wrap gap-3 mt-10 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Link to="/signup">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 h-12 px-7 shadow-lg shadow-primary/25 font-semibold text-sm">
                  Start 7-Day Free Trial <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="h-12 px-7 border-border/60 hover:bg-secondary gap-2 font-semibold text-sm">
                <Play className="w-4 h-4" /> Watch Demo
              </Button>
            </div>
            <div className="flex items-center gap-6 mt-8 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-success" /> No commitment</span>
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-primary" /> Cancel anytime</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-accent" /> No credit card required</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-border/30 bg-card/20">
        <div className="container-tight px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 lg:grid-cols-6 divide-x divide-border/20">
            {stats.map((s, i) => (
              <div key={i} className="py-8 lg:py-10 text-center">
                <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display gradient-text">{s.value}</p>
                <p className="metric-label mt-1.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding">
        <div className="container-tight">
          <SectionHeader badge="How It Works" title="Your Journey in 4 Steps" description="From sign-up to transformation — we've engineered every step." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {howItWorks.map((s, i) => (
              <div key={i} className="glass-card-hover p-6 relative group">
                <span className="text-5xl font-extrabold font-display text-primary/8 absolute top-4 right-4 group-hover:text-primary/15 transition-colors">{s.step}</span>
                <div className="w-11 h-11 rounded-xl bg-primary/8 flex items-center justify-center text-primary mb-5 group-hover:bg-primary/15 transition-colors">
                  {s.icon}
                </div>
                <h3 className="font-semibold font-display text-[15px] mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-card/20">
        <div className="container-tight">
          <SectionHeader badge="Services" title="Everything You Need to Succeed" description="A complete ecosystem designed to support every aspect of your fitness journey." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s, i) => (
              <div key={i} className="glass-card-hover p-6 group">
                <div className={`w-11 h-11 rounded-xl bg-secondary flex items-center justify-center ${s.color} mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  {s.icon}
                </div>
                <h3 className="font-semibold font-display text-[15px] mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Preview */}
      <section className="section-padding">
        <div className="container-tight">
          <SectionHeader badge="Pricing" title="Simple, Transparent Pricing" description="Choose the plan that fits your goals. Upgrade or cancel at any time." />
          <div className="grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {plans.map((p, i) => (
              <div key={i} className={`glass-card p-7 relative flex flex-col transition-all duration-300 ${p.popular ? "border-primary/30 ring-1 ring-primary/15 scale-[1.02]" : "hover:border-border/80"}`}>
                {p.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-2xs font-bold uppercase tracking-wider rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                    Most Popular
                  </span>
                )}
                <h3 className="font-semibold font-display text-lg">{p.name}</h3>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-extrabold font-display">{p.price}</span>
                  <span className="text-muted-foreground text-sm">{p.period}</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {p.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/signup">
                  <Button className={`w-full font-semibold ${p.popular ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : ""}`} variant={p.popular ? "default" : "outline"}>
                    Get Started
                  </Button>
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-6">All plans include a 7-day free trial. No credit card required.</p>
        </div>
      </section>

      {/* Trainers Preview */}
      <section className="section-padding bg-card/20">
        <div className="container-tight">
          <SectionHeader badge="Expert Team" title="World-Class Trainers" description="Certified professionals dedicated to your success." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {trainers.map((t, i) => (
              <div key={i} className="glass-card-hover p-6 text-center">
                <div className="w-20 h-20 rounded-2xl bg-secondary mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-8 h-8 text-muted-foreground/50" />
                </div>
                <h3 className="font-semibold font-display">{t.name}</h3>
                <p className="text-sm text-primary mt-1 font-medium">{t.specialty}</p>
                <div className="flex items-center justify-center gap-3 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Star className="w-3 h-3 text-accent fill-accent" />{t.rating}</span>
                  <span>{t.clients} clients</span>
                </div>
                <p className="text-2xs text-muted-foreground mt-1">{t.exp} experience</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/trainers"><Button variant="outline" className="gap-2 font-medium">Meet All Trainers <ChevronRight className="w-4 h-4" /></Button></Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-tight">
          <SectionHeader badge="Success Stories" title="Real Results, Real People" description="Join thousands who've transformed their lives." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-card p-6 flex flex-col">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 text-accent fill-accent" />)}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">"{t.text}"</p>
                <div className="pt-3 border-t border-border/30 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">{t.avatar}</div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-2xs text-primary font-medium">{t.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="section-padding bg-card/20">
        <div className="container-tight">
          <SectionHeader badge="Locations" title="3 Premium Locations" description="Find a FitForge near you." />
          <div className="grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              { name: "Downtown Flagship", address: "123 Fitness Ave, NY 10001", hours: "5AM-11PM" },
              { name: "Midtown Express", address: "456 Power St, NY 10018", hours: "6AM-10PM" },
              { name: "Brooklyn Heights", address: "789 Strength Blvd, Brooklyn 11201", hours: "5:30AM-10:30PM" },
            ].map((loc, i) => (
              <div key={i} className="glass-card-hover p-6 text-center">
                <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center mx-auto mb-3">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold font-display text-sm">{loc.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{loc.address}</p>
                <p className="text-2xs text-muted-foreground mt-0.5 flex items-center justify-center gap-1"><Clock className="w-3 h-3" />{loc.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-tight">
          <div className="glass-card p-12 sm:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/5" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl sm:text-5xl font-extrabold font-display mb-5 leading-tight">Ready to Transform?</h2>
              <p className="text-muted-foreground mb-10 max-w-md mx-auto leading-relaxed">
                Join 10,000+ members who've already changed their lives with FitForge. Start your free trial today.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/signup">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 h-13 px-8 shadow-lg shadow-primary/25 font-semibold">
                    Start Free Trial <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="h-13 px-8 font-semibold">Book a Tour</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
