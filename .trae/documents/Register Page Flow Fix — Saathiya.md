## Uddeysh
- Colors jaisa hai waisa hi rakhen. Sirf flow/UX sahi karna hai.
- Aapke 4 screenshots ke hisaab se exact fields, validations, aur transitions add karne hain.

## Step 1: Register (Screenshot 1)
- Header: “Welcome! Your journey…” + “mandatory *”.
- Fields (required):
  - Your Email (type: email)
  - Mobile No. (country code dropdown – default `+91` + numeric input; info icon tooltip)
  - Create New Password (type: password; eye toggle; hint: “Use 8+ letters & numbers”)
  - Create profile for (dropdown: Self, Son, Daughter, Brother, Sister, Relative, Friend)
  - Gender (segmented toggle: Male, Female)
- CTA: “Register me” (disabled until sab valid). Terms text footer.
- On submit: `/auth/signup` call → `{token,user}` store → Step 2.
- Local persistence: sab fields `localStorage` me save/restore.

## Step 2: Profile Details (Screenshot 2)
- Tabs top: Profile Details (active) | Career Details | Lifestyle & Family; “mandatory *”.
- Fields:
  - Groom’s/Bride’s Name (gender ke hisaab se label), helper line, “Show to All” toggle.
  - Date of Birth: Day (1–31), Month (Jan–Dec), Year (1970–2006) → age compute.
  - Mother tongue (dropdown): Hindi, English, Marathi, Gujarati, Bengali, Punjabi, Tamil, Telugu, Kannada, Malayalam, Odia, Assamese, Urdu, Other.
  - Religion (dropdown): Hindu, Muslim, Christian, Sikh, Jain, Buddhist, Parsi, Jewish, No Religion, Other.
  - Caste (text/dropdown support). Checkbox “Caste no bar” → caste optional/disabled.
  - Are you manglik? (segmented: Manglik / Non‑manglik).
  - Horoscope match necessary? (segmented: Must / Not necessary).
  - Marital status (dropdown): Never Married, Divorced, Widowed, Awaiting Divorce.
  - Height (dropdown full list 4'5" → 6'3").
- CTA: “Continue” (disabled until valid) → Step 3.
- Inline errors har field ke niche; auto‑scroll pehli invalid par.

## Step 3: Career Details (Screenshot 3)
- Top copy: “Great! You are about to complete your Jeevansathi profile.” + “mandatory *”.
- Fields (required):
  - Country (dropdown – default India).
  - State (dropdown – cascading by country; India ke liye aapka states JSON use hoga).
  - City living in (dropdown – cascading by state; aapke city lists).
  - Highest Degree (dropdown): High School, Diploma, Graduate (BA/BCOM/BSc), Post Graduate (MA/MCOM/MSc), MBA, Engineering (BE/BTech), Medicine (MBBS/MD), Doctorate (PhD), Professional Degree (CA/CS/CFA), Other.
  - Employed In (dropdown): Private, Government, Self‑employed, Business, Defense, NGO.
  - Annual Income (dropdown): < 2 Lakh, 2–4, 4–7, 7–10, 10–15, 15–20, 20–30, 30–50, 50 Lakh – 1 Cr, 1 Cr+.
  - Express Yourself (textarea; 50–1000 chars). Hindi toggle “हिंदी में लिखें” → `lang="hi"` + Hindi placeholder; “Need help writing?” link.
- CTA: “Complete Registration” (disabled until valid) → Step 4.

## Step 4: Lifestyle & Family (Screenshot 4)
- Fields:
  - Family type (dropdown: Joint, Nuclear).
  - Father’s Occupation (dropdown: Service, Business/Entrepreneur, Retired, Passed Away).
  - Mother’s Occupation (dropdown: Homemaker, Service, Business, Retired, Passed Away).
  - Brother (dropdown: 0–5+ + married counts).
  - Sister (dropdown: 0–5+ + married counts).
  - Family living in (text/dropdown – city/state with “Not from India” option).
  - Native City (text/dropdown).
  - Contact address (text).
  - About My Family (textarea; guided placeholder).
- CTA: “Add to my profile” primary; secondary “I will add this later”.
- Validations: required jo screenshot me starred; otherwise optional.

## Common UX Improvements
- Stepper header (1/4, 2/4, 3/4, 4/4) with labels.
- Inline error messages; Next/Continue disabled until valid.
- Auto‑save indicator (“Saved”) jab localStorage snapshot update ho.
- Accessibility: labels bound to inputs, focus ring, keyboard‑friendly segmented controls.

## Technical Notes
- Implementation file: `apps/web/pages/signup.tsx` (existing wizard extend). Components for CountryCode, Password eye, Segmented toggles, ShowToAll, Hindi toggle.
- Data source: aapke `apps/web/data/locations` ke states/cities; existing education/income lists.
- No color/theme change; existing CSS utilities use.

## Deliverables
- 4 steps exact UI + validations + cascades; smooth navigation & persistence.

## Please Confirm
- Agar yeh flow theek hai, main turant Step 1 se implement karna start karunga, phir Step 2–4 sequentially.