import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Bell, Send, Users, Calendar, Megaphone, CheckCircle2, Clock } from "lucide-react";

const notifications = [
  { id: 1, title: "Holiday Schedule Update", message: "The gym will operate on modified hours during the Easter holiday weekend. Friday: 6AM-8PM, Saturday: 8AM-6PM, Sunday: Closed.", audience: "All Members", sent: "Apr 3, 2026 10:30 AM", status: "Delivered", recipients: 482 },
  { id: 2, title: "New Class: Kickboxing!", message: "We're excited to announce our new Kickboxing class starting next week! Tuesdays and Thursdays at 6:30 PM with Coach Mike.", audience: "All Members", sent: "Apr 1, 2026 2:00 PM", status: "Delivered", recipients: 482 },
  { id: 3, title: "Payment Reminder", message: "Your membership payment is due in 3 days. Please ensure your payment method is up to date to avoid service interruption.", audience: "Pending Payments", sent: "Mar 28, 2026 9:00 AM", status: "Delivered", recipients: 15 },
  { id: 4, title: "Monthly Progress Report", message: "Your March progress report is ready! Check your Progress tab to see your achievements this month.", audience: "Active Members", sent: "Mar 25, 2026 8:00 AM", status: "Delivered", recipients: 420 },
  { id: 5, title: "System Maintenance", message: "The booking system will undergo maintenance on Saturday from 2AM-4AM. Bookings will be temporarily unavailable.", audience: "All Users", sent: "Mar 20, 2026 4:00 PM", status: "Delivered", recipients: 510 },
];

export default function AdminNotifications() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState("All Members");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Notifications</h2>
          <p className="text-sm text-muted-foreground mt-1">Send announcements and manage communications</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Compose */}
        <div className="glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-4 flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-primary" /> New Announcement
          </h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="metric-label mb-1.5 block">Title</label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Announcement title..." className="bg-secondary/50 border-border/50 h-9 text-sm" />
            </div>
            <div>
              <label className="metric-label mb-1.5 block">Message</label>
              <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your message..." rows={4} className="bg-secondary/50 border-border/50 text-sm" />
            </div>
            <div>
              <label className="metric-label mb-1.5 block">Audience</label>
              <div className="flex flex-wrap gap-1.5">
                {["All Members", "Active Members", "Trainers", "VIP Only", "Pending Payments"].map((a) => (
                  <button key={a} onClick={() => setAudience(a)} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${audience === a ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground bg-secondary/50"}`}>
                    {a}
                  </button>
                ))}
              </div>
            </div>
            <Button className="w-full gap-2 bg-primary text-primary-foreground text-xs font-medium">
              <Send className="w-3.5 h-3.5" /> Send Notification
            </Button>
          </form>
        </div>

        {/* History */}
        <div className="lg:col-span-2 glass-card p-6">
          <h3 className="font-semibold font-display text-[15px] mb-4">Notification History</h3>
          <div className="space-y-3">
            {notifications.map((n) => (
              <div key={n.id} className="p-4 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/8 flex items-center justify-center text-primary shrink-0 mt-0.5">
                      <Bell className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{n.title}</p>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-2">{n.message}</p>
                    </div>
                  </div>
                  <span className="text-2xs px-2 py-0.5 rounded-full font-medium text-success bg-success/10 shrink-0 ml-2">{n.status}</span>
                </div>
                <div className="flex items-center gap-4 text-2xs text-muted-foreground mt-2 ml-11">
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {n.audience} ({n.recipients})</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {n.sent}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
