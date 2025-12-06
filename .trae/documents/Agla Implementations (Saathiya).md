## Turant (Registration Flow Sudhar)
- Photo Upload Step: `profileId` ke saath URL upload + visibility (`public/contacts_only`), basic preview aur delete.
- Verification Step: Doc-type select (Aadhaar/PAN/Passport), `/verification/request` trigger + status polling UI.
- Progress Save: Har step ka local save (auto-restore), refresh par progress na utre.
- Dropdown UX: States/cities par type‑ahead filter, bade lists ke liye keyboard‑friendly selection.

## Matching & Discovery
- Recommended For You: Compatibility badges (religion, location, education), carousel home par.
- Saved Search & Alerts: Filters save karo; naye matches par in‑app banner.
- Advanced Filters: Mother tongue, height range, income, education multi‑select.

## Profile & Privacy
- Profile Completion Meter: Checklist (photo, verification, education, family, lifestyle) + % progress.
- Photo Privacy Controls: `contacts_only` request unlock flow + audit trail.
- Interest/Shortlist Persistence: Backend arrays se state sync, counters, “My Shortlists” page.

## Messaging & Safety
- Interest Acceptance → Message Request: Lightweight thread create, rate‑limit, basic moderation (bad word list).
- Report/Block: Profile actions + feedback modal; blocked ko hide karna har list me.

## Data Quality
- Locations Store: Aap diye huye states/cities ko JSON files me canonical store; duplicates cleanup; aliases (e.g. “Along” → “Aalo (Along)”).
- Optional: Non‑India countries ke liye minimal curated lists.

## Engineering Tasks
- Login Wiring: `POST /auth/login` + token persistence; Nav me auth state reflect.
- Error Handling: API failures ke liye toast + retry; submit buttons me loading/disabled states.
- Accessibility: Form labels, focus ring, contrast check; keyboard navigation across wizard.
- Analytics (lightweight): Step completion events (local only), later server emit.

## Deliverables
- Signup wizard me Photo + Verification steps
- Persisted progress + type‑ahead dropdowns
- Recommendation carousel + saved search
- Interest/shortlist persistence + messaging request
- Report/block + profile completion meter

## Approval
- Agar yeh plan theek hai, main turant in items ko implement karna shuru karunga (Photo + Verification se start).