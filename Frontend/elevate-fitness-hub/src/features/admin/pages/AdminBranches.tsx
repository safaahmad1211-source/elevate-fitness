import { useState } from "react";
import { Button } from "@/components/ui/button";
import StatCard from "@/components/shared/StatCard";
import {
  Building2, MapPin, Users, Clock, Phone, Mail, Plus, Edit2,
  BarChart3, Wifi, QrCode, Settings,
} from "lucide-react";

const branches = [
  {
    id: 1, name: "Downtown Flagship", address: "123 Fitness Ave, New York, NY 10001",
    phone: "+1 555-0100", email: "downtown@fitforge.com", manager: "Sarah Chen",
    members: 485, capacity: 600, trainers: 12, classes: 45, revenue: "$28,400",
    hours: "Mon-Fri 5AM-11PM · Sat-Sun 7AM-9PM", status: "Active",
    facilities: ["Weight Room", "Pool", "Sauna", "Spin Studio", "CrossFit Box"],
    utilization: 81,
  },
  {
    id: 2, name: "Midtown Express", address: "456 Power St, New York, NY 10018",
    phone: "+1 555-0200", email: "midtown@fitforge.com", manager: "Marcus Johnson",
    members: 340, capacity: 400, trainers: 8, classes: 30, revenue: "$19,200",
    hours: "Mon-Fri 6AM-10PM · Sat 8AM-6PM", status: "Active",
    facilities: ["Weight Room", "Cardio Zone", "Group Studio", "Recovery Room"],
    utilization: 85,
  },
  {
    id: 3, name: "Brooklyn Heights", address: "789 Strength Blvd, Brooklyn, NY 11201",
    phone: "+1 555-0300", email: "brooklyn@fitforge.com", manager: "Alex Rivera",
    members: 303, capacity: 350, trainers: 7, classes: 28, revenue: "$17,800",
    hours: "Mon-Fri 5:30AM-10:30PM · Sat-Sun 7AM-8PM", status: "Active",
    facilities: ["Weight Room", "Yoga Studio", "Boxing Ring", "Juice Bar"],
    utilization: 87,
  },
];

const utilizationColor = (u: number) => u >= 85 ? "text-accent" : u >= 70 ? "text-success" : "text-primary";

export default function AdminBranches() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Multi-Branch Management</h2>
          <p className="text-sm text-muted-foreground mt-1">{branches.length} locations, {branches.reduce((s, b) => s + b.members, 0)} total members</p>
        </div>
        <Button size="sm" className="text-xs gap-1.5 bg-primary text-primary-foreground">
          <Plus className="w-3.5 h-3.5" /> Add Branch
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Members" value="1,128" change="+63 this month" changeType="positive" icon={<Users className="w-4 h-4" />} />
        <StatCard label="Total Revenue" value="$65,400" change="+11.3%" changeType="positive" icon={<BarChart3 className="w-4 h-4" />} />
        <StatCard label="Avg. Utilization" value="84%" change="+3%" changeType="positive" icon={<Building2 className="w-4 h-4" />} />
        <StatCard label="Active Trainers" value="27" change="+2 this month" changeType="positive" icon={<Users className="w-4 h-4" />} />
      </div>

      <div className="space-y-4">
        {branches.map((b) => (
          <div key={b.id} className="glass-card p-6 hover:border-border/80 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold font-display text-lg">{b.name}</h3>
                    <span className="text-2xs px-2 py-0.5 rounded-full font-medium text-success bg-success/10">{b.status}</span>
                  </div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3" />{b.address}</p>
                  <div className="flex items-center gap-4 mt-1.5 text-2xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{b.phone}</span>
                    <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{b.email}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{b.hours}</span>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8"><Edit2 className="w-3.5 h-3.5" /></Button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-4">
              <div className="p-3 rounded-lg bg-secondary/20 text-center">
                <p className="text-lg font-bold font-display">{b.members}</p>
                <p className="text-2xs text-muted-foreground">Members</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/20 text-center">
                <p className="text-lg font-bold font-display">{b.trainers}</p>
                <p className="text-2xs text-muted-foreground">Trainers</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/20 text-center">
                <p className="text-lg font-bold font-display">{b.classes}</p>
                <p className="text-2xs text-muted-foreground">Classes/wk</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/20 text-center">
                <p className="text-lg font-bold font-display">{b.revenue}</p>
                <p className="text-2xs text-muted-foreground">Revenue/mo</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/20 text-center">
                <p className={`text-lg font-bold font-display ${utilizationColor(b.utilization)}`}>{b.utilization}%</p>
                <p className="text-2xs text-muted-foreground">Utilization</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {b.facilities.map((f, i) => (
                  <span key={i} className="text-2xs px-2 py-0.5 rounded-md bg-secondary text-muted-foreground">{f}</span>
                ))}
              </div>
              <p className="text-2xs text-muted-foreground">Manager: <span className="font-medium text-foreground">{b.manager}</span></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
