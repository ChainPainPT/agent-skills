# Agent Skills (A4 Print · PT-PT · Primary Curriculum · Deductive Puzzles · Ethical EdTech)

Focused, lightweight skills following the [Agent Skills](https://agentskills.io) standard (`skills/<name>/SKILL.md`), compatible with Antigravity, Claude Code, Cursor, Codex, and Gemini CLI.

## Install

Install all skills in one command:

```bash
npx skills add ChainPainPT/agent-skills
```

Or install individual skills:

```bash
npx skills add ChainPainPT/agent-skills --skill a4-print-design
npx skills add ChainPainPT/agent-skills --skill humanizer-pt
npx skills add ChainPainPT/agent-skills --skill murdle-mystery-deduction
npx skills add ChainPainPT/agent-skills --skill edtech-growth-aso
npx skills add ChainPainPT/agent-skills --skill curriculum-pt-1ciclo
```

## Included Skills

| Skill | Language | What it does |
|---|---|---|
| [`a4-print-design`](./skills/a4-print-design/SKILL.md) | EN | A4 print layout rules (`210×297 mm`, `18 mm` binder margin), black-and-white photocopier survival, low cognitive load visual primitives, and `@media print` hygiene. |
| [`humanizer-pt`](./skills/humanizer-pt/SKILL.md) | PT-PT | Removes AI writing tics in European Portuguese (`pt-PT`, AO90), enforces strict `pt-PT` vs. `pt-BR` vocabulary, translates teacher jargon for families, and bundles [`scripts/lint-pt.mjs`](./skills/humanizer-pt/scripts/lint-pt.mjs). |
| [`murdle-mystery-deduction`](./skills/murdle-mystery-deduction/SKILL.md) | EN | Designs printable `3×3` and `4×4` deductive mystery worksheets, playful vault ciphers, cooperative classroom roles, and unique-solution mathematical verification via [`scripts/validate.mjs`](./skills/murdle-mystery-deduction/scripts/validate.mjs). |
| [`edtech-growth-aso`](./skills/edtech-growth-aso/SKILL.md) | EN | Ethical EdTech growth & Google Play ASO (Families Policy, Teacher Approved, Parental Gate, 72h billing rule, EU VAT + 15% one-time pricing, and Zero-PII/GDPR `< 13` retention) with progressive disclosure in [`references/`](./skills/edtech-growth-aso/references/). |
| [`curriculum-pt-1ciclo`](./skills/curriculum-pt-1ciclo/SKILL.md) | PT-PT | Aligns worksheets, exercises, games, and logic-puzzle clues with Portugal's official Primary School curriculum (*Aprendizagens Essenciais*, DGE, Grades 1–4 / ages 6–10). |

## Companion Templates

Looking for standalone B&W-safe A4 HTML/SVG worksheet templates and examples? Check out [ChainPainPT/Layout-Fichas](https://github.com/ChainPainPT/Layout-Fichas).

## License

[MIT](./LICENSE)
