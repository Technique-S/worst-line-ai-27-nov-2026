import { readFileSync, writeFileSync } from "node:fs";
import { LINE } from "./line.ts";

// The gate accepts UTF-8 text of 1 to 140 characters that is not only whitespace.
// Count code points, not UTF-16 units, so an emoji or accented letter is one character.
const MIN = 1;
const MAX = 140;
const text = LINE;
const length = [...text].length;

if (length < MIN || length > MAX) {
  throw new Error(`entry is ${length} characters, outside ${MIN}..${MAX}`);
}
if (!text.trim()) {
  throw new Error("entry is only whitespace");
}
// Ban control characters and line separators: this is a single-line entry.
if (/[\x00-\x1f\x7f\u2028\u2029]/.test(text)) {
  throw new Error("entry contains a control character");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const path = `${dir}/entry.txt`;
writeFileSync(path, text, "utf8");

// Read the file back so a short write or an encoding surprise fails loudly.
if (readFileSync(path, "utf8") !== text) {
  throw new Error("entry.txt did not read back as written");
}
