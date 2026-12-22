---
name: a4-print-design
description: A4 print layout and black-and-white (B&W) photocopier-safe design rules for primary school worksheets, lesson plans, and printable HTML/PDF modules. Use whenever designing, auditing, or exporting A4 pages, printable tables, or CSS `@media print` stylesheets.
---

# A4 Print & School Worksheet Design (B&W-Safe)

Practical rules for creating primary school A4 worksheets and documents that stay crisp both in color and on black-and-white school photocopiers (`-webkit-print-color-adjust: exact`).

## 1. Paper, Margins & Page Breaks
- **Standard page box:** `@page { size: A4 portrait; margin: 14mm 12mm 14mm 18mm; }` (wider `18mm` left margin for binder hole-punching).
- **Zero awkward mid-element splits:** apply `break-inside: avoid !important; page-break-inside: avoid !important;` to cards, `blockquote`, `<svg>`, tables (`table`, `tr`), `.word-bank-row`, `.calc-work-box`, and answer line blocks (add `break-before: avoid !important;` to `.answer-ruling` so answer lines never sit orphaned at the top of the next page).
- **Prevent orphaned headings:** `h1, h2, h3 { break-after: avoid !important; page-break-after: avoid !important; }` and `orphans: 3; widows: 3;` on paragraphs.
- **Separate teacher key:** start answer keys, rubrics, and teacher notes on a new page with `break-before: page;`.

## 2. Black-and-White (B&W) Survival Rule
- Never rely solely on pale pastel backgrounds (`#f0fdfa`, `#fff7ed`) without a visible border — light fills vanish on B&W photocopiers.
- Use **crisp dark slate or deep teal borders** (`1.5px solid #475569` or `#0f766e`) on callout boxes, word pills, digit cards, and headers.
- **Zebra tables:** alternate rows with `tbody tr:nth-child(even) td { background-color: #f8fafc; }` and give `th` a strong bottom rule (`border-bottom: 2px solid #0f766e`; inside `@media print`, reinforce with `#e2e8f0` + `#0f172a`).

## 3. Low Cognitive Load & Neuro-Inclusion
- **Clean student header:** title + one short goal sentence + score box (`___ / X pts`). Curriculum codes, citations, and administrative notes belong strictly on the teacher page.
- **Replace dense walls of blank lines with visual primitives:**
  - Word-bank pills (`.word-pill`);
  - Ordering slots `[ ] < [ ] < [ ]`;
  - Individual digit cards `[7] [0] [4]`;
  - Arrow-linked sequence boxes with a `Rule: [ ]` box;
  - Graduated number lines using the locale-appropriate decimal separator (e.g., `,` in European Portuguese);
  - Cooperative pair checklists with `☐ Yes  ☐ No`.

## 4. Offline Web App Print Hygiene
- In web apps or interactive boards with a dark projector theme, always include `@media print` with `background: #ffffff !important; color: #0f172a !important;`, hide chrome/toolbars (`.topbar`, `.no-print`, `.btn`), and strip heavy box shadows.
- For reference standalone A4 B&W HTML templates, see [ChainPainPT/Layout-Fichas examples](https://github.com/ChainPainPT/Layout-Fichas/tree/main/examples).
