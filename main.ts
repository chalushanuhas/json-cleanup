// Entry for the JSON cleanup sprint: writes the judged program text
// (a Node.js 22 JavaScript program, 1-1000 characters) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `// JSON cleanup: keep the first record for each id, sort survivors by
// ascending numeric id, print them as JSON. Records are kept untouched,
// so every field is preserved.
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  // Empty input counts as an empty array.
  const records = input.trim() === "" ? [] : JSON.parse(input);

  // One pass: index the first record per id; later duplicates are
  // ignored, so the first record always wins.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }

  // Compare numerically, not as strings or by subtraction, so
  // negative and large safe-integer ids sort exactly.
  const survivors = [...firstById.values()].sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0
  );

  process.stdout.write(JSON.stringify(survivors) + "\\n");
});
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
