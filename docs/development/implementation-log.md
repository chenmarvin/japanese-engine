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

## Steps 011–027 — v0.2 Master Vocabulary Foundation
**Date:** 2026-09-16  
**Status:** Completed / released

Built the controlled vocabulary/data foundation through V000200 with exactly 200 primary Core Examples, bilingual content, source/confidence controls, POS-safe Word Detail and automated QA. v0.2.0 was merged to main at `99247a0b5f6d22fb2f44883ba05421d5b71e3e6f` and tagged `v0.2.0`.

## Step 028 — v0.3 controlled conjugation model
**Date:** 2026-09-16  
**Status:** Completed

Created JE-CONJ-001 and stable form registry. CF001–CF009 established the initial dictionary/polite/negative/past/て-form baseline. Morphological logic was separated from UI.

## Step 029 — v0.3 systematic nine-form verification
**Date:** 2026-09-16  
**Status:** Completed / user verified

Added systematic coverage across all V1 ending classes, V2, V3, 行く and ある. Word Detail integration was visually verified and CONJ-003/CONJ-004 completed.

## Step 030 — v0.3 advanced controlled forms
**Date:** 2026-09-16–17  
**Status:** Completed

Expanded the controlled registry to CF001–CF017 with potential, passive, causative, causative-passive, volitional, imperative, ば conditional and prohibitive forms. Added 17-form regression coverage: 15 representative paradigms × 17 forms = 255 expected surfaces. ～たい and ～ている remain intentionally outside pure conjugation.

## Step 031 — applicability / teaching-validity layer
**Date:** 2026-09-17  
**Status:** Completed / automated tests passed / user verified

Separated mechanical surface generation from learner-facing validity using `applicable`, `restricted` and `not-applicable`. Added lexical override handling, initially centered on ある, bilingual learner notes, dedicated applicability regression tests and Word Detail treatment. A browser module/cache mismatch discovered during manual verification was corrected; the user subsequently confirmed the UI looked good.

## Step 032 — v0.3 representative UI acceptance
**Date:** 2026-09-17  
**Status:** Passed

User completed the requested manual acceptance matrix and reported **All checks pass**. Representative verbs: 書く, 行く, 食べる, 来る, する, 勉強する and ある. Verified English, Traditional Chinese and bilingual display modes, restricted/not-applicable presentation, and exclusion of non-verbs from the verb conjugation table.

## Step 033 — v0.3 release documentation synchronization
**Date:** 2026-09-17  
**Status:** In release review

Synchronized JE-CONJ-001 to CF001–CF017 and documented generated-object metadata, morphological versus pedagogical validity, lexical overrides, UI behavior, verification baseline and deferred Grammar Engine constructions. CONJ-005 and CONJ-006 are closed completed. CONJ-007 tracks final release verification.

---

# Current Development State

As of 2026-09-17:
- **v0.1.0:** verified and tagged.
- **v0.2.0:** released and tagged; 200 Master Vocabulary records and 200/200 primary Core Examples.
- **v0.3.0:** release-candidate work on `feature/v0.3-conjugation-engine`; not merged/tagged.
- **Conjugation:** stable CF001–CF017 inventory with systematic automated surface tests.
- **Teaching validity:** applicability policy implemented and tested independently from morphology.
- **UI:** representative normal, irregular and exception verbs user-verified; locale switching user-verified.
- **English + Traditional Chinese:** controlled labels, learner notes and UI modes supported.
- **Generated forms:** remain separate from Master Vocabulary records.
- **Grammar boundary:** ～たい, ～ている and similar constructions remain deferred to the Grammar Engine.
- **Open release gate:** CONJ-007 final consistency/release-readiness review.

# Release control
A release is not merged merely because implementation is complete. Final merge/tag actions require the agreed release gate and explicit user authorization.