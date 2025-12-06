## Why Not Vercel for This API
- Your API is a long‑running NestJS server (`@nestjs/platform-express` + `socket.io`). Vercel’s serverless functions are stateless and don’t expose a port; they aren’t designed for persistent WebSocket gateways.
- Converting NestJS to Vercel serverless requires major refactors (route handlers per endpoint, no `app.listen`, and no socket rooms), which would break messaging.

## Recommended Architecture
- Keep Next.js web on Vercel.
- Host API on Railway or Render (full Node server with websockets). Both provide a public HTTPS domain.

## Steps (Fast Path)
1. Push this repo to GitHub.
2. Deploy `apps/api`:
   - Build: `npm --workspace apps/api run build`
   - Start: `npm --workspace apps/api run start`
   - Env: `PORT=4000`, `USE_DB=false`, `CORS_ORIGIN=https://traevibecodding1abb-eight.vercel.app`, `WEB_URL=https://traevibecodding1abb-eight.vercel.app`.
3. Copy the provider’s public URL (e.g., `https://<app>.up.railway.app`). This is your API domain.
4. In Vercel → Environment Variables:
   - `NEXT_PUBLIC_API_URL` = the API domain
   - Optional `NEXT_PUBLIC_WS_URL` = `wss://<api-domain>/chat`
   - Redeploy web.

## Verify
- `GET <api-domain>/health` and `/ready` return OK.
- Browser Network calls hit `https://<api-domain>/auth/...` without CORS/mixed‑content errors.
- `/health` on the Vercel site proxies to the API.

## If You Still Want Vercel for API
- We can do an HTTP‑only minimal port to Vercel serverless (no WebSockets), but chat will be disabled. That requires replacing `app.listen` with serverless handlers per route.

I can proceed with Railway/Render deployment for you and then wire Vercel automatically; just say “go ahead”.