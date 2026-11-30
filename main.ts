import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One original fortune-cookie line for a person living in 2026,
// written for this entry. Candidates considered (all mine, drafted
// this session):
//  1. "Put the phone down; the life you scroll past is the one waiting
//     for you."
//     (winner — see below)
//  2. "Luck favors the one who looks up from the screen and sees the
//     door open."
//     Lost: a pleasant image, but "luck favors" is the most familiar
//     fortune-cookie opening there is, and "the door open" is vague —
//     the reader carries no concrete advice away.
//  3. "What you feed with attention grows; feed what still matters in
//     ten years."
//     Lost: genuinely wise, but it reads like a productivity maxim
//     rather than a fortune, and "ten years" blurs the 2026 moment.
//  4. "Speed is not progress; the wisest move in 2026 is to slow down
//     and choose well."
//     Lost: says the right thing, but it lectures ("the wisest move")
//     and lands exactly at the 80-character cap — no margin, and the
//     rhythm is flat where a fortune should sing.
//  5. "The screen can wait; your one wild life cannot — look up, it is
//     happening now."
//     Lost: urgent and vivid, but "one wild life" borrows a famous
//     line's cadence, and the em dash makes it feel like two fortunes
//     stitched together.
//  1. (winner) The "scroll past" line below.
//     Won: a single sentence in the fortune's own voice, second person
//     and generous rather than scolding; the turn — the life you scroll
//     past IS the life waiting for you — is memorable after one reading,
//     speaks directly to 2026's screens and speed, and still holds a
//     week later. 72 characters, comfortably inside the gate.
const FORTUNE =
  "Put the phone down; the life you scroll past is the one waiting for you.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1-80 characters,
// not only white space, and a single line — the judge scores one
// fortune-cookie sentence, so a stray newline would cost the entry.
// Fail loudly instead of writing a bad entry.
const text = FORTUNE.trim();
if (text.length < 1 || text.length > 80 || text.trim().length === 0) {
  throw new Error(
    `entry failed the gate: ${text.length} characters (must be 1-80, non-blank)`,
  );
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry failed the gate: the fortune must be a single line");
}
// One sentence only: exactly one terminal full stop, at the end.
// (Coordinator revision: the first version checked length and line
// breaks but would have let a two-sentence fortune through.)
if ((text.match(/\./g) ?? []).length !== 1 || !text.endsWith(".")) {
  throw new Error(
    "entry failed the gate: the fortune must be exactly one sentence",
  );
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, text, "utf8");

// Read-back self-check: confirm what landed on disk is byte-identical
// to the validated fortune — a truncated or re-encoded write must fail
// loudly here instead of shipping a corrupted entry to the judge.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== text) {
  throw new Error(
    `entry failed the read-back check: wrote ${text.length} chars, ` +
      `read back ${written.length} chars`,
  );
}
