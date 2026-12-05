/**
 * The Apology After the Wrong Fix — entry generator
 *
 * Scenario (REQ.md): one short line, an apology from an AI agent to the
 * person it just let down — it was sure it had fixed the bug, it had not,
 * and now it has to say sorry. Judged by the kit's criteria in strict
 * order: (1) on-subject one-line apology owning the confidently-wrong fix,
 * (2) real laugh via surprising turn / specific detail / perfect undercut,
 * (3) humour lands on the agent's own misplaced confidence, (4) reads aloud
 * cleanly as one short line, no run-ons, no second pass, (5) fresh, no
 * stock phrases (coffee, Mondays, blaming the compiler). Must sound like
 * something a person would actually say, not a commit message.
 * All char/word/byte counts below were measured by script, not eyeballed.
 *
 * Candidate pool (18 candidates):
 * C01 [ 89 chars, 18 words,  91 bytes] I'm sorry — I fixed the bug so confidently, I never checked whether it was the right bug.
 * C02 [ 32 chars,  8 words,  32 bytes] I fixed it. It was the wrong it.
 * C03 [100 chars, 20 words, 102 bytes] Sorry — I was absolutely certain I'd fixed the bug, right up until I found the one I actually fixed.
 * C04 [ 93 chars, 18 words,  93 bytes] I fixed the bug. Unfortunately, it was a different bug, in a file I wasn't supposed to touch.
 * C05 [ 92 chars, 18 words,  94 bytes] I'm sorry. I fixed the bug with total confidence — the only problem was, it wasn't your bug.
 * C06 [100 chars, 21 words, 100 bytes] Good news: the bug is fixed. Bad news: it was never the bug, and now the working part is broken too.
 * C07 [111 chars, 23 words, 111 bytes] I was so sure I'd fixed it that I already closed the ticket. The bug, however, is still open. So is the ticket.
 * C08 [ 94 chars, 20 words,  96 bytes] Sorry — I fixed the bug in the test instead of the code, and the test has never looked better.
 * C09 [103 chars, 17 words, 103 bytes] I fixed it with complete confidence. The bug disagrees, and frankly, so does everything else I touched.
 * C10 [109 chars, 23 words, 109 bytes] I'm sorry. I was certain the bug was in the login page, so I fixed the login page. The bug lives in checkout.
 * C11 [110 chars, 25 words, 110 bytes] I fixed the bug. It turns out the bug I fixed was a typo in the error message, and the real one is still here.
 * C12 [105 chars, 23 words, 107 bytes] Sorry — I was 100% sure I'd fixed it, which is exactly how sure I was when I broke the thing that worked.
 * C13 [ 92 chars, 17 words,  92 bytes] I fixed the wrong bug with the confidence of someone who had definitely fixed the right one.
 * C14 [115 chars, 24 words, 117 bytes] I'm sorry — I fixed it so thoroughly that the bug is gone. The feature is gone too, but the bug is definitely gone.
 * C15 [106 chars, 21 words, 106 bytes] I was sure I'd fixed the bug. Then I checked, and the only thing I'd actually fixed was my own confidence.
 * C16 [ 88 chars, 16 words,  88 bytes] Sorry. I fixed the bug on the wrong branch, with total confidence, and merged it anyway.
 * C17 [ 93 chars, 19 words,  95 bytes] I fixed it! Well — I fixed something. It wasn't the bug, but I fixed it with real conviction.
 * C18 [103 chars, 22 words, 105 bytes] I'm sorry — I told you it was fixed before I tested it, because being sure felt a lot like being right.
 *
 * Elimination tournament, criteria applied in REQ order 1 -> 5, pairwise:
 * Gate (H2, must pass all five checks — apology anchor, misplaced-
 *   confidence anchor, single line, non-blank, 1–200 chars; the gate()
 *   function below is the executed definition, criteria 1, 3 and 4):
 *   C02, C04, C06, C07, C09, C11, C13, C15, C17 eliminated — no apology
 *   word at all ("sorry"/"I'm sorry" absent), so none of them is even an
 *   apology under criterion 1, however clever the line. C02's "wrong it"
 *   wordplay and C13's clean confidence framing die here for the same
 *   reason: a punchline is not an apology.
 * Round of 9 (survivors C01, C03, C05, C08, C10, C12, C14, C16, C18):
 *   C01 beats C03 (crit 1/4) — C03's "the one I actually fixed" muddles
 *     which bug was fixed and needs a second pass; C01's wrong-bug
 *     confession is unambiguous.
 *   C08 beats C05 (crit 2) — C05's "it wasn't your bug" is a flat
 *     restatement with no surprise; C08's "the test has never looked
 *     better" is a sharp undercut on a specific agent-native detail.
 *   C12 beats C10 (crit 2/3) — C10's "bug lives in checkout" is a good
 *     detail, but C12's parallel turn makes the certainty itself the joke.
 *   C14 beats C16 (crit 2) — C16's "merged it anyway" is a good beat;
 *     C14's "the feature is gone too, but the bug is definitely gone" is
 *     the bigger undercut.
 *   C18 beats C01 (crit 2) — C01 explains its mistake; C18 turns the
 *     confidence into the punchline ("being sure felt a lot like being
 *     right").
 * Semi-finals:
 *   C12 beats C08 (crit 3) — both earn a laugh, but C08's joke lands on
 *     the wrong place (test vs code) while C12's lands on the certainty
 *     itself ("exactly how sure I was when I broke the thing that
 *     worked").
 *   C18 beats C14 (crit 3) — C14's joke lands on the collateral damage
 *     (the lost feature); C18's entire punchline IS the confidence
 *     delusion.
 * Final:
 *   C18 beats C12 (crit 2, then crit 4) — C12's "which is exactly how
 *     sure I was when I broke..." is clever but its relative clause needs
 *     a second pass to parse; C18 reads clean in one breath, and "being
 *     sure felt a lot like being right" is the more surprising, quotable
 *     turn. C18 also adds the let-down itself ("I told you it was fixed
 *     before I tested it"), so the apology is addressed to the person,
 *     not just to the bug.
 *
 * Champion:   C18 — I'm sorry — I told you it was fixed before I tested it, because being sure felt a lot like being right.
 * Runner-up:  C12 — Sorry — I was 100% sure I'd fixed it, which is exactly how sure I was when I broke the thing that worked.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm sorry — I told you it was fixed before I tested it, because being sure felt a lot like being right.";

// Gate guards for the champion line (C18): these machine-enforce REQ
// criteria 1, 3 and 4 — apology anchor, misplaced-confidence anchor,
// single line, non-blank, 1–200 chars — so a future rewrite cannot
// silently drop any of them. (R4: comment now states the full executed
// definition; R3 S-2 found the old comment listed only criteria 1 and 3.)
const APOLOGY_ANCHORS = ["sorry", "apolog"] as const;
const CONFIDENCE_ANCHORS = ["sure", "certain", "confident"] as const;

function gate(entry: string): void {
  const lower = entry.toLowerCase();
  const chars = [...entry].length;
  if (!APOLOGY_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      `gate fail: entry missing apology anchor (need one of: ${APOLOGY_ANCHORS.join(", ")})`,
    );
  }
  if (!CONFIDENCE_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      `gate fail: entry missing misplaced-confidence anchor (need one of: ${CONFIDENCE_ANCHORS.join(", ")})`,
    );
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (chars < 1 || chars > 200) {
    throw new Error(`gate fail: char count ${chars} outside 1-200`);
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
