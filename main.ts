// The Funniest Lazy One-Liner — make.fun bounty
// u-pad1221-the-funniest-lazy-one-liner-f1153ad7
//
// Writes exactly one lazy one-liner (<= 200 chars) to entry.txt.
// Node stdlib only, no dependencies.
//
// v1 draft:
// "I walked 4,000 steps around the house looking for the remote so I
//  wouldn't have to stand up and change the channel."
// The setup is there (4,000 steps of effort to avoid standing up), but
// the ending just restates the premise instead of landing a punchline.
//
// v2 (REVISED — real revision, 9 Dec 2026):
// Cut the restated ending and land the joke on the last word: standing
// up to press a button is reclassified as exercise. Same scene, same
// specific number (4,000 steps), same irony — the effort spent dodging
// effort — but now the twist ("cardio") is the final word, so the laugh
// lands at the end instead of trailing off mid-sentence.
// Rejected alternatives: a robot-vacuum setup (overused trope, and the
// punchline needed a second clause); a "to-do list: do nothing" line
// (tight but too common — dozens of entries will play the same card).
// Final line:
// "I walked 4,000 steps around the house looking for the remote because
//  standing up to change the channel felt like cardio."

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I walked 4,000 steps around the house looking for the remote because standing up to change the channel felt like cardio.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
