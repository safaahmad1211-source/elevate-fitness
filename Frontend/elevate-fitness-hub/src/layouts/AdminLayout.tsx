import {
  LayoutDashboard, Users, UserCog, CreditCard, Calendar,
  ClipboardList, Dumbbell, Apple, Receipt, Bell, BarChart3, Shield,
  Target, Building2, QrCode, FileText,
} from "lucide-react";
import PortalLayout from "./PortalLayout";

const navItems = [
  { label: "Overview", path: "/admin", icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: "Members", path: "/admin/members", icon: <Users className="w-4 h-4" /> },
  { label: "Trainers", path: "/admin/trainers", icon: <UserCog className="w-4 h-4" /> },
  { label: "Plans", path: "/admin/plans", icon: <CreditCard className="w-4 h-4" /> },
  { label: "Classes", path: "/admin/classes", icon: <Calendar className="w-4 h-4" /> },
  { label: "Bookings", path: "/admin/bookings", icon: <ClipboardList className="w-4 h-4" /> },
  { label: "Workouts", path: "/admin/workouts", icon: <Dumbbell className="w-4 h-4" /> },
  { label: "Meal Plans", path: "/admin/meals", icon: <Apple className="w-4 h-4" /> },
  { label: "Payments", path: "/admin/payments", icon: <Receipt className="w-4 h-4" /> },
  { label: "CRM", path: "/admin/crm", icon: <Target className="w-4 h-4" /> },
  { label: "Analytics", path: "/admin/analytics", icon: <BarChart3 className="w-4 h-4" /> },
  { label: "Check-in", path: "/admin/checkin", icon: <QrCode className="w-4 h-4" /> },
  { label: "Branches", path: "/admin/branches", icon: <Building2 className="w-4 h-4" /> },
  { label: "Notifications", path: "/admin/notifications", icon: <Bell className="w-4 h-4" /> },
  { label: "Reports", path: "/admin/reports", icon: <BarChart3 className="w-4 h-4" /> },
  { label: "Audit Log", path: "/admin/audit", icon: <FileText className="w-4 h-4" /> },
  { label: "Roles", path: "/admin/roles", icon: <Shield className="w-4 h-4" /> },
];

export default function AdminLayout() {
  return <PortalLayout title="Admin Dashboard" navItems={navItems} />;
}
