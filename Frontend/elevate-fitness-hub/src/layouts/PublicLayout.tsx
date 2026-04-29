import { Link, Outlet, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { logoutFromLaravel } from "@/features/auth/services/laravelAuthService";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Membership", path: "/membership" },
  { label: "Classes", path: "/classes" },
  { label: "Trainers", path: "/trainers" },
  { label: "Nutrition", path: "/nutrition" },
  { label: "Success Stories", path: "/success-stories" },
  { label: "Contact", path: "/contact" },
];

export default function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, clearAuth } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutFromLaravel();
    } catch {
      // ignore backend failure
    } finally {
      clearAuth();
      navigate("/login", { replace: true });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-2xl border-b border-border/40">
        <div className="container-tight flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <Dumbbell className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-extrabold font-display tracking-tight">FitForge</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-all duration-150 ${location.pathname === l.path
                  ? "text-foreground bg-secondary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                  }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            {isAuthenticated ? (
              <Button
                variant="ghost"
                size="sm"
                className="text-[13px] font-medium"
                onClick={handleLogout}
              >
                Logout
              </Button>
            ) : (
              <Link to="/login">
                <Button variant="ghost" size="sm" className="text-[13px] font-medium">
                  Log In
                </Button>
              </Link>
            )}

            <Link to="/signup">
              <Button
                size="sm"
                className="text-[13px] font-medium bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
              >
                Start Free Trial
              </Button>
            </Link>
          </div>

          <button className="lg:hidden text-foreground p-2 -mr-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-background/95 backdrop-blur-2xl border-b border-border/40">
            <nav className="container-tight px-4 py-3 flex flex-col gap-0.5">
              {navLinks.map((l) => (
                <Link
                  key={l.path}
                  to={l.path}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${location.pathname === l.path
                    ? "text-foreground bg-secondary"
                    : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {l.label}
                </Link>
              ))}
              <div className="flex gap-2 mt-3 pt-3 border-t border-border/40">
                {isAuthenticated ? (
                  <Button
                    variant="outline"
                    className="w-full"
                    size="sm"
                    onClick={() => {
                      setMobileOpen(false);
                      handleLogout();
                    }}
                  >
                    Logout
                  </Button>
                ) : (
                  <Link to="/login" className="flex-1" onClick={() => setMobileOpen(false)}>
                    <Button variant="outline" className="w-full" size="sm">
                      Log In
                    </Button>
                  </Link>
                )}

                <Link to="/signup" className="flex-1" onClick={() => setMobileOpen(false)}>
                  <Button className="w-full bg-primary text-primary-foreground" size="sm">
                    Start Trial
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Content */}
      <main className="flex-1 pt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-card/30">
        <div className="container-tight px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div className="col-span-2 md:col-span-1">
              <Link to="/" className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Dumbbell className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="text-lg font-extrabold font-display">FitForge</span>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">Transform your fitness journey with premium training and intelligent coaching.</p>
            </div>
            <div>
              <h4 className="metric-label mb-4">Platform</h4>
              <div className="flex flex-col gap-2.5">
                {["Membership", "Classes", "Trainers", "Nutrition"].map((t) => (
                  <Link key={t} to={`/${t.toLowerCase()}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{t}</Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="metric-label mb-4">Company</h4>
              <div className="flex flex-col gap-2.5">
                {["Success Stories", "Contact", "Privacy", "Terms"].map((t) => (
                  <span key={t} className="text-sm text-muted-foreground">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="metric-label mb-4">Connect</h4>
              <div className="flex flex-col gap-2.5">
                {["Instagram", "Twitter", "YouTube", "Discord"].map((t) => (
                  <span key={t} className="text-sm text-muted-foreground">{t}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border/30 text-center text-xs text-muted-foreground">
            © 2026 FitForge. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
