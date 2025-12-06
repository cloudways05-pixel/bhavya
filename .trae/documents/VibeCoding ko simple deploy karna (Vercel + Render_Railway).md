## Pehle GitHub par code push karein
- PowerShell me repo root par jaakar ye commands chalayein:
  - `git init`
  - `git add .`
  - `git commit -m "initial commit"`
  - `git remote add origin https://github.com/cloudways05-pixel/bhavya.git`
  - `git branch -M main` (agar default `master` ho to master use karein)
  - `git push -u origin main`

## Fast Overview
- Web (Next.js) ko Vercel par deploy karenge.
- API (NestJS + WebSocket) ko Render ya Railway par deploy karenge.
- Web ke 2 env vars: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_WS_URL`.
- API ke env vars: `CORS_ORIGIN`, `WEB_URL`, optional `PORT` (default 4000).

## No‑DB Fast Path (sabse simple)
1. API ko Render/Railway par deploy:
   - Build: `npm --workspace apps/api run build`
   - Start: `npm --workspace apps/api run start`
   - Env:
     - `PORT=4000`
     - `USE_DB=false`
     - `CORS_ORIGIN=https://<aapki-vercel-domain>`
     - `WEB_URL=https://<aapki-vercel-domain>`
   - Deploy ke baad API ka public URL copy karein.
2. Web ko Vercel par deploy:
   - Project connect karein (GitHub repo se).
   - Env add karein:
     - `NEXT_PUBLIC_API_URL` = API ka public URL
     - `NEXT_PUBLIC_WS_URL` = `wss://<API-domain>/chat`
   - Deploy.
3. Test:
   - `GET <API-domain>/health`, `GET <API-domain>/ready` OK.
   - Browser me `/auth/*` calls bina CORS/mixed‑content error ke chalni chahiye.

## DB Enabled (optional, agar Postgres chahiye)
1. Managed Postgres lein (Render/Railway/Neon/Supabase).
2. API env:
   - `USE_DB=true`
   - `DATABASE_URL=<connection-string>`
   - `CORS_ORIGIN`, `WEB_URL`, `PORT` as above.
3. Migrations:
   - `npm ci`
   - `npm --workspace apps/api run migration:run`
4. Web env same: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_WS_URL`.
5. Verify: `GET <API-domain>/ready` 200 (DB reachable).

## References (code me kahaan set hota hai)
- API port/CORS: `apps/api/src/main.ts:51`, `apps/api/src/main.ts:16-28`
- Web API base: `apps/web/lib/api.ts:9-18`
- Checklist: `DEPLOYMENT.md:3-25`

## Main aapke liye kya karunga (approval ke baad)
- API ko Render/Railway par create karke env set karke deploy karunga.
- Web ko Vercel par connect karke env set karke deploy karunga.
- Post‑deploy health/CORS/WebSocket verify karke confirm karunga.

Agar aap jaldi deploy chahte hain to No‑DB Fast Path best hai. Aap "go ahead" bolein toh mai ye steps execute kar deta hoon.