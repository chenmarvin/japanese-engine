# Japanese Engine — Step-by-Step Implementation Log

**Document ID:** JE-DEVLOG-001  
**Purpose:** Chronological engineering record of how the Japanese Engine application is designed, implemented, verified, and released.  
**Repository:** `chenmarvin/japanese-engine`  
**Started:** 2026-09-16

---

## How this log is maintained

This is a living development record, not merely a release-note summary. Each meaningful implementation step records objective, inputs/requirements, actions, affected files/components, technical decisions, verification, limitations/open items, Git evidence, and result/next step. Entries are chronological; changed decisions are recorded in later entries rather than silently rewriting history.

---

# Development History

## Step 001 — Establish project scope and learning architecture
**Date:** 2026-09-16  
**Status:** Completed

Defined a bounded, rule-based Japanese-learning system initially covering JLPT N5–N2 with future Professional Japanese/N1 extensibility. Established the six-phase model: Master Vocabulary, Conjugation, Grammar, Sentence integration, Practice, and Learning Progress. English and Traditional Chinese support is a baseline requirement. Inflected forms are generated from canonical vocabulary rather than stored as independent vocabulary records.

## Step 002 — Define Master Vocabulary model and seed set
**Date:** 2026-09-16  
**Status:** Completed

Defined stable vocabulary IDs, JLPT, Japanese, kana, romaji, POS, bilingual meanings, base form, tags, status, source, and confidence. Established POS codes N, V1, V2, V3, A-i, A-na, ADV, PRT, CONJ, and EXP. Selected 20 N5 verbs covering the main Godan endings, Ichidan, する/来る, compound する verbs, and the 行く exception. IDs are independent of JLPT classification.

## Step 003 — Establish Design Baseline v0.1 in GitHub
**Date:** 2026-09-16  
**Status:** Completed

Established `chenmarvin/japanese-engine` as the canonical repository. Added requirements, architecture, data model, learning model, i18n design, roadmap, N5 seed data, README, and repository controls to `main`. Adopted the intended traceability flow: Requirement → Issue → branch → implementation → tests → Pull Request → review → merge → completeness update.

## Step 004 — Create Web App v0.1 implementation branch
**Date:** 2026-09-16  
**Status:** Completed

Created `feature/web-app-v0.1` and began implementation from the design baseline.

## Step 005 — Implement runnable Web App v0.1 shell
**Date:** 2026-09-16  
**Status:** Completed as testable pre-release

Created the responsive static app with Vocabulary Browser, 20 seed verbs, multilingual search, filtering, Word Detail, zh-TW/English/bilingual modes, initial rule-based forms, Project Status, and local execution instructions.

## Step 006 — Establish detailed implementation log
**Date:** 2026-09-16  
**Status:** Completed

Created JE-DEVLOG-001 so development decisions, verification, and remaining work are recorded alongside Git history and requirements.

## Step 007 — Merge Web App v0.1 testable pre-release into main
**Date:** 2026-09-16  
**Status:** Completed

PR #1 was merged into `main` for Android/Termux testing. Merge commit: `e6122f9ca26a132b3a3d204b7bb559ba965ba122`.

## Step 008 — Separate conjugation logic from UI
**Date:** 2026-09-16  
**Status:** Completed

Created `web/engine.js`, refactored the UI to consume the pure engine, and adopted evidence-oriented Project Status states.

## Step 009 — Add automated conjugation tests
**Date:** 2026-09-16  
**Status:** Completed

Created `tests/engine.test.js`. Fourteen representative V1/V2/V3 cases plus an unsupported-input guard passed under Node.js.

## Step 010 — User review, merge PR #2, and freeze v0.1.0
**Date:** 2026-09-16  
**Status:** Completed

The user tested the app successfully on Android. PR #2 was merged at `c2c1539ac80f6767b6b787aa248ad446b17a0d60`. Annotated tag `v0.1.0` was pushed and independently verified to point exactly to that merge commit.

## Step 011 — Start v0.2.0 Master Vocabulary Foundation
**Date:** 2026-09-16  
**Status:** In progress

Created Issue #3 (`VOC-001`) and `feature/v0.2-master-vocabulary`. Added `web/data/vocabulary.js`, migrated V000001–V000020 out of `web/app.js`, added source/confidence/status and other controlled fields, updated the UI to consume the data module, introduced schema version 0.2, and added `tests/vocabulary.test.js`. `npm test` now runs both engine and vocabulary QA suites.

