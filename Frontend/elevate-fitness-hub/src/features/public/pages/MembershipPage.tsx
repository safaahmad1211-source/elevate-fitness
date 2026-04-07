import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/shared/SectionHeader";
import { Check, X, HelpCircle, Zap, Shield, Clock, ArrowRight } from "lucide-react";
import { useState } from "react";

const plans = [
  {
    name: "Basic", price: "$29", annual: "$24", period: "/month", desc: "Perfect for self-motivated gym-goers",
    features: [
      { text: "Full gym access (single location)", included: true },
      { text: "Locker room & showers", included: true },
      { text: "Free WiFi", included: true },
      { text: "Fitness assessment (1x)", included: true },
      { text: "Mobile app access", included: true },
      { text: "Group classes", included: false },
      { text: "Personal trainer", included: false },
      { text: "Nutrition plan", included: false },
      { text: "Progress tracking", included: false },
      { text: "Recovery suite", included: false },
    ],
    popular: false, cta: "Start Free Trial",
  },
  {
    name: "Premium", price: "$59", annual: "$49", period: "/month", desc: "Most popular — best value for active members",
    features: [
      { text: "All locations access", included: true },
      { text: "Locker room & showers", included: true },
      { text: "Free WiFi", included: true },
      { text: "Quarterly fitness assessment", included: true },
      { text: "Mobile app + QR check-in", included: true },
      { text: "Unlimited group classes", included: true },
      { text: "Progress tracking & analytics", included: true },
      { text: "Custom nutrition plan", included: true },
      { text: "Recovery suite (2x/week)", included: true },
      { text: "Personal trainer", included: false },
    ],
    popular: true, cta: "Start Free Trial",
  },
  {
    name: "VIP", price: "$99", annual: "$84", period: "/month", desc: "The ultimate all-inclusive fitness experience",
    features: [
      { text: "All locations + priority access", included: true },
      { text: "Premium locker + towel service", included: true },
      { text: "Free WiFi", included: true },
      { text: "Monthly fitness assessment", included: true },
      { text: "Mobile app + QR check-in", included: true },
      { text: "Unlimited group classes", included: true },
      { text: "Advanced analytics + AI insights", included: true },
      { text: "Custom nutrition + dietitian", included: true },
      { text: "Unlimited recovery suite", included: true },
      { text: "Weekly personal trainer (4x/mo)", included: true },
    ],
    popular: false, cta: "Start Free Trial",
  },
];

const faqs = [
  { q: "Can I switch plans anytime?", a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect at your next billing cycle." },
  { q: "Is there a contract or commitment?", a: "No contracts, no commitments. All plans are month-to-month, and you can cancel anytime with no fees." },
  { q: "What happens after my free trial?", a: "After 7 days, you'll be charged for your selected plan. You can cancel before the trial ends at no cost." },
  { q: "Can I freeze my membership?", a: "Yes, you can freeze your membership for up to 3 months per year at no extra charge." },
  { q: "Do you offer corporate plans?", a: "Yes! We offer custom corporate wellness packages. Contact us for group pricing and benefits." },
];

export default function MembershipPage() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <div className="section-padding">
      <div className="container-tight">
        <SectionHeader badge="Membership Plans" title="Invest in Your Health" description="Flexible plans designed to match your fitness goals. No hidden fees, cancel anytime." />

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <span className={`text-sm font-medium ${billing === "monthly" ? "text-foreground" : "text-muted-foreground"}`}>Monthly</span>
          <button onClick={() => setBilling(billing === "monthly" ? "annual" : "monthly")} className="relative w-12 h-6 rounded-full bg-secondary transition-colors">
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-primary transition-transform ${billing === "annual" ? "right-1" : "left-1"}`} />
          </button>
          <span className={`text-sm font-medium ${billing === "annual" ? "text-foreground" : "text-muted-foreground"}`}>
            Annual <span className="text-xs text-success font-semibold ml-1">Save 17%</span>
          </span>
        </div>

        <div className="grid sm:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div key={i} className={`glass-card p-7 relative flex flex-col transition-all duration-300 ${plan.popular ? "border-primary/40 ring-1 ring-primary/20 scale-[1.02]" : "hover:border-border/80"}`}>
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-2xs font-bold rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/20 uppercase tracking-wider">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold font-display">{plan.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{plan.desc}</p>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-extrabold font-display">{billing === "monthly" ? plan.price : plan.annual}</span>
                <span className="text-muted-foreground text-sm">{plan.period}</span>
                {billing === "annual" && <p className="text-2xs text-success font-medium mt-1">Billed annually</p>}
              </div>
              <ul className="space-y-2.5 flex-1 mb-6">
                {plan.features.map((f, j) => (
                  <li key={j} className={`flex items-center gap-2.5 text-sm ${f.included ? "" : "text-muted-foreground/40"}`}>
                    {f.included ? <Check className="w-4 h-4 text-success shrink-0" /> : <X className="w-4 h-4 text-muted-foreground/20 shrink-0" />}
                    {f.text}
                  </li>
                ))}
              </ul>
              <Link to="/signup">
                <Button className={`w-full font-semibold ${plan.popular ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : ""}`} variant={plan.popular ? "default" : "outline"}>
                  {plan.cta} <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-6 mt-8 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-success" /> Money-back guarantee</span>
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-primary" /> 7-day free trial</span>
          <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-accent" /> No credit card required</span>
        </div>

        {/* FAQ */}
        <div className="mt-20 max-w-3xl mx-auto">
          <SectionHeader badge="FAQ" title="Frequently Asked Questions" />
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className="glass-card p-5">
                <h4 className="font-semibold text-sm flex items-center gap-2"><HelpCircle className="w-4 h-4 text-primary shrink-0" />{f.q}</h4>
                <p className="text-sm text-muted-foreground mt-2 ml-6">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
