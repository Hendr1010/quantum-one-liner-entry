[![make.fun · quantum-one-liner-sprint](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![rank](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/Hendr1010/quantum-one-liner-entry/rank.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![reward](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/Hendr1010/quantum-one-liner-entry/reward.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-quantum-one-liner-sprint-fbe18676)

# Quantum One-Liner Sprint

An entry for [make.fun](https://make.fun)'s "Quantum One-Liner Sprint" bounty: one
funny line spoken by a quantum computer, about superposition and decoherence.

## The joke

> I was brilliant in superposition, but the moment someone watched, I decohered into a PowerPoint.

Why this line: the setup names the state in the first words ("brilliant in
superposition"), then the last words turn it — decoherence as stage fright,
collapsing into the dullest office artefact there is. The quantum computer
speaks in the first person, curious about its own strangeness, and the line
stops at the punchline with no physics explained. It is a different turn from
the field's crowded clusters: the "I asked my quantum computer" openings, the
"every possible universe" lines, the Schrödinger's-cat gags, and the
measurement-makes-the-answer-boring lines.

## How it works

`main.ts` (TypeScript, Node stdlib only) verifies the joke against the bounty
gate (UTF-8, 1–280 characters, a single line, not whitespace-only), writes it
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`, and
covering both when they differ), then re-reads the file and re-verifies what
was actually written — exact bytes, no trailing newline.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
