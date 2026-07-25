# Retire Supabase remnants from the frontend

Date: 2026-07-25
Status: Proposed — **high priority backlog item**

## Context

Runtime authentication and API access are Laravel Sanctum (see `docs/authentication.md`), but transitional Supabase code still ships in the SPA:

- `src/lib/env.ts` hardcodes fallback values for a Supabase project URL and a browser-side anonymous key when `VITE_SUPABASE_URL` / `VITE_SUPABASE_PUBLISHABLE_KEY` are unset.
- `src/integrations/supabase/client.ts` creates the client eagerly at module load.
- `src/features/auth/services/authSessionService.ts`, `profileService.ts`, and `features/ai/services/aiAssistantService.ts` still import that client.
- `src/features/public/pages/ResetPasswordPage.tsx` imports `updateUserPassword`, so the Supabase client is part of the live import graph.

### Credential classification

The hardcoded key is a Supabase **anonymous (publishable) client key intended for browser exposure**, not a `service_role` or other privileged secret. It is therefore not treated as a leaked privileged credential and does not block publishing. Values are deliberately not reproduced in documentation.

It is still an obsolete reference to a real project and predates the monorepo (it exists in imported frontend history), so purging it from source alone would not remove it from history.

## Why this was not changed during the CI baseline work

`@supabase/supabase-js` `createClient` throws when given an empty URL. Because the client is constructed eagerly and sits in the live import graph, simply deleting the fallbacks would break app startup, the production build, and the reset-password route whenever Supabase variables are unset — which is the default, since `.env.example` ships those names empty.

Making this safe requires lazy client construction plus explicit configuration validation, i.e. a runtime change beyond a formatting/lint baseline.

## Proposed decision

1. Make Supabase client creation lazy behind an accessor that fails with a clear, actionable error when configuration is missing.
2. Remove the hardcoded project URL and anonymous key literals from `src/lib/env.ts`.
3. Warn loudly in development when a Supabase-backed feature is used without configuration; never silently fall back to an unrelated backend.
4. Decide per feature whether to port to Laravel (`ResetPasswordPage`, profile, AI assistant) or delete.
5. Rotate the Supabase anonymous key and consider retiring the legacy project once no code path depends on it.

## Consequences

- Removes an implicit dependency on a legacy backend that no longer matches the documented architecture.
- Requires touching auth-adjacent runtime code, so it needs its own tests and review cycle.
- Until done, `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` remain documented in `.env.example` as transitional variables.
