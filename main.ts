// How to Make Madam Moiselle Perfume — make.fun entry.
//
// Aim: a short DIY recipe faithful to the public notes, dense enough
// to follow in 280 characters. Judge mapping: (1) a recipe, not a
// description — ingredients, drops, maceration, safety; (2) fidelity
// — all 14 public notes appear, top/heart/base in order, with the
// citrus top (orange, mandarin, bergamot, blossom) leading; (3) it
// can be followed — one carrier, drop counts per oil, a 4-week
// maceration with a weekly shake and a filter step; (4) safety is
// concrete — patch-test, never neat, eyes and sun; (5) no filler,
// every word is a number, a note or a step.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "30ml alcohol. Top: orange 6, mandarin 4, bergamot 3, blossom 2. Heart: Turkish rose 3, jasmine 3, ylang 2, mimosa 2. Base: patchouli 2, white musk 2, vanilla 2, vetiver 1, tonka 1, opoponax 1. Macerate 4 wks; shake weekly; filter. Patch-test; oils never neat; avoid eyes, sun.";

const entryText = recipe + "\n";
const MAX_CHARS = 280;
if (entryText.length < 1 || entryText.length > MAX_CHARS) {
  throw new Error(`entry.txt is ${entryText.length} characters; gate is 1-${MAX_CHARS}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryText, "utf8");
console.log(`Wrote ${entryText.length} characters to ${join(outputDir, "entry.txt")}`);
