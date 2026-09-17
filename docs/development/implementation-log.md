# Japanese Engine — Step-by-Step Implementation Log

**Document ID:** JE-DEVLOG-001  
**Purpose:** Chronological engineering record of how the Japanese Engine application is designed, implemented, verified, and released.  
**Repository:** `chenmarvin/japanese-engine`  
**Started:** 2026-09-16

---

## How this log is maintained

This is a living development record. Material implementation steps record objective, inputs/decisions, implementation actions/files, rationale, verification, limitations/release state, Git evidence, and next step as appropriate. Git history, tags, issues and pull requests retain detailed commit-level evidence.

For cross-session continuation, read `PROJECT_MEMORY.md` first and then the recent relevant portion of this log.

# Development History

## Steps 001–010 — v0.1 foundation and verified prototype
**Date:** 2026-09-16  
**Status:** Completed / released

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
**Status:** Completed

Synchronized JE-CONJ-001 to CF001–CF017 and documented generated-object metadata, morphological versus pedagogical validity, lexical overrides, UI behavior, verification baseline and the Grammar Engine boundary.

## Step 034 — v0.3 release
**Date:** 2026-09-17  
**Status:** Completed / released

PR #23 released the verified Conjugation Engine. It was merged to `main` at commit `3dc9f25fc3e339b876daf01649321ad2964c021a`. Annotated tag `v0.3.0` points to that merge commit with message `Japanese Engine v0.3.0 — Conjugation Engine`.

Release evidence includes CF001–CF017, V1/V2/V3 morphology, applicability/teaching-validity controls, bilingual Word Detail integration, systematic regression coverage and user-verified acceptance.

## Step 035 — v0.4 controlled Grammar Pattern model
**Date:** 2026-09-17  
**Status:** Completed

Created JE-GRAM-001 and a controlled grammar registry with stable IDs GP000001–GP000006. The initial patterns are ～てください, ～ている／～ています, ～たい／～たいです, ～てもいいです, ～てはいけません and ～なければなりません.

The architecture explicitly separates grammar attachment from conjugation morphology. Grammar consumes controlled conjugation results where appropriate and generated grammar expressions remain derived learning records rather than Master Vocabulary entries.

## Step 036 — v0.4 Grammar Engine and regression verification
**Date:** 2026-09-17  
**Status:** Completed

Implemented deterministic grammar attachment logic and tests. Verification covers six controlled patterns across six representative V1/V2/V3 paradigms = 36 generated expressions, plus plain/polite variants, stable traceability and a non-verb guard. GP000002 ～ている retains multiple possible functions rather than being reduced to only a progressive translation.

## Step 037 — v0.4 Word Detail integration
**Date:** 2026-09-17  
**Status:** Completed / user verified

Loaded the Grammar Engine into Word Detail and displayed generated grammar patterns while retaining the distinction between canonical vocabulary, conjugated forms and generated grammar expressions. Representative manual checks included normal, irregular and exception verbs such as 食べる, 書く, 行く, 泳ぐ, 来る, する, 帰る and ある.

A key follow-on requirement was identified: generated forms and grammar expressions should eventually carry structured readings in addition to orthographic surfaces, especially for 来る where readings change across forms.

## Step 038 — v0.4 release
**Date:** 2026-09-17  
**Status:** Completed / released

The v0.4 Grammar Engine was merged to `main` at `d880a768c0ecf76f7e5001dfde02fbbe3c3a5560` (`Merge v0.4.0 Grammar Engine`). The user ran the complete `npm test` suite after merge; all eight suites passed. Annotated tag `v0.4.0` points to the same merge commit with message `Japanese Engine v0.4.0 - Grammar Engine baseline`.

The passing baseline includes: 21 engine cases; 17 CF definitions; 15 × 17 = 255 conjugation surfaces; applicability policy; 200 Master Vocabulary records; 200/200 Core Examples; 6 GP definitions; and 6 × 6 = 36 Grammar Engine expressions.

## Step 039 — v0.5 branch and persistent project memory
**Date:** 2026-09-17  
**Status:** Completed / v0.5 foundation

Created and pushed `feature/v0.5-help-reference` from the v0.4.0/main release point `d880a76`. GitHub access from ChatGPT was verified against the private repository and branch.

