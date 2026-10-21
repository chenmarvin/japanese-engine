# v1.70 — 500-draft editorial gate (2026-10-21)

## Verified baseline

GitHub Actions run 39446383604 passed on commit 297391864658099833e7a7c25c6629fae33f2c1f.
The 500 allocated provisional workbook slots are filled. This is **not** 500 approved words: approved Master Vocabulary remains 1,500 of the 2,000 target.

The read-only release-readiness audit reported 500 PENDING editorial decisions, 0 ACCEPT, 0 promotion-eligible, 63 flagged linguistic records and 437 unflagged records. Flag reasons overlap: 30 headword-surface inspections, 23 source-reading conflicts, 8 nonstandard orthographies, 2 meaning reviews, 1 example-reading review. Counts by reason must not be added as if they represented distinct records.

## Consolidated editorial review protocol

1. Export a fresh reviewer handoff from the current branch, retaining immutable selection IDs, source references, headwords, kana, meanings, examples and translations. Reject stale snapshots and altered source evidence.
2. Prioritize the 63 flagged records. Resolve source-reading conflicts and example-reading errors first, then lexical meanings, historical/variant orthography, and headword-surface evidence. Record independently verifiable citations, reviewer identity, date, disposition and corrected content when necessary.
3. Check the 437 currently unflagged records as well. **Unflagged is not reviewed**. Verify Japanese reading, spelling, lexical sense, example naturalness, kana alignment, English and Traditional Chinese translations, curriculum/JLPT appropriateness, duplicate canonical headwords and overlap with the existing 1,500 Master Vocabulary.
4. Apply corrections only through the existing provisional reading/sense amendment and review-resolution workflow; keep source identities immutable and do not convert provisional records into approved records merely because tests pass.
5. Run the full npm test suite, review-handoff assessment and release-readiness audit after each consolidated review batch. Require 500 independently accepted editorial decisions, zero outstanding linguistic risks and 500 controlled promotion-eligible results before requesting explicit authorization for promotion.

## Release protection

No merge, tag, release or promotion is authorized by this document. Human editorial evidence and explicit approval remain required. Existing automated tests establish structural consistency, not dictionary-level correctness.
