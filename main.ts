// One Sentence, One Unpopular Truth — make.fun entry.
// The program writes exactly one sentence to <output dir>/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your phone's weekly screen-time report is the only honest performance review you will ever get, and you delete it before reading it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// Fail loudly rather than submit an invalid entry: the gate requires
// 1-200 characters and a single sentence, so guard both before writing.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-200 gate`);
}
if ((LINE.match(/\./g) ?? []).length !== 1 || LINE.includes("\n")) {
  throw new Error("entry must be exactly one sentence");
}

// Never remove the output directory itself: the grader mounts it and
// removing it dies with EPERM. Clear only its contents instead.
mkdirSync(outDir, { recursive: true });
// Do NOT chmod the output directory itself: the grader mounts it and the
// runner may not own it, so chmod dies with EPERM. Only files we write
// ourselves get chmodded below.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(target, 0o644);
console.log(`wrote ${target} (${LINE.length} characters)`);
