// The Meeting That Should Have Been an Email — make.fun entry.
//
// One line, at most 200 characters, one joke about a meeting that should
// have been an email. The program writes that line to /output/entry.txt,
// where the gate scorer reads it (UTF-8, 1-200 chars, not only whitespace).
//
// The joke, in three beats:
//   1. Setup: Brenda books a 47-minute meeting (named organiser, concrete
//      length — the kind of meeting everyone has sat through).
//   2. Turn: the whole point is Dave reading aloud the email he already
//      sent at 8:47 (the meeting adds nothing the email did not).
//   3. Closer: Dave then emails the recording to the twelve people still
//      sitting in the room — the email loop swallows the meeting whole.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The grader mounts /output; locally ENTRY_OUT lets us test elsewhere.
const OUT_PATH = process.env.ENTRY_OUT ?? "/output/entry.txt";
const MAX_CHARS = 200;

// Beat 1 — the setup: who called it, and how long it ran.
const setup: string = "Brenda booked a 47-minute meeting";

// Beat 2 — the turn: the meeting's only content was an email, read aloud.
const turn: string = "so Dave could read aloud the email he sent at 8:47";

// Beat 3 — the closer: the email follows them home anyway. The laugh lands
// on the last words: the recording goes to people who never left the room.
const closer: string =
  "then emailed the recording to the twelve of us still sitting there";

const line: string = `${setup} ${turn}, ${closer}.`;

// The brief's core: the line must be unmistakably about a meeting that
// should have been an email, so both words have to be in it.
for (const word of ["meeting", "email"]) {
  if (!line.toLowerCase().includes(word)) {
    throw new Error(`entry must mention the ${word}`);
  }
}

// Guard the gate: one line, plain text, 1-200 characters, no blank entry.
if (line.length < 1 || line.length > MAX_CHARS) {
  throw new Error(`entry is ${line.length} characters; the gate allows 1-200`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry must be a single non-blank line of text");
}
// Every word earns its place: no double spaces, one sentence, full stop.
if (/\s{2,}/.test(line) || line.split(".").filter(Boolean).length !== 1) {
  throw new Error("entry must be a single sentence with no doubled spaces");
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, line, "utf8");
console.log(`wrote ${line.length} characters to ${OUT_PATH}`);
console.log(line);
