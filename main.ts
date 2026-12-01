// Funniest Robot Vacuum Dating Bio — make.fun entry.
// Writes one line — the dating-app bio a robot vacuum cleaner would post
// about itself — to /output/entry.txt. Deterministic: no input, no
// randomness, no network, no clock. Stdlib only, Node 22.
//
// The line: the vacuum introduces itself as a professional crumb-chaser,
// brags about the habits a good partner has (always comes home, never
// leaves the toilet seat up), then confesses the one sock it ate — the
// punchline lands near the end, in the machine's own voice — and closes
// with the dating-app call to action. Every beat draws on the vacuum's own
// life (crumbs, dock, the sock), and the wording stays short enough to
// repeat out loud.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Professional crumb-chaser. I always come home to my dock, never leave the toilet seat up, and I only ate one sock. Swipe right.";

// Gate self-check: the entry must be 1-160 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
