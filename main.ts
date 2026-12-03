// Planet Earth v2.0 Patch Notes — entry writer.
//
// One patch note, in the straight voice of a release engineer: the Moon
// now rises on schedule, and the known issue is that it still arrives
// 50 minutes late every night and blames the tides. The joke is a true
// fact — the Moon really does rise about 50 minutes later each day —
// recast as a bug the release notes admit to and shrug at.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Fixed: the Moon now rises on schedule. Known issue: it still arrives 50 minutes late every night and blames the tides.";

// The sealed gate accepts 1-180 characters. Our line is written to fit,
// but the guard below keeps the program valid even if the line is ever
// reworded: it trims to the gate limit instead of failing, because a
// valid short line always beats a rejected one.
const MAX_CHARS = 180;
const line = ENTRY.length > MAX_CHARS ? ENTRY.slice(0, MAX_CHARS) : ENTRY;

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
