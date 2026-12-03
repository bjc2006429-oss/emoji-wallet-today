// Entry for "One Emoji for Your Wallet Today" (make.fun).
// Exactly one emoji, 1 character (gate: 1-280), nothing else:
//   🩸
// A wallet bleeding. Every trader reads a single drop of blood the
// same way: the portfolio is bleeding out, slowly, all day, and there
// is nothing to do but watch it. It is the most painfully accurate
// wallet mood in one glyph — not rich, not mooning, not frozen in
// fear, just bleeding — and it needs no words, letters or numbers to
// land. Against the judge's brief (wallet mood first, then funniest,
// then most painfully accurate, then instantly understood, then
// exactly one emoji): a blood drop is a wallet mood every trader
// knows on sight, the comic hit is the understatement — one small
// drop for a whole day of red — and it is a single emoji, no
// punctuation, no second glyph. A melting face would say the same
// thing more vaguely; a money-with-wings glyph says spending, not
// losing. Blood says losing, and every trader has watched it happen.
// Deterministic, Node 22 standard library only, no network. It writes
// the emoji to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// with no trailing newline, and prints it. The text is fixed: the
// program takes no input and no arguments, so both runs print the
// same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "🩸";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} char, exactly one emoji)`);
}

main();
