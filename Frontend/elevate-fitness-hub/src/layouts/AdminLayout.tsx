import {
  LayoutDashboard,
  Users,
  UserCog,
  CreditCard,
  Calendar,
  ClipboardList,
  Dumbbell,
  Apple,
  Receipt,
  Bell,
  BarChart3,
  Shield,
  Target,
  Building2,
  QrCode,
  FileText,
} from "lucide-react";
import PortalLayout from "./PortalLayout";
import { usePermissions } from "@/lib/auth/usePermissions";
import { PERMISSIONS } from "@/lib/auth/permissions";

export default function AdminLayout() {
  const { can } = usePermissions();

  const navItems = [
    {
      label: "Overview",
      path: "/admin",
      icon: <LayoutDashboard className="h-4 w-4" />,
    },
    can(PERMISSIONS.MEMBERS_VIEW)
      ? {
        label: "Members",
        path: "/admin/members",
        icon: <Users className="h-4 w-4" />,
      }
      : null,
    {
      label: "Trainers",
      path: "/admin/trainers",
      icon: <UserCog className="h-4 w-4" />,
    },
    {
      label: "Plans",
      path: "/admin/plans",
      icon: <CreditCard className="h-4 w-4" />,
    },
    {
      label: "Memberships",
      path: "/admin/memberships",
      icon: <ClipboardList className="h-4 w-4" />,
    },
    {
      label: "Classes",
      path: "/admin/classes",
      icon: <Calendar className="h-4 w-4" />,
    },
    {
      label: "Bookings",
      path: "/admin/bookings",
      icon: <ClipboardList className="h-4 w-4" />,
    },
    {
      label: "Workouts",
      path: "/admin/workouts",
      icon: <Dumbbell className="h-4 w-4" />,
    },
    {
      label: "Meal Plans",
      path: "/admin/meals",
      icon: <Apple className="h-4 w-4" />,
    },
    {
      label: "Payments",
      path: "/admin/payments",
      icon: <Receipt className="h-4 w-4" />,
    },
    {
      label: "CRM",
      path: "/admin/crm",
      icon: <Target className="h-4 w-4" />,
    },
    {
      label: "Analytics",
      path: "/admin/analytics",
      icon: <BarChart3 className="h-4 w-4" />,
    },
    {
      label: "Check-in",
      path: "/admin/checkin",
      icon: <QrCode className="h-4 w-4" />,
    },
    {
      label: "Branches",
      path: "/admin/branches",
      icon: <Building2 className="h-4 w-4" />,
    },
    {
      label: "Notifications",
      path: "/admin/notifications",
      icon: <Bell className="h-4 w-4" />,
    },
    {
      label: "Reports",
      path: "/admin/reports",
      icon: <BarChart3 className="h-4 w-4" />,
    },
    {
      label: "Audit Log",
      path: "/admin/audit",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      label: "Roles",
      path: "/admin/roles",
      icon: <Shield className="h-4 w-4" />,
    },
  ].filter(Boolean);

  return <PortalLayout title="Admin Dashboard" navItems={navItems} />;
}