A controlled JavaScript data module is intentionally used during v0.2 instead of prematurely introducing a database. It remains browser/Android friendly while the vocabulary model stabilizes.

## Step 012 — Verify first v0.2 data-layer increment and open PR #4
**Date:** 2026-09-16  
**Status:** Completed

The user executed the combined test suite in the Android/Termux checkout and reported that both the conjugation and Master Vocabulary validation suites passed. This provides external execution evidence for the branch content. PR #4, `feat(v0.2): establish Master Vocabulary data foundation`, was opened from `feature/v0.2-master-vocabulary` to `main`.

The PR remains an in-progress v0.2 integration PR; passing this first increment does not imply completion of the N5 Master Vocabulary scope.

## Step 013 — Establish Master Vocabulary build and QA policy
**Date:** 2026-09-16  
**Status:** Completed

Created `docs/data/master-vocabulary-build-policy.md` (JE-DATA-001). It defines canonical-entry rules, required fields, controlled values, candidate admission, deduplication, provenance/confidence, bilingual QA, N5 category build order, and release-readiness criteria.

### Key decision
Vocabulary expansion will be evidence-controlled rather than driven by an arbitrary target count. Each category batch must have provenance, bilingual content, duplicate screening, automated validation, and content review. JLPT classifications remain Japanese Engine curriculum classifications rather than claims of an official JLPT vocabulary list.

## Step 014 — Define and implement N5 noun Batch 001
**Date:** 2026-09-16  
**Status:** Implemented; verification/user review pending

Created Issue #5 (`VOC-002`) for the first controlled N5 noun expansion and Issue #7 (`VOC-003`) for POS-aware noun detail behavior. The batch adds 30 common nouns as stable IDs V000021–V000050 across people/family, education/work, place/transport, daily life/food, and basic animal/nature/body domains.

### Data actions
- Extended `web/data/vocabulary.js` from 20 to 50 controlled records.
- Preserved V000001–V000020 unchanged in sequence.
- Assigned all Batch 001 records POS `N`, JLPT curriculum level `N5`, bilingual meanings, tags, source provenance, status, and confidence.
- Recorded the candidate-list cross-check basis without representing third-party study lists as official JLPT specifications.

### UI actions
- Added `N` to the POS filter.
- Made Word Detail POS-aware: nouns display lexical/base information and are not passed to the verb conjugation engine.
- Explicitly defers noun/copula transformations such as だ/です to a later engine increment.
- Updated the v0.2 Project Status evidence list.

### QA actions
- Removed the old exact-20-record assumption from `tests/vocabulary.test.js`.
- Preserved a regression assertion for the original V000001–V000020 stable IDs.
- Added contiguous-ID, Batch 001 count, N5/POS, bilingual/schema, duplicate, and provenance checks.
- Existing conjugation tests remain part of `npm test`; external execution of this new batch is still pending.

### Git evidence
- `1bfb7f9` — add first controlled N5 noun batch.
- `54352f9` — make Word Detail POS-aware for nouns.
- `8f5fc03` — expose noun filter in Vocabulary Browser.
- `eade82d` — validate expandable Master Vocabulary batches.

### Next step
Run `npm test` and browser/Android review on the updated branch. Correct any content or UI issues before treating Batch 001 as accepted. Then continue N5 vocabulary expansion by controlled POS/category batches.

---

# Current Development State

As of 2026-09-16:

- **v0.1.0:** verified and tagged at `c2c1539ac80f6767b6b787aa248ad446b17a0d60`.
- **v0.2.0:** active under Issue #3 / branch `feature/v0.2-master-vocabulary` / PR #4.
- **Master Vocabulary separation:** implemented and user-tested.
- **Vocabulary build/QA policy:** established as JE-DATA-001.
- **N5 noun Batch 001:** V000021–V000050 implemented; verification/user review pending.
- **Master Vocabulary total on v0.2 branch:** 50 records.
- **Grammar, sentence, practice, persistent progress:** future phases.

---

# Logging rule for future work

Every material implementation activity should add or update a chronological step in this document in the same development change whenever practical. Release notes summarize outcomes; this document preserves the detailed implementation narrative.