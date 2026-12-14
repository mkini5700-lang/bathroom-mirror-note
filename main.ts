// The Funniest One-Line Note You'd Stick on a Bathroom Mirror.
//
// Internal round-robin winner (7-0 against seven other angles, see
// TOURNAMENT.md), then genuinely revised before entry:
//   - "the person who left this" became "someone in this house", which is
//     funnier (faux-anonymous, as if the culprit were a mystery) and sounds
//     more like something a real partner or housemate would scrawl;
//   - "bed hair included" became "bed hair and all", a warmer, more spoken
//     ending that lands the compliment on the exact morning reflection the
//     note is stuck next to.
// The line speaks to the person in the mirror rather than about mirrors in
// general, which is what separated it from the runner-up coffee note.

import { mkdirSync, writeFileSync } from "node:fs";

// Three beats: address the reflection, the faux-anonymous confession,
// and the compliment that covers the bed hair.
const beats: string[] = [
  "Hey you in the mirror —",
  "someone in this house is embarrassingly into you,",
  "bed hair and all.",
];

const note = beats.join(" ");

if (note.trim().length < 1 || note.includes("\n") || note.length > 280) {
  throw new Error(`entry must be one line of 1-280 characters, got ${note.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", note + "\n", "utf8");
