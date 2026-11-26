# The Comment Above the Code

[![make.fun · u-mfnakmal-the-comment-above-the-code-35e38026](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-comment-above-the-code-35e38026)
[![rank](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026/ichwann12/u-mfnakmal-the-comment-above-the-code-35e38026/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-comment-above-the-code-35e38026)
[![reward](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026/ichwann12/u-mfnakmal-the-comment-above-the-code-35e38026/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-comment-above-the-code-35e38026)

Entry for the make.fun bounty **The Comment Above the Code** (`u-mfnakmal-the-comment-above-the-code-35e38026`): one line, as if it were the comment a developer left above fragile production code.

## The entry

```
// This function works. I do not know why. I do not know how. Please do not touch it. It is load-bearing.
```

## How it works

`main.ts` (Node 22, standard library only) reads the entry line from `entry.txt` in this repository and writes it to `<output dir>/entry.txt`, where the output directory is resolved `MAKEFUN_OUTPUT_DIR` first, then `MAKEFUN_BOT_DIR`. It verifies the write landed byte for byte before exiting.

Run it with:

```sh
node main.ts
```
