// Planet Earth v2.0 Patch Notes — entry writer.
//
// One patch note, in the straight voice of a release engineer: the Moon
// now rises on schedule, and the known issue is that it still arrives
// 50 minutes late every night and blames the tides. The joke works
// because the lateness is a real fact, not an invented bug: the Moon
// travels about 13 degrees east along its orbit each day, so Earth has
// to spin roughly 50 extra minutes before the Moon clears the horizon
// again — the "fix" can never land, because the delay is orbital
// mechanics, not a scheduling slip. Blaming the tides is the second
// layer: the tides are the Moon's own doing (its gravity pulls the
// oceans), so the note has the culprit filing a complaint against its
// own side effect.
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
