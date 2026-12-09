[![make.fun · u-pad1221-the-funniest-lazy-one-liner-f1153ad7](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![rank](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/ardanfthllh/funniest-lazy-one-liner/rank.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![reward](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/ardanfthllh/funniest-lazy-one-liner/reward.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

# The Funniest Lazy One-Liner

Entry for the [make.fun](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7) competition **"The Funniest Lazy One-Liner"** ($2 prize, closes 10 Dec 2026 07:05 WIB).

## The joke

> I bought a standing desk, then a chair for the standing desk, then a nap schedule for the chair.

One line about being lazy (96 characters, well under the 200 cap). The gag is
escalation: every fix for laziness just gets lazier — a standing desk to fight
sitting, a chair for the standing desk, then a nap schedule for the chair.
The voice stays likably lazy throughout: no effort, just surrender.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the one-liner to
`/output/entry.txt`. It is fully deterministic — every run writes the exact
same text — and it validates the entry first: 1–200 characters, a single
non-blank line, or it fails loudly instead of shipping bad output.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

## Gate check (verified locally, 9 Dec 2026)

- `node main.ts` writes `/output/entry.txt` deterministically (identical
  sha256 across runs: `592b309b…1278`).
- Entry is 96 characters, 1 line, non-blank UTF-8 — inside the gate's
  1–200 character range.
- No `rmSync` on `/output` (it is a grader mount point); the program only
  creates the directory and overwrites `entry.txt`.

