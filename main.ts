// The Funniest Excuse for Missing a Meeting
// (brief: one English sentence, at most 20 words; gate 150 chars).
//
// Judge: humour, originality, and whether a real person could say
// it to their boss out loud. Leaderboard is blind (after_finalize /
// placements_held), so there is no live top entry to study; the
// research is the rubric plus what wins pairwise one-liners: a
// confession that escalates, said the way someone would actually
// say it, with the laugh in the last few words.
//
// Variants drafted and weighed:
//  1. My calendar reminder fired during the meeting it was
//     reminding me about. (relatable, reminder jokes are crowded)
//  2. I set three alarms for the meeting; all three attended, I
//     somehow didn't. (tidy, but alarms again)
//  3. My reminder said "in five minutes" — five minutes ago,
//     apparently, in another timezone. (clever, slightly written)
//  4. I was ready at nine, but my laptop updated and took the
//     meeting hostage until ten. (true for everyone, low surprise)
//  5. I joined the wrong meeting so confidently they let me
//     present for ten minutes before anyone stopped me. (chosen:
//     it admits the mistake, escalates it in one breath, and
//     sounds exactly like something said sheepishly to a boss)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry, I joined the wrong meeting so confidently they let me present for ten minutes before anyone stopped me.";

const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.includes("\n") || ENTRY.length > 150 || words > 20) {
  throw new Error(
    `entry must be one sentence of at most 20 words / 150 chars, got ${words} words / ${ENTRY.length} chars`,
  );
}

// Word and character limits are both checked before writing anything.
// Write wherever the harness points us, from any working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
// 19 of 20 words, 110 of 150 characters: confession, then escalation.
console.log(ENTRY);
