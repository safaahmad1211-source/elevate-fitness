// src/lib/auth/redirects.ts

import type { AppRole } from "./types";

export function getRoleRedirect(role: AppRole): string {
  switch (role) {
    case "admin":
      return "/admin";
    case "trainer":
      return "/trainer";
    case "member":
    default:
      return "/member";
  }
}