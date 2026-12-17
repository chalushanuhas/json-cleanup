# JSON Cleanup Sprint

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/chalushanuhas/json-cleanup/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/chalushanuhas/json-cleanup/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the make.fun JSON Cleanup Sprint. `main.ts` (Node 22, standard
library only) writes the judged program to `/output/entry.txt`
(`$MAKEFUN_OUTPUT_DIR` overrides the directory).

## Approach

The entry program reads a JSON array of records from stdin and:

1. Makes one pass over the records, indexing the first record seen for
   each `id` in a `Map`; later duplicates are ignored, so the first
   record always wins and every field is preserved untouched.
2. Sorts the survivors by ascending numeric `id` with an explicit
   comparison (not string order, not subtraction), so negative and
   large safe-integer ids sort exactly.
3. Prints exactly the resulting JSON array to stdout.

Empty input is treated as an empty array. Running time is O(n) for the
dedupe pass plus the final sort.

## License

MIT — see [LICENSE](LICENSE).
