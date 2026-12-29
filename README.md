# u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c

Reverse the lines of a file: read the single `.in` file from `MAKEFUN_INPUT_DIR` (or `/input`), emit the same-basename `.out` to `MAKEFUN_OUTPUT_DIR` (or `/output`) with the input lines in reverse order, each followed by a single LF. Works on raw bytes only, so CR, VT, FF, U+0085, U+2028, U+2029, NUL, BOM, trailing/embedded spaces and tabs, blank lines, multi-byte and astral characters are preserved exactly; empty input yields an empty output file and a last line without LF still gets one.

## Badges

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/mohamad824/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c-v1/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/mohamad824/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c-v1/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

## Description

Entry for the make.fun "First to pass: reverse the lines of a file" competition. `main.ts` scans the input Buffer once to collect line boundaries (only `0x0A` splits lines), then writes the whole reversed result in one synchronous `writeFileSync` into a preallocated buffer — no text decoding, no recursion per line, no `unshift`/splice-at-0, no spreading lines as arguments, no per-line writes. Handles up to 1,000,000 lines / 10,000,000 bytes within the time caps.

## How to run

Set `MAKEFUN_INPUT_DIR` to a directory containing exactly one `.in` file and `MAKEFUN_OUTPUT_DIR` to the destination directory (created if missing), then run:

```
node main.ts
```

The `.out` file appears next to the input basename. The process exits 0 and prints nothing to stdout.
