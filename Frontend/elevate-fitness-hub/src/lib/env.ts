/**
 * Central env access. Prefer VITE_* in .env; fallbacks keep local dev working without a file.
 */
const fallbackUrl = "https://nnuyzqhrejtdxayoqqnk.supabase.co";
const fallbackAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5udXl6cWhyZWp0ZHhheW9xcW5rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUzMjkwMjMsImV4cCI6MjA5MDkwNTAyM30.8gAQEVuG4wQsgkm392CUK6fgraLHeB8tWX77iMr9ONk";

export const env = {
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL || fallbackUrl,
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY || fallbackAnonKey,
  laravelApiBaseUrl: import.meta.env.VITE_LARAVEL_API_BASE_URL || "http://127.0.0.1:8000/api",
} as const;
