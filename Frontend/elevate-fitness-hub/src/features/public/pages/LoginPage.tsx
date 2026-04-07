import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dumbbell, ArrowRight, Shield, Eye, EyeOff, Mail } from "lucide-react";
import { useAuth, getRoleRedirect } from "@/contexts/AuthContext";
import { fetchProfileRole } from "@/features/auth/services/profileService";
import { getAuthUserId } from "@/features/auth/services/authSessionService";
import type { AppRole } from "@/lib/auth/redirects";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { signIn, role, user } = useAuth();
  const navigate = useNavigate();

  // If already logged in, redirect
  if (user && role) {
    navigate(getRoleRedirect(role), { replace: true });
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Please fill in all fields"); return; }
    setLoading(true);
    const { error: err } = await signIn(email, password);
    setLoading(false);
    if (err) { setError(err); return; }
    // Auth state change will trigger profile fetch, then redirect
    // We need a small delay for the profile to load
    const waitForProfile = async () => {
      const maxWait = 3000;
      const start = Date.now();
      while (Date.now() - start < maxWait) {
        await new Promise((r) => setTimeout(r, 200));
        const { userId } = await getAuthUserId();
        if (!userId) continue;
        const { data, error } = await fetchProfileRole(userId);
        if (error || !data?.role) continue;
        navigate(getRoleRedirect(data.role as AppRole), { replace: true });
        return;
      }
      navigate("/member", { replace: true });
    };
    waitForProfile();
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4">
      <div className="w-full max-w-[420px] animate-fade-in">
        <div className="text-center mb-10">
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-5 shadow-lg shadow-primary/20">
            <Dumbbell className="w-7 h-7 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-extrabold font-display">Welcome back</h1>
          <p className="text-sm text-muted-foreground mt-2">Sign in to your FitForge account</p>
        </div>

        <div className="glass-card p-6">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="metric-label mb-1.5 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="you@example.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-secondary/50 border-border/50 h-11 text-sm pl-10 focus:border-primary/40" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="metric-label">Password</label>
                <Link to="/forgot-password" className="text-2xs text-primary hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="••••••••" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className="bg-secondary/50 border-border/50 h-11 text-sm pl-10 pr-10 focus:border-primary/40" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            {error && <p className="text-xs text-destructive">{error}</p>}
            <Button type="submit" disabled={loading} className="w-full h-11 bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20 gap-2">
              {loading ? "Signing in..." : <>Sign In <ArrowRight className="w-4 h-4" /></>}
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-primary font-semibold hover:underline">Sign up free</Link>
        </p>
      </div>
    </div>
  );
}
