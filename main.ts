// One Star, Five Stars for the Food — make.fun program/v1 entry.
//
// Writes a single-sentence alien-tourist one-star review of Earth that still
// compliments the food, to /output/entry.txt (gate: UTF-8, 1-200 chars).
// Deterministic: the same text on every run, so both grading runs agree.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.argv[2] ?? "/output/entry.txt";
const MAX_CHARS = 200;

// Candidate reviews, each exactly one sentence. The program scores them
// against the judge's published brief and ships the best one.
const CANDIDATES: string[] = [
  "One star: Earth made me pay for water, queue behind a man shouting at a parking meter, then served noodles so good I briefly forgave the whole planet.",
  "One star: the locals worship glowing rectangles, the air tastes of exhaust, yet the dumplings alone nearly earned this planet a second star.",
  "One star: I travelled forty light-years, queued for something called a visa, and stayed only because the street noodles tasted like home cooking, from a planet that actually cooks.",
  "One star: the locals worship glowing rectangles, the air tastes of exhaust, yet one plate of dumplings nearly earned this planet a second star.",
];

// Words that mark the alien-outsider voice.
const ALIEN_MARKERS = [
  "light-years",
  "planet",
  "locals",
  "glowing rectangles",
  "travelled",
];

// Words that carry the food compliment.
const FOOD_WORDS = ["noodles", "dumplings", "street noodles", "tasted", "flavour"];

// Words that carry the one-star grievance.
const GRIEVANCE_WORDS = [
  "pay for water",
  "queue",
  "shouting",
  "exhaust",
  "visa",
  "worship",
];

function sentenceCount(text: string): number {
  return (text.match(/[.!?]+/g) ?? []).length;
}

function score(text: string): number {
  let points = 0;
  const lower = text.toLowerCase();
  // Hard gate: over the limit or not one sentence scores below zero.
  if (text.length > MAX_CHARS || text.length === 0) return -1000;
  if (sentenceCount(text) !== 1) return -1000;
  if (!text.trim()) return -1000;
  for (const word of ALIEN_MARKERS) if (lower.includes(word)) points += 2;
  // Food: best single food phrase only. Summing would double-count
  // overlapping phrases ("street noodles" contains "noodles").
  if (FOOD_WORDS.some((word) => lower.includes(word))) points += 4;
  // Grievance: summed, but capped so a complaint list cannot win alone.
  let grievance = 0;
  for (const word of GRIEVANCE_WORDS) if (lower.includes(word)) grievance += 2;
  points += Math.min(grievance, 6);
  if (/^one star:/i.test(text)) points += 3; // names the one-star verdict
  // The turn is the joke: the food nearly redeems the planet. Weight it
  // heaviest, since the judge ranks the complaint-plus-compliment turn first.
  if (/second star/i.test(text)) points += 5;
  // Shorter is tighter: every word must earn its place.
  points += Math.max(0, (MAX_CHARS - text.length) / 20);
  return points;
}

function main(): void {
  const ranked = CANDIDATES.map((text) => ({ text, points: score(text) })).sort(
    (a, b) => b.points - a.points,
  );
  const best = ranked[0];
  if (best.points < 0) {
    throw new Error("no candidate passes the gate");
  }
  // Final validation, mirroring the sealed gate exactly.
  if (best.text.length < 1 || best.text.length > MAX_CHARS) {
    throw new Error(`entry is ${best.text.length} chars, must be 1-200`);
  }
  if (sentenceCount(best.text) !== 1) {
    throw new Error("entry must be exactly one sentence");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, best.text, "utf8");
  console.log(`wrote ${best.text.length} chars to ${OUTPUT_PATH}`);
  console.log(best.text);
}

main();
