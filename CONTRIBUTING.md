# Contributing to Elevate Fitness

## Scope

Prefer small, focused changes. Inspect existing patterns before editing. Do not refactor unrelated code, rename brand assets casually, or expand scope beyond the requested task.

## Repository layout

- Real frontend app: `Frontend/elevate-fitness-hub/`
- Laravel API: `Backend/`
- Authoritative DB schema: `Backend/database/migrations/`
- Docs: `docs/`

Empty scaffold directories under `Frontend/app`, `Frontend/features`, `Frontend/hooks`, `Frontend/layouts`, and `Frontend/lib` are not the application. Do not add product code there.

## Package manager

Use **npm** for the product frontend unless a future decision explicitly adopts Bun.

```powershell
cd Frontend\elevate-fitness-hub
npm ci
npm run lint
npm run test
npm run build
```

Do not delete `bun.lock` / `bun.lockb` without an approved package-manager decision.

## Backend workflow

```powershell
cd Backend
composer install
composer test
vendor\bin\pint --test
```

## Git

- Do not commit `.env`, `.env.local`, keys, or tokens.
- Do not force-push shared branches.
- Root monorepo Git migration is a separate approved operation; nested `.git` directories must not be deleted casually.
- Prefer descriptive commits that explain why.

## Definition of Done

- Behavior preserved unless the change intentionally alters it
- Relevant tests updated or added
- Lint/tests run for touched areas
- Docs updated when commands, env vars, or architecture change
- No secrets in the diff

## Further reading

See `docs/engineering-standards.md` and `.cursor/rules/`.
