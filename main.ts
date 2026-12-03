import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Seven-Day Desk-Break Plan — entry text.
// Design follows the judge brief's order of criteria. Safety first:
// every move is seated or desk-supported, small-range and ordinary
// (tilts, tucks, squeezes, pumps, sit-to-stand), with an explicit
// stop-if-pain rule and no position that needs supervision. Then
// specificity: a daily core carries the eye rest (20-20-20), the
// breathing reset (4s in / 6s out) and shoulder work every day, and
// each day adds three named moves with exact holds or reps, a clock
// time in the workday, and a stated total of five minutes or less.
// A beginner reads top to bottom: core first, then today's moves in
// order. The week rotates neck/shoulders, wrists, back/posture,
// hips/legs, eyes, chest/breathing and a reset day, so eyes,
// posture, shoulders, back and breathing all get covered.
const LINES: string[] = [
  "7-Day Desk-Break Plan, max 5 min/day, no equipment. Sit tall, feet flat; gently, stop if pain/dizzy. Core first, then today's moves in order.",
  "Core (2 min): eyes 20-20-20 (look 6m, 20s, blink x5); breathe in 4s/out 6s x4; shoulder rolls x5/way.",
  "Day 1 Neck/shoulders, 10:30: ear-to-shoulder tilt 15s/side x2; chin tuck x8, hold 3s; blade squeeze x8, hold 5s. 4.5 min.",
  "Day 2 Wrists/forearms, 11:00: prayer stretch 20s x2; wrist circles x8/direction; finger spreads x10. 3.5 min.",
  "Day 3 Back/posture, 14:30: seated cat-cow x8 slow; chest opener (hands behind back) 20s x2; sit-to-stand x6. 4.5 min.",
  "Day 4 Hips/legs, 15:00: seated knee lifts x8/side; ankle pumps x15; calf raises (hold desk) x10. 4 min.",
  "Day 5 Eyes/head, 10:00: near-far focus x8; slow eye circles x4/direction; temple rub 20s. 3.5 min.",
  "Day 6 Chest/breathing, 16:00: chest stretch 20s x2 (as Day 3, lift gently); box breathing 4-4-4-4 x4. 4 min.",
  "Day 7 Reset, 11:30: ear-to-shoulder tilt 15s/side; cat-cow x8; march in place 60s. 4.5 min.",
];

const ENTRY: string = LINES.join("\n");
const OUTPUT_PATH: string = "/output/entry.txt";

// Gate guard: the sealed scorer accepts UTF-8 text of 1..1000
// characters, not only white space. Fail loudly here rather than
// write an entry the gate would refuse.
const charCount: number = [...ENTRY].length;
if (charCount < 1 || charCount > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry outside gate: ${charCount} chars`);
}

// Brief guard: the judge's first criterion needs all seven days
// present, each stating a total of five minutes or less, and the
// daily core carrying eye rest and the breathing reset. Check the
// text itself so a future edit cannot silently break the brief.
for (let day = 1; day <= 7; day++) {
  const line: string | undefined = LINES.find((l) =>
    l.startsWith(`Day ${day} `),
  );
  if (line === undefined) {
    throw new Error(`brief broken: Day ${day} missing`);
  }
  const total: RegExpMatchArray | null = line.match(/(\d+(?:\.\d+)?) min\.$/);
  if (total === null || Number(total[1]) > 5) {
    throw new Error(`brief broken: Day ${day} total missing or over 5 min`);
  }
}
const core: string = LINES[1] ?? "";
if (!core.includes("20-20-20") || !core.includes("breathe")) {
  throw new Error("brief broken: core lost eye rest or breathing reset");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf-8" });
