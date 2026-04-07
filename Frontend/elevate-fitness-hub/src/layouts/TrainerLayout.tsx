import {
  LayoutDashboard, Users, Dumbbell, Apple,
  TrendingUp, MessageSquare,
} from "lucide-react";
import PortalLayout from "./PortalLayout";

const navItems = [
  { label: "Dashboard", path: "/trainer", icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: "Clients", path: "/trainer/clients", icon: <Users className="w-4 h-4" /> },
  { label: "Workout Plans", path: "/trainer/workouts", icon: <Dumbbell className="w-4 h-4" /> },
  { label: "Meal Plans", path: "/trainer/meals", icon: <Apple className="w-4 h-4" /> },
  { label: "Progress Review", path: "/trainer/progress", icon: <TrendingUp className="w-4 h-4" /> },
  { label: "Messages", path: "/trainer/messages", icon: <MessageSquare className="w-4 h-4" /> },
];

export default function TrainerLayout() {
  return <PortalLayout title="Trainer Portal" navItems={navItems} />;
}
