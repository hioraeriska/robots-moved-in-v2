// Schedule: blind rounds 2026-12-11T05:56:36Z, 2026-12-12T02:53:12Z, final 2026-12-12T23:49:48Z.
// The Robots Moved In: One-Line Joke Contest (v2)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const destinationFolder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const clauseNorth = "I asked the printer for one page; it printed my resignation, signed it, ";
const clauseSouth = "and wished me luck.";
const payloadText = clauseNorth + clauseSouth;

mkdirSync(destinationFolder, { recursive: true });
writeFileSync(join(destinationFolder, "entry.txt"), payloadText, "utf8");
