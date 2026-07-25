# Testing

## Frontend

Working directory: `Frontend/elevate-fitness-hub/`

| Command | Purpose |
|---------|---------|
| `npm run test` | Vitest once (`vitest run`) |
| `npm run test:watch` | Vitest watch mode |
| `npm run typecheck` | TypeScript project-reference build (`tsc -b`) |
| `npm run lint` | ESLint |
| `npm run build` | Production Vite build |

`typecheck` uses `tsc -b` because the app is split across `tsconfig.app.json` and `tsconfig.node.json` project references. Auth persistence coverage lives in `src/contexts/AuthContext.test.tsx`.

Playwright is installed (`@playwright/test`) but is **not** part of the initial root CI draft because reliable headless E2E needs stable services and environment assumptions.

## Backend

Working directory: `Backend/`

| Command | Purpose |
|---------|---------|
| `composer test` | Clears config then `php artisan test` |
| `php artisan test` | PHPUnit via Artisan |
| `vendor\bin\pint --test` | Formatting check (Pint installed; no Composer alias) |

PHPStan/Larastan is not a configured first-party tool in this project.

Root workflows under `.github/workflows/` are the product quality gates. The stock Laravel workflows under `Backend/.github/workflows/` are inert, because GitHub only runs workflows from the repository root.

## Expectations

- Prefer regression tests for bug fixes (auth persistence is the model)
- Cover failure paths (401/403 vs network/5xx)
- Do not skip failing tests to greenwash CI
- Do not claim tests passed unless the exact command was run
