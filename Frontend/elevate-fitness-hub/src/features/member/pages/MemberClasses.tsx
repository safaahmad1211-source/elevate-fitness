import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Clock, Users, Calendar, Filter, CheckCircle2, XCircle } from "lucide-react";

const schedule = [
  { day: "Monday", classes: [
    { name: "HIIT Blast", time: "7:00 AM", trainer: "Marcus J.", duration: "45 min", spots: "3/20", booked: true, level: "Advanced" },
    { name: "Strength Basics", time: "12:00 PM", trainer: "Alex R.", duration: "45 min", spots: "6/12", booked: false, level: "Beginner" },
    { name: "CrossFit WOD", time: "5:30 PM", trainer: "Marcus J.", duration: "60 min", spots: "8/15", booked: false, level: "Intermediate" },
  ]},
  { day: "Tuesday", classes: [
    { name: "Power Yoga", time: "6:30 AM", trainer: "Sarah C.", duration: "60 min", spots: "5/18", booked: false, level: "All Levels" },
    { name: "Spin Cycle", time: "7:00 PM", trainer: "Alex R.", duration: "45 min", spots: "12/20", booked: true, level: "All Levels" },
  ]},
  { day: "Wednesday", classes: [
    { name: "HIIT Blast", time: "7:00 AM", trainer: "Marcus J.", duration: "45 min", spots: "6/20", booked: false, level: "Advanced" },
    { name: "Pilates Core", time: "12:00 PM", trainer: "Rachel K.", duration: "50 min", spots: "4/18", booked: false, level: "All Levels" },
    { name: "Boxing Fundamentals", time: "6:00 PM", trainer: "Mike T.", duration: "60 min", spots: "4/10", booked: false, level: "Beginner" },
  ]},
  { day: "Thursday", classes: [
    { name: "Power Yoga", time: "6:30 AM", trainer: "Sarah C.", duration: "60 min", spots: "8/18", booked: false, level: "All Levels" },
    { name: "Spin Cycle", time: "7:00 PM", trainer: "Alex R.", duration: "45 min", spots: "15/20", booked: false, level: "All Levels" },
  ]},
  { day: "Friday", classes: [
    { name: "HIIT Blast", time: "7:00 AM", trainer: "Marcus J.", duration: "45 min", spots: "2/20", booked: true, level: "Advanced" },
    { name: "Boxing Fundamentals", time: "6:00 PM", trainer: "Mike T.", duration: "60 min", spots: "6/10", booked: false, level: "Beginner" },
  ]},
  { day: "Saturday", classes: [
    { name: "Pilates Core", time: "9:00 AM", trainer: "Rachel K.", duration: "50 min", spots: "10/18", booked: false, level: "All Levels" },
    { name: "CrossFit WOD", time: "11:00 AM", trainer: "Marcus J.", duration: "60 min", spots: "5/15", booked: false, level: "Intermediate" },
  ]},
  { day: "Sunday", classes: [
    { name: "Recovery Stretch", time: "10:00 AM", trainer: "Sarah C.", duration: "40 min", spots: "9/20", booked: false, level: "All Levels" },
  ]},
];

const bookingHistory = [
  { class: "HIIT Blast", date: "Apr 2, 2026", time: "7:00 AM", status: "Attended" },
  { class: "Spin Cycle", date: "Apr 1, 2026", time: "7:00 PM", status: "Attended" },
  { class: "Power Yoga", date: "Mar 31, 2026", time: "6:30 AM", status: "Cancelled" },
  { class: "CrossFit WOD", date: "Mar 28, 2026", time: "5:30 PM", status: "Attended" },
];

const levelStyles: Record<string, string> = {
  Beginner: "text-success bg-success/10",
  Intermediate: "text-warning bg-warning/10",
  Advanced: "text-accent bg-accent/10",
  "All Levels": "text-primary bg-primary/10",
};

const historyStatusStyles: Record<string, string> = {
  Attended: "text-success bg-success/10",
  Cancelled: "text-destructive bg-destructive/10",
  "No-show": "text-muted-foreground bg-secondary",
};

export default function MemberClasses() {
  const [tab, setTab] = useState<"schedule" | "history">("schedule");
  const myBookings = schedule.flatMap(d => d.classes.filter(c => c.booked)).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Classes</h2>
          <p className="text-sm text-muted-foreground mt-1">{myBookings} upcoming bookings</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-secondary/30 rounded-lg w-fit">
        <button onClick={() => setTab("schedule")} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${tab === "schedule" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
          Schedule
        </button>
        <button onClick={() => setTab("history")} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${tab === "history" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
          Booking History
        </button>
      </div>

      {tab === "schedule" && (
        <div className="space-y-6">
          {schedule.map((day) => (
            <div key={day.day}>
              <h3 className="font-semibold font-display text-sm text-muted-foreground mb-3">{day.day}</h3>
              <div className="space-y-2">
                {day.classes.map((c, i) => (
                  <div key={i} className="glass-card p-4 flex items-center justify-between hover:border-border/80 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="text-center min-w-[52px]">
                        <span className="text-sm font-mono font-medium">{c.time}</span>
                        <p className="text-2xs text-muted-foreground">{c.duration}</p>
                      </div>
                      <div className="w-px h-8 bg-border/30" />
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold">{c.name}</p>
                          <span className={`text-2xs px-2 py-0.5 rounded-full font-medium ${levelStyles[c.level]}`}>{c.level}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{c.trainer}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground hidden sm:flex items-center gap-1"><Users className="w-3 h-3" />{c.spots}</span>
                      <Button size="sm" variant={c.booked ? "outline" : "default"} className={`text-xs ${c.booked ? "text-destructive border-destructive/30 hover:bg-destructive/5" : "bg-primary text-primary-foreground"}`}>
                        {c.booked ? "Cancel" : "Book"}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "history" && (
        <div className="glass-card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left p-4 metric-label">Class</th>
                <th className="text-left p-4 metric-label">Date</th>
                <th className="text-left p-4 metric-label hidden sm:table-cell">Time</th>
                <th className="text-left p-4 metric-label">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookingHistory.map((b, i) => (
                <tr key={i} className="border-b border-border/20 hover:bg-secondary/20 transition-colors">
                  <td className="p-4 font-medium">{b.class}</td>
                  <td className="p-4 text-muted-foreground text-xs">{b.date}</td>
                  <td className="p-4 text-muted-foreground text-xs hidden sm:table-cell">{b.time}</td>
                  <td className="p-4">
                    <span className={`text-2xs px-2.5 py-1 rounded-full font-medium ${historyStatusStyles[b.status]}`}>{b.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
