## Reference Summary
- Navbar: left logo, center/left nav link (Browse Profiles), right actions (Login, Register Free).
- Hero: full-bleed background image with left copy block — “Find Your Forever” (gold highlight on ‘Forever’), subline, three stats (10M+ / 2.5M+ / 24/7), two CTAs (Start Your Journey, Browse Profiles).
- Quest Card: right-side rounded ‘glass’ panel titled “Begin Your Quest” with filters — Looking For (select), Age range (two inputs with “to”), Religion (select), Location (select), primary red “Explore Matches” button + search icon, privacy note.
- Feature Strip: “Why Saathiya?” heading + four feature cards (Verified Profiles, Smart Matching, Secure, 10M+ Users).
- “Join Our Community” section heading.

## Assets Needed
- Logo SVG/PNG, hero background image, feature icons.
- Exact text content (headlines/subheads/labels) if any variance from screenshots.
- If assets aren’t available, I’ll use high-fidelity placeholders and later swap.

## Design Tokens
- Colors: extract hex from screenshots (primary red button, gold accent, cream panel, text colors, subtle background tints).
- Typography: Serif display for headings (e.g., Playfair Display/Libre Baskerville), Sans for body (e.g., Inter). Font weights to match screenshot.
- Spacing/radius/shadows: replicate rounded card, soft shadow, section rhythm, input sizes.

## Implementation Plan
1) Create tokens in `globals.css` (colors, radii, shadows, spacing, fonts) matching screenshots.
2) Build components: `Navbar`, `HeroLeftCopy`, `HeroStats`, `CTAs`, `QuestFormCard`, `FeatureGrid`, `SectionHeading`.
3) Compose `/pages/index.tsx` to mirror layout precisely (two-column hero with absolute hero bg and container grid).
4) Implement form controls (styled selects/inputs, age range) and primary button states.
5) Add responsive rules so layout collapses to stacked: hero copy above quest card; features to 2x2 then 1x.
6) Validate pixel parity by overlay comparison and adjust paddings/fonts until very close.

## File Mapping
- `apps/web/styles/globals.css`: tokens + component classes for exact look.
- `apps/web/components/*`: new components for each section.
- `apps/web/pages/index.tsx`: rebuild to match exact hero + quest layout.

## Deliverables
- Pixel-close home page (desktop + mobile) matching your screenshots.
- Reusable tokens/components for future pages.

## Success Criteria
- Typography, colors, spacings, radii, and shadows visually match.
- CTAs and form controls look/feel identical to reference.
- Responsive behavior maintains visual fidelity.

If you approve, I’ll implement the exact UI now using your screenshots as the blueprint, extracting colors and styling to match precisely. I’ll use placeholders for logo/background/icons until assets are provided, then swap them in.