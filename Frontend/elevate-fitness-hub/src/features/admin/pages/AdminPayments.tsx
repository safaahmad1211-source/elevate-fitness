import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, DollarSign, CreditCard, TrendingUp, Download, ChevronLeft, ChevronRight, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const revenueData = [
  { month: "Oct", revenue: 42500 }, { month: "Nov", revenue: 44800 }, { month: "Dec", revenue: 46200 },
  { month: "Jan", revenue: 48500 }, { month: "Feb", revenue: 52100 }, { month: "Mar", revenue: 55800 }, { month: "Apr", revenue: 58400 },
];

const transactions = [
  { id: "TXN-4821", member: "Alex Thompson", type: "Subscription", plan: "Premium", amount: "$59.00", method: "Visa •••• 4242", date: "Apr 3, 2026", status: "Completed" },
  { id: "TXN-4820", member: "Jessica Martinez", type: "Subscription", plan: "VIP", amount: "$99.00", method: "Mastercard •••• 5555", date: "Apr 3, 2026", status: "Completed" },
  { id: "TXN-4819", member: "David Kim", type: "Subscription", plan: "VIP", amount: "$99.00", method: "Apple Pay", date: "Apr 2, 2026", status: "Completed" },
  { id: "TXN-4818", member: "Maria Santos", type: "PT Session", plan: "Add-on", amount: "$45.00", method: "Visa •••• 8910", date: "Apr 2, 2026", status: "Completed" },
  { id: "TXN-4817", member: "James Mitchell", type: "Subscription", plan: "Basic", amount: "$29.00", method: "Visa •••• 1234", date: "Apr 1, 2026", status: "Failed" },
  { id: "TXN-4816", member: "Sarah Williams", type: "Subscription", plan: "Premium", amount: "$59.00", method: "Google Pay", date: "Apr 1, 2026", status: "Completed" },
  { id: "TXN-4815", member: "Robert Chen", type: "Subscription", plan: "VIP", amount: "$99.00", method: "Visa •••• 6789", date: "Apr 1, 2026", status: "Refunded" },
  { id: "TXN-4814", member: "Michael Brown", type: "Merchandise", plan: "Store", amount: "$35.00", method: "Mastercard •••• 3333", date: "Mar 31, 2026", status: "Completed" },
];

const statusStyles: Record<string, string> = {
  Completed: "text-success bg-success/10",
  Failed: "text-destructive bg-destructive/10",
  Refunded: "text-warning bg-warning/10",
  Pending: "text-info bg-info/10",
};

const tooltipStyle = {
  background: "hsl(225, 20%, 8%)", border: "1px solid hsl(225, 12%, 16%)",
  borderRadius: "8px", color: "hsl(0, 0%, 96%)", fontSize: "12px",
  boxShadow: "0 8px 32px -4px rgba(0,0,0,0.4)",
};

export default function AdminPayments() {
  const [search, setSearch] = useState("");

  const filtered = transactions.filter((t) =>
    t.member.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Payments & Revenue</h2>
          <p className="text-sm text-muted-foreground mt-1">Financial overview and transaction history</p>
        </div>
        <Button variant="outline" size="sm" className="text-xs gap-1.5"><Download className="w-3.5 h-3.5" /> Export CSV</Button>
      </div>

      {/* KPIs */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Revenue (MTD)", value: "$58,400", change: "+12.4%", up: true, icon: <DollarSign className="w-4 h-4" /> },
          { label: "Avg. Per Member", value: "$121", change: "+5.2%", up: true, icon: <TrendingUp className="w-4 h-4" /> },
          { label: "Transactions", value: "487", change: "+38", up: true, icon: <CreditCard className="w-4 h-4" /> },
          { label: "Failed Payments", value: "3", change: "-2", up: false, icon: <ArrowDownRight className="w-4 h-4" /> },
        ].map((s, i) => (
          <div key={i} className="glass-card p-5">
            <div className="flex items-start justify-between mb-3">
              <p className="metric-label">{s.label}</p>
              <div className="w-9 h-9 rounded-lg bg-primary/8 flex items-center justify-center text-primary/70">{s.icon}</div>
            </div>
            <p className="stat-value">{s.value}</p>
            <p className={`text-xs mt-1 font-medium ${s.up ? "text-success" : "text-destructive"}`}>
              {s.up ? <ArrowUpRight className="w-3 h-3 inline mr-0.5" /> : <ArrowDownRight className="w-3 h-3 inline mr-0.5" />}
              {s.change} vs last month
            </p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-semibold font-display text-[15px]">Revenue Trend</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Last 7 months</p>
          </div>
        </div>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(220, 90%, 56%)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="hsl(220, 90%, 56%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 12%, 13%)" vertical={false} />
              <XAxis dataKey="month" stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(220, 10%, 40%)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]} />
              <Area type="monotone" dataKey="revenue" stroke="hsl(220, 90%, 56%)" fill="url(#revGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-border/30 flex items-center justify-between">
          <h3 className="font-semibold font-display text-[15px]">Recent Transactions</h3>
          <div className="relative max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 bg-secondary/50 border-border/50 h-8 text-xs w-48" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/30">
                <th className="text-left p-4 metric-label">Transaction</th>
                <th className="text-left p-4 metric-label hidden sm:table-cell">Member</th>
                <th className="text-left p-4 metric-label hidden md:table-cell">Type</th>
                <th className="text-left p-4 metric-label">Amount</th>
                <th className="text-left p-4 metric-label hidden lg:table-cell">Method</th>
                <th className="text-left p-4 metric-label hidden lg:table-cell">Date</th>
                <th className="text-left p-4 metric-label">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} className="border-b border-border/20 hover:bg-secondary/20 transition-colors">
                  <td className="p-4 text-xs font-mono text-muted-foreground">{t.id}</td>
                  <td className="p-4 hidden sm:table-cell text-sm font-medium">{t.member}</td>
                  <td className="p-4 hidden md:table-cell text-xs text-muted-foreground">{t.type}</td>
                  <td className="p-4 text-sm font-semibold">{t.amount}</td>
                  <td className="p-4 hidden lg:table-cell text-xs text-muted-foreground">{t.method}</td>
                  <td className="p-4 hidden lg:table-cell text-xs text-muted-foreground">{t.date}</td>
                  <td className="p-4"><span className={`text-2xs px-2.5 py-1 rounded-full font-medium ${statusStyles[t.status]}`}>{t.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-4 border-t border-border/30">
          <p className="text-xs text-muted-foreground">Showing {filtered.length} of {transactions.length} transactions</p>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" disabled><ChevronLeft className="w-4 h-4" /></Button>
            <button className="w-8 h-8 rounded-md bg-primary/10 text-primary text-xs font-medium">1</button>
            <Button variant="ghost" size="icon" className="h-8 w-8"><ChevronRight className="w-4 h-4" /></Button>
          </div>
        </div>
      </div>
    </div>
  );
}
