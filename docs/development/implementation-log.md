# Japanese Engine — Step-by-Step Implementation Log

**Document ID:** JE-DEVLOG-001  
**Purpose:** Chronological engineering record of how the Japanese Engine application is designed, implemented, verified, and released.  
**Repository:** `chenmarvin/japanese-engine`  
**Started:** 2026-09-16

---

## How this log is maintained
This is a living development record. Material implementation steps record objective, decisions, verification and release state. Git history and issues retain detailed commit-level evidence.

# Development History

## Steps 001–010 — v0.1 foundation and verified prototype
**Date:** 2026-09-16  
**Status:** Completed

Established the bounded N5–N2 learning architecture, stable Master Vocabulary model, bilingual EN/zh-TW requirement, repository/design baseline, runnable static Web App, separated `web/engine.js`, and automated conjugation tests. PR #1 and PR #2 were merged after user testing. `v0.1.0` was tagged at merge commit `c2c1539ac80f6767b6b787aa248ad446b17a0d60`.

## Steps 011–016 — v0.2 data foundation and noun batch
**Date:** 2026-09-16  
**Status:** Completed

Created `feature/v0.2-master-vocabulary`, PR #4, JE-DATA-001, and `web/data/vocabulary.js`. Migrated vocabulary out of the UI, added controlled fields and vocabulary QA, expanded through noun Batch 001 V000021–V000050, and implemented/user-verified APP-002 return-position restoration.

## Step 017 — N5 adjective Batch 002
**Date:** 2026-09-16  
**Status:** Completed / user accepted

Added V000051–V000075 with A-i/A-na browser support and validation. Provenance was subsequently normalized during stabilization.

## Step 018 — N5 lexical Batch 003
**Date:** 2026-09-16  
**Status:** Completed / user accepted

Added V000076–V000100: 10 ADV, 5 CONJ and 10 EXP records. Added POS-safe Word Detail and corresponding filters. Particles remain intentionally separate for later Particle Function Set modeling. Provenance was normalized during stabilization.

## Step 019 — Establish Core Example Sentence architecture
**Date:** 2026-09-16  
**Status:** Completed

Introduced stable `S######` example records and many-to-many vocabulary links with `primary` and `support` roles plus actual `surfaceForm`. Established JE-DATA-002. Release-ready vocabulary requires a primary Core Example; support occurrence alone does not satisfy coverage.

## Step 020 — Complete first 100/100 Core Example checkpoint
**Date:** 2026-09-16  
**Status:** Completed / user accepted

Created controlled examples for V000001–V000100 and automated primary-coverage validation. Corrected the father example link from V000022 to V000023 and strengthened regression checks. User verified the correction.

## Step 021 — N5 Batch 004
**Date:** 2026-09-16  
**Status:** Completed / user accepted

Added V000101–V000125 and S000101–S000125. From this batch onward, every new vocabulary entry is authored together with its primary Core Example.

## Step 022 — N5 Batch 005
**Date:** 2026-09-16  
**Status:** Completed / user accepted

Added V000126–V000150 and S000126–S000150, expanding core verbs and daily-life vocabulary.

## Step 023 — N5 Batch 006
**Date:** 2026-09-16  
**Status:** Completed / user accepted

Added V000151–V000175 and S000151–S000175. The user then clarified that the v0.2 release baseline should be exactly 200 rather than the lower end of the earlier planning range.

## Step 024 — N5 Batch 007 / 200-entry baseline
**Date:** 2026-09-16  
**Status:** Completed / user accepted

Added V000176–V000200 and S000176–S000200. Updated browser aggregation and QA to exactly 200 vocabulary records and 200 controlled examples. Issue #16 VOC-009 was closed after acceptance.

## Step 025 — v0.2 linguistic stabilization
**Date:** 2026-09-16  
**Status:** Completed

Reviewed the conjugation engine. Confirmed generic Godan negative mapping correctly implements `う → わない`. Added the irregular `ある → ない` rule. Expanded regression coverage from 14 to 21 conjugation cases, including ある, 言う, 知る, 住む, 貸す, 借りる and 返す.

## Step 026 — v0.2 automated release verification
**Date:** 2026-09-16  
**Status:** Passed / user verified

The user ran `npm test` on the release-candidate branch and confirmed all three suites pass:
- 21 conjugation cases plus unsupported-input guard
- exactly 200 Master Vocabulary records with stable IDs V000001–V000200
- Core Example coverage 200/200 (100%), exactly one primary Core Example per Master Vocabulary record

## Step 027 — v0.2 release-candidate consistency review
**Date:** 2026-09-16  
**Status:** Completed; awaiting explicit merge authorization

Compared `feature/v0.2-master-vocabulary` against `main`: branch is ahead with no divergent commits from main. Synchronized the data-model and PR #4 description to the 200-entry release baseline and updated REL-002. Vocabulary expansion is frozen for v0.2. PR #4 remains intentionally unmerged until explicit user authorization.

---

# Current Development State

As of 2026-09-16:
- **v0.1.0:** verified and tagged.
- **v0.2.0 release candidate:** 200 Master Vocabulary records, V000001–V000200.
- **Core Examples:** 200 records; 200/200 primary coverage.
- **Conjugation regression:** 21 representative cases plus unsupported-input guard; user-verified passing.
- **English + Traditional Chinese:** implemented for controlled vocabulary/examples and UI display modes.
- **Search/filter/Word Detail/navigation:** incrementally user-verified.
- **Generated forms:** remain separate from Master Vocabulary records.
- **PR #4:** open and awaiting explicit merge authorization.
- **Next major phase after release:** v0.3 Conjugation Engine expansion.

# Release control
A release is not merged merely because implementation is complete. Final merge/tag actions require the agreed release gate and explicit user authorization.