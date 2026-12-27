# Japanese Engine

A structured, rule-based Japanese learning system and bilingual web application.

## Scope

Initial curriculum: **JLPT N5 → N4 → N3 → N2**, with an architecture that can later extend to Professional Japanese and N1.

Japanese is the learning target. The application supports:

- Traditional Chinese (`zh-TW`)
- English (`en`)
- Bilingual Chinese/English display

## Core principles

1. Maintain a finite, controlled Master Vocabulary Set.
2. Store one canonical dictionary/base-form vocabulary entry; generate inflected forms by rules.
3. Keep vocabulary, conjugation rules, grammar patterns, particle functions, examples, and learning records distinct but linkable.
4. Use permanent IDs independent of JLPT classification.
5. Treat Japanese Engine JLPT levels as project classifications, not an official JLPT-published vocabulary list.
6. Make the relational database the application source of truth; spreadsheets remain import/export/QA tools.
7. Keep linguistic engine logic separate from the UI.
8. Measure implementation completeness from acceptance criteria and engineering evidence.

## v0.1 design baseline

This repository begins with the controlled design baseline before application coding:

- `docs/requirements/JE-SRS-001-requirements.md`
- `docs/architecture/system-architecture.md`
- `docs/architecture/data-model.md`
- `docs/design/learning-model.md`
- `docs/design/i18n-design.md`
- `docs/roadmap.md`
- `data/seed/n5-verbs.json`

## First usable application milestone

Web App v0.1 will provide:

- a running web application;
- Traditional Chinese / English / bilingual display modes;
- vocabulary browser and search;
- JLPT and POS filters;
- Word Detail using the initial seed vocabulary;
- clear separation between canonical vocabulary and generated forms;
- Project Status view based on defined acceptance criteria.

## Project workflow

Requirement → GitHub Issue → implementation branch → tests → Pull Request → review → merge → completeness update.

An item counts as implemented only after its acceptance criteria and applicable tests/review are complete.

## Status

**Latest release: v3.60.0 (2026-12-27).** Help pages check: every topic shows an example, linked sentences have a reading and translation, and five topics explain more. Release notes: `docs/releases/v3.60.0.md`.

**Previous release: v3.50.0 (2026-12-26).** Practising in context: a Context drills choice in Practice with the 390 owner-accepted context items, once each per round, with item-level progress; every accepted item is now reachable in Grammar practice; 9 usage notes. No new vocabulary. Release notes: `docs/releases/v3.50.0.md`.

**Previous release: v3.40.0 (2026-12-26).** Unit study: a Units / 單元 tab with units of 10 words, spaced reviews, morning and evening sessions, an adaptive number of new words, and kanji shown beside kana, plus a How to use / 使用說明 tab. Release notes: `docs/releases/v3.40.0.md`.

**Previous release: v3.30.0 (2026-12-24).** Master Vocabulary: 6,843 controlled records (`JE-MASTER-VOCABULARY-N3-6843`; V001600 is withdrawn from learning, so the app offers 6,842), each with one primary Core Example in Japanese, Traditional Chinese and English. v3.30 completes the context drills: 159 owner-ratified items for the older verb-pattern pairs the owner allowed only with a supplied context, so every such pair now has an accepted item or a recorded owner rejection. They appear in Practice, Rule Explanations and the N3 setting; default study sessions are unchanged. It also adds 6 usage notes. No new vocabulary. Release notes: `docs/releases/v3.30.0.md`. Third-party data notices: `NOTICE.md`.

**Previous release: v3.20.0 (2026-12-23)** — drills in context: 60 clause items for 間に／間, おかげで and せいで, 71 CONTEXT pair items, 30 usage notes and the 間／間に Help revision; release notes `docs/releases/v3.20.0.md`.

**Previous release: v3.00.0 (2026-12-18)** — drills for ようだ／みたいだ, はずだ, らしい and わけではない; 145 everyday words and 35 usage notes (Master 6,557); release notes `docs/releases/v3.00.0.md`.

**Previous release: v2.70.0 (2026-12-15)** — verb drills respect whether a verb is under the subject's control; 250 everyday words and 16 usage notes (Master 5,994); release notes `docs/releases/v2.70.0.md`.

**Earlier release: v2.60.0 (2026-12-14)** — honorific and humble verb drills, "usually kana" headword display, usage notes and Help revisions (Master 5,744); release notes `docs/releases/v2.60.0.md`.

The design baseline above (v0.1, established 2026-09-16) remains the architectural foundation.

## Historical status: v1.50–v1.60 (recorded 2026-10)

This section is kept as the record of that period; the current status is in **Status** above.


- Latest published release: **v1.50.0**.
- Release source: PR #54, merged into `main`.
- Historical post-release documentation branch: `docs/v1.50-post-release`.
- Current `main` development baseline: **v1.60.0** (`package.json` and browser identity), `main` merge commit `10e3d393` (PR #63); version identity originally aligned in PR #58 (`441e462`).
- v1.60 status: **not tagged or released**. R6-001 (PR #56), R6-002 (PR #57), R6-003 (PR #58), and R6-004 (PR #59) are merged; R6-005 release acceptance remains pending.
- v1.60 functional scope F6-001–F6-005 was approved as the requirements baseline. F6-001-A/B/C were separately authorized, implemented, and merged (PR #61/#62/#63); automated acceptance passed (PR #63 CI run 38664370835), with real-browser acceptance pending. F6-002–F6-005 implementation remains unauthorized; R6-005 release acceptance remains pending.
- Master Vocabulary: **1,500 controlled entries**, V000001–V001500.
- The integration adds sentence learning evidence, contextual Help,
  vocabulary practice evidence, planned-session integration,
  and progress-to-evidence traceability.
- The v1.50 release acceptance test and full regression suite
  passed with **222 registered test commands** at the v1.50 release baseline.
- The v1.60 package/browser identity is protected by `tests/v160-version-identity.test.js`; post-merge CI for `441e462` passed (workflow run 38570741328).
- Historical release identities and acceptance contracts remain intact.

See [v1.50 release notes](docs/releases/v1.50.0.md) and [historical release candidate notes](docs/releases/v1.50.0-rc.md).
