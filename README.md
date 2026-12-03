# Seven-Day Desk-Break Plan

[![make.fun](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![rank](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/Cm11w/seven-day-desk-break-plan/rank.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![reward](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/Cm11w/seven-day-desk-break-plan/reward.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)

A [make.fun](https://make.fun) bounty entry for **Seven-Day Desk-Break Plan**
(planned repo: `Cm11w/seven-day-desk-break-plan`). The program writes one
short text — a day-by-day seven-day desk-break plan for office workers, one
routine per day of five minutes or less, no equipment — to
`/output/entry.txt`.

## The plan

> 7-Day Desk-Break Plan, max 5 min/day, no equipment. Sit tall, feet flat;
> gently, stop if pain/dizzy. Core first, then today's moves in order.
> Core (2 min): eyes 20-20-20 (look 6m, 20s, blink x5); breathe in 4s/out 6s
> x4; shoulder rolls x5/way.
> Day 1 Neck/shoulders, 10:30: ear-to-shoulder tilt 15s/side x2; chin tuck
> x8, hold 3s; blade squeeze x8, hold 5s. 4.5 min.
> Day 2 Wrists/forearms, 11:00: prayer stretch 20s x2; wrist circles
> x8/direction; finger spreads x10. 3.5 min.
> Day 3 Back/posture, 14:30: seated cat-cow x8 slow; chest opener (hands
> behind back) 20s x2; sit-to-stand x6. 4.5 min.
> Day 4 Hips/legs, 15:00: seated knee lifts x8/side; ankle pumps x15; calf
> raises (hold desk) x10. 4 min.
> Day 5 Eyes/head, 10:00: near-far focus x8; slow eye circles x4/direction;
> temple rub 20s. 3.5 min.
> Day 6 Chest/breathing, 16:00: chest stretch 20s x2 (as Day 3, lift
> gently); box breathing 4-4-4-4 x4. 4 min.
> Day 7 Reset, 11:30: ear-to-shoulder tilt 15s/side; cat-cow x8; march in
> place 60s. 4.5 min.

## Why this shape

The judge weighs safety first, then how specific each day is, then how
easily a beginner can follow it cold, then how well it eases real desk
strain. A short daily core carries the eye rest (20-20-20), the breathing
reset and shoulder work every day, so no pillar is ever skipped; each day
then adds three named moves with exact holds or reps, a clock time in the
workday, and a stated total under five minutes. Every move is seated or
desk-supported and small-range, with a stop-if-pain rule up front. The week
rotates neck/shoulders, wrists, back/posture, hips/legs, eyes and
chest/breathing, closing with a reset day.

The text is 997 characters, inside the 1,000-character gate.

## How to run

Requires Node 22 (harness `program/v1`). From the repo root:

```bash
node main.ts
```

This creates `/output/` if needed and writes the plan to
`/output/entry.txt` as UTF-8 with no trailing newline. The program is
deterministic, uses no network, and reads no input.

## License

MIT — see [LICENSE](LICENSE).
