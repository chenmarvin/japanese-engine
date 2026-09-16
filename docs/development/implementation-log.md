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

Initial generated forms: dictionary, ます, ない, て, and past forms. Seed data remained temporarily embedded in the client.

## Step 006 — Establish detailed implementation log
**Date:** 2026-09-16  
**Status:** Completed

Created `docs/development/implementation-log.md` (JE-DEVLOG-001) so development decisions, verification, and remaining work are recorded alongside Git history and requirements.

## Step 007 — Merge Web App v0.1 testable pre-release into main
**Date:** 2026-09-16  
**Status:** Completed

At the user's request, changed the release strategy from “hold merge until hosted deployment” to “merge a testable pre-release so it can be pulled to Android and tested locally.” PR #1 was merged into `main`.

**Merge commit:** `e6122f9ca26a132b3a3d204b7bb559ba965ba122`

The user can now clone/pull `main` in Termux and serve `web/` locally. Hosted deployment and automated verification remain follow-up work; merging did not imply those items were complete.

## Step 008 — Separate conjugation logic from UI
**Date:** 2026-09-16  
**Status:** Implemented on `feature/v0.1-verification`

### Objective
Improve architecture compliance and make conjugation behavior independently testable.

### Actions
Created `web/engine.js` containing pure conjugation functions and changed `web/index.html` to load the engine before the UI. Refactored `web/app.js` to call `JapaneseEngine.forms()` instead of containing conjugation algorithms itself.

### Technical decisions
Used a small dependency-free browser/Node-compatible module wrapper. This preserves simple Android/static-browser execution while allowing Node-based automated tests without adding a framework.

Changed Project Status from unsupported arbitrary percentages to evidence-oriented states (`In progress` / `Not started`).

### Verification
The extracted engine was exercised independently under Node.js.

## Step 009 — Add automated conjugation tests
**Date:** 2026-09-16  
**Status:** Implemented and locally verified

### Actions
Created:

- `tests/engine.test.js`
- `package.json` with `npm test`

The test set covers 14 representative verbs across V1, V2, and V3, including every major Godan て-form branch represented by the seed set, `行く`, `する`, compound `～する`, and `来る`. It also verifies rejection of an unsupported verb class.

### Verification result
Executed with Node.js v22.16.0 in an independent runtime mirror of the committed engine/test content.

Result:

`PASS: 14 conjugation cases + unsupported-input guard`

### Known limitations
This verifies the pure conjugation engine, not full browser DOM interaction. Browser/mobile user verification and hosted deployment remain separate activities.

### Result / next step
Open a verification PR, review the diff, merge the tested engine separation and tests, then continue toward hosted/mobile-accessible deployment and broader vocabulary/data separation.

---

# Current Development State

As of 2026-09-16:

- **Design Baseline v0.1:** on `main`.
- **Web App v0.1 testable pre-release:** on `main` and available for Android `git pull` / clone.
- **Automated conjugation verification:** implemented and passing on `feature/v0.1-verification`.
- **Hosted deployment:** not yet completed.
- **Grammar, sentence, practice, persistent progress:** future phases.

---

# Logging rule for future work

Every material implementation activity should add or update a chronological step in this document in the same development change whenever practical. Release notes summarize outcomes; this document preserves the detailed implementation narrative.