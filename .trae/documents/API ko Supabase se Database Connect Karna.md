## Current State
- API NestJS + TypeORM Postgres use karta hai (`apps/api/src/modules/app.module.ts:29–45`).
- `DATABASE_URL` present ho to SSL enabled hai (`ssl` + `extra.ssl`), jo Supabase ke liye zaroori hai (`apps/api/src/db/data-source.ts:10–24`).
- Migrations aur entities ready hain (users, profiles, interests, messages, subscriptions).
- `USE_DB` flag se DB mode toggle hota hai; Profiles controller DB-backed DataProvider use karta hai.

## Supabase Details Required
- Supabase Dashboard → Settings → Database → Connection string → Node.js.
- `DATABASE_URL` ko wahi URI set karein (includes `sslmode=require`). Example: `postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require`.

## Env Setup (apps/api/.env)
- `USE_DB=true`
- `DATABASE_URL=<Supabase connection string>`
- Local fields (`DB_HOST`, `DB_PORT`, etc.) optional ho jaayenge jab `DATABASE_URL` set ho.

## Migrations Run
- `cd apps/api`
- `npm run migration:run`
- Ye Supabase DB me required tables create karega (TypeORM migrations).

## Run & Verify
- `npm run dev`
- Verify endpoints:
  - `GET http://localhost:4000/profiles` → DB mode me profiles list aayegi; agar empty ho to seed fallback dikhega.
  - `POST http://localhost:4000/profiles` with JSON body → ek profile insert karke phir `GET /profiles` se verify karein.

## Potential Blockers (TypeScript Types)
- Build me type errors aa sakte hain; fix plan:
  - `npm i -D @types/cors @types/express @types/bcryptjs`
- Ye dev types Nest + middleware typings ke liye chahiye; dev server chal sakta hai, par build ke liye fix recommended.

## Security & Config
- `DATABASE_URL` ko `.env` me rakhein; commit mat karein.
- SSL already enabled hai jab `DATABASE_URL` use hota hai; Supabase managed certs ke saath compatible.
- `CORS_ORIGIN` me aapke web domain ko add karein agar web app se call karna hai.

## Next (Optional)
- Aur modules (interests/messages/etc.) ko pure DB-backed repositories par migrate karna.
- Web app me Supabase client (auth/storage) integrate karna agar zarurat ho.

Agar aap approve karte hain, main `.env` set karke migrations run karunga, API start karke endpoints se verify kar dunga.