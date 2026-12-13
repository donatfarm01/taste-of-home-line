// Taste of Home: One Line, One Trick
// Writes one home recipe line to /output/entry.txt (or argv[2]).
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Dad's grilled cheese tastes like home: butter the pan, not the bread, press it with the soup can, and wait for the lacy, crisp edges and the long cheese pull.";

// Gate guard: the entry must be 1-200 characters, not only whitespace.
const chars = [...line].length;
if (chars < 1 || chars > 200 || line.trim().length === 0) {
  throw new Error(`entry line out of gate: ${chars} characters`);
}

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644); // the file only, never the /output directory
