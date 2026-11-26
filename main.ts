import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I'm stuck in the meeting I skipped last week — it finally started and nobody noticed I wasn't there.";

// Normalize defensively: drop one trailing line break if it ever sneaks in.
const entry = line.replace(/\r\n?|\n$/, "");

// Guard on code points (what the 200-character gate counts) and on UTF-8
// bytes (what the ranking tie-break counts), and reject any embedded break
// or control character (other than the em dash, which is ordinary text).
if (
  [...entry].length < 1 ||
  [...entry].length > 200 ||
  Buffer.byteLength(entry, "utf8") > 200 ||
  entry.includes("\n") ||
  entry.includes("\r") ||
  // eslint-disable-next-line no-control-regex
  /[\u0000-\u001f\u007f]/.test(entry)
) {
  throw new Error("entry must be a single line of 1-200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== entry) throw new Error("verification failed: output is not byte-identical to the entry");
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(entry, "utf8")) {
  throw new Error("verification failed: output byte length changed");
}
