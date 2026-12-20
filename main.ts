// All Three Declined — the alarm clock texts after the fifth snooze.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The clock has escalated through every authority available —
// blanket, meeting, future self — and all three declined to cover.
const entry =
  'Fifth snooze. I have notified your blanket, your meeting, and ' +
  'your future self; all three have declined to cover for you.';

// Draft notes: after five snoozes the clock stops pleading and
// starts filing notifications, which is the shift that makes the
// line funny. Blanket, meeting and future self cover comfort,
// obligation and conscience, so there is nobody left to appeal to.
// Brief cap: under 140 characters, gate at 139.
const cap = 139;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
