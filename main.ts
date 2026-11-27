import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The coined word: "inbox" + "insomnia".
const WORD = "Inboxomnia";
// Its one-line definition.
const DEFINITION =
  "the inability to sleep while a single unread notification glows somewhere in the dark.";

// Final entry text, written exactly as "<word>: <definition>".
const ENTRY: string = `${WORD}: ${DEFINITION}`;

// Spec limit, measured in Unicode code points (not UTF-16 units or bytes).
const MAX_CODE_POINTS = 140;

function validate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > MAX_CODE_POINTS) {
    throw new Error(
      `entry length ${length} is outside 1..${MAX_CODE_POINTS} code points`,
    );
  }
  // Any line terminator (incl. Unicode LS/PS, NEL, VT, FF) breaks "single line".
  if (/[\n\r\v\f\u0085\u2028\u2029]/u.test(text)) {
    throw new Error("entry must be a single line");
  }
  // Must be one invented word, then ": ", then a definition.
  if (!/^[A-Za-z][A-Za-z'-]*: \S/.test(text)) {
    throw new Error("entry must be '<one word>: <definition>'");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
}

validate(ENTRY);

// Write the entry plus exactly one trailing newline.

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
