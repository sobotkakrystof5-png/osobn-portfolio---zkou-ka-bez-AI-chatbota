#!/usr/bin/env node
// Najde eyebrow: drobný verzálkový popisek s prostrkem nad nadpisem sekce.
// Spouštěj z kořene repa: node .claude/skills/bez-eyebrow/scripts/najdi.mjs
// Exit 0 = čisto, 1 = našel kandidáty (výpis posuď podle SKILL.md).
// Funkční štítek, který zůstat má, označ o řádek výš komentářem
// {/* ne-eyebrow: důvod */} a skript ho přeskočí.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOTS = (process.argv.slice(2).length ? process.argv.slice(2) : ["app", "components"]);
const ACCENT = /#c9a84c|#e3c878|#8aaee3|#b8ceef|text-accent|text-gold/i;
const HEADING = /<(motion\.)?h[1-3]\b|<Heading\b|<blockquote\b|<SectionHead\b/;
const MARKER = /ne-eyebrow/;

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (p.endsWith(".tsx")) out.push(p);
  }
  return out;
}

function trackingOk(line) {
  const m = [...line.matchAll(/tracking-\[(0?\.\d+)em\]/g)].map((x) => parseFloat(x[1]));
  return m.some((v) => v >= 0.12) || /tracking-(widest|wider)\b/.test(line);
}

const hits = [];
for (const root of ROOTS) {
  let files = [];
  try { files = walk(root); } catch { continue; }
  for (const file of files) {
    const lines = readFileSync(file, "utf8").split("\n");
    lines.forEach((line, i) => {
      const prev = lines[i - 1] ?? "";
      if (MARKER.test(line) || MARKER.test(prev)) return;
      const named = /\beyebrow\b/i.test(line) && !/^\s*(\/\/|\*|\{\/\*)/.test(line);
      const styled = /\buppercase\b/.test(line) && trackingOk(line) && ACCENT.test(line);
      if (!named && !styled) return;
      // Stylovaný popisek je eyebrow jen tehdy, když pod ním do 6 řádků začíná nadpis.
      if (!named) {
        const ahead = lines.slice(i + 1, i + 7).join("\n");
        if (!HEADING.test(ahead)) return;
      }
      hits.push(`${file}:${i + 1}: ${line.trim().slice(0, 140)}`);
    });
  }
}

if (hits.length) {
  console.log(`Kandidáti na eyebrow (${hits.length}):\n` + hits.join("\n"));
  process.exit(1);
}
console.log("Čisto: žádný popisek nad nadpisem.");
