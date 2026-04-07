import { Button } from "@/components/ui/button";
import { CreditCard, Calendar, Check, X, ArrowRight, Shield, Star, Clock } from "lucide-react";

const currentPlan = {
  name: "Premium",
  price: "$59",
  period: "/month",
  status: "Active",
  nextBilling: "April 15, 2026",
  memberSince: "February 1, 2026",
  features: ["Full gym access", "All group classes", "Nutrition planning", "Progress tracking", "Locker room & showers"],
};

const availableUpgrade = {
  name: "VIP",
  price: "$99",
  period: "/month",
  extras: ["Personal trainer included", "Recovery suite access", "Priority class booking", "Quarterly body assessment"],
};

const paymentHistory = [
  { date: "Mar 15, 2026", amount: "$59.00", method: "Visa •••• 4242", status: "Paid", invoice: "INV-0045" },
  { date: "Feb 15, 2026", amount: "$59.00", method: "Visa •••• 4242", status: "Paid", invoice: "INV-0032" },
  { date: "Feb 1, 2026", amount: "$59.00", method: "Visa •••• 4242", status: "Paid", invoice: "INV-0028" },
];

const statusStyles: Record<string, string> = {
  Paid: "text-success bg-success/10",
  Failed: "text-destructive bg-destructive/10",
  Pending: "text-warning bg-warning/10",
};

export default function MemberMembership() {
  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold font-display">My Membership</h2>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Current Plan */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold font-display text-[15px]">Current Plan</h3>
            <span className="text-2xs px-2.5 py-1 rounded-full font-medium text-success bg-success/10">{currentPlan.status}</span>
          </div>
          <div className="flex items-baseline gap-1 mb-1">
            <p className="text-4xl font-extrabold font-display">{currentPlan.name}</p>
          </div>
          <div className="flex items-baseline gap-1 mb-5">
            <span className="text-2xl font-bold font-display">{currentPlan.price}</span>
            <span className="text-muted-foreground text-sm">{currentPlan.period}</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 mb-5">
            <div className="p-3 rounded-lg bg-secondary/20">
              <p className="text-2xs text-muted-foreground flex items-center gap-1"><Calendar className="w-3 h-3" /> Next billing</p>
              <p className="text-sm font-medium mt-0.5">{currentPlan.nextBilling}</p>
            </div>
            <div className="p-3 rounded-lg bg-secondary/20">
              <p className="text-2xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" /> Member since</p>
              <p className="text-sm font-medium mt-0.5">{currentPlan.memberSince}</p>
            </div>
          </div>

          <ul className="space-y-2 mb-6">
            {currentPlan.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm"><Check className="w-4 h-4 text-success shrink-0" />{f}</li>
            ))}
          </ul>
          <div className="flex gap-2 pt-4 border-t border-border/30">
            <Button variant="outline" size="sm" className="text-xs">Change Plan</Button>
            <Button variant="outline" size="sm" className="text-xs text-destructive border-destructive/20 hover:bg-destructive/5">Cancel Membership</Button>
          </div>
        </div>

        {/* Upgrade Card */}
        <div className="glass-card p-6 border-primary/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-8 translate-x-8" />
          <div className="relative">
            <div className="flex items-center gap-1.5 mb-3">
              <Star className="w-4 h-4 text-accent fill-accent" />
              <span className="text-xs font-semibold text-accent">Recommended Upgrade</span>
            </div>
            <h3 className="text-xl font-bold font-display">{availableUpgrade.name}</h3>
            <div className="flex items-baseline gap-1 mt-1 mb-5">
              <span className="text-2xl font-bold">{availableUpgrade.price}</span>
              <span className="text-muted-foreground text-sm">{availableUpgrade.period}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-4">Everything in Premium, plus:</p>
            <ul className="space-y-2 mb-6">
              {availableUpgrade.extras.map((e) => (
                <li key={e} className="flex items-center gap-2 text-sm"><Check className="w-3.5 h-3.5 text-primary shrink-0" />{e}</li>
              ))}
            </ul>
            <Button className="w-full gap-2 bg-primary text-primary-foreground text-xs font-medium shadow-lg shadow-primary/20">
              Upgrade to VIP <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Payment History */}
      <div className="glass-card overflow-hidden">
        <div className="p-5 border-b border-border/30">
          <h3 className="font-semibold font-display text-[15px]">Payment History</h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/30">
              <th className="text-left p-4 metric-label">Date</th>
              <th className="text-left p-4 metric-label">Amount</th>
              <th className="text-left p-4 metric-label hidden sm:table-cell">Method</th>
              <th className="text-left p-4 metric-label hidden md:table-cell">Invoice</th>
              <th className="text-left p-4 metric-label">Status</th>
            </tr>
          </thead>
          <tbody>
            {paymentHistory.map((p, i) => (
              <tr key={i} className="border-b border-border/20 hover:bg-secondary/20 transition-colors">
                <td className="p-4 text-xs text-muted-foreground">{p.date}</td>
                <td className="p-4 font-semibold">{p.amount}</td>
                <td className="p-4 text-xs text-muted-foreground hidden sm:table-cell">{p.method}</td>
                <td className="p-4 text-xs text-muted-foreground hidden md:table-cell font-mono">{p.invoice}</td>
                <td className="p-4"><span className={`text-2xs px-2.5 py-1 rounded-full font-medium ${statusStyles[p.status]}`}>{p.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
