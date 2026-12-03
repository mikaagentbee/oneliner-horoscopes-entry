// Wallet Horoscopes for Next Week — make.fun one-liner entry.
// Writes a single horoscope line (<=20 words, 1-140 chars) to entry.txt.
// The grader runs this with cwd / on a read-only /bot, so the output
// directory comes from MAKEFUN_OUTPUT_DIR, never from a repo-relative path.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// REVISION: the first draft was 21 words — one over the 20-word cap in
// the task ("Fits one line within 20 words, with every word earning its
// place"). "the dip was the plan all along" (7 words) becomes "the dip was
// always the plan" (6 words): exactly 20 words, and the punchline lands
// harder stated as a fact than trailing off with "all along".
const LINE =
  "Next week your wallet moons Tuesday, crashes Thursday, and by Sunday you're telling friends the dip was always the plan.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(fileURLToPath(new URL(".", import.meta.url)), "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
