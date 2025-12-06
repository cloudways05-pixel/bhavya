## Current Status
- No database is configured; API uses in-memory stores in `apps/api/src/data/db.ts:18-37`.
- Health endpoint exists at `apps/api/src/modules/app.controller.ts:5-8` (`GET /health`), but no readiness probe.
- Server boots from `apps/api/src/main.ts:7-41` with `PORT` at `apps/api/src/main.ts:37-38`.
- A relational schema draft exists in `apps/api/migrations/0001_init.sql:1-68`, but no driver or migration runner uses it.

## Decision: Database & Tooling
- Use PostgreSQL to match the existing SQL and referential constraints.
- Integrate TypeORM with NestJS for idiomatic configuration, migrations, and entities.

## Connection & Config
- Introduce `DATABASE_URL` (or `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`) via `.env` and Nest `ConfigModule`.
- Add `TypeOrmModule.forRoot` with Postgres driver, SSL optional for prod; do not log secrets.

## Entities & Mapping
- Define entities for `users`, `profiles`, `preferences`, `photos`, `interests`, `messages`, `subscriptions` aligned with `0001_init.sql`.
- Replace in-memory usage with repository-based services; keep a dev fallback behind an env flag.

## Migrations
- Convert `0001_init.sql` into TypeORM migrations or wrap it as an initial migration.
- Add scripts: `migration:generate`, `migration:run`, `migration:revert` and ensure they run against `DATABASE_URL`.

## Readiness & Health
- Add `GET /ready` that checks DB connectivity (`SELECT 1`) using the TypeORM data source.
- Keep `GET /health` for app-level checks; readiness should return non-200 until DB connects.

## Local Development
- Add `docker-compose.yml` with a `postgres` service (mounted volume, healthcheck) and default credentials.
- Document `docker compose up -d db` and `npm run dev:api` steps.

## Seeding (Optional)
- Provide a seed script to create baseline users/profiles for local testing.

## Verification
- Start Postgres and the API; run migrations; call `GET /ready` and expect 200 when DB is connected.
- Confirm `GET /health` remains 200; run a simple repository query to validate CRUD.

## Guardrails
- No secrets committed; `.env*` already ignored.
- Add connection retries/backoff on startup; time out gracefully with clear logs.
