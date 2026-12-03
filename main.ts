// Funniest Late Excuse: One Sentence, Judged — make.fun entry
// Writes one sentence to /output/entry.txt: the funniest excuse for
// walking into a meeting late. Angle: a goose has claimed the car as
// its nest and charges 3 honks per approach — an absurd, wildly
// improbable cause with a concrete incident and a specific number,
// twist at the end, blurted in one tight sentence. The goose is
// the whole escalation: 9 minutes late, 3 honks per approach.
// No traffic, no alarm, no oversleeping, no lift, no kettle.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "The meeting started 9 minutes ago and I am still in the car park because a goose has claimed my car as its nest and charges 3 honks per approach.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
