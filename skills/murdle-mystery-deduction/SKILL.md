---
name: murdle-mystery-deduction
description: Design deductive mystery worksheets, 3x3 or 4x4 boolean logic grids, vault ciphers, and cooperative classroom investigations for ages 6-10. Use when creating printable A4 B&W logic puzzles, elimination matrices, or multi-clue classroom deduction mysteries.
---

# Deductive Mysteries & Logic Grids (Primary School · Ages 6–10)

Protocol for designing printable deductive investigation worksheets that combine inferential reading, systematic boolean grid elimination (`✘` Impossible / `✔` Confirmed), and mathematical unique-solution verification.

## 1. Pedagogical Principles & Tone (Ages 6–10)
- **Cozy mysteries only (zero violence):** every case revolves around missing or swapped everyday objects in school or community settings (e.g., the Golden Library Book, the lab compass, the tournament whistle, the school fair cake).
- **Dual cognitive target:** pair inferential reading (explicit + implicit premises) with multi-step logical deduction on a boolean matrix.
- **Originality required:** abstract mechanics (logic grids, mazes, ciphers) are free to reuse; all character names, settings, dialogue, and clues must be **100% original** (never copy trademarked characters or third-party scripts).

## 2. Three-Stage Playful Architecture
Mix or sequence up to three complementary mechanics on a single A4 worksheet:

### Stage 1 — Visual Trail or Spatial Grid (Optional)
- Short path, map, or classroom/school floor plan with coordinates (`A1–D4`) where students gather 2–3 visual clues feeding directly into Stage 2.

### Stage 2 — Deductive Logic Matrix (`3×3` or `4×4`)
Calibrate grid size and clue complexity to the target grade before writing clues:

| Grade (Ages) | Grid Size | Clues | Max Negative (`neq`) | Max Indirect / Cross-Curricular | Lying Suspect (`xor`) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Grade 1** (6–7) | `3×3` (2 categories) | 3–4 | 1 | 0–1 (visual/direct) | No |
| **Grade 2** (7–8) | `3×3` (3 categories) | 4 | 2 | 1 | No |
| **Grade 3** (8–9) | `3×3` or `4×4` | 4–5 | 2–3 | 1–2 | Optional (explicit rule) |
| **Grade 4** (9–10) | `4×4` (3 categories) | 5–6 | 3 | 2 | Optional (`xor`, explicit rule) |

- **Balanced clue mix:**
  - Direct exclusion (*"Inês was neither in the library nor in the courtyard"*);
  - Indirect link (*"Whoever visited the science lab left the blue magnifying glass behind"*);
  - Cross-curricular clue (math, language, or geography: e.g., perimeter, multiples, word class, cardinal directions);
  - Decisive clue that closes the proof chain without ambiguity.

### Stage 3 — Vault Cipher / Mini-Cryptography (Bonus)
- Simple anagram, vowel number code (`1=a, 2=e, 3=i, 4=o, 5=u`), classroom Caesar cipher (`+1` or `+2`), or a `5×5` Polybius coordinate grid to unlock the final vault code.

## 3. Mandatory Mathematical Verification (Deductive Fair-Play)
1. **Verify with the bundled solver before writing flavor text:** run [`scripts/validate.mjs`](./scripts/validate.mjs) (zero-dependency Node.js) with JSON via CLI argument or stdin. The puzzle is only valid when it returns `solutionCount: 1` (exit code `0`).
   - Supported clue types: `eq`, `neq`, `and`, `or`, `xor`, `not`, `atMostOne`.
   - `0` solutions = accidental contradiction; `≥ 2` solutions = ambiguous puzzle (tighten clues).

   ```bash
   node skills/murdle-mystery-deduction/scripts/validate.mjs '{"categories":{"person":["Ana","Bruno","Clara"],"place":["Library","Lab","Yard"],"item":["Book","Lens","Whistle"]},"clues":[{"type":"eq","a":["person","Ana"],"b":["place","Library"]},{"type":"neq","a":["person","Bruno"],"b":["item","Lens"]},{"type":"eq","a":["place","Lab"],"b":["item","Lens"]},{"type":"neq","a":["person","Clara"],"b":["place","Yard"]},{"type":"eq","a":["person","Bruno"],"b":["item","Whistle"]}]}'
   ```

2. **Reverse construction:** start from the unique solution, write the step-by-step proof chain (*Step 1 → Step 2 → Conclusion*), and only then draft the story clues.
3. **Zero unfair red herrings:** if an advanced case includes a false statement, state the rule explicitly (*"Exactly one suspect is lying"*) and model it with `xor`.

## 4. Cooperative Classroom Roles (Groups of 4)
Assign rotating team roles during group investigations:
1. **Clue Reader:** reads each clue aloud clearly and underlines key facts.
2. **Grid Master:** records `✘` and `✔` marks on the matrix and cross-checks with the team.
3. **Math & Cipher Specialist:** solves numerical clues and decodes the final vault lock.
4. **Spokesperson:** presents the final deduction step by step (*"We know that…, therefore…"*).

## 5. A4 B&W Integration & Reference Example
- Pair with the `a4-print-design` skill to guarantee a clean single-page A4 portrait layout (B&W photocopier-safe, crisp thin strokes, no dark gray fills) plus a separate teacher answer page containing the proof chain.
- See [exemplo-04-grelha-logica-codigos.html](https://github.com/ChainPainPT/Layout-Fichas/blob/main/examples/exemplo-04-grelha-logica-codigos.html) in `ChainPainPT/Layout-Fichas` as a reference B&W-safe standalone HTML logic grid.
