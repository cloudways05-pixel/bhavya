## Overview
Implement full authentication flows to match the login UI: password login, OTP login, and Google sign-in, while keeping the current dev-friendly email-only login working.

## Backend (NestJS)
- **Data model**: extend `User` with `passwordHash` (and transient OTP store)
  - File: `apps/api/src/data/db.ts` (current `User` at lines 3–8; `USERS` at line 17)
- **Password signup**: accept `password` and store `passwordHash`
  - Endpoint: `POST /auth/signup`
  - File: `apps/api/src/modules/auth.controller.ts` (existing at lines 6–12)
- **Password login**: verify `{ email, password }`
  - New endpoint: `POST /auth/login/password`
  - Returns `{ user, token }` identical format to current login
- **OTP flow**:
  - `POST /auth/otp/send { phone }` → generate 6-digit code, store in memory for 5 minutes; return masked response; in `NODE_ENV=development` include the code for easy testing
  - `POST /auth/otp/verify { phone, code }` → on match, issue token
- **Google sign-in (dev stub or real)**:
  - Minimal: `GET /auth/google` → immediately issue a dev token and redirect back with a query param (dev only)
  - Full: integrate `passport-google-oauth20` with `@nestjs/passport` for real OAuth; add `GOOGLE_CLIENT_ID/SECRET`, callback route `GET /auth/google/callback`
- **Dependencies**: add `bcryptjs` for hashing; optionally `@nestjs/passport` and `passport-google-oauth20` for Google
- **CORS/Server**: API already runs on `http://localhost:4000` with CORS (see `apps/api/src/main.ts:10–14`).

## Frontend (Next.js)
- **Password login wiring**: update submit to call `${API_URL}/auth/login/password` with `{ email, password }`
  - File: `apps/web/pages/login.tsx` (handlers at lines 13–34 and 55–71)
- **OTP login wiring**: add small dialog/flow to collect phone, call send/verify endpoints, then set token
- **Google button**: redirect to `${API_URL}/auth/google`; handle callback by reading token (dev) or exchanging code (real OAuth)
- **Consistency**: keep using `NEXT_PUBLIC_API_URL` for all calls (already used in `login.tsx:11` and `signup.tsx:207`)
- **UX polish**: inline error states and disabled buttons are already in place; keep existing `.fields`, `.icon-btn`, `.muted-link` styles (see `apps/web/styles/globals.css:45–51`)

## Security & Behavior
- Hash passwords with `bcryptjs` (`10–12` rounds)
- Never return OTP codes in production
- Keep token format consistent: `saathiya_token` and `saathiya_user` in `localStorage`
- Gate `/dashboard` by token (already present)

## Verification
- Add unit tests for password hash/verify and OTP expiry
- Manual E2E: signup with password → login with password; send/verify OTP; Google dev redirect → token present → `/dashboard`

## Rollout
- Implement backend first, then wire the UI; keep the existing email-only dev login as fallback until password/OTP are confirmed working.
