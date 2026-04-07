import { Button } from "@/components/ui/button";
import { CreditCard, Download, Plus, DollarSign, Receipt } from "lucide-react";

const paymentMethod = {
  type: "Visa",
  last4: "4242",
  expiry: "08/28",
  name: "Alex Thompson",
};

const invoices = [
  { id: "INV-0045", date: "Mar 15, 2026", description: "Premium Plan — Monthly", amount: "$59.00", status: "Paid" },
  { id: "INV-0032", date: "Feb 15, 2026", description: "Premium Plan — Monthly", amount: "$59.00", status: "Paid" },
  { id: "INV-0028", date: "Feb 1, 2026", description: "Premium Plan — Monthly (Prorated)", amount: "$29.50", status: "Paid" },
  { id: "INV-0015", date: "Jan 15, 2026", description: "Basic Plan — Monthly", amount: "$29.00", status: "Paid" },
  { id: "INV-0010", date: "Dec 15, 2025", description: "Basic Plan — Monthly", amount: "$29.00", status: "Paid" },
  { id: "INV-0005", date: "Nov 15, 2025", description: "Basic Plan — Monthly", amount: "$29.00", status: "Paid" },
];

const spending = [
  { month: "Nov", amount: 29 },
  { month: "Dec", amount: 29 },
  { month: "Jan", amount: 29 },
  { month: "Feb", amount: 88.5 },
  { month: "Mar", amount: 59 },
];

export default function MemberBilling() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Billing & Invoices</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage payments and download invoices</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="glass-card p-5">
          <p className="metric-label">Total Spent</p>
          <p className="stat-value mt-2">$234.50</p>
          <p className="text-xs text-muted-foreground mt-1">Since Nov 2025</p>
        </div>
        <div className="glass-card p-5">
          <p className="metric-label">Next Payment</p>
          <p className="stat-value mt-2">$59.00</p>
          <p className="text-xs text-muted-foreground mt-1">April 15, 2026</p>
        </div>
        <div className="glass-card p-5">
          <p className="metric-label">Current Plan</p>
          <p className="stat-value mt-2">Premium</p>
          <p className="text-xs text-success mt-1 font-medium">Active</p>
        </div>
      </div>

      {/* Payment Method */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold font-display text-[15px]">Payment Method</h3>
          <Button variant="outline" size="sm" className="text-xs">Update</Button>
        </div>
        <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary/20">
          <div className="w-12 h-8 rounded bg-secondary flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-muted-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium">{paymentMethod.type} ending in {paymentMethod.last4}</p>
            <p className="text-2xs text-muted-foreground">Expires {paymentMethod.expiry} • {paymentMethod.name}</p>
          </div>
        </div>
      </div>

      {/* Invoices */}
      <div className="glass-card overflow-hidden">
        <div className="p-5 border-b border-border/30 flex items-center justify-between">
          <h3 className="font-semibold font-display text-[15px]">Invoices</h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/30">
              <th className="text-left p-4 metric-label">Invoice</th>
              <th className="text-left p-4 metric-label hidden sm:table-cell">Date</th>
              <th className="text-left p-4 metric-label hidden md:table-cell">Description</th>
              <th className="text-left p-4 metric-label">Amount</th>
              <th className="text-left p-4 metric-label">Status</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-b border-border/20 hover:bg-secondary/20 transition-colors">
                <td className="p-4 font-mono text-xs text-muted-foreground">{inv.id}</td>
                <td className="p-4 text-xs text-muted-foreground hidden sm:table-cell">{inv.date}</td>
                <td className="p-4 text-xs hidden md:table-cell">{inv.description}</td>
                <td className="p-4 font-semibold">{inv.amount}</td>
                <td className="p-4"><span className="text-2xs px-2.5 py-1 rounded-full font-medium text-success bg-success/10">{inv.status}</span></td>
                <td className="p-4">
                  <Button variant="ghost" size="icon" className="h-8 w-8"><Download className="w-3.5 h-3.5" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
