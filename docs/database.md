# Database

## Engine

Laravel’s database layer is configured through `Backend/.env` / `Backend/config/database.php`.

- `.env.example` sets `DB_CONNECTION=sqlite`
- PHPUnit uses sqlite in-memory (`Backend/phpunit.xml`)
- Live developer databases may differ; inspect local `.env` privately and do not paste values into docs

## Authoritative schema

**Authoritative source of truth:** `Backend/database/migrations/`

Current migration set (filenames):

1. `0001_01_01_000000_create_users_table.php`
2. `0001_01_01_000001_create_cache_table.php`
3. `0001_01_01_000002_create_jobs_table.php`
4. `2026_04_07_230446_create_personal_access_tokens_table.php`
5. `2026_04_08_004348_create_members_table.php`
6. `2026_04_14_205627_add_role_to_users_table.php`
7. `2026_04_22_213813_add_profile_fields_to_users_table.php`
8. `2026_04_22_220223_create_membership_plans_table.php`
9. `2026_04_22_220234_create_memberships_table.php`
10. `2026_04_22_220242_create_workout_logs_table.php`
11. `2026_04_22_220250_create_progress_entries_table.php`
12. `2026_04_29_124903_make_name_nullable_on_users_table.php`

Apply with:

```powershell
cd Backend
php artisan migrate
php artisan migrate:status
```

## Role of `Database/*.sql`

| File | Observed role |
|------|----------------|
| `Database/schema.sql` | PostgreSQL/Supabase-oriented dump (extensions, `profiles`, classes/bookings-style tables) |
| `Database/roles.sql` | Supabase role alterations (`anon`, `authenticated`, etc.) |

These files describe an **older Supabase/PostgreSQL** world. They do **not** match the current Laravel migration tables (`users`, Sanctum `personal_access_tokens`, `members`, `membership_plans`, …).

**Classification:** historical / non-authoritative reference dumps. Do not use them to initialize the Laravel app database unless a future, explicit migration plan says otherwise.

## Removed data dump

`Database/data.sql` previously held a full Supabase dump that included `auth.*` exports: password hashes, sessions, refresh tokens, and one-time tokens. It was purged from every commit and ref before the repository was ever published, and `/Database/data.sql` is now in the root `.gitignore`.

Never re-add a real dump. To supply sample data, use either:

1. **Laravel factories and seeders under `Backend/database/`** — preferred, because they are reviewable and regenerate deterministic data.
2. **`Database/data.example.sql`** containing only fully synthetic public seed rows.

Any replacement must contain no `auth.*` exports, no password hashes, no access or refresh tokens, no sessions, no one-time tokens, no real user information, and no credentials tied to Supabase or any live environment.

## Local initialization

1. Configure `DB_CONNECTION` (and related vars if not sqlite)
2. For sqlite, ensure the database file exists when required
3. Run `php artisan migrate`
4. Optionally seed only if seeders exist and are documented (do not invent seed data)

## Safe migration rules

- Never edit a migration that has already been applied on shared or production-like environments
- Prefer expand → migrate → contract for breaking changes
- Add constraints and indexes deliberately; consider existing rows
- Do not assume `down()` methods are always safe in production — document honest rollback limits
- Keep SQL dumps out of the authoritative path unless regenerated on purpose and labeled
