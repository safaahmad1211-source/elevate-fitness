import { Button } from "@/components/ui/button";
import { Shield, Users, Edit2, Check, X } from "lucide-react";

const roles = [
  {
    name: "Admin",
    description: "Full system access including billing, reports, and user management",
    users: 3,
    permissions: [
      { perm: "Manage Members", granted: true },
      { perm: "Manage Trainers", granted: true },
      { perm: "Manage Classes", granted: true },
      { perm: "View Reports", granted: true },
      { perm: "Manage Billing", granted: true },
      { perm: "System Settings", granted: true },
      { perm: "Send Notifications", granted: true },
      { perm: "Manage Roles", granted: true },
    ],
    color: "text-accent",
  },
  {
    name: "Trainer",
    description: "Client management, workout/meal plan creation, progress tracking",
    users: 6,
    permissions: [
      { perm: "Manage Members", granted: false },
      { perm: "Manage Trainers", granted: false },
      { perm: "Manage Classes", granted: true },
      { perm: "View Reports", granted: false },
      { perm: "Manage Billing", granted: false },
      { perm: "System Settings", granted: false },
      { perm: "Send Notifications", granted: true },
      { perm: "Manage Roles", granted: false },
    ],
    color: "text-primary",
  },
  {
    name: "Member",
    description: "Access to personal dashboard, bookings, workouts, and messaging",
    users: 482,
    permissions: [
      { perm: "Manage Members", granted: false },
      { perm: "Manage Trainers", granted: false },
      { perm: "Manage Classes", granted: false },
      { perm: "View Reports", granted: false },
      { perm: "Manage Billing", granted: false },
      { perm: "System Settings", granted: false },
      { perm: "Send Notifications", granted: false },
      { perm: "Manage Roles", granted: false },
    ],
    color: "text-success",
  },
];

const auditLog = [
  { action: "Role updated", detail: "Trainer permissions: added 'Send Notifications'", user: "Admin", time: "2h ago" },
  { action: "User role changed", detail: "Emily Watson: Member → Trainer", user: "Admin", time: "1d ago" },
  { action: "New role created", detail: "Front Desk role with limited access", user: "Admin", time: "3d ago" },
  { action: "Permission revoked", detail: "Trainer: removed 'View Reports'", user: "Admin", time: "5d ago" },
];

export default function AdminRoles() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Roles & Permissions</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage access control and user permissions</p>
        </div>
        <Button size="sm" className="text-xs gap-1.5 bg-primary text-primary-foreground"><Shield className="w-3.5 h-3.5" /> Create Role</Button>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {roles.map((r, i) => (
          <div key={i} className="glass-card p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <Shield className={`w-4 h-4 ${r.color}`} />
                <h3 className="font-semibold font-display">{r.name}</h3>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8"><Edit2 className="w-3.5 h-3.5" /></Button>
            </div>
            <p className="text-xs text-muted-foreground mb-4">{r.description}</p>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
              <Users className="w-3 h-3" /> {r.users} users
            </div>
            <div className="space-y-2 pt-4 border-t border-border/30">
              {r.permissions.map((p, j) => (
                <div key={j} className="flex items-center justify-between text-xs">
                  <span className={p.granted ? "" : "text-muted-foreground/40"}>{p.perm}</span>
                  {p.granted ? <Check className="w-3.5 h-3.5 text-success" /> : <X className="w-3.5 h-3.5 text-muted-foreground/30" />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Audit Log */}
      <div className="glass-card p-6">
        <h3 className="font-semibold font-display text-[15px] mb-4">Recent Permission Changes</h3>
        <div className="space-y-2">
          {auditLog.map((a, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                  <Shield className="w-3.5 h-3.5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">{a.action}</p>
                  <p className="text-2xs text-muted-foreground">{a.detail}</p>
                </div>
              </div>
              <span className="text-2xs text-muted-foreground whitespace-nowrap ml-4">{a.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
