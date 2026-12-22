# EU Pricing (VAT + 15% Tier), Ethical Paywall & One-Time Purchase

Financial and behavioral reference for monetizing one-time purchase educational apps on Google Play in the European Union.

---

## 1. Real Net Revenue Math in the EU (Example: 23% VAT + 15% Google Play Fee)

In the EU, Google acts as *Merchant of Record*: it deducts local customer VAT first (e.g., 23% in Portugal) and then applies its service fee to the net pre-VAT amount.

- **Mandatory step before the first sale:** manually enroll in Google Play Console's **15% Service Fee Tier** (for the first $1M USD/year). Without enrollment, Google charges **30%** (dropping net payout from `69.1%` to `56.9%` at 23% VAT).
- **Net payout formula (23% VAT, 15% tier):**
  $$\text{Net Payout} = \frac{\text{Retail Price}}{1.23} \times 0.85 \approx 69.11\% \text{ of Retail Price}$$

| Store Price (EUR) | Pre-VAT Base (`÷ 1.23`) | VAT (23%) | Google Fee (15%) | **Net Received** | Strategic Read |
| :---: | :---: | :---: | :---: | :---: | :--- |
| `€4.99` | `€4.06` | `€0.93` | `€0.61` | **`€3.45`** | Fits a partial pack only; undervalues a full multi-year catalog. |
| **`€6.99`** | `€5.68` | `€1.31` | `€0.85` | **`€4.83`** | **Launch offer (30 days)** or seasonal promos via *One-Time Product Offer*. |
| `€7.99` | `€6.50` | `€1.49` | `€0.97` | **`€5.52`** | Mid-point option for elasticity testing below `€9.99`. |
| **`€9.99`** | `€8.12` | `€1.87` | `€1.22` | **`€6.90`** | **Sweet spot in Southern EU:** single-digit price (`< €10`), anchored below one printed workbook (`€9–€13`). |
| **`€12.99`** | `€10.56` | `€2.43` | `€1.58` | **`€8.98`** | **Phase 2 Editorial Bundle** (only with a genuinely new editorial companion product). |
| `€14.99` | `€12.19` | `€2.80` | `€1.83` | **`€10.36`** | High ceiling on Android in lower-ARPU EU markets; test in higher-purchasing-power regions first. |

*Informational tax note (confirm with a local accountant):* Google Ireland Ltd issues monthly B2B VAT-exempt service fee invoices subject to EU reverse-charge or local small-business VAT rules.

---

## 2. Price Psychology & Phased Rollout

- **The `€10` psychological barrier on Android:** `€9.99` (single digit) converts substantially better than `€12.99–€14.99` among families, especially when a free web version exists.
- **Honest 3-second value anchor:** a single printed primary-school workbook costs `€9–€13` for **1 subject and 1 grade**. One `€9.99` unlock covers **multiple grades**, core subjects, and **local sibling profiles** on the same tablet (plus all devices signed into the adult's Google account via "Restore Purchase").
- **Google Play factual rule:** never promise *Google Play Family Library* for in-app unlocks — *Family Library* applies only to upfront paid apps, not IAPs across separate Google accounts.
- **Regional pricing (Play Console):** tune prices by purchasing power (e.g., `€9.99` in Southern EU vs. `€11.99` / `CHF 12` / `$12.99` in higher-income or diaspora markets).
- **Lean Phase 1 launch:** start with **one single SKU** (`€9.99` base + optional 30-day `€6.99` launch offer via *Google Play One-Time Product Offer*) to avoid choice paralysis inside the Parental Gate.

---

## 3. Anatomy of an Ethical Paywall (Always Behind the Parental Gate)

1. **Calm trigger:** opens only when tapping a calmly badged locked activity or the "Parents Area" button. Never interrupts active play or locks a half-finished free level.
2. **Free-web transparency:** include an honest footer note explaining that the web portal stays free for schools and families, while the Android app provides a browser-free, 100% offline travel experience and funds new free content.
3. **Required purchase-screen elements:**
   - Clear lifetime promise ("Pay once · No subscriptions · No ads").
   - 4 short tangible value points (full catalog, instant offline mode, local sibling profiles on one tablet, restore across devices on the purchasing Google account).
   - 1 primary purchase button displaying the live localized price from Google Play (`ProductDetails`).
   - Clear **"Restore Purchase"** button (essential for trust and device upgrades).
4. **Absolute prohibitions:** zero fake countdown timers, zero crying/guilt-tripping mascots, zero manipulative dismiss labels ("No thanks, I don't want my child to learn").

---

## 4. Offer Ladder & Bundle Editorial Integrity Rule

### Editorial Integrity Rule (Inviolable)
- **Never sell inside a paid bundle something already offered for free on your website.**
- If the website already includes free printable A4 worksheets, a **Phase 2 Bundle (`€12.99`)** is only justified when it ships a **genuinely new, original editorial product** (e.g., an illustrated 60-page offline activity book with progressive challenges and parent answer notes).

### Ethical Ladder (Only When Backed by Data)
1. **Phase 1 (Core):** 1 primary SKU (`€9.99`, launch `€6.99`) — maximum clarity and trust.
2. **Phase 2 (Editorial Bundle — optional):** side-by-side choice inside the Parental Gate (`€9.99` Full App vs. `€12.99` Full App + New Printable Companion Book).
3. **Downsell (only if paywall conversion is `< 8%` after 30 days):** age-band pack (`€4.99` for lower or upper primary) with a fair upgrade SKU (`€5.49`) to complete the catalog without penalizing early buyers.
4. **B2B School Licensing (strictly off-app, web only):** school invoices/site licenses live exclusively on a dedicated web page for school administrators and teachers, never linked from inside the children's app.
