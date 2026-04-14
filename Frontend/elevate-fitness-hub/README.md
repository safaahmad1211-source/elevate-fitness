# Elevate Fitness Hub (Frontend)

Production-oriented multi-role fitness web application built with React, TypeScript, Vite, React Query, Supabase auth, and a Laravel-backed members API.

This README is the canonical reference for implementation decisions, future enhancements, and team onboarding.

## 1) Product Overview

Elevate Fitness Hub provides role-based experiences for:

- Public visitors: marketing pages, plans, classes, trainers, contact, and auth entry points.
- Members: personal dashboard, classes, workouts, meals, progress, billing, messaging, settings.
- Trainers: client-facing coaching workspace.
- Admins: operations dashboard including members management and business modules (payments, CRM, analytics, reports, roles, etc.).

Core goal: keep feature development modular by domain while preserving a shared design system and predictable app architecture.

## 2) Tech Stack

- Framework: React 18 + TypeScript
- Build tool: Vite 5
- Routing: React Router v6
- Server state: @tanstack/react-query
- Auth/session: Supabase
- API integration: Fetch wrapper with Zod response validation
- UI primitives: shadcn/ui + Radix + TailwindCSS
- Notifications: Sonner + Toast
- Testing: Vitest (+ Playwright present in project setup)

## 3) Quick Start

## Prerequisites

- Node.js 18+
- npm 9+

## Install

```bash
npm install
```

## Environment

Create `.env.local` from `.env.example`.

Required and supported keys:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY` (or `VITE_SUPABASE_ANON_KEY`)
- `VITE_LARAVEL_API_BASE_URL` (optional, defaults to `http://127.0.0.1:8000/api`)

## Run

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Tests

```bash
npm run test
```

## 4) Source Structure

High-level directories under `src/`:

```txt
src/
  app/            # app-level router, providers, guards, not-found
  assets/         # static assets
  components/     # shared reusable UI/components
  contexts/       # React contexts (auth/session)
  features/       # domain modules (public, auth, member, trainer, admin)
  hooks/          # shared hooks
  integrations/   # external clients (Supabase)
  layouts/        # role/public shell layouts + navigation
  lib/            # env, api client, query keys, utilities
  pages/          # legacy/global page wrappers (if any)
  test/           # test setup/helpers
```

## 5) App Architecture

## Entry Flow

- `src/main.tsx` mounts the app.
- `src/App.tsx` composes provider tree and router.
- `src/app/providers/AppProviders.tsx` wraps:
  - `QueryClientProvider`
  - tooltip/toast providers
  - `BrowserRouter`
  - `AuthProvider`

## Routing

Defined in `src/app/router/AppRouter.tsx`.

- Public layout routes:
  - `/`, `/membership`, `/classes`, `/trainers`, `/nutrition`, `/success-stories`, `/contact`
  - `/login`, `/signup`, `/forgot-password`, `/reset-password`
- Member routes (protected section):
  - `/member`, `/member/membership`, `/member/classes`, `/member/workouts`, `/member/meals`, `/member/progress`, `/member/messages`, `/member/billing`, `/member/settings`
- Trainer routes (protected section):
  - `/trainer`, `/trainer/clients`, `/trainer/workouts`, `/trainer/meals`, `/trainer/progress`, `/trainer/messages`
- Admin routes (protected section):
  - `/admin`, `/admin/members`, `/admin/trainers`, `/admin/plans`, `/admin/classes`, `/admin/bookings`, `/admin/workouts`, `/admin/meals`, `/admin/payments`, `/admin/crm`, `/admin/analytics`, `/admin/checkin`, `/admin/branches`, `/admin/notifications`, `/admin/reports`, `/admin/audit`, `/admin/roles`
- Fallback:
  - `*` => NotFound

## Guarding

- Route protection is handled by `src/app/guards/ProtectedRoute.tsx`.
- Current behavior checks authenticated `user` and redirects unauthenticated users to `/login`.
- Important: `allowedRoles` is accepted as prop but role restriction is not enforced yet in the current guard implementation.

