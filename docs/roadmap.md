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