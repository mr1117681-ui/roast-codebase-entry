import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, No Mercy: Roast Your Codebase.
// A single brutally honest roast of a messy side project: a 2am crash
// traced through a chain of "final" functions down to a 2019 TODO.
// The gate allows 1 to 180 characters; this line is one sentence.
const roast =
  "At 2am I traced a crash to doStuffFinal_v2_REAL, which calls " +
  "doStuffFinal_v2_REAL_old, which calls a TODO from 2019 that just " +
  "says 'fix later'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), roast, "utf8");
