# Authentication

## Current model (authoritative)

Elevate Fitness uses **Laravel Sanctum personal access tokens** with a **bearer Authorization header**, not cookie-based SPA session authentication.

| Piece | Behavior |
|-------|----------|
| Issue token | `POST /api/register` and `POST /api/login` create a Sanctum token (`auth_token`) |
| Persist client state | `localStorage` keys `token` and `user` |
| Authorize API calls | `Authorization: Bearer <token>` |
| Revalidate | `GET /api/me` on startup when a token exists |
| Logout | `POST /api/logout` (best effort); always clear local state |

Protected API routes use `auth:sanctum` in `Backend/routes/api.php`.

## Frontend startup revalidation

Implemented in `Frontend/elevate-fitness-hub/src/contexts/AuthContext.tsx`:

1. `isInitializing` starts `true`
2. No token → finish as guest (`isInitializing` false)
3. Token present → call `/api/me`
4. **200** with valid user → update stored user
5. **401 / 403** → clear token and user
6. **Network / timeout / temporary 5xx** → **preserve** stored token and user
7. Unmount cancellation flag prevents state updates after unmount

## Route and navigation guards

- `ProtectedRoute` (`src/app/guards/ProtectedRoute.tsx`) renders nothing (no redirect) while `isInitializing`
- `PublicLayout` hides Login/Logout controls until initialization completes
- Logout clears local auth even when the backend logout request fails

## Security trade-off

Bearer tokens in `localStorage` are vulnerable to XSS: any script that can run in the origin can read the token. This is acceptable as a pragmatic SPA approach during active development, but it is **not** the strongest browser security design.

Hardening options (future ADR, not current work):

- Migrate to Sanctum **cookie-based SPA** authentication with CSRF protection
- Tighten Content Security Policy and eliminate unsafe script injection surfaces
- Short-lived tokens / rotation / server-side revocation policies

Do not present the current localStorage design as ideal production hardening.

## Future alternative: cookie-based SPA auth

Cookie + Sanctum stateful domains is a separate architecture decision. It would change frontend storage, CORS/credentials, and CSRF handling. Track that decision under `docs/decisions/` if pursued; do not mix it into the current bearer flow casually.

## Known gaps

- Frontend still references forgot-password API calls; `Backend/routes/api.php` does not define `/forgot-password`
- Transitional Supabase client/env remnants remain in the frontend codebase
