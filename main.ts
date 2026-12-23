// Late Again: The One-Line Excuse Contest
// My angle: skip the traffic and the alarm clock entirely. The freshest
// culprit in a modern hallway is the little robot vacuum, so I gave it
// labour rights and let it hold my shoes hostage until its demands were
// heard. One line, sayable out loud, and nobody else's morning went
// quite like this one.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — my Roomba unionized this morning and wouldn't release my shoes until I heard its demands.";

// Testing notes, in my own words: I run this twice into two fresh output
// folders and compare the bytes, because a one-liner that changes between
// runs would be a worse excuse than the one in the file. I also check the
// character count stays under the 160 cap and that the program refuses to
// write anywhere when MAKEFUN_OUTPUT_DIR is missing, so it can never
// scribble into the repository by accident.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, excuse + "\n", "utf8");
chmodSync(outFile, 0o644);
