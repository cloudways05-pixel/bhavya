## Goals

* Finish dashboard first (matching provided UI), then Activity, Search and Messenger tabs.

* Keep auth‑gated, fast, and resilient; reuse existing API and styles without new libraries.

## API Mapping

* Base URL: `process.env.NEXT_PUBLIC_API_URL` (fallback `http://localhost:4000`).

* Profiles: `GET /profiles` (seeded list) and optional `GET /recommendations` later.

* Interests: `GET /interests?profileId`, `POST /interests`, `POST /interests/respond`.

* Shortlists: `GET /shortlists?userId`, `POST /shortlists`.

* Search: `GET /search` with `age_min`, `age_max`, `location`, `religion`, `community`, `caste`.

* Messages: `GET /messages` (`threadId?`), `POST /messages` `{ senderId, receiverId, content }`; `threadId` = `[senderId,receiverId].sort().join("_")`.

## Auth & Identity

* Token: `localStorage.saathiya_token`.

* User: `localStorage.saathiya_user.id` → `userId`.

* Profile: use `localStorage.saathiya_profileId` if present; else `GET /profiles` and pick first `items[0].id` (demo fallback) and store.

* Add `Authorization: Bearer <token>` for protected calls.

## Dashboard (Phase 1)

* Replace hardcoded API in `apps/web/pages/dashboard.tsx:31` with env base URL; add token header where needed.

* Navbar auth‑aware: show avatar/name + `Logout` (clear token/user and redirect `/login`); hide `Login/Register` (edit at `apps/web/components/Navbar.tsx:10-13`).

* Left sidebar: greeting with name, links (Matches, Activity, Search, Messenger) wired to routes.

* Feed cards: use `DashboardFeedItem` with actions:

  * Interest: `POST /interests` `{ senderId: profileId, receiverId: card.id }`.

  * Super Interest: same, flag UI copy only.

  * Shortlist: `POST /shortlists` `{ userId, profileId: card.id }` → update sidebar shortlist count.

  * Chat: navigate to `/messages?to=<profileId>`.

* Loading skeletons and error banner with Retry; simple pagination (`Load more` increments by 6).

## Activity Tab (Phase 2)

* New page `apps/web/pages/activity.tsx` with five counters row:

  * Accepted = interests where `status==='accepted'` involving `profileId`.

  * Received = `status==='sent' && receiverId===profileId`.

  * Sent = `status==='sent' && senderId===profileId`.

  * Shortlisted = length of `GET /shortlists?userId` items.

  * Declined = `status==='declined'` involving `profileId`.

* Fetch interests + shortlist in parallel; show tips card + premium panel; skeletons while loading, error with Retry.

## Search Page (Phase 3)

* New route `apps/web/pages/search.tsx`.

* Filters UI: Age range (18–23 default), Height (UI only v1), Marital status chips, Religion chips, Location; build query string for supported params.

* Clicking “Show Me Profiles” hits `GET /search` and renders results using `ProfileCard`/`DashboardFeedItem`.

* Preserve filters in URL; loader, empty state, error banner.

## Messenger (Phase 4)

* New route `apps/web/pages/messages.tsx`.

* Tabs: Acceptances, Interests, Calls (UI only for tabs v1).

* Thread list: derive from `GET /messages` grouped by `threadId`.

* Chat view: when `?to=<profileId>` present, compute `threadId`, fetch `GET /messages?threadId`, post via `POST /messages` with `senderId=profileId`, `receiverId=<profileId>`.

* Empty state and loader; optimistic send.

## Files to Touch

* Update: `apps/web/pages/dashboard.tsx` (env URL, actions, pagination).

* Update: `apps/web/components/Navbar.tsx` (auth‑aware + logout).

* Add: `apps/web/pages/activity.tsx`.

* Add: `apps/web/pages/search.tsx`.

* Add: `apps/web/pages/messages.tsx`.

## Definition of Done

* Dashboard matches screenshot structure; actions (interest/shortlist/chat nav) work and use env base URL.

* Activity counters show live data; robust loading/error and fallback `profileId`.

* Search filters call `/search` and display results with empty/error states.

* Messenger lists conversations and allows basic chat send/list for selected contact.

## Order

1. Dashboard, 2) Activity, 3) Search, 4) Messenger — each verified manually via local dev.

