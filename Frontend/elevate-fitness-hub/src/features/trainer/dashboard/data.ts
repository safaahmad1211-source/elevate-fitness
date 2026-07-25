export const todaySchedule = [
  { time: "7:00 AM", client: "Alex Thompson", type: "Personal Training", status: "confirmed" },
  { time: "9:00 AM", client: "HIIT Blast Class", type: "Group Class (18/20)", status: "confirmed" },
  { time: "11:00 AM", client: "Jessica Martinez", type: "Assessment", status: "pending" },
  { time: "2:00 PM", client: "David Kim", type: "Personal Training", status: "confirmed" },
  { time: "5:30 PM", client: "CrossFit WOD", type: "Group Class (22/25)", status: "confirmed" },
] as const;

export const clientAlerts = [
  { client: "Maria Santos", alert: "Missed 3 sessions this week", type: "warning" },
  { client: "James Mitchell", alert: "Progress update due today", type: "info" },
  { client: "Lisa Park", alert: "New assessment results ready", type: "success" },
] as const;

export const weeklyLoad = [
  { day: "Mon", sessions: 6 }, { day: "Tue", sessions: 5 }, { day: "Wed", sessions: 7 },
  { day: "Thu", sessions: 4 }, { day: "Fri", sessions: 6 }, { day: "Sat", sessions: 3 }, { day: "Sun", sessions: 1 },
] as const;

export const recentClients = [
  { name: "Alex Thompson", goal: "Muscle Gain", progress: 72, lastSeen: "Today" },
  { name: "Sarah Williams", goal: "Weight Loss", progress: 85, lastSeen: "Yesterday" },
  { name: "David Kim", goal: "Strength", progress: 60, lastSeen: "Today" },
  { name: "Maria Santos", goal: "Endurance", progress: 45, lastSeen: "3 days ago" },
] as const;

export const chartTooltipStyle = {
  background: "hsl(225, 20%, 8%)",
  border: "1px solid hsl(225, 12%, 16%)",
  borderRadius: "8px",
  color: "hsl(0, 0%, 96%)",
  fontSize: "12px",
  boxShadow: "0 8px 32px -4px rgba(0,0,0,0.4)",
} as const;
