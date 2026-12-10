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

**Latest release: v2.10.0 (2026-12-09).** Master Vocabulary: 3,750 controlled records (JLPT N5–N4 curriculum plus two N3 expansions; 1,715 words carry the N3 (provisional) level), each with one primary Core Example in Japanese, Traditional Chinese and English. v2.10 adds the first N3 grammar: 12 owner-selected N3 (provisional) patterns (GP000037–GP000048: 9 generated for practice, 3 recognised in sentences only), each with a bilingual explanation (Help topics HT000072–HT000083) and three grammar example sentences (SG000001–SG000036); the patterns are in Practice and, when the learner opts in, in Planned Sessions. 588 owner-ratified usage notes (235 new in v2.10) show on word pages and are searchable in Help. See the [v2.10.0 release](https://github.com/chenmarvin/japanese-engine/releases/tag/v2.10.0) and `docs/releases/v2.10.0.md`.

**In development: v2.20** (branch `feature/v2.20-everyday-vocabulary`; requirements `docs/requirements/v2.20-requirements.md`, approved 2026-12-09). v2.20 adds 750 everyday words that Master lacks (V003751–V004500, chosen by the v2.10 selection-yield study's ordering; everyday loanwords take their kana headword), and teaches the 24 N5/N4 grammar patterns that have no explanation yet, with generators and Practice for the 10 that can be built from controlled conjugation forms. The 750 words are promoted into Master on the branch (2026-12-10, owner authorization): Master has 4,500 words on the branch. Draft release notes: `docs/releases/v2.20.0.md`. The version is 2.20.0 on the branch (2026-12-10); merge, tag and release each need the owner's approval.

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
