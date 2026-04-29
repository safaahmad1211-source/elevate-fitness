import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Dumbbell,
  Menu,
  X,
  LogOut,
  ChevronLeft,
  Search,
  Bell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { logoutFromLaravel } from "@/features/auth/services/laravelAuthService";

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

interface PortalLayoutProps {
  title: string;
  navItems: NavItem[];
  accentColor?: string;
}

export default function PortalLayout({
  title,
  navItems,
  accentColor,
}: PortalLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, clearAuth } = useAuth();

  const currentLabel =
    navItems.find((i) => i.path === location.pathname)?.label || title;

  const initials = user
    ? `${user.first_name?.[0] ?? ""}${user.last_name?.[0] ?? ""}`.toUpperCase() || "U"
    : "U";

  const handleLogout = async () => {
    try {
      await logoutFromLaravel();
    } catch {
      // ignore backend logout failure and still clear local auth
    } finally {
      clearAuth();
      navigate("/login", { replace: true });
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      <aside
        className={`hidden lg:flex flex-col h-screen overflow-hidden border-r border-border/60 bg-sidebar transition-all duration-300 ease-out ${collapsed ? "w-[68px]" : "w-[260px]"
          }`}
      >
        <div
          className={`h-[60px] flex items-center border-b border-sidebar-border shrink-0 ${collapsed ? "justify-center px-2" : "justify-between px-4"
            }`}
        >
          {!collapsed && (
            <Link to="/" className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
                <Dumbbell className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-sm font-bold font-display tracking-tight truncate">
                {title}
              </span>
            </Link>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-md hover:bg-sidebar-accent text-sidebar-foreground/50 hover:text-sidebar-foreground transition-colors shrink-0"
          >
            <ChevronLeft
              className={`w-4 h-4 transition-transform duration-200 ${collapsed ? "rotate-180" : ""
                }`}
            />
          </button>
        </div>

        <nav className="flex-1 min-h-0 p-2.5 flex flex-col gap-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-150 ${active
                  ? "bg-sidebar-accent text-sidebar-primary"
                  : "text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent/60"
                  } ${collapsed ? "justify-center px-2" : ""}`}
                title={collapsed ? item.label : undefined}
              >
                <span className="shrink-0 w-4 h-4 flex items-center justify-center">
                  {item.icon}
                </span>
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {!collapsed && user && (
          <div className="shrink-0 px-3 py-2 border-t border-sidebar-border">
            <div className="flex items-center gap-2.5 px-2 py-1.5">
              <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-[10px] font-bold text-primary shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium truncate">
                  {`${user.first_name} ${user.last_name}`}
                </p>
                <p className="text-[10px] text-muted-foreground truncate capitalize">
                  {user.role}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-auto shrink-0 p-2.5 border-t border-sidebar-border">
          <button
            onClick={handleLogout}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium text-sidebar-foreground/60 hover:text-sidebar-accent-foreground hover:bg-sidebar-accent/60 transition-colors w-full ${collapsed ? "justify-center px-2" : ""
              }`}
            title={collapsed ? "Log Out" : undefined}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Log Out</span>}
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute left-0 top-0 bottom-0 w-[280px] bg-sidebar border-r border-sidebar-border flex flex-col">
            <div className="h-[60px] flex items-center justify-between px-4 border-b border-sidebar-border shrink-0">
              <Link to="/" className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Dumbbell className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="text-sm font-bold font-display">{title}</span>
              </Link>

              <button
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-md hover:bg-sidebar-accent"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 min-h-0 p-2.5 flex flex-col gap-0.5 overflow-y-auto">
              {navItems.map((item) => {
                const active = location.pathname === item.path;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all ${active
                      ? "bg-sidebar-accent text-sidebar-primary"
                      : "text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent/60"
                      }`}
                  >
                    <span className="shrink-0">{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto shrink-0 p-2.5 border-t border-sidebar-border">
              <button
                onClick={async () => {
                  setMobileOpen(false);
                  await handleLogout();
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium text-sidebar-foreground/60 hover:text-sidebar-accent-foreground hover:bg-sidebar-accent/60 transition-colors w-full"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                <span>Log Out</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-[60px] flex items-center justify-between gap-4 px-4 sm:px-6 border-b border-border/50 bg-background/80 backdrop-blur-xl sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>

            <h1 className="text-base font-semibold font-display truncate">
              {currentLabel}
            </h1>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 text-muted-foreground hover:text-foreground"
            >
              <Search className="w-4 h-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 text-muted-foreground hover:text-foreground relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent" />
            </Button>

            <div className="ml-2 w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary">
              {initials}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}