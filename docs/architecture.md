# Architecture

## Summary

Elevate Fitness is a **React single-page application** talking to a **Laravel JSON API**. There is one product frontend, one API backend, and one relational database configured through Laravel.

This is **not** a Dockerized stack and **not** a microservices system.

## Components

### React SPA

- Path: `Frontend/elevate-fitness-hub/`
- Stack: React 18, TypeScript, Vite 5, React Router, TanStack Query
- Dev server port: **8080** (`vite.config.ts`)
- Talks to the API using `VITE_LARAVEL_API_BASE_URL` (default `http://127.0.0.1:8000/api`)

### Laravel API

- Path: `Backend/`
- Stack: Laravel 13, PHP 8.3+, Sanctum 4
- Default local URL: `http://127.0.0.1:8000`
- Routes: `Backend/routes/api.php`
- Auth middleware for protected routes: `auth:sanctum`

### Database

- Configured via Laravel (`Backend/config/database.php`, `Backend/.env`)
- Example / default orientation: SQLite
- **Authoritative schema:** Eloquent migrations under `Backend/database/migrations/`
- Root `Database/*.sql` files are legacy Supabase/PostgreSQL dumps

## API communication

1. Browser loads the Vite SPA.
2. Auth services call Laravel endpoints such as `/api/register`, `/api/login`, `/api/me`, `/api/logout`.
3. Authenticated requests attach `Authorization: Bearer <token>` from `localStorage`.
4. Role-gated UI routes use `ProtectedRoute` with `allowedRoles`.

## Authentication flow

See `docs/authentication.md` for the full model. Short version:

- Sanctum personal access token on login/register
- Token + user cached in `localStorage`
- `/api/me` revalidates on startup
- 401/403 clear auth; network/5xx preserve stored session pending recovery

## Source of truth

| Concern | Authority |
|---------|-----------|
| SPA application code | `Frontend/elevate-fitness-hub/` |
| API / domain logic | `Backend/app`, `Backend/routes` |
| Database schema | `Backend/database/migrations/` |
| Local orchestration | `start-elevate-fitness.ps1` |
| Product engineering docs | `docs/` |

## Root directory responsibilities

| Path | Responsibility |
|------|----------------|
| `Backend/` | Laravel API and its tests |
| `Frontend/elevate-fitness-hub/` | Product UI |
| `Database/` | Historical SQL only |
| `Notes/` | Historical checklists; may be outdated |
| `docs/` | Current engineering documentation |
| `.cursor/rules/` | Agent guidance aligned with this repo |
| `.github/workflows/` | CI drafts for a future root repository |

## Known technical debt

- Supabase client dependency and env fallbacks remain in the frontend while runtime auth is Laravel
- `Notes/project-info.txt` still describes Supabase as the backend (historical)
- Frontend still calls `/forgot-password`; that route is **not** present in `Backend/routes/api.php`
- Empty scaffold directories exist under `Frontend/` beside the real app
- Dual frontend lockfiles (`package-lock.json` + Bun locks)
- Desktop-level and nested Git topology is unsafe until an approved monorepo migration
- Backend stock Laravel GitHub workflows are not product monorepo CI
- Public UI still brands as “FitForge” in layout chrome

## Explicitly excluded architecture

- No Docker Compose / container-first workflow in this phase
- No separate microservice boundaries
- No assumption that root `Database/*.sql` drives Laravel
