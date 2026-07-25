# Engineering standards

Practical conventions for Elevate Fitness. Prefer clarity over ceremony.

## Laravel (Backend)

- Keep controllers thin; push non-trivial work into actions/services
- Validate with Form Requests for mutating endpoints
- Authorize with policies/gates for privileged resources
- Shape responses with API Resources when transforming models for clients
- Wrap multi-step writes in DB transactions
- Prefer eager loading over N+1 Eloquent queries
- Never edit applied migrations; add new ones
- Add or update feature tests for API behavior changes
- Run `composer test` and `vendor\bin\pint --test` for touched PHP work

## React / TypeScript (Frontend)

- Application root is **only** `Frontend/elevate-fitness-hub/`
- Own features under `src/features/<area>/`
- Keep shared primitives in `src/components`, `src/lib`, `src/layouts`
- Prefer explicit state ownership; avoid duplicate sources of truth for auth (use `AuthContext`)
- Effects must clean up (see auth unmount cancellation)
- Use the shared API client patterns; attach bearer tokens without logging them
- Preserve `isInitializing` semantics for guards and nav
- Prefer accessible markup: labels, keyboard operation, semantic roles
- Run `npm run lint`, `npm run test`, and `npm run build` for meaningful UI changes

## Database

- Migrations under `Backend/database/migrations/` are authoritative
- Treat `Database/*.sql` as historical Supabase dumps
- Expand-migrate-contract for risky changes; consider existing rows

## Tests

- Bug fixes need regression coverage when practical
- Assert failure modes, not only happy paths
- No silent skips for required gates

## Secrets and logging

- Never commit `.env` / `.env.local`
- Never log bearer tokens or passwords
- Document env **names** in examples only

## Accessibility

- Semantic HTML first
- Controls must be keyboard operable
- Form fields need labels
- Prefer Testing Library accessible queries (`getByRole`, `getByLabelText`)

## Definition of Done

1. Behavior matches intent; unrelated behavior unchanged
2. Relevant tests updated
3. Validation commands run for the touched surface
4. Docs/rules updated when architecture or commands change
5. No secrets in the change set
