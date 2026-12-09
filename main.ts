import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// The Funniest Thing Your Phone Would Say ($2 winner-take-all, gate 1-200 chars): the funniest thing a phone would say if it could talk, in the phone's own voice. Shell copied from proven winners (3AM Fridge trapped witness + specific shameful act + short kicker; Roast Operator first-person voice): the phone is the exhausted witness — dropped 12 times, blamed the case that is supposed to protect it, dying at 2% while 6 texts from mother wait unread. Countable (12 drops, 2% battery, 6 texts); kicker 2 words ("Good luck."), no explaining. Premise checked in used-premises.md: no phone-dropping premise anywhere; differs from our 1% battery Famous Last Words (autocorrect "I love yogurt" to boss) — different mechanism, no drop, no case, no mother.
// Rebuilt 2026-12-09 09:20 run (post-opening session; competition opened Dec 9 09:00 CST): entry is 118 chars, 118 bytes, 3 sentences, no trailing newline.
const entry = "You dropped me 12 times today, then blamed the case. I have 2% battery and 6 unread texts from your mother. Good luck.";
// Gate guard: the competition accepts 1-200 chars; fail loudly instead of submitting a bad entry.
if ([...entry].length < 1 || [...entry].length > 200) throw new Error(`entry is ${[...entry].length} chars, outside the 1-200 gate`);
// Whitespace guard: a leading or trailing space would count toward the gate and read as sloppy.
if (entry !== entry.trim()) throw new Error("entry has leading or trailing whitespace");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
