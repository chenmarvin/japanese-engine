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

The user executed the combined test suite in the Android/Termux checkout and reported that both the conjugation and Master Vocabulary validation suites passed. PR #4, `feat(v0.2): establish Master Vocabulary data foundation`, was opened from `feature/v0.2-master-vocabulary` to `main`.

## Step 013 — Establish Master Vocabulary build and QA policy
**Date:** 2026-09-16  
**Status:** Completed

Created `docs/data/master-vocabulary-build-policy.md` (JE-DATA-001). Vocabulary expansion is evidence-controlled rather than driven by an arbitrary target count. Each category batch requires provenance, bilingual content, duplicate screening, automated validation, and content review. JLPT classifications are Japanese Engine curriculum classifications rather than claims of an official JLPT vocabulary list.

## Step 014 — Define and implement N5 noun Batch 001
**Date:** 2026-09-16  
**Status:** Completed

Added 30 common N5 nouns as V000021–V000050, introduced POS-aware noun Word Detail, N filtering, and expanded validation. Git evidence: `1bfb7f9`, `54352f9`, `8f5fc03`, `eade82d`.

## Step 015 — User verification and acceptance of noun Batch 001
**Date:** 2026-09-16  
**Status:** Completed

The user reviewed the noun batch, search/filter behavior, bilingual display, and noun-aware Word Detail and accepted them. A separate navigation issue was identified: returning from Word Detail should restore the prior vocabulary-list position rather than jump to the beginning.

## Step 016 — Implement and user-verify vocabulary return-position restoration
**Date:** 2026-09-16  
**Status:** Completed

Implemented APP-002 at commit `082a2f0d6a64f9dac54a0db5b12688665d9ad36a`. The UI records the selected vocabulary ID, prior scroll position, and card viewport offset before entering detail, then restores the selected card to approximately the prior viewport location on return. Search and filter state are preserved. The user subsequently confirmed that the location/return logic works.

## Step 017 — Implement and accept N5 adjective Batch 002
**Date:** 2026-09-16  
**Status:** Completed

Issue #9 (`VOC-004`) added V000051–V000075: 15 A-i and 10 A-na entries. Added a separate controlled Batch 002 data module, A-i/A-na browser filters, POS-aware adjective Word Detail, and validation through the 75-record checkpoint. Git evidence includes `e6e53c9`, `bdb2fc9`, `a87e1daf`, and `c70025b`. The user reviewed the checkpoint and accepted it. A suspected language-switching defect was investigated and determined to be browser automatic Japanese translation; after disabling browser translation, the user confirmed the language behavior is OK. Issue #9 was closed completed.

## Step 018 — Implement N5 lexical Batch 003 and 100-record checkpoint
**Date:** 2026-09-16  
**Status:** Implemented; verification pending

Created Issue #10 (`VOC-005`) and added V000076–V000100 as a controlled lexical batch: 10 adverbs (ADV), 5 conjunctions (CONJ), and 10 fixed expressions (EXP). Batch 003 is stored in `web/data/n5-lexical.js` and composed with the prior data modules at runtime.

### UI actions
- Added ADV, CONJ, and EXP POS filters.
- Added Batch 003 to the browser script load order and combined vocabulary collection.
- Added POS-safe lexical Word Detail behavior so ADV/CONJ/EXP entries are never sent through the verb conjugation engine.
- Updated Project Status to distinguish implemented work from pending Batch 003 verification.

### QA actions
- Extended `tests/vocabulary.test.js` to compose all three data sources.
- Raised the controlled checkpoint to exactly 100 records with contiguous IDs V000001–V000100.
- Added Batch 003 count assertions: 10 ADV, 5 CONJ, 10 EXP.
- Preserved Batch 001/002 regression checks and original stable-ID checks.

### Architectural decision
Particles remain deferred to a dedicated Particle Function Set because particles such as は, が, を, に, and で require function-level modeling rather than one-to-one lexical translations.

### Git evidence
- `bf7ae60` — add controlled N5 lexical Batch 003.
- `9d20b70` — wire Batch 003 and POS filters into browser.
- `ad59d5c` — add POS-safe lexical detail behavior.
- `e489f1e` — validate the 100-record checkpoint.

### Next step
Execute `npm test` and user spot-check the 100-entry browser checkpoint. After acceptance, continue systematic N5 coverage rather than treating 100 entries as complete N5 vocabulary.

---

# Current Development State

As of 2026-09-16:

- **v0.1.0:** verified and tagged at `c2c1539ac80f6767b6b787aa248ad446b17a0d60`.
- **v0.2.0:** active under Issue #3 / branch `feature/v0.2-master-vocabulary` / PR #4.
- **Master Vocabulary separation:** implemented and user-tested.
- **Vocabulary build/QA policy:** established as JE-DATA-001.
- **N5 noun Batch 001:** V000021–V000050 accepted.
- **N5 adjective Batch 002:** V000051–V000075 accepted.
- **N5 lexical Batch 003:** V000076–V000100 implemented; verification pending.
- **Master Vocabulary total on v0.2 branch:** 100 records at the current controlled checkpoint.
- **Particles:** intentionally deferred to Particle Function Set modeling.
- **Grammar, sentence, practice, persistent progress:** future phases.

---

# Logging rule for future work

Every material implementation activity should add or update a chronological step in this document in the same development change whenever practical. Release notes summarize outcomes; this document preserves the detailed implementation narrative.