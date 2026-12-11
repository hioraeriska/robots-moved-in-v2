// Schedule: blind rounds 2026-12-11T05:56:36Z, 2026-12-12T02:53:12Z, final 2026-12-12T23:49:48Z.
// The Robots Moved In: One-Line Joke Contest (v2)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line =
  "I asked the printer for one page; it printed my resignation, signed it, and wished me luck.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
void here;