## State Strategy

- Remote/server state: React Query (`QueryClient` configured in `src/app/providers/queryClient.ts`).
- Local UI state: feature-level hooks and component state.
- Auth/session/profile state: `src/contexts/AuthContext.tsx`.

## API Strategy

- Generic API helper: `src/lib/api/apiClient.ts`.
- Features define dedicated API modules and schemas.
- Zod schemas are used for response validation.
- Standard error extraction helper: `getErrorMessage`.

## Environment Strategy

- Env accessor centralized in `src/lib/env.ts`.
- Supabase and API base URL are consumed via that module.
- Fallbacks are present for local developer convenience.

## 6) Domain Modules

## Public (`src/features/public`)

- Marketing and conversion pages.
- Route-first static/semi-static UX.

## Auth (`src/features/auth` + `src/contexts/AuthContext.tsx`)

- Sign-up, sign-in, sign-out, password reset.
- Profile fetch/update flow.
- Session subscriptions via Supabase auth state change listeners.

## Member (`src/features/member`)

- Personal dashboard and self-service experience.
- Uses query keys under `queryKeys.member`.

## Trainer (`src/features/trainer`)

- Coaching-facing workflows and client management pages.

## Admin (`src/features/admin`)

- Broad operational modules.
- `members/` is a strongly modularized sub-feature (API/types/schemas/hooks/components/utils).

### Admin Members Module Pattern (reference implementation)

Path: `src/features/admin/members/`

- `api/` => backend interactions (`membersApi.ts`)
- `types/` => domain types + zod schemas
- `hooks/` => business logic/state (`useMembers.ts`)
- `components/` => table, toolbar, dialogs, forms
- `utils/` => filtering/statistics/phone helpers
- `pages/` => composition entry (`AdminMembers.tsx`)

This folder is the preferred blueprint for future admin feature modules.

## 7) Data and Query Keys

Central query keys: `src/lib/queryKeys.ts`

- `auth.profile(userId)`
- `admin.members.*`
- `member.profileSummary(userId)`
- `member.activeMembership(memberId)`
- `member.progressEntries(memberId)`
- `member.weeklyWorkouts(memberId, weekStartIsoDate)`

Guideline:

- Never hardcode query keys in features.
- Always invalidate using the central key factory.

## 8) UI/UX Conventions

- Reuse shared primitives from `src/components/ui`.
- Keep business logic in hooks/services; keep page components compositional.
- Maintain consistent loading/error/empty states.
- Prefer predictable table/toolbar/filter patterns for admin list pages.

## 9) Engineering Standards

## Type Safety

- Avoid `any`.
- Prefer explicit feature types and Zod validation for API boundaries.
- Keep mutation payload types strict and normalized before submission.

## Feature Organization

- Keep each feature self-contained.
- Include `api`, `types`, `hooks`, `components`, and `utils` when complexity grows.

## Error Handling

- Use `ApiError` and `getErrorMessage` for user-facing messages.
- Show retry affordances where possible.

## Performance

- Use `useMemo`/`useCallback` only when they protect expensive computations or stable props.
- Keep React Query stale/retry settings centralized unless feature requires override.

## 10) Development Workflow

For every new enhancement:

1. Define the user flow and route impact.
2. Decide if it belongs to an existing feature or a new feature folder.
3. Add/extend types and schemas before implementing API calls.
4. Implement API module methods.
5. Build hook-level logic.
6. Compose UI from reusable components.
7. Add loading/error/empty handling.
8. Validate with lint + tests + manual role-route checks.
9. Update this README if architecture/conventions change.

## 11) Recommended Checklists

## New Admin List Page

- Create `featureName/api/*`
- Create zod schemas for list/single responses
- Implement `useFeatureName` hook
- Add toolbar, table, modals/dialogs
- Add query keys in `queryKeys.ts`
- Add route in `AppRouter.tsx`
- Add menu item in `AdminLayout` if needed

