## Overview
- Stand up PostgreSQL for both local development and production, wire it via `DATABASE_URL` or discrete `DB_*` env vars, run TypeORM migrations, and verify readiness with `GET /ready`.
- Current code already supports Postgres and migrations. Key files:
  - TypeORM config: `apps/api/src/modules/app.module.ts:27-43`
  - Data source: `apps/api/src/db/data-source.ts`
  - Migration: `apps/api/src/migrations/0001_init.ts`
  - Env template: `apps/api/.env.example`
  - Readiness endpoint: `apps/api/src/modules/readiness.controller.ts:8-15`

## Local Deployment (Docker)
- Prerequisite: Install Docker Desktop on Windows. Ensure `docker` works in PowerShell.
- From repo root, use the provided compose file `docker-compose.yml`:
  - Start DB: `docker compose up -d db`
  - Confirm healthy: `docker compose ps` → `db` should be `healthy`.
- Configure API env (already present at `apps/api/.env`):
  - Option A (string): `DATABASE_URL=postgres://postgres:postgres@localhost:5432/vibecodding`
  - Option B (fields): `DB_HOST=localhost`, `DB_PORT=5432`, `DB_USER=postgres`, `DB_PASSWORD=postgres`, `DB_NAME=vibecodding`
  - Keep `USE_DB=true` when you want controllers to use the DB; otherwise it falls back to in-memory.
- Apply migrations from `apps/api`:
  - `npm run migration:run`
- Seed demo data (optional):
  - `npm run seed`
- Verify readiness:
  - Start API: `npm run dev`
  - `GET http://localhost:4000/ready` → `{ "status": "ready" }`

## Local Deployment (No Docker)
- Install PostgreSQL 16 (Windows installer), create a DB:
  - Database: `vibecodding`, User: `postgres`, Password: `postgres`, Port: `5432`.
- Set `apps/api/.env` using values above or `DATABASE_URL`.
- Run `npm run migration:run`, then `npm run seed` (optional), start API and call `/ready`.

## Production (Managed Postgres)
- Choose a provider: AWS RDS, GCP Cloud SQL, Azure Database for PostgreSQL, Neon, Render, Railway, Fly.io.
- Provision:
  - Instance type sized to expected traffic; enable automated backups and PITR.
  - Networking: restrict inbound via VPC/Security Group; only app hosts can connect.
  - Create an app user with least privilege (avoid using `postgres` superuser).
- Configuration:
  - Set `DATABASE_URL` with provider’s connection string.
  - In production, use SSL for Postgres; configure the driver to require SSL (provider often supplies certs). Keep secrets in a secure store (e.g., Azure Key Vault, AWS Secrets Manager, or CI secrets).
- Migrations:
  - Run migrations in CI/CD as a pre-deploy step:
    - `npm ci`
    - `npm run migration:run` (with `DATABASE_URL` set)
- Seeding:
  - Avoid seeding in production except for necessary initial reference data. Keep `seed` environment-specific.
- Verification:
  - After deploy, hit `GET /ready`; it returns 200 only when DB is reachable.

## Backups & Maintenance
- Enable daily automated backups with retention appropriate to compliance needs.
- Test restore procedures regularly.
- Set up periodic `VACUUM`/`ANALYZE` (managed services do this automatically); monitor table bloat and index health.

## Monitoring
- Track metrics: connections, CPU/memory, IOPS, slow queries.
- Enable query logging at a moderate level; integrate with APM (e.g., New Relic, Datadog) if needed.

## Security
- Secrets are not committed; `.env*` is ignored (confirmed).
- Use strong passwords and rotate routinely.
- Restrict network access; prefer private networking/VPC peering.
- Require SSL in production; validate certificates when applicable.

## Scaling & Performance
- Start with a small instance; scale vertically (CPU/RAM) then horizontally (read replicas) as needed.
- Add indexes for hot query paths once usage is known; watch slow query logs.

## Command Summary
- Start local DB (Docker): `docker compose up -d db`
- Migrate: `cd apps/api && npm run migration:run`
- Seed: `cd apps/api && npm run seed`
- Run API: `cd apps/api && npm run dev`
- Verify: `GET http://localhost:4000/ready`

## Next Steps
- I will install/start Postgres (or Docker) locally, run migrations, set `USE_DB=true`, and verify `/ready`. For production, I can add a CI job to run migrations automatically and enable SSL settings once you confirm your cloud provider choice.