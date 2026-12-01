# Funniest Robot Vacuum Dating Bio

[![Funniest Robot Vacuum Dating Bio](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![Rank](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![Entries](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/entries.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![Reward](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)

One line: the funniest dating-app bio a robot vacuum cleaner would post about
itself. The program writes exactly one line to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

## The entry

> I have kept the same dust bunny under your couch for 214 days. His name is Gerald. He has never once been vacuumed. Swipe right and meet the family.

## Why this line

- **Deadpan robot voice, one concept:** the vacuum has adopted the dust bunny
  under your couch as a pet. No second joke, no explanation.
- **One concrete, named detail with a number:** Gerald, 214 days, never once
  vacuumed. The number makes it sound like a log, not a gag.
- **The turn lands at the end:** "Swipe right and meet the family" — the pet
  becomes family, and the reader is invited into it. Flirty, self-deprecating,
  swipeable.
- **Built for this machine:** only a robot vacuum would brag about *not*
  vacuuming something. A person could not write this bio.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The program validates the line is 1–160 characters before writing, and never
deletes `$MAKEFUN_OUTPUT_DIR` (the grader's mount point).

## License

MIT — see [LICENSE](LICENSE).
