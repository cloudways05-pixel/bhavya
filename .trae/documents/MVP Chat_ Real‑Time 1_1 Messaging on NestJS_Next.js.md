## Scope
- Implement 1:1 text chat: conversations, message history, unread counts, typing indicator, optional read receipts, block/report.
- Gate messaging to matched/accepted interests.
- Keep attachments, reactions, search, voice/video as later phases.

## Current Stack & Fit
- Frontend: Next.js 14 + React 18 in `apps/web`.
- Backend: NestJS 10 + TypeORM + PostgreSQL in `apps/api`.
- Existing HTTP-only messaging (`apps/api/src/modules/messages.controller.ts`) uses in-memory storage. We will migrate to TypeORM entities and add real-time via a Nest WebSocket Gateway.

## Data Model (TypeORM)
- New entities:
  - Conversations: `id`, `userAId`, `userBId`, `createdAt`, `lastMessageAt`, `status` (active/blocked/archived), `unreadCountA`, `unreadCountB`.
  - Blocks: `id`, `blockerId`, `blockedId`, `reason`, `createdAt`.
  - Reports: `id`, `reporterId`, `reportedUserId`, `messageId?`, `reason`, `status`, `createdAt`.
- Extend Messages: add `conversationId`, `toUserId`, `status` (`queued/sent/delivered/seen`), `meta`.
- Indexes:
  - Conversations: unique on sorted `(userAId, userBId)`; index on `lastMessageAt`.
  - Messages: composite index `(conversationId, createdAt)`; index on `toUserId`, `status`.
- Migrations: create/alter tables with constraints and defaults; seed minimal data for dev.

## Backend Modules & Services
- Create services:
  - `ConversationsService`: create-or-get by participants, list inbox (sorted by `lastMessageAt`), unread counts.
  - `MessagesService`: send, list, update delivery/seen, soft delete (user-local).
  - `BlocksService`: create/check blocks; enforce in guards.
  - `ReportsService`: submit/report status; moderation stubs.
  - `EventsService`: emit telemetry events (message_sent/delivered/seen, conversation_created, blocked, reported).
- Guards & policies:
  - `MessagingGuard`: allow only if matched/interest accepted and not blocked.
  - Rate limit: basic per-user throttle (e.g., 30 messages/hour) with burst.
  - Content filters: regex-based PII/profanity; flag messages (MVP: warn, optionally block send).

## Controllers (REST)
- Update `apps/api/src/modules/messages.controller.ts` to use TypeORM:
  - `GET /conversations`: paginated inbox with last message, unread count.
  - `GET /conversations/:id/messages`: paginated thread.
  - `POST /messages`: send text message (creates conversation if absent).
  - `POST /messages/:id/receipt`: set `delivered` or `seen`.
  - `POST /conversations/:id/block` and `POST /reports`.
- Integrate with `interests.controller.ts`: ensure messaging allowed only after acceptance.

## Real‑Time (WebSocket Gateway)
- Add `apps/api/src/gateways/chat.gateway.ts` (Socket.IO):
  - Namespace `chat`; authenticate on handshake (reuse existing auth).
  - Rooms: `conversation:{id}`; join on open thread.
  - Events:
    - Client→Server: `message:send`, `typing:start`, `typing:stop`, `receipt:update`.
    - Server→Client: `message:new`, `message:delivered`, `message:seen`, `typing`, `presence`.
  - Presence: track online status per user; emit `lastSeen` when offline (MVP: in-process map; later Redis).
  - Emit unread count updates on send/seen.

## Unread Counts & Read Receipts
- Maintain per-conversation unread counters (`unreadCountA/B`) updated on send and reset on seen.
- Read receipts optional via a user setting; default on for MVP.

## Notifications (Offline)
- Worker stub: enqueue `message_id` for offline delivery (email/SMS/push later).
- MVP: log + placeholder; integrate provider in Phase 2.

## Telemetry & Events
- Track events: `conversation_created`, `message_sent/delivered/seen/failed`, `conversation_blocked`, `conversation_reported`.
- Persist minimal audit logs; expose metrics endpoint for ops.

## Frontend (Next.js)
- Pages & components:
  - Refactor `apps/web/pages/messages.tsx` into inbox + thread view.
  - Components: `ChatList`, `ChatThread`, `ChatComposer`, `ChatHeader`.
- API client:
  - Use `lib/api.ts` for REST; add Socket.IO client (`NEXT_PUBLIC_WS_URL`).
- UX behaviors:
  - Inbox sorted by last activity; badges for unread; online/last seen in header.
  - Typing indicator via socket events; link preview basic.
  - Composer: text input, emoji, send button; disable when blocked.
  - Actions: block/report in header and long-press on message.
  - Read/delivery icons on bubbles; timestamp.
- State & caching:
  - Use SWR/React Query or custom hooks; reconcile real-time updates with REST pagination.

## Permissions & Rules
- Only matched/accepted users can start conversations.
- If blocked: conversation read-only; new sends prevented by guard + UI.
- Soft delete local copy; server retains per retention policy.
- Optional daily send limit for free users; premium unlimited.

## Configuration
- API: `CORS_ORIGIN`, `PORT`, `WEB_URL`, `RATE_LIMIT_MESSAGES_PER_HOUR`.
- Web: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_WS_URL`.
- DB: use existing `DB_HOST`, `DB_*` or `DATABASE_URL`.

## Testing
- Unit: services for conversation/message lifecycle, guard logic, counters.
- E2E: REST endpoints with Nest TestingModule and Supertest.
- Socket integration: Gateway connect, send/receive, typing, receipts.
- Manual: full checklist (online/offline, block/report, rate limits).

## Rollout
- Internal dev accounts; shadow logs for moderation.
- Soft launch in limited geography; monitor abuse metrics and latency.
- Iterate thresholds; gradual wider rollout.

## Deliverables (MVP)
- TypeORM migrations and entities for Conversations/Blocks/Reports and Message updates.
- NestJS services, controllers, and a WebSocket gateway for real-time chat.
- Next.js inbox & chat UI with typing indicator, unread counts, and basic receipts.
- Basic moderation hooks, rate limits, and telemetry events.
- Documentation of env/config and testing procedures.