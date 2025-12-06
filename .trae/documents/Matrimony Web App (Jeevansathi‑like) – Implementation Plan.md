## Product Goals
- Build a secure, privacy‑forward matrimony platform enabling discovery, matching, messaging and premium contact sharing.
- Emphasize strong filters, community/location preferences, verification, and safe communication (incl. phone‑privacy voice/video calls per public app descriptions: Google Play listing: https://play.google.com/store/apps/details?id=com.jeevansathi.android; Privacy features: https://www.jeevansathi.com/privacy-features).

## Core Features (MVP)
- Profile creation: personal details, family, education, profession, location, religion/community, preferences.
- Photo management with privacy controls (visible to all / only accepted contacts).
- Advanced search & filters (age, height, education, profession, location, religion/community, caste, language).
- Matches & recommendations (rule‑based scoring across preferences + diversity).
- Interest requests (send/accept/decline) and shortlists.
- Secure in‑app messaging (text), with block/report and rate limits.
- Premium subscription to view contact details and increased profile visibility.
- Admin portal for moderation, verification review, and abuse handling.

## Advanced Features (Phase 2)
- Voice/video calling that preserves phone privacy (WebRTC + provider integration; see Google Play listing above).
- Event/Hangouts style online meetups by community/interest.
- Kundli/Guna matching module.
- ID/KYC verification via third‑party (e.g., Onfido, HyperVerge) with badges.
- NRI support with geo‑targeted discovery.

## Architecture
- Frontend: SPA/SSR using Next.js for fast SEO pages and app shell.
- Backend: Modular Node.js (NestJS) or Django/FastAPI; REST + WebSocket.
- Database: PostgreSQL for relational data; Redis for caching/sessions/rate‑limits.
- Search: Elasticsearch/OpenSearch for faceted filters and text queries.
- Storage: S3‑compatible object storage for photos/videos; CDN for delivery.
- Realtime: WebSocket for chat; WebRTC SFU/turn (self‑hosted or managed) for calls.
- Queue: RabbitMQ/SQS for notifications, async jobs (recommendations, image processing).
- Infra: Containerized (Docker), IaC (Terraform), CI/CD; observability (OpenTelemetry, Prometheus, Grafana).

## Tech Stack
- Client: Next.js (React), TypeScript, TailwindCSS/Chakra, React Query.
- Server: NestJS (TypeScript), TypeORM/Prisma, Zod/DTO validation.
- Auth: Email/phone OTP, OAuth (optional), JWT + refresh; device fingerprinting.
- Payments: Razorpay/Stripe; subscriptions, invoices, GST.
- Media: ImgProxy/Thumbor for image transforms; FFmpeg for video profiles.
- Comms: SendGrid/SES for email; SMS provider (Twilio/msg91).

## Data Model (key entities)
- User: auth credentials, roles, status.
- Profile: demographics, religion/community, caste/sub‑caste, family, education, occupation, income, lifestyle, languages.
- Preferences: desired partner filters and weights.
- Photo/Video: media refs, visibility level, moderation status.
- Interest: sender, receiver, status (sent/accepted/declined), timestamps.
- MatchScore: precomputed scores per candidate pair.
- Message: thread, participants, content, attachments, moderation flags.
- CallSession: signaling, consent, duration, tokens.
- Subscription: plan, status, entitlements, payments.
- VerificationRequest: KYC state, documents, badge.
- Report/Block: target, reason, evidence, resolution.
- AuditLog: user actions, admin moderation.

## Services/Modules
- Auth & Accounts: registration, login, OTP, passwordless, device management.
- Profiles & Media: CRUD, privacy settings, image/video processing pipelines.
- Discovery & Search: indexed filters, boosts, pagination; caching.
- Matching Engine: scoring service (rule‑based + learnable weights), daily match jobs.
- Messaging: WebSocket gateway, thread service, moderation, retention.
- Calling: signaling service, STUN/TURN integration, ephemeral tokens.
- Subscriptions & Billing: plans, entitlements, payments, webhook handlers.
- Verification: KYC integration, doc storage, reviewer workflows.
- Moderation: report intake, triage, queues, resolution, shadow bans, appeals.
- Notifications: email/SMS/push, preference center.
- Analytics: event pipeline, funnels, cohort, match/contact conversion.

## Frontend UI (pages)
- Landing, About, Pricing, Help/FAQ.
- Auth: signup (role/guardian/self), login, OTP.
- Onboarding wizard: profile & preferences.
- Discovery: search results with facets; saved searches.
- Matches: daily recommendations and shortlists.
- Profile detail: info sections, photo/video with privacy indicators.
- Messaging: inbox, conversation view, attachments.
- Calls: call invite/consent screen; device checks.
- Settings: privacy controls (profile visibility, photo visibility, contact sharing), notifications.
- Subscriptions: plans, checkout, invoices.
- Verification: upload docs, status.
- Admin: dashboards, moderation queues, user detail, reports.

## Matching & Search
- Index profiles in Elasticsearch with facets (age, height, location, education, profession, religion/community, caste/sub‑caste, language).
- Rule‑based scorer: hard filters + weighted soft preferences; diversity constraint to avoid homogeneity.
- Learnable weights later via feedback loops (accept/decline, chat starts, subscription).
- Support saved filters, alerts, and “near me” geospatial radius.

## Messaging & Calls
- Chat: text + image, typing indicators, delivery/read receipts, anti‑spam throttle.
- Phone privacy voice/video: WebRTC with server‑issued ephemeral tokens; no phone sharing; option to gate calls behind interest acceptance/subscription. (Reference: Google Play listing above.)

## Subscriptions & Payments
- Plans: Free (browse, limited chat), Plus (view contacts), Premium (priority visibility, unlimited chat/calls), Concierge (relationship manager).
- Payment flows: hosted checkout, webhooks, invoice emails; failed payment recovery.
- Entitlements enforced via middleware and feature flags.

## Privacy & Safety
- Profile visibility modes per Jeevansathi privacy patterns: public summary vs. detailed profile only to registered users passing filters; “search‑only” mode; photo visibility to accepted contacts. (Reference: https://www.jeevansathi.com/privacy-features)
- PII minimization: obfuscate email/phone; encrypt sensitive fields at rest (Postgres pgcrypto/KMS).
- Compliance: consent logs, data export/delete, retention policies; abuse detection (ML later).
- Security: rate‑limits, WAF, CSRF, XSS/SQLi hardening, secure headers, content moderation.

## Admin & Moderation
- Queues for verification, reported content, suspicious activity.
- Reviewer tooling: redaction, notes, ban/shadow‑ban, evidence links.
- Auto‑moderation: keyword/image heuristics, duplicate face detection.

## Analytics & Growth
- Event streams (signup, profile completion, search, interest send/accept, chat start, subscription purchase).
- Dashboards for funnel conversion, match quality, safety metrics.

## Implementation Steps
- Scaffold monorepo (frontend Next.js, backend NestJS) and base CI.
- Define DB schema and migrations; seed sample data.
- Implement auth + onboarding; media upload with privacy flags.
- Build search + match scorer; daily recommendation job.
- Ship messaging MVP with moderation; interests/shortlists.
- Add subscriptions & payments; admin portal basics.
- Harden privacy & safety features; logs, rate‑limits.
- Integrate calling module; KYC verification.

## Success Criteria
- Fast discovery with relevant results; stable matchmaking scores.
- Safe communications with strong privacy controls and effective moderation.
- Clear upgrade paths; measurable conversion from interest → chat → contact → subscription.

References: Google Play app listing (features like voice/video calls, chat/hangouts, verification, advanced filters): https://play.google.com/store/apps/details?id=com.jeevansathi.android; Privacy features overview: https://www.jeevansathi.com/privacy-features