## New API Integration

- Add endpoint method in feature API module
- Validate response with schema
- Use `apiRequest` wrapper
- Normalize payloads (trim/null coercion if needed)
- Handle user-facing errors with `getErrorMessage`

## 12) Known Gaps / Technical Debt (Current)

- `ProtectedRoute` currently checks authentication but does not enforce `allowedRoles` yet.
- TypeScript errors still exist in files outside `useMembers.ts` (notably members API typing + phone metadata adapter).
- Bundle output reports large chunk warnings in production build; code-splitting can be improved later.

## 13) Enhancement Roadmap

## Short-term (P1)

- Enforce role-based authorization in route guard.
- Resolve remaining strict TypeScript errors across admin members utilities/API.
- Improve admin members pagination UX for single-page datasets (optional hide/compact behavior).

## Mid-term (P2)

- Add server-side pagination, sorting, and export for admin members.
- Add richer audit trails around admin write actions.
- Introduce integration tests for key auth and members CRUD flows.

## Long-term (P3)

- Modular code-splitting by role/layout for smaller initial bundles.
- Unified design tokens/documentation for scalable theming.
- Observability layer for API failures and performance metrics.

## 14) Team Notes

- This README is a living implementation reference.
- Any major architectural or feature pattern change must update this file in the same PR.
- Prefer documenting decisions here over keeping tribal knowledge in chat.

## 15) Auth and Access Control Snapshot (Exact Current State)

This section is intentionally explicit so external AI assistants (ChatGPT/Codex/etc.) can reason without guessing.

## Real Roles in Contract

Authoritative role enum comes from Supabase generated DB types:

- File: `src/integrations/supabase/types.ts`
- Enum: `app_role`
- Values: `"member" | "trainer" | "admin"`

The same roles are used by:

- Route intent in `src/app/router/AppRouter.tsx` via `allowedRoles`
- Redirect logic in `src/lib/auth/redirects.ts`
- Auth context profile typing in `src/contexts/AuthContext.tsx`

Note:

- Strings like `system` appear in admin audit mock data only; they are not part of auth role contract.

## Auth Data Source and Shape

Current authenticated user state is assembled in `src/contexts/AuthContext.tsx`:

- `session: Session | null` (from Supabase auth session)
- `user: User | null` (from Supabase auth user)
- `profile: Profile | null` (from `profiles` table query)
- `role: AppRole | null` (derived from `profile?.role`)

Profile fetch source:

- `src/features/auth/services/profileService.ts`
- `fetchProfileByUserId(userId)` => `supabase.from("profiles").select("*").eq("id", userId).single()`
- `fetchProfileRole(userId)` => `supabase.from("profiles").select("role").eq("id", userId).maybeSingle()`

Profile interface (frontend) currently includes:

- `id`, `first_name`, `last_name`, `email`, `phone`, `role`, `gender`, `date_of_birth`, `emergency_contact`, `avatar_url`

## Permissions Availability (Important)

As of now, auth/profile payload includes role information but no permission payload:

- `permissions` field: not present
- `permission names list`: not present
- `roles[]` array: not present
- `role` scalar: present

## Existing Access-Control Logic

- Protected routing file: `src/app/guards/ProtectedRoute.tsx`
- Current behavior:
  - Blocks unauthenticated users (`!user` => redirect `/login`)
  - Does not enforce `allowedRoles` yet (prop exists but is not applied)

Existing role-related utilities:

- `src/lib/auth/redirects.ts` => role-to-home redirect (`admin|trainer|member`)

What does not exist yet:

- Central permission constants
- Permission matrix
- `hasPermission` / `canAccess` utility
- Forbidden/Unauthorized page
- Permission-aware nav filtering
- Permission-gated Members CRUD UI actions

## Sidebar and Route Access Reality

