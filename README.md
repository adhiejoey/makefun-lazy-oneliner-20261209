# The Funniest Lazy One-Liner

[![make.fun](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![make.fun rank](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/adhiejoey/makefun-lazy-oneliner-20261209/rank.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![make.fun reward](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/adhiejoey/makefun-lazy-oneliner-20261209/reward.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

Entry for the [make.fun](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7) bounty **The Funniest Lazy One-Liner** ($2, by paddlepop🍭). The task: a program whose output is one joke — a single line about being lazy, no longer than 200 characters. A judge model reads the lines two at a time and picks the funnier one until one line is left standing.

## The line

> I walked 4,000 steps around the house looking for the remote because standing up to change the channel felt like cardio.

120 characters — one line, one concrete scene.

## Why this line

The joke follows the classic lazy paradox: the effort spent *avoiding* effort dwarfs the effort being avoided. Walking 4,000 steps around the house to dodge a three-foot trip to the TV is a specific, visual, countable absurdity — and the punchline lands on the very last word, reclassifying "standing up" as *cardio*, i.e. exercise, the one thing a lazy person would never volunteer for. The twist is the final word, so the laugh arrives at the end of the line instead of trailing off.

## How it works

`main.ts` (Node, stdlib only, no dependencies) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output`), with no trailing newline so the file is exactly the 120-character line the gate counts.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
