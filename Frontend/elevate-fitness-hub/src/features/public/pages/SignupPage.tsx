import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dumbbell,
  ArrowRight,
  Eye,
  EyeOff,
  User,
  Mail,
  Shield,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ApiError } from "@/lib/api/apiClient";
import { registerWithLaravel } from "@/features/auth/services/laravelAuthService";

const benefits = [
  "7-day free trial, no credit card required",
  "Access to all group classes",
  "Personalized workout & meal plans",
  "Progress tracking & analytics",
];

const signupSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .max(80, "First name must be 80 characters or less"),
  lastName: z
    .string()
    .trim()
    .max(80, "Last name must be 80 characters or less")
    .optional(),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address")
    .max(255, "Email must be 255 characters or less"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password must be 72 characters or less"),
});

type FieldErrors = Partial<
  Record<"firstName" | "lastName" | "email" | "password", string>
>;

type LaravelValidationErrors = {
  first_name?: string[];
  last_name?: string[];
  email?: string[];
  password?: string[];
};

export default function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  const isSuccess = useMemo(() => successMessage.length > 0, [successMessage]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setFieldErrors({});

    const result = signupSchema.safeParse({
      firstName,
      lastName,
      email,
      password,
    });

    if (!result.success) {
      const nextFieldErrors: FieldErrors = {};

      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (key && !nextFieldErrors[key]) {
          nextFieldErrors[key] = issue.message;
        }
      }

      setFieldErrors(nextFieldErrors);
      setError("Please fix the highlighted fields and try again.");
      return;
    }

    setLoading(true);

    try {
      const payload = result.data;

      await registerWithLaravel({
        firstName: payload.firstName,
        lastName: payload.lastName,
        email: payload.email,
        password: payload.password,
      });

      setSuccessMessage("Account created successfully. Redirecting to login...");

      window.setTimeout(() => {
        navigate("/login", { replace: true });
      }, 1500);
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        const backendErrors = err.details as LaravelValidationErrors | undefined;

        if (backendErrors && typeof backendErrors === "object") {
          const nextFieldErrors: FieldErrors = {
            firstName: backendErrors.first_name?.[0],
            lastName: backendErrors.last_name?.[0],
            email: backendErrors.email?.[0],
            password: backendErrors.password?.[0],
          };

          setFieldErrors(nextFieldErrors);
        }

        setError(err.message || "Signup failed");
      } else if (err instanceof Error) {
        setError(err.message || "Signup failed");
      } else {
        setError("Signup failed");
      }
    } finally {
      setLoading(false);
    }
  };

  const getInputClassName = (
    fieldName: keyof FieldErrors,
    withLeftIcon = false,
    withRightIcon = false
  ) =>
    cn(
      "bg-secondary/50 border-border/50 h-11 text-sm",
      withLeftIcon && "pl-10",
      withRightIcon && "pr-10",
      fieldErrors[fieldName] &&
      "border-destructive focus-visible:ring-destructive/30"
    );

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[460px] animate-fade-in">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-5 shadow-lg shadow-accent/20">
            <Dumbbell className="w-7 h-7 text-accent-foreground" />
          </div>
          <h1 className="text-2xl font-extrabold font-display">
            Start Your Transformation
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            Create your free FitForge account
          </p>
        </div>

        <div className="glass-card p-6">
          {isSuccess ? (
            <div className="text-center py-6">
              <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Account created</h3>
              <p className="text-sm text-muted-foreground">{successMessage}</p>
              <Link to="/login">
                <Button className="mt-6" variant="outline" type="button">
                  Go to Login
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-5 p-3 rounded-lg bg-success/5 border border-success/10">
                <div className="space-y-1.5">
                  {benefits.map((benefit, index) => (
                    <p
                      key={index}
                      className="text-xs text-muted-foreground flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                      {benefit}
                    </p>
                  ))}
                </div>
              </div>

              <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                {error && (
                  <div
                    className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2"
                    aria-live="polite"
                  >
                    <p className="text-xs text-destructive font-medium">
                      {error}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="signup-first-name"
                      className="metric-label mb-1.5 block"
                    >
                      First Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="signup-first-name"
                        name="firstName"
                        autoComplete="given-name"
                        placeholder="Ali"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className={getInputClassName("firstName", true)}
                        aria-invalid={Boolean(fieldErrors.firstName)}
                      />
                    </div>
                    {fieldErrors.firstName && (
                      <p className="mt-1 text-xs text-destructive">
                        {fieldErrors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="signup-last-name"
                      className="metric-label mb-1.5 block"
                    >
                      Last Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="signup-last-name"
                        name="lastName"
                        autoComplete="family-name"
                        placeholder="Badran"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className={getInputClassName("lastName", true)}
                        aria-invalid={Boolean(fieldErrors.lastName)}
                      />
                    </div>
                    {fieldErrors.lastName && (
                      <p className="mt-1 text-xs text-destructive">
                        {fieldErrors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="signup-email"
                    className="metric-label mb-1.5 block"
                  >
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="signup-email"
                      name="email"
                      autoComplete="email"
                      placeholder="john@example.com"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={getInputClassName("email", true)}
                      aria-invalid={Boolean(fieldErrors.email)}
                    />
                  </div>
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-destructive">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="signup-password"
                    className="metric-label mb-1.5 block"
                  >
                    Password *
                  </label>
                  <div className="relative">
                    <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="signup-password"
                      name="password"
                      autoComplete="new-password"
                      placeholder="Min. 8 characters"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={getInputClassName("password", true, true)}
                      aria-invalid={Boolean(fieldErrors.password)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {fieldErrors.password && (
                    <p className="mt-1 text-xs text-destructive">
                      {fieldErrors.password}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-lg shadow-accent/20 gap-2"
                >
                  {loading ? (
                    "Creating account..."
                  ) : (
                    <>
                      Create Free Account <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>

                <p className="text-2xs text-muted-foreground text-center">
                  By signing up, you agree to our Terms of Service and Privacy
                  Policy.
                </p>
              </form>
            </>
          )}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}