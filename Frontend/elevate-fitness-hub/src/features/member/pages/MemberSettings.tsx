import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User, Bell, Shield, Palette, Save, Camera } from "lucide-react";

type SettingsTab = "profile" | "notifications" | "security";

const settingsTabs: { key: SettingsTab; label: string; icon: ReactNode }[] = [
  { key: "profile", label: "Profile", icon: <User className="w-3.5 h-3.5" /> },
  { key: "notifications", label: "Notifications", icon: <Bell className="w-3.5 h-3.5" /> },
  { key: "security", label: "Security", icon: <Shield className="w-3.5 h-3.5" /> },
];

export default function MemberSettings() {
  const [tab, setTab] = useState<SettingsTab>("profile");

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold font-display">Settings</h2>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-secondary/30 rounded-lg w-fit">
        {settingsTabs.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)} className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-colors ${tab === t.key ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {tab === "profile" && (
        <div className="glass-card p-6 max-w-2xl">
          <h3 className="font-semibold font-display text-[15px] mb-6">Personal Information</h3>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-xl font-bold text-primary">AT</div>
            <div>
              <p className="text-sm font-medium">Profile Photo</p>
              <Button variant="outline" size="sm" className="text-xs mt-1 gap-1.5"><Camera className="w-3 h-3" /> Upload</Button>
            </div>
          </div>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="metric-label mb-1.5 block">First Name</label>
                <Input defaultValue="Alex" className="bg-secondary/50 border-border/50 h-9 text-sm" />
              </div>
              <div>
                <label className="metric-label mb-1.5 block">Last Name</label>
                <Input defaultValue="Thompson" className="bg-secondary/50 border-border/50 h-9 text-sm" />
              </div>
            </div>
            <div>
              <label className="metric-label mb-1.5 block">Email</label>
              <Input defaultValue="alex@email.com" type="email" className="bg-secondary/50 border-border/50 h-9 text-sm" />
            </div>
            <div>
              <label className="metric-label mb-1.5 block">Phone</label>
              <Input defaultValue="+1 555-0101" className="bg-secondary/50 border-border/50 h-9 text-sm" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="metric-label mb-1.5 block">Date of Birth</label>
                <Input defaultValue="1992-05-14" type="date" className="bg-secondary/50 border-border/50 h-9 text-sm" />
              </div>
              <div>
                <label className="metric-label mb-1.5 block">Gender</label>
                <Input defaultValue="Male" className="bg-secondary/50 border-border/50 h-9 text-sm" />
              </div>
            </div>
            <div>
              <label className="metric-label mb-1.5 block">Emergency Contact</label>
              <Input defaultValue="Lisa Thompson — +1 555-0199" className="bg-secondary/50 border-border/50 h-9 text-sm" />
            </div>
            <Button className="gap-2 bg-primary text-primary-foreground text-xs font-medium">
              <Save className="w-3.5 h-3.5" /> Save Changes
            </Button>
          </form>
        </div>
      )}

      {tab === "notifications" && (
        <div className="glass-card p-6 max-w-2xl">
          <h3 className="font-semibold font-display text-[15px] mb-6">Notification Preferences</h3>
          <div className="space-y-4">
            {[
              { label: "Workout reminders", desc: "Get notified before your scheduled sessions", enabled: true },
              { label: "Class booking updates", desc: "Confirmation and cancellation notifications", enabled: true },
              { label: "Trainer messages", desc: "New messages from your trainer", enabled: true },
              { label: "Progress milestones", desc: "Celebrate your achievements", enabled: true },
              { label: "Payment receipts", desc: "Invoice and billing notifications", enabled: true },
              { label: "Promotional offers", desc: "Special deals and membership upgrades", enabled: false },
              { label: "Newsletter", desc: "Weekly fitness tips and gym updates", enabled: false },
            ].map((n, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
                <div>
                  <p className="text-sm font-medium">{n.label}</p>
                  <p className="text-2xs text-muted-foreground">{n.desc}</p>
                </div>
                <button className={`w-10 h-6 rounded-full transition-colors relative ${n.enabled ? "bg-primary" : "bg-secondary"}`}>
                  <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${n.enabled ? "right-1" : "left-1"}`} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "security" && (
        <div className="glass-card p-6 max-w-2xl">
          <h3 className="font-semibold font-display text-[15px] mb-6">Security Settings</h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="metric-label mb-1.5 block">Current Password</label>
              <Input type="password" placeholder="••••••••" className="bg-secondary/50 border-border/50 h-9 text-sm" />
            </div>
            <div>
              <label className="metric-label mb-1.5 block">New Password</label>
              <Input type="password" placeholder="••••••••" className="bg-secondary/50 border-border/50 h-9 text-sm" />
            </div>
            <div>
              <label className="metric-label mb-1.5 block">Confirm New Password</label>
              <Input type="password" placeholder="••••••••" className="bg-secondary/50 border-border/50 h-9 text-sm" />
            </div>
            <Button className="gap-2 bg-primary text-primary-foreground text-xs font-medium">
              <Shield className="w-3.5 h-3.5" /> Update Password
            </Button>
          </form>
          <div className="mt-8 pt-6 border-t border-border/30">
            <h4 className="text-sm font-semibold mb-3">Active Sessions</h4>
            <div className="space-y-2">
              {[
                { device: "Chrome on MacOS", location: "New York, US", current: true, time: "Active now" },
                { device: "Safari on iPhone", location: "New York, US", current: false, time: "2 hours ago" },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/20">
                  <div>
                    <p className="text-sm font-medium flex items-center gap-2">
                      {s.device}
                      {s.current && <span className="text-2xs px-2 py-0.5 rounded-full bg-success/10 text-success">Current</span>}
                    </p>
                    <p className="text-2xs text-muted-foreground">{s.location} • {s.time}</p>
                  </div>
                  {!s.current && <Button variant="outline" size="sm" className="text-2xs h-7">Revoke</Button>}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
