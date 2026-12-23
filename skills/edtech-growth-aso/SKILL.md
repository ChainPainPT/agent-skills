---
name: edtech-growth-aso
description: >-
  Ethical growth strategy, Google Play ASO (Families Policy & Teacher Approved), one-time purchase monetization (EU VAT + 15% tier), Parental Gate design, and tracking-free retention for primary-school EdTech apps and Zero-PII/GDPR (<13) products. Use when writing Google Play store listings, modeling net EUR pricing, designing Parental Gates, scripting short videos/landing pages, or planning retention without tracking. Do not use for generic B2B SaaS, pixel/retargeting campaigns targeting minors, or child-facing UI copy without a Parental Gate.
---

# EdTech Growth & ASO (Zero-PII · Families Policy · One-Time Purchase)

> **Last verified:** `2026-12` — Google Play *Families Policy*, *Teacher Approved*, Billing Library v7/v8+ (72-hour `acknowledgePurchase()` rule), and EU VAT/15% service fee tier change periodically. Re-verify current Play Console rules before submitting.

Modular orchestrator for growing and monetizing children's educational products on Google Play and the web without violating Google Play's **Families Policy**, **Teacher Approved** guidelines, or **GDPR (`< 13`) / COPPA** privacy rules.

## Rule 0 — Mandatory Audience Gate (Before Writing a Single Line)
Every asset must declare **one single target audience**. If unspecified, ask before drafting:

1. **Parents / Guardians:** focus on calm screen time without ads or stressful timers, 100% offline reliability (trips, restaurants, grandparents' house), no-account privacy, and a single lifetime purchase. **Forbidden:** teacher/curriculum acronyms or marketing jargon (`UDL`, `Zero-PII`, `SKU`, `paywall`, `LTV`, `CAC`).
2. **Teachers / Schools:** focus on curriculum alignment (ages 6–10), free classroom use on projectors/interactive whiteboards and school PCs, zero student accounts or setup friction, printable B&W A4 worksheets, and a privacy-safe school-to-home bridge.
3. **Child Interface (In-App):** calm, direct voice, action-oriented prompts, zero commercial copy, zero prices, and zero store review prompts without a prior Parental Gate.

## 4-Stage Workflow (Progressive Disclosure & Skill Stacking)

### 1. Ingest Canonical Product Context
- Read `docs/MARKETING_CONTEXT.md` at the project root before producing any asset.
- If missing, create it first using [`references/product-context-template.md`](./references/product-context-template.md) and confirm facts with the user.

### 2. Load Only the Needed Reference Branch
Read **only** the reference file required for the active task (never preload all branches by default):
- **Google Play ASO, screenshots, Families Policy, Teacher Approved, Billing PBL 7+ (72-hour rule):** read [`references/google-play-aso-families.md`](./references/google-play-aso-families.md).
- **EU VAT + 15% Google Play net pricing, ethical one-time paywall, Parental Gate, and bundle editorial integrity:** read [`references/pricing-paywall-onetime.md`](./references/pricing-paywall-onetime.md).
- **25–35 s video scripts, `<domain>/app/` landing page, adult opt-in emails, ethical KPIs, and A/B tests:** read [`references/hooks-landing-retention.md`](./references/hooks-landing-retention.md).

### 3. Skill Stacking (Optional Composition)
Delegate specialized finishing steps instead of duplicating their rules:
- **`a4-print-design`:** design printable B&W A4 lead magnets (with `18 mm` binder margin and QR code).
- **`humanizer-pt`:** when authoring European Portuguese (`pt-PT`) copy, remove AI writing tics and enforce authentic Portugal vocabulary.

### 4. Binary Validation & Human-in-the-Loop Gate
Verify every checkbox before delivering and **wait for explicit human approval** before publishing store copy, changing prices, or spending budget:

- [ ] **Strict audience isolation:** zero bleed between parent-friendly copy and teacher jargon.
- [ ] **Google Play Families Policy compliance:** all digital unlocks use Google Play Billing behind a randomized adult cognitive **Parental Gate**; zero dark patterns, zero fake countdowns, and zero uncertified tracking/ad SDKs.
- [ ] **Zero promotional push notifications in the Android app:** protects the *Teacher Approved* badge; active retention lives strictly in adult opt-in emails on the web.
- [ ] **Bundle editorial integrity:** any paid bundle delivers genuinely new editorial content, never repackaging free worksheets already available on the website.
- [ ] **Google Play metadata limits verified:** Title `≤ 30` · Short description `≤ 80` · Full description `≤ 4000` · Release notes `≤ 500` characters.
- [ ] **Ethical measurement:** close each deliverable with **1 primary KPI** (Google Play Console or anonymous daily aggregates) and **1 concrete A/B test hypothesis**.
