#!/usr/bin/env node
/**
 * Deterministic logic-grid puzzle validator (zero dependencies).
 *
 * Input JSON (CLI arg #1 or stdin):
 * {
 *   "categories": {
 *     "person": ["Ana", "Bruno", "Clara"],
 *     "place":  ["Library", "Lab", "Yard"],
 *     "item":   ["Book", "Lens", "Whistle"]
 *   },
 *   "clues": [
 *     { "type": "eq",  "a": ["person", "Ana"],   "b": ["place", "Library"] },
 *     { "type": "neq", "a": ["person", "Bruno"], "b": ["item", "Lens"] },
 *     { "type": "xor", "clues": [ { "type": "eq", ... }, { "type": "eq", ... } ] }
 *   ]
 * }
 *
 * Supported clue types: "eq", "neq", "and", "or", "xor", "not", "atMostOne".
 * Exit code 0 if exactly 1 valid solution exists, 1 otherwise.
 */

import fs from "node:fs";

function readInput() {
  const arg = process.argv[2];
  if (arg && arg !== "-") {
    if (fs.existsSync(arg) && fs.statSync(arg).isFile()) {
      return fs.readFileSync(arg, "utf8");
    }
    return arg;
  }
  return fs.readFileSync(0, "utf8");
}

function permutations(arr) {
  if (arr.length <= 1) return [arr.slice()];
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    const rest = arr.slice(0, i).concat(arr.slice(i + 1));
    for (const p of permutations(rest)) {
      result.push([arr[i], ...p]);
    }
  }
  return result;
}

function evalClue(clue, rows, anchorKey) {
  switch (clue.type) {
    case "eq": {
      const [c1, v1] = clue.a;
      const [c2, v2] = clue.b;
      return rows.some((r) => r[c1] === v1 && r[c2] === v2);
    }
    case "neq": {
      const [c1, v1] = clue.a;
      const [c2, v2] = clue.b;
      return !rows.some((r) => r[c1] === v1 && r[c2] === v2);
    }
    case "not":
      return !evalClue(clue.clue, rows, anchorKey);
    case "and":
      return clue.clues.every((c) => evalClue(c, rows, anchorKey));
    case "or":
      return clue.clues.some((c) => evalClue(c, rows, anchorKey));
    case "xor": {
      const trueCount = clue.clues.filter((c) => evalClue(c, rows, anchorKey)).length;
      return trueCount === 1;
    }
    case "atMostOne": {
      const trueCount = clue.clues.filter((c) => evalClue(c, rows, anchorKey)).length;
      return trueCount <= 1;
    }
    default:
      throw new Error(`Unsupported clue type: "${clue.type}"`);
  }
}

function validate(puzzle) {
  const { categories, clues } = puzzle || {};
  if (!categories || typeof categories !== "object") {
    throw new Error("Input JSON must contain a 'categories' object.");
  }
  if (!Array.isArray(clues)) {
    throw new Error("Input JSON must contain a 'clues' array.");
  }

  const keys = Object.keys(categories);
  if (keys.length < 2) {
    throw new Error("At least 2 categories are required.");
  }

  const size = categories[keys[0]].length;
  for (const k of keys) {
    if (!Array.isArray(categories[k]) || categories[k].length !== size) {
      throw new Error(`Category "${k}" must have the same length (${size}).`);
    }
  }

  const anchorKey = keys[0];
  const anchorValues = categories[anchorKey];
  const otherKeys = keys.slice(1);
  const permsByKey = otherKeys.map((k) => permutations(categories[k]));

  const solutions = [];
  const chosen = new Array(otherKeys.length);

  function search(depth) {
    if (depth === otherKeys.length) {
      const rows = anchorValues.map((val, idx) => {
        const row = { [anchorKey]: val };
        for (let d = 0; d < otherKeys.length; d++) {
          row[otherKeys[d]] = chosen[d][idx];
        }
        return row;
      });
      if (clues.every((c) => evalClue(c, rows, anchorKey))) {
        solutions.push(rows);
      }
      return;
    }
    for (const perm of permsByKey[depth]) {
      chosen[depth] = perm;
      search(depth + 1);
    }
  }

  search(0);
  return solutions;
}

try {
  const raw = readInput();
  const puzzle = JSON.parse(raw);
  const solutions = validate(puzzle);

  if (solutions.length === 1) {
    console.log(JSON.stringify({ valid: true, solutionCount: 1, solution: solutions[0] }, null, 2));
    process.exit(0);
  }

  console.log(
    JSON.stringify(
      {
        valid: false,
        solutionCount: solutions.length,
        reason:
          solutions.length === 0
            ? "Contradiction: no assignment satisfies all clues."
            : "Ambiguous: multiple assignments satisfy all clues. Add or tighten a clue.",
      },
      null,
      2
    )
  );
  process.exit(1);
} catch (err) {
  console.error(JSON.stringify({ valid: false, error: err.message }));
  process.exit(2);
}
