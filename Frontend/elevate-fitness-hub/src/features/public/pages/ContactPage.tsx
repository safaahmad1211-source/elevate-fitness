import SectionHeader from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, Instagram, Youtube, Facebook } from "lucide-react";
import { Link } from "react-router-dom";

const info = [
  { icon: <MapPin className="w-5 h-5" />, label: "Headquarters", value: "123 Fitness Ave, Downtown, New York, NY 10001", extra: "3 locations across NYC" },
  { icon: <Phone className="w-5 h-5" />, label: "Phone / WhatsApp", value: "+1 (555) 123-4567", extra: "Mon-Fri 8AM-8PM" },
  { icon: <Mail className="w-5 h-5" />, label: "Email", value: "hello@fitforge.com", extra: "Response within 24h" },
  { icon: <Clock className="w-5 h-5" />, label: "Operating Hours", value: "Mon-Fri 5AM-11PM", extra: "Sat-Sun 7AM-9PM" },
];

const socials = [
  { icon: <Instagram className="w-5 h-5" />, label: "Instagram", handle: "@fitforge" },
  { icon: <Youtube className="w-5 h-5" />, label: "YouTube", handle: "FitForge TV" },
  { icon: <Facebook className="w-5 h-5" />, label: "Facebook", handle: "FitForge Official" },
];

export default function ContactPage() {
  return (
    <div className="section-padding">
      <div className="container-tight">
        <SectionHeader badge="Contact" title="Get in Touch" description="Have questions? We'd love to hear from you. Book a tour or send us a message." />

        <div className="grid lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
          {/* Info */}
          <div className="lg:col-span-2 space-y-4">
            {info.map((item, i) => (
              <div key={i} className="glass-card p-4 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">{item.icon}</div>
                <div>
                  <p className="text-sm font-semibold">{item.label}</p>
                  <p className="text-sm text-foreground">{item.value}</p>
                  <p className="text-2xs text-muted-foreground">{item.extra}</p>
                </div>
              </div>
            ))}

            {/* Map */}
            <div className="glass-card p-1 rounded-xl overflow-hidden h-40 flex items-center justify-center bg-secondary relative">
              <MapPin className="w-8 h-8 text-primary/30" />
              <span className="absolute bottom-3 text-2xs text-muted-foreground">Interactive map placeholder</span>
            </div>

            {/* Social */}
            <div className="glass-card p-4">
              <p className="text-sm font-semibold mb-3">Follow Us</p>
              <div className="flex gap-3">
                {socials.map((s, i) => (
                  <button key={i} className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/8 transition-colors">
                    {s.icon}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 glass-card p-6">
            <h3 className="text-lg font-semibold font-display mb-1">Send a Message</h3>
            <p className="text-sm text-muted-foreground mb-5">Fill out the form and we'll get back to you within 24 hours.</p>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="metric-label mb-1.5 block">First Name</label>
                  <Input placeholder="John" className="bg-secondary/50 border-border/50 h-10 text-sm" />
                </div>
                <div>
                  <label className="metric-label mb-1.5 block">Last Name</label>
                  <Input placeholder="Doe" className="bg-secondary/50 border-border/50 h-10 text-sm" />
                </div>
              </div>
              <div>
                <label className="metric-label mb-1.5 block">Email</label>
                <Input placeholder="john@example.com" type="email" className="bg-secondary/50 border-border/50 h-10 text-sm" />
              </div>
              <div>
                <label className="metric-label mb-1.5 block">Phone (optional)</label>
                <Input placeholder="+1 555-000-0000" className="bg-secondary/50 border-border/50 h-10 text-sm" />
              </div>
              <div>
                <label className="metric-label mb-1.5 block">Subject</label>
                <select className="w-full h-10 rounded-md bg-secondary/50 border border-border/50 px-3 text-sm text-foreground">
                  <option>General Inquiry</option>
                  <option>Membership</option>
                  <option>Personal Training</option>
                  <option>Corporate Wellness</option>
                  <option>Career Opportunities</option>
                  <option>Book a Tour</option>
                </select>
              </div>
              <div>
                <label className="metric-label mb-1.5 block">Message</label>
                <Textarea placeholder="Tell us how we can help you..." rows={4} className="bg-secondary/50 border-border/50 text-sm" />
              </div>
              <Button className="w-full gap-2 bg-primary text-primary-foreground font-semibold">
                <Send className="w-4 h-4" /> Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
