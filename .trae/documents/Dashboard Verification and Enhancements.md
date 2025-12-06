## Change Summary
- Update the final signup redirect from `/` to `/dashboard` in `apps/web/pages/signup.tsx`.

## Implementation Steps
1. Modify redirect
- In the signup page’s finish handler, replace `router.replace("/")` with `router.replace("/dashboard")` when `step === 3`.
- File reference: `apps/web/pages/signup.tsx:438`.

2. Preserve auth context
- Keep existing token storage from signup step 0 (`localStorage` keys `saathiya_token`, `saathiya_user`) so the dashboard opens authenticated.

3. Quick verification
- Complete all 4 signup steps, click `Finish`, and confirm the app navigates to `/dashboard`.

## Optional (for consistency)
- Update login to use `router.replace("/dashboard")` instead of `window.location.href` for smoother navigation.

## Confirmation
- Confirm that I should proceed with the redirect change in `signup.tsx` and run a quick verification.