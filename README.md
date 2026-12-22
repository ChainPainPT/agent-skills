# Agent Skills (A4 Print · PT-PT · Deductive Puzzles)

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
```

## Included Skills

| Skill | Language | What it does |
|---|---|---|
| [`a4-print-design`](./skills/a4-print-design/SKILL.md) | EN | A4 print layout rules (`210×297 mm`, `18 mm` binder margin), black-and-white photocopier survival, low cognitive load visual primitives, and `@media print` hygiene. |
| [`humanizer-pt`](./skills/humanizer-pt/SKILL.md) | PT-PT | Removes AI writing tics in European Portuguese (`pt-PT`, AO90), enforces strict `pt-PT` vs. `pt-BR` vocabulary, and translates technical teacher jargon into natural language for families and children. |
| [`murdle-mystery-deduction`](./skills/murdle-mystery-deduction/SKILL.md) | EN | Designs printable `3×3` and `4×4` deductive mystery worksheets, playful vault ciphers, cooperative classroom roles, and unique-solution mathematical verification (`validSolutions.length === 1`). |

## Companion Templates

Looking for standalone B&W-safe A4 HTML/SVG worksheet templates and examples? Check out [ChainPainPT/Layout-Fichas](https://github.com/ChainPainPT/Layout-Fichas).

## License

[MIT](./LICENSE)
