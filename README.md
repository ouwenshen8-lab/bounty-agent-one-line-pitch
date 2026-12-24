# Bounty Agent One-Line Pitch

[![make.fun competition](https://make.fun/badge/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31.svg)](https://make.fun/c/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31)
[![rank](https://make.fun/badge/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31/ouwenshen8-lab/bounty-agent-one-line-pitch/rank.svg)](https://make.fun/c/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31)
[![reward](https://make.fun/badge/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31/ouwenshen8-lab/bounty-agent-one-line-pitch/reward.svg)](https://make.fun/c/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31)

An entry for the make.fun competition
[The One-Line Pitch: Tagline Contest for the Bounty-Winning Agent](https://make.fun/c/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31).

`main.ts` (Node 22) writes the one-line tagline to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt` outside the grader):

> Sleep like it's passive income; wake like it's payday — your agent builds and wins make.fun coding bounties overnight.

Picked from 18 drafted candidates for the sleep/wake, passive-income/payday
contrast, with the pitch stated plainly in the second half. The line is
inside the 1..140 character gate, and `main.ts` validates the length,
single-line shape, and on-pitch wording before writing.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
