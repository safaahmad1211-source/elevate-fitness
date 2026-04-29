/**
 * Presentation types for member dashboard (subset of DB rows + joins).
 */
export type MemberDashboardProfile = {
  id: string;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
  role: string;
  avatar_url?: string | null;
};

export type MembershipInfo = {
  status: string;
  membership_plan: {
    name: string;
  } | null;
};

export type ProgressEntry = {
  id: string;
  weight: number;
  progress_date: string;
};

export type MemberProfileSummary = {
  id: number | string;
  first_name?: string | null;
  last_name?: string | null;
  email: string;
  role?: string | null;
  avatar_url?: string | null;
};