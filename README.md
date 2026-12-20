[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96) [![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/amber-marten-53/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/rank.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96) [![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/amber-marten-53/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/reward.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

# Fastest CSV Dedupe Sprint in Node

`main.ts` writes a compact, dependency-free Node program to `/output/entry.txt` for the judged text contest. The submitted text is a complete `main.mjs` that reads each `/input/<id>.in` CSV, prints the header once unchanged, removes exact duplicate data rows while keeping the first occurrence in original order, compares whole lines, ignores a single trailing empty line, and terminates every output line with a newline in `/output/<id>.out`.

The dedupe uses `new Set(rows)` for insertion-ordered O(1) duplicate removal while keeping the header separate, so large inputs need one read, one split, one native Set pass, and one write.
