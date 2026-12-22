# Canonical Marketing Context Template (`docs/MARKETING_CONTEXT.md`)

> Copy this template to `docs/MARKETING_CONTEXT.md` in your product repository (ensure `docs/` is never deployed publicly). Fill in verified product facts only.

---

## 1. Product Identity & Web vs. App Boundary
- **Product / Author:** `[Product Name · Author / Studio]`
- **Core promise (1 clear sentence):** `[What it solves, for whom, and the key differentiator]`
- **Hybrid model (full transparency):**
  - **Free Web Portal (`[domain]`):** `[what stays 100% free for public schools and families]`
  - **Android App (Google Play · One-Time Purchase):** `[what justifies paying once: full-screen without browser/YouTube, Google Family Link, 100% offline from second 1, local sibling profiles without cloud accounts, funding new free activities]`
- **Hard technical constraints:** `[offline bundle size, target Android stack — e.g., Capacitor + Google Play Billing Library v7/v8]`

---

## 2. Strict Audience Separation (Rule 0)

> **Operational rule:** every campaign, video, page, or email targets **only one** adult audience below. Never mix teacher acronyms into parent-facing copy.

### Audience A — Parents / Guardians *(Android App Buyer)*
- **Primary pain:** `[e.g., ad-heavy kids apps, expensive monthly subscriptions, wrong regional language, lack of safe offline activities]`
- **Core promise:** `[e.g., calm screen time with zero ads or countdown stress, works in airplane mode on trips/restaurants, pay once forever]`
- **Immediate proof:** `[e.g., N free activities playable in 60 seconds with no account + local sibling profiles on one tablet + restore on the adult's Google account]`
- **#1 objection & honest answer:** `[e.g., "If the website is free, why buy the app?" → direct answer on browser-free comfort, instant offline mode, and supporting ongoing development]`
- **Allowed vocabulary:** everyday parent language (grades/ages, Math, Reading, Science, no ads, no account, works offline).
- **Strictly forbidden terms:** `UDL`, `Zero-PII`, `SKU`, `paywall`, `funnel`, `CAC`, `LTV`, and internal curriculum codes.

### Audience B — Teachers / Schools *(Organic Recommender & Free Web User)*
- **Primary pain:** `[e.g., lack of rigorous local-curriculum tools, student login barriers, limited prep time]`
- **Core promise:** `[e.g., 100% free web portal for classroom projectors and school PCs, curriculum-aligned, zero setup or student accounts]`
- **Classroom tools & school-to-home bridge:** `[e.g., teacher mode flag, B&W A4 printable worksheets, privacy-safe home practice code]`
- **#1 objection & honest answer:** `[e.g., "Will it go paywalled or require student accounts?" → guarantee of free classroom web access and zero personal data collection]`

### Audience C — Children *(In-App Interface Only)*
- **Voice:** calm, encouraging, short sentences, consistent tap/touch verb.
- **Forbidden:** any commercial copy, unguarded purchase buttons, guilt-tripping mascots, or direct store review prompts.

---

## 3. Catalog Split (Android App)
- **Complete free activities in the App (`[N]`):** `[list exact titles, target ages, and rationale]`
- **Unlocked via One-Time Purchase (`[N]` + extras):** `[list exact titles + family convenience features]`

---

## 4. Pricing, SKUs & Editorial Integrity
- **Primary SKU (`[sku_id]`):** `[Retail EUR]` · Estimated EU net (`(Retail / 1.23) × 0.85`): `[Net EUR]`
- **Launch Offer (30 days · *One-Time Product Offer*):** `[Retail EUR]` · Estimated EU net: `[Net EUR]`
- **Phase 2 — Optional Bundle (`[bundle_sku]`):** `[Retail EUR]` · **Mandatory rule:** enable only if shipping a genuinely new, original editorial product (never resell worksheets already free on the website).
- **Regional pricing:** `[base EU tier vs. higher-purchasing-power / diaspora tiers]`

---

## 5. Retention, Privacy & Compliance
- **Google Play Families Policy:** randomized cognitive Parental Gate required before purchases, external links, share actions, or store review prompts; zero uncertified ad or tracking SDKs.
- **Push notifications:** **zero promotional push notifications** in the Android app (protects *Teacher Approved*).
- **Passive in-app retention:** `[e.g., offline date-seeded daily/weekly challenges + school-to-home code bridge]`
- **Active off-app retention:** strictly via adult opt-in email on `[domain]`, with a clear printable freebie and 1-click unsubscribe.
