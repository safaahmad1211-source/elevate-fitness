/**
 * Stable React Query keys — use these for invalidation and deduplication.
 */
export const queryKeys = {
  auth: {
    profile: (userId: string) => ["auth", "profile", userId] as const,
  },
  member: {
    profileSummary: (userId: string) => ["member", "profile", "summary", userId] as const,
    activeMembership: (memberId: string) => ["member", "membership", "active", memberId] as const,
    progressEntries: (memberId: string) => ["member", "progress", "entries", memberId] as const,
    weeklyWorkouts: (memberId: string, weekStartIsoDate: string) =>
      ["member", "workouts", "weekly", memberId, weekStartIsoDate] as const,
  },
} as const;
