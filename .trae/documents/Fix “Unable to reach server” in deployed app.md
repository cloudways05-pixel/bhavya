## What’s Happening
- The message is shown by the web app when a network request fails (e.g., CORS/mixed‑content/unreachable host). See `apps/web/pages/login.tsx:46-49`.
- The web app builds API URLs from `NEXT_PUBLIC_API_URL`. If this isn’t set in production, `API_URL` becomes empty on non‑localhost, and requests go to `/<path>` on the web origin, which usually fails. See `apps/web/lib/api.ts:9-18` and the banner in `apps/web/components/ConfigBanner.tsx:8`.
- The API only allows origins listed in `CORS_ORIGIN`; otherwise the browser blocks with “Failed to fetch”. See `apps/api/src/main.ts:18-24`.

## Verify
1. In the deployed site, open DevTools → Network and try `Login with Password`. Confirm the request URL and error type (Blocked by CORS, Mixed Content, DNS, or 404).
2. Directly open `https://<your-api>/auth/otp/send` with a POST in a tool like curl/Postman to ensure the API is reachable externally.
3. Check if the red config banner appears; if yes, `NEXT_PUBLIC_API_URL` isn’t set.

## Fix
1. Configure web environment:
   - Set `NEXT_PUBLIC_API_URL` to your public API base, e.g. `https://api.yourdomain.com`.
   - If using chat, set `NEXT_PUBLIC_WS_URL` to `wss://api.yourdomain.com/chat`.
   - Redeploy web so these values are baked into the client bundle.
2. Configure API environment:
   - Set `CORS_ORIGIN` to your web origin(s), e.g. `https://app.yourdomain.com` (comma‑separated for multiple).
   - Ensure the API is served via HTTPS (or behind a TLS proxy) when the web runs on HTTPS to avoid mixed‑content blocking.
3. Routing/proxy (if hosting web and API on one domain):
   - Either set `NEXT_PUBLIC_API_URL` to the API subdomain; or create reverse‑proxy rules so `/auth/*` on the web origin forwards to the API.
4. Re‑test:
   - Confirm login/OTP endpoints work (`/auth/login/password`, `/auth/otp/send`, `/auth/otp/verify`). See `apps/api/src/modules/auth.controller.ts` for paths.
   - Verify CORS preflights succeed and requests return 2xx.

## Optional Hardening (later)
- Normalize all pages to use a shared `fetchWithTimeout`.
- Add a clearer message when `API_URL` is empty and link to configuration.
- Add health‑check page that pings `GET /health` for faster diagnostics.

If you confirm, I’ll apply the env/config updates and, if needed, add proxy rules or small code hardening to make the error clearer.