import {
  LayoutDashboard, CreditCard, Calendar, Dumbbell, Apple,
  TrendingUp, MessageSquare, Receipt, Settings,
} from "lucide-react";
import PortalLayout from "./PortalLayout";

const navItems = [
  { label: "Dashboard", path: "/member", icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: "My Membership", path: "/member/membership", icon: <CreditCard className="w-4 h-4" /> },
  { label: "Book Classes", path: "/member/classes", icon: <Calendar className="w-4 h-4" /> },
  { label: "Workout Plan", path: "/member/workouts", icon: <Dumbbell className="w-4 h-4" /> },
  { label: "Meal Plan", path: "/member/meals", icon: <Apple className="w-4 h-4" /> },
  { label: "Progress", path: "/member/progress", icon: <TrendingUp className="w-4 h-4" /> },
  { label: "Messages", path: "/member/messages", icon: <MessageSquare className="w-4 h-4" /> },
  { label: "Billing", path: "/member/billing", icon: <Receipt className="w-4 h-4" /> },
  { label: "Settings", path: "/member/settings", icon: <Settings className="w-4 h-4" /> },
];

export default function MemberLayout() {
  return <PortalLayout title="Member Portal" navItems={navItems} />;
}