Before v0.5 application code, repository-level cross-session memory was established:

- `PROJECT_MEMORY.md` — concise current architecture, release baseline, invariants, Help/Reference philosophy, v0.5 plan, verification baseline and workflow rules;
- `AGENTS.md` — instructs coding agents/sessions to read project memory and the recent implementation log before making changes.

This was added because conversational memory alone is not a sufficient engineering source of truth for a multi-session project. The repository memory is intended to make ChatGPT/Codex/human handoffs reproducible.

Repository inspection also identified documentation/status drift: older roadmap/README/UI text still describes earlier milestones as future/development work. Those items should be synchronized deliberately during v0.5 rather than treated as current truth.

## Step 040 — v0.5 controlled Help/Reference foundation
**Date:** 2026-09-17  
**Status:** Completed / automated verification passed

Implemented the first controlled Help/Reference data and retrieval layer on `feature/v0.5-help-reference`:

- `web/help-topics.js` with stable `HT000001`–`HT000016` topics;
- `web/help-engine.js` with direct topic lookup, CF→Help and GP→Help retrieval, and multilingual search;
- `tests/help-topics.test.js` for stable IDs, bilingual content, controlled categories/JLPT values, and CF/GP reference integrity;
- `tests/help-engine.test.js` for retrieval, traceability and multilingual search;
- package version advanced to `0.5.0-dev` and Help tests added to `npm test`.

Initial topics cover the current high-value learning baseline: V1/V2/V3, て形, plain/polite, non-past/past, potential/passive contrast, 行く/ある/する/来る learning exceptions/reading behavior, all GP000001–GP000006 patterns, and Engine layer relationships.

User ran the complete suite locally. All ten suites passed, including all inherited v0.4 regression tests and both new Help suites.

## Step 041 — v0.5 Help UI and CF/GP cross-linking
**Date:** 2026-09-17  
**Status:** Completed / automated and manual acceptance passed

Integrated Help/Reference into the static Web App without changing the authoritative CF/GP engine model:

- added a top-level `Help / Reference` view;
- added searchable topic list and selected-topic learning panel;
- retained Traditional Chinese, English and bilingual presentation modes;
- made existing Word Detail CF cards resolve through CF IDs to relevant Help topics;
- made existing Grammar cards resolve through GP IDs to relevant Help topics;
- updated visible development version strings to v0.5;
- added `tests/help-ui.test.js` as a static integration guard for module loading, Help view, tab coordination and CF/GP cross-link wiring.

The user ran `npm test` locally and all **11 suites passed**. Manual browser acceptance then passed for the Help/Reference view, search including the 行く exception, CF009→て形 Help navigation, GP000001→～てください Help navigation, and zh-TW/English/bilingual switching. User reported **All pass**.

This establishes the verified v0.5 Help foundation and UI baseline. Help remains a Japanese-learning reference layer rather than ordinary application-operation documentation.

---

# Current Development State

As of 2026-09-17:

- **v0.1.0:** released and tagged at `c2c1539`.
- **v0.2.0:** released and tagged at `99247a0`; 200 Master Vocabulary records and 200/200 primary Core Examples.
- **v0.3.0:** released and tagged at merge commit `3dc9f25`; stable CF001–CF017 Conjugation Engine and applicability layer.
- **v0.4.0:** released and tagged at merge commit `d880a76`; stable GP000001–GP000006 Grammar Engine baseline.
- **v0.5 development branch:** `feature/v0.5-help-reference`.
- **Current package version:** `0.5.0-dev`.
- **Verified v0.5 Help baseline:** HT000001–HT000016, Help Engine, Help UI, CF/GP cross-linking; all 11 automated suites and requested manual UI checks passed.
- **Next v0.5 objective:** structured generated readings for conjugation and grammar outputs, with explicit irregular-reading regression coverage such as 来る【くる】→来ます【きます】→来て【きて】.
- **Known drift:** roadmap, README/web README and Project Status/version wording still require controlled synchronization where not already updated.

# Release control

A release is not merged merely because implementation is complete. Final merge/tag actions require the agreed release gate and explicit user authorization.
