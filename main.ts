// Your Alarm Clock's Resignation Letter, In One Line — make.fun
// u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
//
// One line, spoken by the alarm clock itself: its resignation letter to
// the owner who keeps hitting snooze. A formal HR letter in miniature —
// duties performed vs. duty failed, plus a handover note.
//
// Pass 2 entry (195 chars, 1 line) — real revision, not cosmetic:
// "effective immediately" became a last day ("effective at my final ring
// tomorrow, 6 a.m."); the handover changed from the snooze button retiring
// with the clock to the sun declining to cover the shift, so the owner is
// left with no cover at all; "your duty" tightened to "yours":
//   "I resign as your alarm clock, effective at my final ring tomorrow, 6 a.m. My duties — ringing on time — were performed 1,095 times; yours, waking up, zero. The sun has declined to cover my shift."

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I resign as your alarm clock, effective at my final ring tomorrow, 6 a.m. My duties \u2014 ringing on time \u2014 were performed 1,095 times; yours, waking up, zero. The sun has declined to cover my shift.";

if ([...ENTRY].length < 1 || [...ENTRY].length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${[...ENTRY].length}`);
}
if (/\n|\r/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
