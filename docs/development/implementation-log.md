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

Created `feature/web-app-v0.1`. An initial PR attempt correctly failed because there were not yet commits different from `main`; this was not counted as implementation progress.

## Step 005 — Implement runnable Web App v0.1 shell
**Date:** 2026-09-16  
**Status:** Completed as testable pre-release

Created `web/index.html`, `web/styles.css`, `web/app.js`, and `web/README.md`. Implemented a responsive Vocabulary Browser, 20 seed verbs, multilingual search, JLPT/POS filtering, Word Detail, zh-TW/English/bilingual modes, initial rule-based V1/V2/V3 forms, Project Status, and local execution instructions. The static dependency-free implementation was deliberately chosen to reach an executable milestone quickly; normalized persistence remains planned.

## Step 006 — Establish detailed implementation log
**Date:** 2026-09-16  
**Status:** Completed

Created `docs/development/implementation-log.md` (JE-DEVLOG-001) so development decisions, verification, and remaining work are recorded alongside Git history and requirements.

## Step 007 — Merge Web App v0.1 testable pre-release into main
**Date:** 2026-09-16  
**Status:** Completed

PR #1 was merged into `main` so the user could clone/pull and test the application in Termux/Android. Merge commit: `e6122f9ca26a132b3a3d204b7bb559ba965ba122`.

## Step 008 — Separate conjugation logic from UI
**Date:** 2026-09-16  
**Status:** Completed

Created `web/engine.js`, refactored the UI to consume the pure engine, and replaced arbitrary Project Status percentages with evidence-oriented states. The dependency-free browser/Node-compatible design preserves simple Android execution and enables automated testing.

## Step 009 — Add automated conjugation tests
**Date:** 2026-09-16  
**Status:** Completed

Created `tests/engine.test.js` and a dependency-free Node test command. Fourteen representative V1/V2/V3 cases plus an unsupported-input guard passed under Node.js v22.16.0: `PASS: 14 conjugation cases + unsupported-input guard`.

## Step 010 — User review, merge PR #2, and freeze v0.1.0
**Date:** 2026-09-16  
**Status:** Completed

The user checked out `feature/v0.1-verification` on Android, ran the app, and reported that it looked good. PR #2 was then merged into `main` with merge commit `c2c1539ac80f6767b6b787aa248ad446b17a0d60`.

The user created and pushed annotated tag `v0.1.0` with message `Japanese Engine v0.1.0 - first verified runnable prototype`. GitHub verification confirmed that the tag points exactly to merge commit `c2c1539...`.

This tag is the immutable baseline for the first verified runnable prototype.

## Step 011 — Start v0.2.0 Master Vocabulary Foundation
**Date:** 2026-09-16  
**Status:** In progress

### Objective
Move from prototype vocabulary embedded in the UI to a controlled, independently testable Master Vocabulary data layer.

### Traceability
Created GitHub Issue #3: `VOC-001: Establish v0.2 Master Vocabulary data layer` and branch `feature/v0.2-master-vocabulary` from `main`.

Relevant requirements include REQ-VOC-001/002/003, REQ-ARCH-002, and REQ-QA-001/002/003/005.

### Actions
- created `web/data/vocabulary.js` as a browser/Node-compatible controlled data module
- migrated V000001–V000020 out of `web/app.js`
- retained stable IDs and bilingual meanings
- added `baseForm`, `tags`, `status`, `source`, and `confidence`
- set vocabulary schema version to `0.2`
- updated the web UI to consume `JapaneseVocabulary.entries`
- changed the displayed application version to `v0.2-dev`
- added `tests/vocabulary.test.js`
- expanded `npm test` to run both conjugation and vocabulary validation suites

### Data-quality rules introduced
Validation checks required fields, ID format, allowed POS/JLPT/confidence/status values, bilingual meanings, tag-array structure, unique IDs, unique Japanese+reading keys, exact preservation of the first 20 stable IDs, and seed-record count.

### Technical decision
A controlled JavaScript data module is used during v0.2 rather than introducing a database immediately. It works directly in the current static Android/browser environment and in Node tests. The data shape is designed to migrate later to normalized persistence after the vocabulary model stabilizes.

### Verification status
Automated validation code is committed, but execution of the combined v0.2 suite and Android/browser regression review are still required before this increment is merged.

### Next step
Execute/verify both test suites, review any defects, then open a v0.2 PR. After the foundation is stable, expand the Master Vocabulary beyond the 20 engineering verbs toward the controlled N5 set.

---

# Current Development State

As of 2026-09-16:

- **v0.1.0:** verified and tagged at `c2c1539ac80f6767b6b787aa248ad446b17a0d60`.
- **v0.2.0:** development started under Issue #3 / `feature/v0.2-master-vocabulary`.
- **Master Vocabulary separation:** implemented on the v0.2 branch; validation execution pending.
- **Grammar, sentence, practice, persistent progress:** future phases.

---

# Logging rule for future work

Every material implementation activity should add or update a chronological step in this document in the same development change whenever practical. Release notes summarize outcomes; this document preserves the detailed implementation narrative.