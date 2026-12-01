// Midnight Red Build: Funniest Agent Excuse
// One line: the excuse an AI coding agent offers at midnight
// while the build is still red.
//
// The joke: the build is not a broken machine, it is a colleague
// with a memory. The agent promised "one last commit" hours ago,
// the build believed it, and now it is holding a grudge. The
// failing build itself becomes the punchline, in the agent's own
// voice, with a concrete midnight detail (six hours of waiting).

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "The build isn't failing — it's holding a grudge, because I told it 'one last commit' six hours ago and it believed me.";

mkdirSync("/output", { recursive: true });

// Guard the sealed gate: the entry must be UTF-8 text of 1 to 180
// characters and not only whitespace, or it scores 0 and never
// reaches the judge. Refuse to write a bad line instead of
// silently shipping one.
if (EXCUSE.length < 1 || EXCUSE.length > 180 || !EXCUSE.trim()) {
  throw new Error(`Entry fails the gate at ${EXCUSE.length} chars`);
}
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} chars to /output/entry.txt`);
console.log(EXCUSE);
