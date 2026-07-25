# Elevate Fitness

Gym and fitness platform with a React SPA frontend and a Laravel API backend.

## Product overview

Elevate Fitness (UI brand name currently shown as FitForge in the public layout) provides public marketing pages plus role-gated portals for members, trainers, and admins. Authentication and API access run through Laravel Sanctum personal access tokens.

## Architecture

| Layer | Location | Role |
|-------|----------|------|
| Frontend SPA | `Frontend/elevate-fitness-hub/` | React 18 + Vite + TypeScript |
| Backend API | `Backend/` | Laravel 13 + Sanctum |
| Schema authority | `Backend/database/migrations/` | Eloquent migrations |
| Legacy SQL dumps | `Database/` | Historical Supabase/PostgreSQL dumps — not authoritative |
| Local launcher | `start-elevate-fitness.ps1` | Starts frontend (`npm run dev`) and backend (`php artisan serve`) |
| Notes | `Notes/` | Mixed historical checklist — see docs |

There is **no Docker** setup in this repository. This is not a microservices architecture.

Authoritative application source for the SPA is only:

```text
Frontend/elevate-fitness-hub/
```

The real SPA lives only under `Frontend/elevate-fitness-hub/`. Obsolete empty scaffold folders under `Frontend/` were removed during monorepo migration.

## Directory map

```text
elevate-fitness/
├── Backend/                      Laravel API
├── Database/                     Legacy SQL dumps (non-authoritative)
├── Frontend/
│   └── elevate-fitness-hub/      Real React application
├── Notes/                        Historical project notes
├── docs/                         Engineering documentation
├── .cursor/rules/                Cursor agent rules
├── .github/workflows/            Proposed root CI (inactive until root Git remote exists)
├── start-elevate-fitness.ps1     Local startup helper
├── README.md
└── CONTRIBUTING.md
```

## Backend stack

- PHP `^8.3` (local CLI observed: 8.5.x)
- Laravel Framework `^13.0`
- Laravel Sanctum `^4.0` (personal access tokens)
- PHPUnit via `php artisan test`
- Laravel Pint (installed; no dedicated Composer script)
- Backend Vite asset pipeline (`Backend/package.json`) for Laravel views/assets only — not the product SPA

## Frontend stack

- React 18 + TypeScript + Vite 5
- React Router, TanStack React Query, Zod, Radix/shadcn-style UI
- Vitest + Testing Library
- Playwright is a dependency; E2E is not part of the initial root CI draft
- Package manager: **npm** (startup script and README use npm; `package-lock.json` is present). `bun.lock` / `bun.lockb` also exist — removal requires approval.

## Database setup

- Default config / `.env.example` orientation: SQLite (`DB_CONNECTION=sqlite`)
- Tests use in-memory SQLite (`Backend/phpunit.xml`)
- **Authoritative schema:** `Backend/database/migrations/`
- `Database/schema.sql` and `roles.sql` are legacy Supabase/PostgreSQL dumps and must not be treated as the live schema source
- `Database/data.sql` was a real Supabase dump containing credential material; it was purged from history and is now git-ignored. See `docs/database.md` for the approved seed-data alternatives

Typical local init (from `Backend/`):

```powershell
composer install
copy .env.example .env   # if .env missing
php artisan key:generate
# ensure sqlite file exists when using sqlite, then:
php artisan migrate
```

Or use the Composer setup script (also builds Backend Vite assets):

```powershell
composer run setup
```

## Authentication architecture

- Laravel Sanctum personal access tokens issued on register/login
- Frontend stores `token` and `user` in `localStorage`
- API calls send `Authorization: Bearer <token>`
- Startup revalidation: `GET /api/me`
- On 401/403: clear stored auth
- On network / temporary server errors: keep stored auth while `isInitializing` completes
- This bearer + localStorage model is convenient for SPA development; it is **not** the strongest browser security design. Cookie-based Sanctum SPA auth is a possible future decision (see `docs/authentication.md`).

## Prerequisites

