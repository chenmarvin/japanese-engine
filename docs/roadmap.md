# Japanese Engine — Roadmap

## Baseline status

Design Baseline v0.1 is the starting point. Application completeness is measured from implemented and verified acceptance criteria, not from discussion/planning volume.

## Milestone 0 — Design Baseline v0.1

- [x] Product scope
- [x] Learning model
- [x] Requirements baseline
- [x] System architecture baseline
- [x] Data-model baseline
- [x] EN / zh-TW / bilingual design
- [x] Initial 20-verb seed set
- [ ] Application scaffold

## Milestone 1 — Web App v0.1

Goal: first genuinely usable application slice.

- [ ] Initialize application scaffold
- [ ] Establish typed vocabulary model
- [ ] Load initial seed vocabulary
- [ ] Implement locale selector: 繁體中文 / English / 中英對照
- [ ] Implement Vocabulary Browser
- [ ] Implement search
- [ ] Implement JLPT filter
- [ ] Implement POS filter
- [ ] Implement Word Detail
- [ ] Clearly distinguish canonical vocabulary from generated forms
- [ ] Implement Project Status page
- [ ] Add automated tests for implemented deterministic behavior
- [ ] Document local Windows run instructions

### Web App v0.1 acceptance criteria

See `docs/requirements/JE-SRS-001-requirements.md`, AC-01 through AC-10.

## Phase 1 — Master Vocabulary

### N5

- [ ] verbs
- [ ] nouns
- [ ] い-adjectives
- [ ] な-adjectives
- [ ] adverbs
- [ ] conjunctions
- [ ] particles
- [ ] fixed expressions
- [ ] deduplication and QA

Then repeat controlled expansion for N4, N3, and N2.

## Phase 2 — Conjugation Engine

- [ ] V1/Godan rules
- [ ] V2/Ichidan rules
- [ ] V3/irregular rules
- [ ] い-adjective transformations
- [ ] な-adjective transformations
- [ ] noun/copula behavior
- [ ] exception registry
- [ ] automated rule tests
- [ ] Conjugation UI

## Phase 3 — Grammar and particles

- [ ] grammar data model
- [ ] bilingual grammar content
- [ ] grammar formation rules
- [ ] particle-function model
- [ ] bilingual particle explanations
- [ ] Grammar Explorer

## Phase 4 — Sentence integration

- [ ] example sentence model
- [ ] vocabulary/grammar traceability
- [ ] bilingual translations
- [ ] Sentence Engine integration

## Phase 5 — Practice

- [ ] exercise model
- [ ] exercise generation/presentation
- [ ] bilingual instructions
- [ ] answer checking
- [ ] bilingual feedback/explanation

## Phase 6 — Progress

- [ ] New / Learning / Mastered state
- [ ] review history
- [ ] progress metrics
- [ ] learner dashboard

## GitHub workflow

For implementation work:

```text
Requirement
  ↓
Issue
  ↓
Implementation branch
  ↓
Tests
  ↓
Pull Request
  ↓
Review
  ↓
Merge
  ↓
Completeness update
```

An unchecked roadmap item is not considered implemented merely because its design has been discussed.

## Current release and development status

The original unchecked milestones above are retained as the
historical v0.1 planning baseline, not a current completion audit.

### v1.50 integrated learning

- [x] Increment 001 — Sentence Learning Evidence API
- [x] Increment 002 — Vocabulary/example UI integration
- [x] Increment 003 — Practice Learning Evidence Adapter
- [x] Increment 004 — Practice UI integration
- [x] Increment 005 — Learning Path / Planned Session integration
- [x] Increment 006 — Learning Progress Evidence traceability
- [x] Increment 007 — End-to-end integration and regression tests
- [x] Increment 008 — Release acceptance and documentation
  (v1.50.0 released; post-release documentation alignment completed)

The v1.50 acceptance test is registered as the 222nd
test command. The full regression suite passed.

Published identity is v1.50.0, released from the approved
PR #54 merge commit `53cd7a1`.

## v1.60 requirements and documentation alignment (2026-10-14)

Latest published release remains **v1.50.0**. The current `main` development identity is **v1.60.0**; version identity was aligned in PR #58 (`441e462`), and R6-004 documentation was merged via PR #59 (`37abb292`). It is **not** a tagged or published v1.60 release.

- [x] R6-001 — Source005 end-to-end traceability assurance (PR #56).
- [x] R6-002 — Approved v1.60 requirements and acceptance baseline (PR #57).
- [x] R6-003 — Package/browser version identity aligned to `1.60.0` (PR #58; post-merge CI run 38570741328: success).
- [x] R6-004 — Documentation and project-memory alignment (PR #59; merge `37abb292`; AC-004-01–03 post-merge document checks passed).
- [ ] R6-005 — v1.60 release acceptance and full release-gate verification.
- [ ] F6-001–F6-005 — Approved functional planning scope; implementation not authorized or claimed complete.

The historical v1.50 section above records the released v1.50 baseline. Do not reinterpret its 222-test count as the current v1.60 suite count. Release tags, GitHub Releases, and merge actions require separate approval.
