# Acquisition Scripts, Landing Page, Ethical Retention & A/B Tests

Practical reference for organic campaigns, product landing pages, and retention without tracking SDKs or intrusive notifications.

---

## 1. Short-Form Video Scripts (25–35 s · Reels / TikTok / Shorts)

> Always apply **Rule 0**: each video addresses **Parents** OR **Teachers**, never both in the same clip.

### Parent / Guardian Structure
- **0–3 s (Visual hook + real contrast):** open on an instantly recognizable frustration (noisy ads, recurring subscriptions, no Wi-Fi on a road trip, wrong regional accent) and cut straight to the calm app screen.
- **4–22 s (Concrete proof in 3 real shots):** show a real finger playing an activity; highlight **0 ads**, **0 accounts**, **works in airplane mode**, and the price anchor (**one-time purchase below a single printed workbook**).
- **23–30 s (Clean CTA):** invite parents to try the free activities on Google Play with no account required (and transparently note free web access).

### Teacher / School Structure
- **0–3 s (Classroom hook):** show the activity projected on a classroom whiteboard with students predicting before answering.
- **4–22 s (Practical proof):** show 1-click browser launch with zero student logins or PII, clear curriculum alignment, and 1-click B&W A4 worksheet printing.
- **23–30 s (Clean CTA):** invite teachers to bookmark the free web portal and share the privacy-safe home practice link/code with families.

---

## 2. Landing Page Architecture (`<domain>/app/`)

1. **Calm hero:** direct headline for parents + 3 factual pillars (Age-Appropriate · 100% Offline · One-Time Purchase, No Subscriptions) + primary Google Play CTA.
2. **Honest "Free Website vs. Android App" table:** answers the #1 objection upfront (distraction-free full screen without browser/YouTube, Google Family Link compatibility, instant offline bundle, local sibling profiles).
3. **Visual catalog map:** clearly separate free included activities from what unlocks with the one-time purchase.
4. **FAQ (5 real objections):** Does it work offline? Is it truly pay-once? Can siblings share a tablet / how does Family Library work? Does it collect data? How do I restore on a new device?
5. **Separate adult opt-in section ("Free Printable Parent Pack"):** minimal email form on the web to deliver a B&W A4 mini-booklet (built with `a4-print-design`), with explicit privacy notice and 1-click unsubscribe.

---

## 3. Non-Negotiable Retention & Win-Back Rules (Zero-PII + Teacher Approved)

### Inside the Android App
- **ZERO promotional push notifications or marketing reminders.** Promotional pushes in children's apps jeopardize *Teacher Approved* review and break a clean *Data Safety* promise.
- **Purely organic, offline retention:** rely on built-in local routines (date-seeded daily/weekly challenges, local achievement stamps, school-to-home code bridges, and "At the dinner table" offline conversation prompts).
- **Store rating (*In-App Review*):** trigger only behind the Parental Gate after clear delivered value (e.g., 5 completed sessions), at most once every 6 months.

### Outside the App (Adult Web Opt-In Only)
All active retention and win-back happens **exclusively via opt-in emails sent to parents or teachers** who requested a free printable resource on the website:

| Email | Timing | Goal | Core Content |
| :--- | :--- | :--- | :--- |
| **Email 1** | Immediate | Deliver value | Send the free printable A4 mini-booklet, explain the calm 10-minute routine, and link to the free web portal. |
| **Email 2** | Day 4 | School → Home bridge | Show offline travel/restaurant usage without browser distractions and invite parents to try the free Android activities. |
| **Email 3** | Day 10 | Transparency & One-Time Offer | Explain why there are no subscriptions, anchor against one printed workbook, and present the single lifetime unlock. |
| **Email 4** | Seasonal | Ethical win-back | Send only at natural school-year peaks (Back to School, Winter Holidays, Spring Review, Summer Break), noting any active Google Play promo offer. |

---

## 4. Ethical KPIs & First 3 Priority A/B Tests

Measure strictly via **Google Play Console** and **anonymous daily aggregated counters** (zero user identifiers):

| Funnel Stage | Primary KPI | Initial Benchmark (One-Time EdTech) |
| :--- | :--- | :---: |
| **Google Play Store** | *Store Visitor → Install* conversion | `28% – 40%` (qualified traffic) |
| **Activation** | First activity completed in Session 1 | `≥ 60%` |
| **Parental Interest** | Parental Gate opened within first 7 days | `18% – 30%` |
| **Conversion** | Installs → One-Time Purchase | `4% – 8%` |
| **Quality** | D7 / D30 Retention · Rating · Crash-free | `D7 ≥ 25%` · `D30 ≥ 12%` · `≥ 4.7 ★` · `≥ 99.5%` |

### 3 Priority A/B Tests (Run Sequentially)
1. **Google Play *Store Listing Experiment* (Screenshot #1):** Curriculum Focus (*Math, Reading & Science · Ages 6–10*) vs. Peace-of-Mind Focus (*100% Offline, Ad-Free, One-Time Purchase*).
2. **Price Elasticity (time-based cohort):** compare Revenue per 100 Installs (RPI) at `€7.99` vs. `€9.99` (and validate `€11.99` / `$12.99` in higher-income regions).
3. **Free-Tier Scope (only after 30 days):** confirm the free activity selection maximizes conversion while holding store rating `≥ 4.7 ★` (never trade star ratings for marginal short-term revenue).
