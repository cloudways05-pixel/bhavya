## Objectives
- Real‑time, private 1:1 messaging that enforces matchmaking policies and safety.
- Reliable delivery (at‑least‑once), moderation (PII/profanity/NSFW), and scalable design.

## Current Code (to extend)
- Guard: `apps/api/src/guards/messaging.guard.ts:5–25` enforces interest acceptance + blocks.
- HTTP: `apps/api/src/modules/messages.controller.ts:7–42` send/list/receipts; `conversations.controller.ts:5–20` inbox + block.
- Real‑time: `apps/api/src/gateways/chat.gateway.ts:6–39` rooms, send, typing.
- Services: `messages.service.ts:8–42`, `conversations.service.ts:7–55`, `blocks.service.ts:5–24`, `moderation.service.ts:3–27`.

## States & Transitions
- Conversation: `ACTIVE`, `BLOCKED_BY_A`, `BLOCKED_BY_B`, `ARCHIVED`, `DELETED`, `SUSPENDED`.
- Message: `QUEUED`, `SENT`, `DELIVERED`, `SEEN`, `FAILED`, `QUARANTINED`, `REMOVED_BY_USER`.
- Transitions enforced in services; invalid transitions rejected.

## Data Model (names only)
- Conversation: `id`, `user_a_id`, `user_b_id`, `status`, `created_at`, `last_message_at`, `unread_a`, `unread_b`.
- Message: `id`, `conversation_id`, `from_id`, `to_id`, `content_type`, `content_ref|text_snippet`, `status`, `created_at`, `edited_at`, `deleted_at`, `moderation_flag`, `client_msg_id`.
- Attachment meta: `storage_key`, `mime_type`, `size`, `moderated`.
- Delivery log: `message_id`, `device_id`, `delivered_at`, `seen_at`, `attempts`.
- Indexes: `(user_a_id,user_b_id)` unique (sorted); `(conversation_id, created_at)`; `client_msg_id` unique per `from_id`.

## Permission Rules
- Allow send if one of: mutual match (interest accepted), recipient allows open DMs, both verified and policy allows.
- If X blocks Y → Y cannot send; conversation becomes read‑only for Y.
- Rate limit: configurable X messages/min; stricter for new/unverified.

## Validation & Moderation (pre‑persist)
- Basic validation: non‑empty, max length, allowed characters.
- Throttle: per‑user sliding window; burst control.
- PII detection: phone/email/URL; mask and return CTA to verify/unlock.
- Profanity/NLP: score; block or quarantine based on severity.
- Attachment scans: NSFW & virus; quarantine when flagged.
- Policy enforcement: attachments only for matched/verified per product rules.

## Delivery Semantics
- Persist before ack to sender; idempotent by `client_msg_id`.
- Realtime: push via Socket.IO room `conversation:{id}`; mark `DELIVERED` on ack.
- Offline: enqueue push notification + replay on reconnect.
- Retries: exponential backoff; after N attempts mark `FAILED` and surface in UI.

## Privacy & Security
- PII masking with explainability messages.
- Access control: only participants + authorized moderators (audited).
- Encryption at rest (DB or app‑level) for message payloads.
- Retention: soft delete in UI; hard delete per policy/admin.

## API & Gateway Contracts
- REST:
  - `GET /conversations` → inbox (sorted by `last_message_at`, unread counts).
  - `GET /conversations/:id/messages` → paginated thread.
  - `POST /messages` → send (validations, moderation, persist, events).
  - `POST /messages/:id/receipt` → `DELIVERED`/`SEEN` + reset unread for viewer.
  - `POST /conversations/:id/block` → block another user.
  - `POST /reports` → report message/conversation.
- WebSocket (namespace `/chat`):
  - C→S: `join`, `message:send`, `typing:start`, `typing:stop`, `receipt:update`.
  - S→C: `message:new`, `message:delivered`, `message:seen`, `typing`, `presence`.
  - Auth on handshake; join room by conversation id.

## Events & Telemetry
- Emit: `conversation.created`, `message.sent`, `message.persisted`, `message.delivered`, `message.seen`, `message.failed`, `message.quarantined`, `message.reported`, `conversation.blocked`, `moderation.action_taken`.
- Track KPIs: messages/day/user, reply rates, abuse reports per 1k, failed delivery rate.

## Frontend UX (Next.js)
- Inbox sorted: pinned/important → unread → mutual importance → recency.
- Thread UI: optimistic send (`QUEUED`), delivery icons for `SENT/DELIVERED/SEEN`, typing indicator, offline status.
- Block/report controls in header + long‑press; friendly error & retry UX.
- Explainability banners when content masked/quarantined.
- Read receipts configurable.

## Edge Cases
- Duplicate sends: dedupe by `client_msg_id`.
- Long offline: grouped notifications.
- Mass reporting: rate‑limit reports; human verification before auto‑suspend.
- Account deletion: show “User left”; archive/anonymize per policy.
- Cross‑device ordering: server timestamps + per‑message sequence.

## Implementation Steps (this repo)
- Apply `@UseGuards(MessagingGuard)` on HTTP send: `messages.controller.ts:24–32` (returns 403 when not permitted).
- Extend `MessagingGuard` to include recipient open‑DM and verification checks; keep block + interest acceptance (use `INTERESTS` and config).
- Enforce guard in Gateway: inject `BlocksService` + policy checks; reject `message:send` when blocked/not permitted; reuse moderation & rate limit.
- Moderation hooks:
  - Integrate `ModerationService` for rate limit + PII/profanity; return structured errors (`{ error: 'pii'|'profanity'|'rate_limit' }`).
  - Add `moderation_flag` and `QUARANTINED` status path for high‑risk content.
- Reliability:
  - Accept `client_msg_id` for idempotency in REST/WebSocket.
  - Mark `DELIVERED` on real‑time ack; queue offline notification via `NotificationsService`.
- Unread & receipts:
  - Keep `unreadCountA/B`; reset on `SEEN` via `messages.controller.ts:34–41`.
  - Emit delivery/seen events in Gateway & HTTP.
- Telemetry: use `EventsService` to emit enumerated events for analytics.
- Config: env knobs for rate limits and CORS; propagate to web via `NEXT_PUBLIC_WS_URL`.
- Frontend:
  - Call `POST /messages/:id/receipt` on thread open to mark `SEEN`.
  - Handle structured send errors (blocked, rate limit, PII/profanity) with friendly messages.
  - Disable composer when blocked; show verification CTA for masked content.

## Testing & Acceptance
- Unit: guards, rate limit, PII/profanity, unread counters, transitions.
- E2E: REST send/list/block/report; receipts; 403/429/400 paths.
- Socket: join/send/typing/receipts; online/offline replay; idempotency.
- Manual QA using the checklist provided.

## Rollout & Ops
- Pilot rollout (feature flag) to limited regions; monitor abuse and delivery metrics.
- Alerts for spikes in reports or failed deliveries; runbook for moderation actions.
- Scale by splitting gateway, delivery workers, moderation workers as traffic grows.
