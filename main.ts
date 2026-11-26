import { writeFileSync, chmodSync, readFileSync, statSync } from "node:fs";

const line =
  "My mother fried rice with our last two eggs by candlelight in the 2008 blackout — I've chased that taste for eighteen years.";

// Gate check: the competition allows one sentence, at most 200 characters.
if (line.length > 200) throw new Error(`line too long: ${line.length} chars`);
if (line.trim().length === 0) throw new Error("line is empty");

writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);

// Read-back check: content and mode must be exactly as intended.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line + "\n") throw new Error("read-back mismatch");
if ((statSync("/output/entry.txt").mode & 0o777) !== 0o644) {
  throw new Error("output mode is not 0644");
}
