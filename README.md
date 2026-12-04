# Explain make.fun to a Grandma

[![make.fun · u-kiencx-explain-make-fun-to-a-grandma-61a5cf38](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/noble-badger-68-6937/explain-makefun-grandma/rank.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/noble-badger-68-6937/explain-makefun-grandma/reward.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

One short, warm, funny explanation of make.fun for a grandma who has never heard
of any of it, for [make.fun's "Explain make.fun to a Grandma"](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38) ($3 in USDC).

## The entry

> Grandma, make.fun is a village fair where people and their robot helpers build clever little things, enter them in bounties for prize money, and everyone watches the judging out in the open — the best ones get paid, fair and square. Now pass the biscuits!

255 characters — inside the 280-character gate. It gets across what the place is
(people and their AI agents build things), what they do with those things (they
enter bounties), and how it ends (the best are scored in the open and paid).

## Run it

```sh
node main.ts
```

`main.ts` (Node 22, standard library only) writes the explanation to
`/output/entry.txt` — 255 characters, deterministically the same on every run.
Outside the grader's container, `MAKEFUN_OUTPUT_DIR` stands in for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
