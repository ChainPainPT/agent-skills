# Google Play ASO, Families Policy & Billing (PBL 7+)

Operational reference for publishing, optimizing, and protecting educational apps aimed at primary-school children (ages 6–10) on the Google Play Store.

---

## 1. Exact Google Play Metadata Limits (Verify Character Counts Before Delivery)

| Google Play Console Field | Hard Limit | Writing Rule |
| :--- | :---: | :--- |
| **App name (Title)** | `≤ 30` chars | Brand + clear category (e.g., `[App Name]: Primary Math`). |
| **Short description** | `≤ 80` chars | Core promise + parental peace of mind (zero teacher acronyms). |
| **Full description** | `≤ 4000` chars | Scannable blocks: opening promise for parents, subject/activity list, "No Ads · No Account · Offline" section, honest Web vs. App transparency, and one-time purchase model. |
| **What's new** | `≤ 500` chars | Plain parent-friendly language covering improvements or new activities. |

### Keyword Clusters (Adapt to Target Locale)
- **Curriculum core:** primary school learning games, multiplication tables, fractions, reading & phonics, mental math, clock & telling time, money & change, geography & science for kids.
- **Parental intent:** ad-free kids games, offline educational games, calm kids apps, no subscription kids app, one-time purchase learning app.

### 5-Screenshot Conversion Sequence
Use real in-app UI captures (never misleading mockups), short high-contrast captions readable at thumbnail size, and zero deceptive badges:
1. **Global promise + calm assurance:** bright catalog/hub + "Calm Learning Games · 0 Ads · 100% Offline".
2. **Math & everyday skills:** fractions, times tables, money, or clock — no stressful countdown timers.
3. **Reading, Science & Discovery:** age-appropriate literacy, hands-on science, or geography activities.
4. **Pricing transparency:** "Try Free Activities · Unlock Everything Once (No Subscriptions)".
5. **On-the-go comfort:** airplane/travel mode + printable companion activities for families.

---

## 2. Mandatory Compliance: Families Policy & Teacher Approved

Any app appealing to children ages 6–10 falls under Google Play's **Families Policy**. Non-compliance causes immediate rejection or account suspension:

1. **Mandatory Parental Gate:**
   - Must guard **every** purchase flow, external link (website, privacy policy, social links), share button, and store rating prompt (*In-App Review*).
   - Present a randomized adult cognitive challenge and clearly state why ("Parents & Guardians Area").
   - **Valid formats:** two-digit subtraction written out in words (*"Type in digits: eighty-four minus nineteen"*) or multiplication outside basic tables (`14 × 6`, `17 × 4`).
   - **Forbidden:** trivial single-digit math, simple taps, or fixed gestures ("swipe right").
2. **Payments exclusively via Google Play Billing:**
   - Every digital unlock inside the Android app must use **Google Play Billing Library v7/v8+**.
   - **Forbidden:** linking children or in-app purchase screens to external checkouts (Stripe, PayPal, web stores).
3. **SDK Audit & Clean Data Safety:**
   - Never bundle ad SDKs, attribution trackers, or remote paywall SDKs not certified for children (avoid Meta SDK, generic ad networks, Google Advertising ID / GAID).
   - Target *Data Safety* declaration: **"This app doesn't collect or share user data"** (zero intrusive startup permissions).
4. **Zero promotional push notifications:**
   - The Android app sends **no** promotional push notifications or sales nudges (penalized in **Teacher Approved** reviews).
5. **Anti-manipulation:**
   - Zero fake urgency timers, zero sad/guilt-tripping mascots, and zero mid-level paywall interruptions.
6. **Transparency on Family Library vs. In-App Purchases (IAP):**
   - **Google Play Family Library does not share in-app purchases (IAP)** across separate Google accounts — it only shares upfront paid apps.
   - Never promise "Family Library" for IAP unlocks. State accurately what works: **the purchase stays tied to the adult's Google account** (usable across all devices signed into that account via "Restore Purchase"), **local profiles** let siblings share the same tablet without mixing progress, and the app remains compatible with **Google Family Link**.

---

## 3. Google Play Billing Technical Trap: The 72-Hour Rule (Offline-First Apps)

- Google Play requires explicit purchase acknowledgment (`acknowledgePurchase()`) for all non-consumable IAPs within **72 hours** (**5 minutes** for *License Testers*). If acknowledgment fails, Google **automatically refunds** the purchase and revokes access.
- **Required pattern for offline-first apps (e.g., Capacitor + PBL 7/8):**
  1. Check `navigator.onLine` before initiating checkout (if offline, show a calm notice that an internet connection is needed to complete the purchase).
  2. Persist the `purchaseToken` in a local pending-acknowledgment queue in case connectivity drops right after payment.
  3. On every online app launch, call `queryPurchasesAsync()` to restore entitlements, acknowledge pending tokens (`acknowledgePurchase()`), and refresh the local unlock cache.
  4. When running a promotional price (*One-Time Product Offer*), pass the `offerToken` returned by `OneTimePurchaseOfferDetails` (PBL 7+).

---

## 4. Native A/B Testing (Store Listing Experiments)

Always use Google Play Console's native experiments (zero third-party SDKs):
- Test **one variable at a time** (e.g., Screenshot #1 Curriculum Focus vs. Offline/Ad-Free Focus; app icon; short description).
- Wait for statistical significance (at least 7–14 days and sufficient traffic) before applying the winner.
- Primary metric: **Store Listing Visitor → Install conversion rate** paired with **D1/D7 retention** (avoid clickbait lifts that trigger immediate uninstalls).
