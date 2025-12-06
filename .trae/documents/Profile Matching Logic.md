## Overview
- Translate prerequisites into concrete deliverables across data, infra, product, and compliance.
- Stage implementation to strengthen inputs first, then matching logic and UX.

## Phase 0: Clean Data & Hard Filters
- Completion enforcement: profile completeness service with required fields (age, city, education, occupation, photos, verification).
- Missingness strategy: fallback values, explicit "unknown" buckets, and force-completion flows.
- Normalization utilities: canonical lists and formatters for height, income, education, city/state; phone (E.164), names, dates.
- Location dataset: integrate state→city mapping into `data/locations` module; expose read APIs.
- Privacy model: visibility rules for photos/contact; policies for verified vs unverified; controller guards.

## Phase 1: Verification & Trust
- Phone/email verification flows; status on profile; basic KYC/ID flow definition for optional trust weight.
- Photo moderation queue: auto + manual review pipeline; escalation endpoints and audit trail.
- Trust signals: expose `verified`, `last_active`, `reports_count` to ranking (not to breakdown unless allowed).

## Phase 2: Engineering & Infra
- API contracts: standardize filters and preferences; add cursor-based pagination to `GET /search` and `/recommendations` (update `apps/api/src/modules/search.controller.ts:8–41`, `apps/api/src/modules/recommendations.controller.ts:8–21`).
- Caching: define Redis adapter interface for hot queries/top lists; TTL policies.
- Rate limiting & bot protection: expand quotas and integrate reCAPTCHA for sensitive endpoints.
- Logging & metrics: event schema for view, shortlist, interest, message, reply; server logs and counters.
- Monitoring & alerting: latency, error rate, queue lengths; simple health endpoints and thresholds.
- Feature flags & rollback: versioned scorer and toggles to revert quickly.

## Phase 3: Indexing & Read Models
- Define index strategy: age, city, religion, caste, verified, last_active.
- If adopting search engine (ES), create initial index mapping; otherwise build in-memory indices and repository interfaces to swap later.

## Phase 4: Data & ML Readiness
- Seed thresholds: minimum active profiles per city/segment; fallback to city/popularity when below threshold.
- Interaction capture: persist view/shortlist/message events with timestamps for learning.
- Ground-truth labels: record accepted interests/replies for future reranking.
- A/B testing framework: scorer variants and metrics capture per cohort.

## Phase 5: Matching Logic
- Scoring weights: configurable `ScoringWeights` with caps; normalize to 0–100.
- Hard vs soft treatment: hard filters pre-ranking; soft preferences influence score.
- Age proximity: smooth decay function; configurable bands.
- Location: exact match first; optional distance-based scoring if coordinates available.
- Sensitive attributes: avoid default over-prioritization; require explicit opt-in and cap weights.
- Explainability: reason tags (e.g., "Same city", "Education match") and per-attribute breakdown.
- Versioned scorer: `v1` legacy in `apps/api/src/services/matching.ts:3–14`; add `v2` with breakdown and weights.

## Phase 6: Product & UX
- Match explanation UX: show reason tags and score buckets.
- Onboarding nudges: completion meter and required fields prompts.
- Cold-start: popular profiles and city-wise picks before signals exist.
- User controls: pin/boost chosen attributes, block/report, adjust priority (e.g., emphasize location).

## Security, Compliance, Moderation
- PII policy: encryption in transit/at rest, access controls; redact in logs and breakdowns.
- Moderation flows: reporting, bans, audit logs.
- Legal checks: local regulations, payment compliance, KYC/AML if payments.
- Data retention & deletion: lifecycle policies.

## Business & Monetization
- Feature gating: premium-only access for contact viewing, advanced filters, boosts.
- Payment integration: provider accounts, subscription flows, pricing; fraud prevention.

## Testing & Rollout
- Sanity tests: expectable top results for test accounts.
- Pilot in 3–5 cities; measure CTR, interest send rate, reply rate, time to first message.
- Tune weights via A/B tests; gradual ramp by region.

## Documentation & Ownership
- Product spec: mapping of each preference to hard/soft, default weights, override rules.
- Dev spec: API contracts, index mapping, cache TTLs, event schemas.
- Ops runbooks: alert response, index rebuilds, data migrations.
- Owner assignment: tuning, monitoring, moderation, payments.

## Immediate Next Changes (Codebase)
- Add types for preferences/weights/breakdown in `apps/api/src/domain/types.ts`.
- Implement scorer `v2` with breakdown and weights in `apps/api/src/services/matching.ts` (preserve legacy wrapper).
- Update `/search` and `/recommendations` to support cursor pagination, `explain=true`, and `weights` parsing.
- Create normalization utilities and location read model; apply during profile creation/update and query handling.
- Add basic feature flag scaffolding and event logging hooks.

Confirm and I will implement Phase 5 and the "Immediate Next Changes" first, with stubs for phases that require infra (Redis/ES) while keeping changes backward-compatible.