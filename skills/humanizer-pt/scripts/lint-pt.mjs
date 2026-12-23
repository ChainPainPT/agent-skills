#!/usr/bin/env node
/**
 * Deterministic European Portuguese (pt-PT, AO90) & AI-slop linter (zero dependencies).
 *
 * Usage:
 *   node skills/humanizer-pt/scripts/lint-pt.mjs path/to/file.md
 *   node skills/humanizer-pt/scripts/lint-pt.mjs path/to/ficha.html --audience=family
 *   echo "O aluno está fazendo a 3ª série no celular." | node skills/humanizer-pt/scripts/lint-pt.mjs -
 *
 * Exit codes:
 *   0 = Clean (no issues found)
 *   1 = Lint issues found
 *   2 = Usage or I/O error
 */

import fs from "node:fs";

const PT_BR_RULES = [
  { pattern: /\bplanejamento(s)?\b/gi, suggestion: "planeamento$1" },
  { pattern: /\bgerenciamento(s)?\b/gi, suggestion: "gestão" },
  { pattern: /\bequipe(s)?\b/gi, suggestion: "equipa$1" },
  { pattern: /\besporte(s)?\b/gi, suggestion: "desporto$1" },
  { pattern: /\bgol(s)?\b/gi, suggestion: "golo$1" },
  { pattern: /\bcamiseta(s)?\b/gi, suggestion: "t-shirt$1 / camisola$1" },
  { pattern: /\btênis\b/gi, suggestion: "sapatilhas (ou ténis, se for o desporto)" },
  { pattern: /\bônibus\b/gi, suggestion: "autocarro" },
  { pattern: /\btrem\b/gi, suggestion: "comboio" },
  { pattern: /\bmetrô\b/gi, suggestion: "metro" },
  { pattern: /\bfaixa de pedestres\b/gi, suggestion: "passadeira" },
  { pattern: /\bcelular(es)?\b/gi, suggestion: "telemóvel / telemóveis" },
  { pattern: /\btela(s)?\b/gi, suggestion: "ecrã$1 (se não se referir a tela de pintura)" },
  { pattern: /\bmouse(s)?\b/gi, suggestion: "rato$1" },
  { pattern: /\barquivo(s)?\b/gi, suggestion: "ficheiro$1 (se não se referir a arquivo histórico/físico)" },
  { pattern: /\bdeletar\b/gi, suggestion: "eliminar / apagar" },
  { pattern: /\bbanheiro(s)?\b/gi, suggestion: "casa$1 de banho" },
  { pattern: /\btérreo\b/gi, suggestion: "rés do chão" },
  { pattern: /\b(\d+)[.ªº]?\s*série\b/gi, suggestion: "$1.º ano" },
  { pattern: /\bgabarito(s)?\b/gi, suggestion: "soluções / chave de correção" },
  { pattern: /\bmarrom\b/gi, suggestion: "castanho" },
  { pattern: /\bgeladeira(s)?\b/gi, suggestion: "frigorífico$1" },
  { pattern: /\bxícara(s)?\b/gi, suggestion: "chávena$1" },
  { pattern: /\bsuco(s)?\b/gi, suggestion: "sumo$1" },
  { pattern: /\bbiscoito(s)?\b/gi, suggestion: "bolacha$1" },
  { pattern: /\bsacola(s)?\b/gi, suggestion: "saco$1" },
];

const EXTRA_RULES = [
  {
    id: "gerundismo",
    pattern: /\b(está|estão|estava|estavam|estamos|estou|anda|andam|fica|ficam|ficou)\s+([a-záéíóúâêôãõç]+ndo)\b/gi,
    format: () => "Preferir infinitivo preposicionado (ex.: 'está a fazer' em vez de 'está fazendo').",
  },
  {
    id: "ordinal-sem-ponto",
    pattern: /\b(\d+)([ºª])\s*(ano|ciclo|período|trimestre|lugar|passo|degrau)\b/gi,
    format: (m) => `Usar ponto abreviativo: '${m[1]}.${m[2]} ${m[3]}'.`,
  },
];

const FAMILY_AUDIENCE_RULES = [
  {
    id: "jargao-docente",
    pattern: /\b(DUA|PASEO|IAVE|ModA|Zero-PII|DL\s*54\/2018)\b/g,
    format: () => "Sigla/jargão docente em texto para famílias/alunos: traduzir para linguagem simples.",
  },
  {
    id: "ai-tic",
    pattern: /\b(mergulhar\s+(?:fundo|no\s+mundo)|jornada\s+transformadora|rica\s+tapeçaria|testemunho\s+vibrante|papel\s+(?:crucial|pivotal)|vale\s+ressaltar|em\s+suma,)\b/gi,
    format: () => "Tique de escrita artificial (IA): substituir por linguagem direta e concreta.",
  },
];

function parseArgs(argv) {
  let target = null;
  let audience = "general";
  for (const arg of argv.slice(2)) {
    if (arg.startsWith("--audience=")) {
      audience = arg.split("=")[1] || "general";
    } else if (!target) {
      target = arg;
    }
  }
  return { target, audience };
}

function readSource(target) {
  if (!target || target === "-") {
    return fs.readFileSync(0, "utf8");
  }
  if (!fs.existsSync(target)) {
    throw new Error(`File not found: ${target}`);
  }
  return fs.readFileSync(target, "utf8");
}

function stripHtmlTags(line) {
  return line.replace(/<[^>]*>/g, " ");
}

function lintText(text, audience) {
  const lines = text.split(/\r?\n/);
  const issues = [];

  lines.forEach((rawLine, index) => {
    const lineNum = index + 1;
    const cleanLine = stripHtmlTags(rawLine);

    for (const rule of PT_BR_RULES) {
      rule.pattern.lastIndex = 0;
      const singlePattern = new RegExp(rule.pattern.source, rule.pattern.flags.replace("g", ""));
      let match;
      while ((match = rule.pattern.exec(cleanLine)) !== null) {
        const suggested = match[0].replace(singlePattern, rule.suggestion);
        issues.push({
          line: lineNum,
          rule: "pt-br-vocabulary",
          found: match[0],
          suggestion: suggested,
          context: cleanLine.trim().slice(0, 90),
        });
      }
    }

    for (const rule of EXTRA_RULES) {
      rule.pattern.lastIndex = 0;
      let match;
      while ((match = rule.pattern.exec(cleanLine)) !== null) {
        issues.push({
          line: lineNum,
          rule: rule.id,
          found: match[0],
          suggestion: rule.format(match),
          context: cleanLine.trim().slice(0, 90),
        });
      }
    }

    if (audience === "family") {
      for (const rule of FAMILY_AUDIENCE_RULES) {
        rule.pattern.lastIndex = 0;
        let match;
        while ((match = rule.pattern.exec(cleanLine)) !== null) {
          issues.push({
            line: lineNum,
            rule: rule.id,
            found: match[0],
            suggestion: rule.format(match),
            context: cleanLine.trim().slice(0, 90),
          });
        }
      }
    }
  });

  return issues;
}

try {
  const { target, audience } = parseArgs(process.argv);
  const content = readSource(target);
  const issues = lintText(content, audience);

  if (issues.length === 0) {
    console.log(JSON.stringify({ valid: true, audience, issueCount: 0 }, null, 2));
    process.exit(0);
  }

  console.log(
    JSON.stringify(
      {
        valid: false,
        audience,
        issueCount: issues.length,
        issues,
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
