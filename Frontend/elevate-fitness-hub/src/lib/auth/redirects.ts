import type { Database } from "@/integrations/supabase/types";

export type AppRole = Database["public"]["Enums"]["app_role"];

export function getRoleRedirect(role: AppRole): string {
  switch (role) {
    case "admin":
      return "/admin";
    case "trainer":
      return "/trainer";
    case "member":
      return "/member";
    default:
      return "/member";
  }
}
