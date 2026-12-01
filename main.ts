import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, the funniest dating-app bio a robot vacuum would post.
// Deadpan robot voice + one named, numbered detail (Gerald, 214 days) + one
// absurd-but-logical escalation (the dust bunny is family now).
const LINE =
  "I have kept the same dust bunny under your couch for 214 days. His name is Gerald. He has never once been vacuumed. Swipe right and meet the family.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Gate: entry.txt must be UTF-8 text of 1 to 160 characters, not only whitespace.
// Named bounds (not magic numbers) so the gate reads as a rule, not a guess.
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 160;
const length = [...LINE].length;
if (length < MIN_ENTRY_CHARS || length > MAX_ENTRY_CHARS) {
  throw new Error(
    `entry length ${length} is outside the ${MIN_ENTRY_CHARS}-${MAX_ENTRY_CHARS} gate`,
  );
}
if (!LINE.trim()) {
  throw new Error("entry is only whitespace");
}

// Never delete MAKEFUN_OUTPUT_DIR itself: it is the grader's mount point.
// Only create it if missing, then write the single line.
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