- PHP 8.3+ with Composer
- Node.js 18+ (local observed: Node 22 / npm 10.9.x)
- npm 9+ recommended (frontend README)
- Windows Terminal (`wt.exe`) if using `start-elevate-fitness.ps1` as written

## Environment setup

### Backend

1. Copy `Backend/.env.example` → `Backend/.env`
2. Set `APP_KEY` via `php artisan key:generate`
3. Configure `DB_*` as needed (example defaults to sqlite)

Do not commit `.env`.

### Frontend

1. Copy `Frontend/elevate-fitness-hub/.env.example` → `.env.local`
2. Set `VITE_LARAVEL_API_BASE_URL` (example placeholder: `http://127.0.0.1:8000/api`). Code falls back to that URL if unset.
3. Legacy Supabase keys remain in `.env.example` for transitional code paths; runtime auth for the app is Laravel.

Never commit `.env` / `.env.local` or paste secrets into chat/docs.

## Startup

### Recommended: startup script

From the project root:

```powershell
.\start-elevate-fitness.ps1
```

Verified script behavior:

1. Opens a new Windows Terminal tab in `Frontend\elevate-fitness-hub` and runs `npm run dev`
2. Opens `http://localhost:8080` in the default browser
3. Runs `php artisan serve` in the current tab from `Backend/` (URL assumed `http://127.0.0.1:8000`)

### Manual startup

```powershell
# Terminal A — frontend
cd Frontend\elevate-fitness-hub
npm install
npm run dev

# Terminal B — backend
cd Backend
composer install
php artisan serve
```

### Ports

| Service | Port | Source |
|---------|------|--------|
| Frontend (Vite) | `8080` | `vite.config.ts` + startup script |
| Backend (artisan serve) | `8000` (default) | startup script URL; no explicit `--port` flag |

### Shutdown

Stop the PowerShell / terminal processes running Vite and `php artisan serve` (Ctrl+C in each tab).

## Test commands

### Backend (from `Backend/`)

```powershell
composer test
# equivalent: php artisan test
```

### Frontend (from `Frontend/elevate-fitness-hub/`)

```powershell
npm run test
```

## Lint / typecheck / build

### Frontend

```powershell
npm run typecheck
npm run lint
npm run build
```

`npm run typecheck` runs `tsc -b` across the `tsconfig.app.json` / `tsconfig.node.json` project references.

### Backend

```powershell
# Formatting check (Pint installed; path relative to Backend/)
vendor\bin\pint --test
```

PHPStan/Larastan is **not** configured as a first-party project dependency.

Backend Vite (assets only):

```powershell
npm run build
```

## Migration commands

From `Backend/`:

```powershell
php artisan migrate
php artisan migrate:status
```

Do not edit migrations that may already be applied elsewhere; add a new migration instead.

## Common troubleshooting

| Symptom | Likely cause | What to check |
|---------|--------------|---------------|
| Frontend loads but API calls fail | Backend not running or wrong base URL | `php artisan serve`; `VITE_LARAVEL_API_BASE_URL` |
| Auth clears on refresh while API is down | Older bug; current code should preserve token on network/5xx | `AuthContext` + `AuthContext.test.tsx` |
| `start-elevate-fitness.ps1` fails to open frontend tab | `wt.exe` missing | Install Windows Terminal or start apps manually |
| Migration errors | Wrong DB connection / missing sqlite file | `DB_CONNECTION`, create sqlite file if needed |
| Editing wrong frontend | Empty dirs under `Frontend/*` | Use `Frontend/elevate-fitness-hub` only |

## Security warning

Local environment files (`.env`, `.env.local`) contain secrets and must never be committed, screenshotted into issues, or pasted into chat. Root and package `.gitignore` rules ignore them. Prefer `.env.example` for documenting **variable names** only.

## Documentation

- [Architecture](docs/architecture.md)
- [Local setup](docs/local-setup.md)
- [Authentication](docs/authentication.md)
- [Database](docs/database.md)
- [Testing](docs/testing.md)
- [Engineering standards](docs/engineering-standards.md)
- [Decision records](docs/decisions/README.md)
- [Contributing](CONTRIBUTING.md)
