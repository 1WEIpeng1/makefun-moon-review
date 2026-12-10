// One Line: The Moon's Review of Earth
// Writes a single line, in the voice of the Moon reviewing Earth
// after four billion years, to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I pulled your tides for four billion years, and you repay me with a species that stares back, litters, and calls me romantic. Two stars.";

// Gate guard: one line, 1-140 chars, not only whitespace, no links.
const line = LINE.trim().replace(/\s+/g, " ");
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry length ${line.length} outside gate 1-140`);
}
if (/\r|\n/.test(line)) {
  throw new Error("entry must be a single line");
}
if (!/\S/.test(line)) {
  throw new Error("entry must not be only whitespace");
}
if (/https?:\/\//.test(line)) {
  throw new Error("entry must not contain a link");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
