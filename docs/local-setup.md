# Local setup

## Prerequisites

- PHP **8.3+** and Composer
- Node.js **18+** and **npm** (9+ recommended)
- Windows Terminal if you rely on `start-elevate-fitness.ps1` (`wt.exe`)

Verified on one developer machine during foundation work: Node `v22.22.0`, npm `10.9.4`, PHP `8.5.4`.

## Backend installation

```powershell
cd Backend
composer install
```

If `.env` is missing:

```powershell
copy .env.example .env
php artisan key:generate
```

For sqlite (matches `.env.example` orientation), ensure the sqlite database file exists when configured, then:

```powershell
php artisan migrate
```

Optional Composer convenience script (installs PHP deps, prepares `.env`, migrates, installs Backend npm deps, builds Backend Vite assets):

```powershell
composer run setup
```

## Frontend installation

```powershell
cd Frontend\elevate-fitness-hub
npm install
```

Prefer `npm ci` in clean CI-like environments when `package-lock.json` is trusted.

## Environment setup

### Backend (`Backend/.env`)

Copy from `Backend/.env.example`. Important names include:

- `APP_NAME`, `APP_ENV`, `APP_KEY`, `APP_DEBUG`, `APP_URL`
- `DB_CONNECTION` (example: `sqlite`) and optional `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`
- Session / cache / mail placeholders as in the example file

Never commit `.env`.

### Frontend (`Frontend/elevate-fitness-hub/.env.local`)

Copy from `.env.example`. Variable names:

- `VITE_LARAVEL_API_BASE_URL` — Laravel API base (placeholder `http://127.0.0.1:8000/api`)
- `VITE_SUPABASE_URL` — legacy / transitional
- `VITE_SUPABASE_PUBLISHABLE_KEY` — legacy / transitional

If `VITE_LARAVEL_API_BASE_URL` is unset, code defaults to `http://127.0.0.1:8000/api`.

## Database initialization

1. Configure `DB_*` in `Backend/.env`
2. Run `php artisan migrate` from `Backend/`
3. Do **not** load `Database/schema.sql` / `roles.sql` as the Laravel schema — those are legacy Supabase dumps. `Database/data.sql` is git-ignored and must never be re-added; see `docs/database.md`

## Startup script

From repository root:

```powershell
.\start-elevate-fitness.ps1
```

Behavior:

1. New Windows Terminal tab → `Frontend\elevate-fitness-hub` → `npm run dev`
2. Opens `http://localhost:8080`
3. Current tab → `Backend` → `php artisan serve` (assumes `http://127.0.0.1:8000`)

## Manual startup

```powershell
# Frontend
cd Frontend\elevate-fitness-hub
npm run dev

# Backend
cd Backend
php artisan serve
```

## Shutdown

Press Ctrl+C in each terminal running Vite and `php artisan serve`.

## Ports

| App | Port |
|-----|------|
| Frontend Vite | 8080 |
| Laravel `artisan serve` | 8000 (default; not overridden in the script) |

## Common local errors

| Error | Mitigation |
|-------|------------|
| `wt.exe` not found | Install Windows Terminal or start processes manually |
| API connection refused | Start Laravel; confirm port 8000 |
| Auth flicker / guest redirect while API down | Current `AuthContext` preserves token on network/5xx; ensure you are on that code |
| Wrong folder edited | Use `Frontend/elevate-fitness-hub` only |
| Migration failure | Check DB connection and sqlite file presence |
| Forgot-password API failure | Frontend calls `/forgot-password`; backend route is currently missing |