- Admin sidebar is static in `src/layouts/AdminLayout.tsx` (no permission filtering).
- Router groups routes by intended role in `src/app/router/AppRouter.tsx`, but effective runtime guard is currently auth-only.

## Suggested Access-Control Extension Points

When implementing a clean permission system, preferred insertion points are:

- `src/lib/auth/permissions.ts` (permission keys/constants)
- `src/lib/auth/permissionMatrix.ts` (role -> permissions map)
- `src/app/guards/ProtectedRoute.tsx` (enforce role/permission route checks)
- `src/layouts/AdminLayout.tsx` (hide nav items based on permission)
- feature-level action gates in page/components (e.g. Members Add/Edit/Delete buttons)

## 16) Members Module: Complete File Map

Use this map as the source of truth for Members page work.

## Page Composition

- `src/features/admin/members/pages/AdminMembers.tsx`

## Hook and Business Logic

- `src/features/admin/members/hooks/useMembers.ts`

## API Layer

- `src/features/admin/members/api/membersApi.ts`

## UI Components

- `src/features/admin/members/components/MembersTable.tsx`
- `src/features/admin/members/components/MembersToolbar.tsx`
- `src/features/admin/members/components/MembersStats.tsx`
- `src/features/admin/members/components/MemberFormModal.tsx`
- `src/features/admin/members/components/MemberDeleteDialog.tsx`

## Form Subcomponents

- `src/features/admin/members/components/form/FormField.tsx`
- `src/features/admin/members/components/form/FormFieldLabel.tsx`
- `src/features/admin/members/components/form/InputField.tsx`
- `src/features/admin/members/components/form/PhoneInputField.tsx`
- `src/features/admin/members/components/form/SelectField.tsx`

## Types and Schemas

- `src/features/admin/members/types/member.types.ts`
- `src/features/admin/members/types/member.schemas.ts`

## Constants and Utilities

- `src/features/admin/members/constants/memberForm.constants.ts`
- `src/features/admin/members/utils/member.utils.ts`
- `src/features/admin/members/utils/phone.utils.ts`
- `src/features/admin/members/utils/phoneMetadata.adapter.ts`
- `src/features/admin/members/utils/phone.utils.test.ts`

## Routing and Navigation Registration

- Route registration: `src/app/router/AppRouter.tsx` (`/admin/members`)
- Sidebar registration: `src/layouts/AdminLayout.tsx` (Members nav item)

## Query Keys Used

- `src/lib/queryKeys.ts`:
  - `queryKeys.admin.members.all`
  - `queryKeys.admin.members.list()`

## 17) AI Handoff Context Checklist

Before asking AI to implement permissions or Members enhancements, include:

1. Current `README.md` (this file)
2. `src/contexts/AuthContext.tsx`
3. `src/app/guards/ProtectedRoute.tsx`
4. `src/lib/auth/redirects.ts`
5. `src/integrations/supabase/types.ts` (role enum + profiles row shape)
6. Entire `src/features/admin/members/` folder
7. `src/layouts/AdminLayout.tsx`
8. `src/app/router/AppRouter.tsx`

This avoids hallucinated assumptions and ensures implementation matches actual project constraints.

## 18) Current Progress Snapshot (Authoritative As Of 2026-04-15)

If any older section conflicts with this snapshot, trust this section first.

## Implemented and Working (So Far)

- Multi-layout route architecture is in place (`PublicLayout`, `MemberLayout`, `TrainerLayout`, `AdminLayout`).
- Login now uses Laravel API auth endpoint and stores auth in browser storage:
  - `POST http://127.0.0.1:8000/api/login`
  - Stores `token` and `user` in `localStorage`
  - Source: `src/features/public/pages/LoginPage.tsx`
- Auth context is currently localStorage/token driven:
  - `src/contexts/AuthContext.tsx`
  - Exposes `user`, `token`, `role`, `isAuthenticated`, `setAuth`, `clearAuth`
