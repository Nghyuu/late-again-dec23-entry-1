# Late Again: The One-Line Excuse Contest

[![make.fun bounty](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/Nghyuu/late-again-dec23-entry-1/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/Nghyuu/late-again-dec23-entry-1/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)

A tiny Node script that writes one funny excuse for being late
(at most 160 characters) to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR`.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node 22.18 or newer (TypeScript type stripping). No dependencies;
Node standard library only. The program throws if `MAKEFUN_OUTPUT_DIR`
is unset and writes nowhere else.

## License

MIT — see [LICENSE](LICENSE).
