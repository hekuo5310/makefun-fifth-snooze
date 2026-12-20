// All Three Declined — entry for u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: blanket, meeting and future self all declining is the
// escalation. One line, written once. The length guard keeps the entry inside the
// gate cap; the output directory honours MAKEFUN_OUTPUT_DIR for local runs.
const entry = 'Fifth snooze. I have notified your blanket, your meeting, and your future self; all three have declined to cover for you.';
// Gate cap is 139 characters (under-140 brief).
const cap = 139;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
