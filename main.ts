import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const entry = [
  "import fs from 'node:fs';",
  "",
  "for (const file of fs.readdirSync('/input')) {",
  "  if (!file.endsWith('.in')) continue;",
  "  const lines = fs.readFileSync(`/input/${file}`, 'utf8').split('\\n');",
  "  // Ignore one trailing empty line (from the file's final newline).",
  "  if (lines.at(-1) === '') lines.pop();",
  "  const [header, ...rows] = lines;",
  "  const out = [header, ...new Set(rows)];",
  "  fs.writeFileSync(`/output/${file.slice(0, -3)}.out`, out.join('\\n') + '\\n');",
  "}",
].join('\n') + '\n';

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry);
