// The Router's Alibi — writes one line in the voice of a WiFi router excusing
// a dropped connection to /output/entry.txt. The gate accepts UTF-8 text of
// 1 to 140 characters on one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alibi: the router dropped the call in self-defence at the
// "any questions?" slide. Revised: the closing "I chose us" gives the router
// a breakup-artist personality on top of the panic, still inside 140 chars.
const ALIBI =
  "I dropped the call the second your slides hit 'any questions?' — I've seen what happens to people after that slide, and I chose us.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ALIBI, "utf8");
console.log(`wrote ${ALIBI.length} chars`);