- `ProtectedRoute` now enforces both:
  - Auth presence (`token` + `user`)
  - Role-based route access using `allowedRoles`
  - Source: `src/app/guards/ProtectedRoute.tsx`
- Members module has client-side pagination implemented:
  - `pageSize = 5`, page state, page navigation, clamped page boundaries
  - Sources:
    - `src/features/admin/members/hooks/useMembers.ts`
    - `src/features/admin/members/components/MembersTable.tsx`
- Members CRUD UX is modularized and wired:
  - Page + toolbar + table + form modal + delete dialog + API hook/service split
  - Folder: `src/features/admin/members/*`

## Permissions Foundation Added (Initial Version)

These files now exist and are used:

- `src/lib/auth/permissions.ts` (permission constants)
- `src/lib/auth/permissionMatrix.ts` (role -> permission mapping)
- `src/lib/auth/permissionHelpers.ts` (`hasPermission`, `getPermissionsForRole`)
- `src/lib/auth/usePermissions.ts` (hook wrapper around `hasPermission`)

Current usage already applied:

- Admin sidebar Members item is permission-gated using `PERMISSIONS.MEMBERS_VIEW`
- Source: `src/layouts/AdminLayout.tsx`

## Important Architecture Reality (Current)

The codebase is currently in a transition/hybrid state:

- Some auth/role typing still references Supabase DB role types (`src/lib/auth/redirects.ts`).
- Runtime auth flow is now localStorage + Laravel login response (`LoginPage` + `AuthContext` + `ProtectedRoute`).
- This means there is mixed old/new auth assumptions across modules.

## Known Compile/Type Issues (Open)

Latest TypeScript snapshot (`npx tsc --noEmit -p tsconfig.app.json`) reports unresolved issues in:

- `src/features/admin/members/api/membersApi.ts`
  - response typing mismatch (`Member` requires fields but parsed shape is optional)
- `src/features/admin/members/utils/phoneMetadata.adapter.ts`
  - metadata cast incompatibility warning/error
- `src/features/member/hooks/useMemberDashboardQueries.ts`
  - user id type mismatch (`number` vs expected `string`)
- `src/features/public/pages/ForgotPasswordPage.tsx`
  - `useAuth()` no longer exposes `resetPassword`
- `src/features/public/pages/SignupPage.tsx`
  - `useAuth()` no longer exposes `signUp`
- `src/layouts/PortalLayout.tsx`
  - expects old `profile` and `signOut` fields from auth context

## Practical Meaning of Current State

- Core routing and role-gated access are functioning with localStorage auth.
- Permissions scaffolding exists but is still early-stage (matrix currently minimal).
- Members admin feature is advanced relative to other areas.
- Full auth migration is not finished everywhere (legacy callers still expect previous AuthContext contract).

## Immediate Next Stabilization Targets

1. Unify auth contract across all consumers (`AuthContext`, `LoginPage`, `PortalLayout`, `SignupPage`, `ForgotPasswordPage`).
2. Resolve member API/schema strict typing mismatches.
3. Finalize permissions rollout:
   - use permission checks for Members actions (`create/edit/delete`)
   - align route guard and sidebar behavior
4. Decide single source of truth for `AppRole` typing (Supabase enum vs local runtime contract).

## 19) ChatGPT-Ready Handoff Pack (Current)

When sending this project to ChatGPT for implementation help, include at minimum:

1. `README.md` (this file)
2. `src/contexts/AuthContext.tsx`
3. `src/features/public/pages/LoginPage.tsx`
4. `src/app/guards/ProtectedRoute.tsx`
5. `src/layouts/AdminLayout.tsx`
6. `src/lib/auth/permissions.ts`
7. `src/lib/auth/permissionMatrix.ts`
8. `src/lib/auth/permissionHelpers.ts`
9. `src/lib/auth/usePermissions.ts`
10. `src/app/router/AppRouter.tsx`
11. Entire `src/features/admin/members/` folder

This set gives complete context for current auth, access control, and Members feature status.
