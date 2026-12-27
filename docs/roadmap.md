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

## Historical status: v1.50 integrated learning (recorded 2026-10)

The original unchecked milestones above are retained as the
historical v0.1 planning baseline, not a current completion audit.
Current status: v3.20.0 is the latest release (2026-12-23); v3.30 is in development (section below).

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

> Historical section, written before the v1.60 release. **v1.60.0 was later released** (tag `v1.60.0` on `4bcb5ca`, GitHub release 2026-10-15). The status lines below describe the state on 2026-10-14.

At that time the latest published release was **v1.50.0** and the `main` development identity was **v1.60.0**; version identity was aligned in PR #58 (`441e462`), and R6-004 documentation was merged via PR #59 (`37abb292`).

- [x] R6-001 — Source005 end-to-end traceability assurance (PR #56).
- [x] R6-002 — Approved v1.60 requirements and acceptance baseline (PR #57).
- [x] R6-003 — Package/browser version identity aligned to `1.60.0` (PR #58; post-merge CI run 38570741328: success).
- [x] R6-004 — Documentation and project-memory alignment (PR #59; merge `37abb292`; AC-004-01–03 post-merge document checks passed).
- [ ] R6-005 — v1.60 release acceptance and full release-gate verification.
- [ ] F6-001–F6-005 — Approved functional planning scope; implementation not authorized or claimed complete.

The historical v1.50 section above records the released v1.50 baseline. Do not reinterpret its 222-test count as the current v1.60 suite count. Release tags, GitHub Releases, and merge actions require separate approval.

## v1.70 integrated learning — released (2026-12-02)

**v1.70.0 released:** PR #79 merged into `main` as `727c4b0`, tag `v1.70.0`, GitHub release "Japanese Engine v1.70.0 — 2,000-word Master".

- [x] Master Vocabulary 1,500 → 2,000 (V001501–V002000), each with one primary Core Example (S001501–S002000).
- [x] 500 review-workbook entries and 227 replacement candidates decided by the owner on ratification sheets; owner notes binding (213 text corrections, 49 identity changes).
- [x] 63/63 linguistic risks closed (39 not applicable, 24 owner-ratified against stored JMdict evidence).
- [x] Alternate spellings ("其他寫法 / Also written") for 195 rare spellings and for kana-first words.
- [x] Conjugation fix for one-kanji する verbs (愛する → 愛せる).
- [x] Release gates: full local 15-stage verifier and GitHub Actions full regression passed.

Details: `docs/development/implementation-log.md` (v1.70 sections) and `docs/v170-ai-linguistic-editorial-governance.md`.

## v1.80 — teach the 2,000 words better (released 2026-12-04)

Requirements baseline: `docs/requirements/v1.80-requirements.md` (approved with all recommended decisions: separate curriculum-level field, 6 → 12 explained grammar patterns, usage notes ratified in batches of about 40, N3 expansion deferred to v1.90, 10 adjective forms).

- [x] R8-002 — Documentation alignment (2026-12-03).
- [x] F8-001 — Adjective conjugation: AF001–AF012 registry, te-form and conditional, readings, exception registry, notes, Help (2026-12-03).
- [x] F8-002 — Usage guidance: 108 owner-ratified bilingual usage notes on word pages and in Help search (2026-12-03).
- [x] F8-004 — Grammar explanations for six more patterns, chosen by example usage (6 → 12) (2026-12-03).
- [x] F8-003 — Curriculum level for 79 N3-tier words: `curriculumLevel: N3-provisional`, "N3 (provisional)" filter (2026-12-03).
- [x] F8-005 — Quality maintenance: 私見 example kana, test suite 589 s → 207 s, retired-test inventory (2026-12-04).
- [x] R8-003 — Version identity 1.80.0 (2026-12-04).
- [x] R8-004 — Release acceptance: 15-stage verifier and GitHub CI PASS on `1409841`; PR #81 merged as `b13406d`; tag and release `v1.80.0` (2026-12-04).

## v1.90 — first N3 vocabulary expansion (released 2026-12-04)

Requirements baseline: `docs/requirements/v1.90-requirements.md`. Owner decisions: 1,000 words (2,000 → 3,000), JMdict frequency evidence, `jlpt: "N3"` with a provisional label, one review row per word, the 20 v1.70 reserve words first.

- [x] R9-002 — Documentation alignment: README and roadmap (2026-12-04); PR #82 superseded by the v1.90.0 release record (PR #84).
- [x] F9-006 — Tooling: local verifier accepts `feature/v1.90-*`; CI runs through PR #83 (2026-12-04).
- [x] F9-001 — Source006 snapshot (32,979 JMdict pairs, CC BY-SA 4.0) and 20,270 ranked candidates (2026-12-04).
- [x] F9-002 — Selection and complete-entry drafting: 1,000/1,000 drafts pass the blocking checks (2026-12-04).
- [x] F9-003 — Owner review: 25 review sheets, 1,000/1,000 ACCEPT; confirmation sheets 001–009 decided (2026-12-04).
- [x] F9-007 — Traditional Chinese meanings for 170 released records; no 「待審」 placeholders remain (2026-12-04).
- [x] F9-005 — N3 level in the app: provisional level chips; N3 filter covers 1,002 words (2026-12-04).
- [x] F9-004 — Promotion: V002001–V003000, Master 3,000 (`JE-MASTER-VOCABULARY-N3-3000`) (2026-12-04).
- [x] R9-003 — Version identity 1.90.0 (2026-12-04).
- [x] R9-004 — Release acceptance: 15-stage verifier and GitHub CI PASS on `a698fbd`; PR #83 merged as `2e5c122`; tag and release `v1.90.0` (2026-12-04).

## v2.00 — N3 vocabulary (provisional) and usage notes (released 2026-12-05)

Requirements baseline: `docs/requirements/v2.00-requirements.md`. Owner decisions (all recommendations accepted): 750 words (3,000 → 3,750, V003001–V003750), the 56 v1.90 overflow words first, "provisional" level labels kept, the 37 verbal-noun する notes taught as usage notes, N3 grammar deferred to v2.10, usage-note and vocabulary sheets side by side.

- [x] R20-001 — Requirements baseline approved (2026-12-05).
- [x] R20-002 — Documentation alignment: README, roadmap, project memory and requirements describe v1.90.0 as released and v2.00 as current; draft release notes `docs/releases/v2.00.0.md` (2026-12-05).
- [x] F20-007 — Tooling: verifier and CI on `feature/v2.00-*`; shared selection-check, draft-check, review-sheet, effective-entry, confirmation-sheet, promotion and usage-note code (v1.90 output unchanged, hash-checked); suite about 2 min 50 s locally (2026-12-05).
- [x] F20-005 — Usage notes from the 247 v1.90 guidance notes: all 247 accounted for: 245 drafted (UN000109–UN000353), 2 recorded with reasons; owner sheets 001–006 decided: 245 ACCEPT, 48 with owner text (2026-12-05); app display with F20-006.
- [x] F20-001 — Candidate continuation from Source006: the 56 v1.90 overflow words, then positions 2,000 onward (2026-12-05).
- [x] F20-002 — 750 words (selected as N3 718, N4 26, N5 6; N3 713, N4 27, N5 10 after the owner's level confirmations) + 72 spares from 4,109 judged candidates; 750 complete-entry drafts, 0 blocked by the checks (2026-12-05).
- [x] F20-003 — Owner review: 750 ACCEPT with binding notes (206 revised); `V200-CONFIRM-SHEET-001` all 27 ACCEPTed (2026-12-05). All owner review is complete.
- [x] F20-006 — App checks on the promoted corpus: N3 filter (1,715 words), level chips, conjugation of all 74 new verbs/adjectives, 353 usage notes on word pages and in Help search, progress/goals/plans/sessions counting the new words with N5/N4 results unchanged, browser tests (2026-12-05).
- [x] F20-004 — Promotion: 750 words into Master, V003001–V003750, corpus JE-MASTER-VOCABULARY-N3-3750 (owner authorization 2026-12-05).
- [x] R20-003 — Version identity 2.00.0 (owner approval 2026-12-05).
- [x] R20-004 — Release acceptance: npm test, 15-stage local verifier and GitHub CI run 47500597282 passed on `d36a91f`; merged as `930af67` (PR #88, tree identical); tag `v2.00.0`; GitHub release published (2026-12-05).

Promotion, merge, version change, tag and release each require explicit owner authorization.

## v2.10 — N3 grammar (provisional) and usage notes (released 2026-12-09)

Requirements baseline: `docs/requirements/v2.10-requirements.md` (approved 2026-12-07; the owner accepted every recommendation, OD-1 to OD-8). The scope is 12 N3 grammar patterns chosen by the owner from a ranked inventory and labelled "N3 (provisional)"; three grammar example sentences per pattern; usage notes from the 245 v2.00 teaching notes; and a selection-yield study instead of new words (Master stays 3,750). Merged from `feature/v2.10-n3-grammar` through PR #92.

- [x] R21-001 — Requirements baseline approved (2026-12-07).
- [x] R21-002 — Documentation alignment: README, roadmap, project memory and requirements describe v2.00.0 as released and v2.10 as current; draft release notes `docs/releases/v2.10.0.md` (2026-12-08).
- [x] F21-007 — Tooling: verifier on `feature/v2.10-*`, CI through PR #92; shared usage-note pipeline and sheet import rules (v1.90/v2.00 outputs unchanged); suite 3 min 21 s (2026-12-08).
- [x] F21-005 — Usage notes: all 245 teaching notes accounted for, 235 drafted (UN000354–UN000588) and 10 recorded with reasons; six usage sheets and one confirmation sheet decided; all 235 learner-facing (588 usage notes in all) (2026-12-07).
- [x] F21-006 — Selection-yield study: newspaper-rank ordering exhausted (5.3% selected); band 49 (83.0%) and ichi1 ordering (55.3%) reach words Master lacks; the recommendation is for the owner to decide in the next vocabulary release (2026-12-07).
- [x] F21-001 — Grammar inventory of 32 ranked candidates; owner selection sheet: 12 SELECT (GP000037–GP000048), 20 NOT NOW (2026-12-07).
- [x] F21-002 — The 12 patterns in the registry and Grammar Engine (9 generative, 3 detection-only); owner-confirmed verb limits for ために, ようにする and the passive (145 verbs); detection rules, existing GP000001–036 detection unchanged (hash-checked) (2026-12-07).
- [x] F21-003 — 12 explanations (HT000072–HT000083) and 36 grammar examples (SG000001–SG000036), AI-drafted by Claude Opus 5.5; grammar sheets 001–002 all ACCEPT, 16 owner corrections applied (2026-12-08). `V210-GRAMMAR-CONFIRM-SHEET-001`: the 3 explanations whose wording Claude completed from notes, all ACCEPT (2026-12-08). All owner review for v2.10 is complete.
- [x] F21-004 — Practice offers the 9 generative patterns; Planned Sessions add them with the learner's "Include N3 grammar" option (default sessions unchanged); detection-only patterns in sentence analysis and Help (2026-12-08).
- [x] R21-003 — Version identity 2.10.0 (owner approval 2026-12-08).
- [x] R21-004 — Release acceptance: npm test, 15-stage local verifier and GitHub CI run 48016934103 passed on `7cced7f`; merged as `a8fd415` (PR #92, tree identical to `05580f6`); tag `v2.10.0`; GitHub Release published (2026-12-09).

## v2.20 — everyday vocabulary and N5/N4 grammar explanations (released 2026-12-10)

Requirements baseline: `docs/requirements/v2.20-requirements.md` (approved 2026-12-09; the owner accepted every recommendation, OD-1 to OD-9). The scope is 750 new words (V003751–V004500) chosen from Source006 by the v2.10 study ordering (ichi1 first, then band 49), with kana headwords for "usually kana" entries; and bilingual explanations, Help topics and examples for the 24 N5/N4 grammar patterns that have none, with generators for the 10 that can be built from controlled forms. Work branch: `feature/v2.20-everyday-vocabulary`.

- [x] R22-001 — Requirements baseline approved (2026-12-09).
- [x] R22-002 — Documentation alignment: README, roadmap, project memory and requirements describe v2.10.0 as released and v2.20 as current; draft release notes `docs/releases/v2.20.0.md` (2026-12-09).
- [x] F22-007 — Tooling: verifier on `feature/v2.20-*`, CI through PR #95; shared pipelines with earlier outputs unchanged (hash-pinned).
- [x] F22-005 — Explanations, examples and Help topics for the 24 N5/N4 patterns: drafts done; `V220-GRAMMAR-SHEET-001` returned (41 ACCEPT, 19 owner corrections applied); `V220-GRAMMAR-CONFIRM-SHEET-001` all ACCEPT; all 41 items learner-facing, Help 107 topics (2026-12-09).
- [x] F22-006 — Generators and Practice for the 10 generative N5/N4 patterns; default Planned Sessions: implemented, 7,647 word/variant items, earlier generators / CF / AF / detection hash-unchanged; `V220-GRAMMAR-SHEET-002` returned (5 ACCEPT with corrections, applied); revised decisions on `V220-GRAMMAR-CONFIRM-SHEET-002` (2026-12-09).
- [x] F22-001 — Candidate ordering: 4,291 candidates, two ranked ichi1 then one band-49 (OD-2 amended by the owner, 2026-12-09).
- [x] F22-002 — Selection and complete-entry drafts (750 words, 2026-12-10).
- [x] F22-003 — Owner review: V220-REVIEW-SHEET-001–019 (750 ACCEPT, 179 revised by the owner's notes) and V220-CONFIRM-SHEET-001–004.
- [x] F22-004 — Promotion into Master (owner authorization 2026-12-10): V003751–V004500, corpus 4,500; learning in the app.
- [x] R22-003 — Version identity 2.20.0 (owner approval 2026-12-10).
- [x] R22-004 — Release acceptance: npm test, 15-stage local verifier and GitHub CI run 48518454099 passed on `2673b8e`; merged as `de81749` (PR #95, tree identical to `0c03ea9`, CI run 48519650464); tag `v2.20.0`; GitHub Release published 2026-12-10.

## v2.30 — N3 grammar completion and the owner's teaching notes (released 2026-12-11)

Requirements baseline: `docs/requirements/v2.30-requirements.md` (approved 2026-12-11; the owner accepted every recommendation, OD-1 to OD-8). The scope is the 20 N3 patterns deferred in v2.10 (GP000049 onward) and usage notes from the owner's recorded teaching notes; no vocabulary expansion.

- [x] R23-001 — Requirements baseline approved (2026-12-11).
- [x] R23-002 — Documentation alignment: README, roadmap, project memory and requirements describe v2.20.0 as released and v2.30 as current; draft release notes `docs/releases/v2.30.0.md` (2026-12-11).
- [x] F23-006 — Tooling: verifier on `feature/v2.30-*`, CI through PR #98; shared pipelines with earlier outputs unchanged (hash-pinned).
- [x] F23-001 — The 20 patterns in the registry with detection rules and near-miss tests (2026-12-11).
- [x] F23-002 — Explanations, examples and Help topics: HT000108–127, SG000054–091; grammar sheets 001–003 and confirm sheets 001–002 accepted; all 65 items learner-facing (2026-12-11).
- [x] F23-003 — Five generators (GP000049, 052, 061, 063, 064) in Practice, Rule Explanations and the N3 session option only; generation decisions and v2.20-verb limits accepted (2026-12-11).
- [x] F23-004 — Usage notes UN000589–640 (52) from the teaching notes; usage sheets 001–003, confirm sheet 001 and the teaching-scan sheet accepted (2026-12-11).
- [x] F23-005 — ファックス romaji corrected to fakkusu (V230-CORRECTION-SHEET-001 accepted, 2026-12-11).
- [x] R23-003 — Version identity 2.30.0 (owner approval 2026-12-11).
- [x] R23-004 — Release acceptance on `ab1528e`; merged `d2367f9` (PR #98), tag `v2.30.0`, GitHub Release 2026-12-11.

## v2.40 — everyday vocabulary continuation (released 2026-12-12)

Requirements baseline: `docs/requirements/v2.40-requirements.md` (approved 2026-12-11; the owner accepted every recommendation, OD-1 to OD-8). The scope is 750 words (V004501–V005250) in the v2.20 candidate order, a targeted verb-limits sheet for the new verbs and the デモ meaning correction; no new grammar or usage notes.

- [x] R24-001 — Requirements baseline approved (2026-12-11).
- [x] R24-002 — Documentation alignment: README, roadmap, project memory and requirements describe v2.30.0 as released and v2.40 as current; draft release notes `docs/releases/v2.40.0.md` (2026-12-11).
- [x] F24-007 — Tooling: verifier on `feature/v2.40-*`, CI through PR #101; shared pipelines with earlier outputs unchanged (hash-pinned).
- [x] F24-001 — Candidate continuation: the 110 overflow picks, then candidate 1,401 onward (2026-12-11).
- [x] F24-002 — Selection and complete-entry drafts (750 words; V240-REVIEW-SHEET-001 to 019 issued 2026-12-11).
- [x] F24-003 — Owner review: review sheets 001–019 (750 ACCEPT) and V240-CONFIRM-SHEET-001 (18 ACCEPT) imported (2026-12-12).
- [x] F24-004 — Promotion into Master and app integration (authorized and done 2026-12-12; Master 5,250).
- [x] F24-005 — Verb limits for the new verbs (V240-VERB-LIMITS-SHEET-001, 128 ACCEPT, imported 2026-12-12).
- [x] F24-006 — デモ (V004167) meaning correction (V240-CORRECTION-SHEET-001 ACCEPT, applied 2026-12-12).
- [x] R24-003 — Version identity 2.40.0 (owner approval 2026-12-12).
- [x] R24-004 — Release acceptance on `a5daf43`; merged `94de426` (PR #101), tag `v2.40.0`, GitHub Release 2026-12-12.

## v2.50 — conjugation correctness and depth (released 2026-12-12)

Requirements baseline: `docs/requirements/v2.50-requirements.md` (approved 2026-12-12; the owner approved every recommendation, OD-1 to OD-9). Scope: correct the honorific verbs' ます forms and imperative, engine support for 行く／くる compounds and なさる, a generation sheet for four N3 patterns, usage notes from the four v2.40 guidance notes, and 500 words (V005251–V005750).

- [x] R25-001 — Requirements baseline approved (2026-12-12).
- [x] R25-002 — Documentation alignment: README, roadmap, project memory describe v2.40.0 as released and v2.50 as current; draft release notes `docs/releases/v2.50.0.md` (2026-12-12).
- [x] F25-007 — Tooling: verifier on `feature/v2.50-*`, CI through the v2.50 PR (run 48935766116); shared pipelines with earlier outputs unchanged.
- [x] F25-001 — Honorific verb forms; V250-CONJUGATION-SHEET-001 accepted, OD-9 applicability applied (2026-12-12).
- [x] F25-002 — 行く／くる compounds and なさる; 恋する potential corrected to 恋できる by the owner (2026-12-12).
- [x] F25-003 — Generators for たびに, 最中に, うちに, ば～ほど; V250-GRAMMAR-SHEET-001 accepted, implemented (2026-12-12).
- [x] F25-004 — Usage notes UN000641–644 accepted on V250-USAGE-SHEET-001 (2026-12-12).
- [x] F25-005 — 490 words (pool exhausted, shortfall 10): drafts, owner review, confirmation; promotion authorized and done 2026-12-12 (Master 5,740).
- [x] F25-006 — Verb limits for the new verbs: V250-VERB-LIMITS-SHEET-001 accepted and merged (2026-12-12).
- [x] R25-003 — Version identity 2.50.0 (owner approval 2026-12-12).
- [x] R25-004 — Release acceptance on `bd5f07b`; merged `6dae907` (PR #104, after requirements PR #103), tag `v2.50.0`, GitHub Release 2026-12-12.

## v2.60 — correctness and consolidation (released 2026-12-14)

Requirements baseline: `docs/requirements/v2.60-requirements.md` (approved 2026-12-12; the owner approved every recommendation, OD-1 to OD-8). Scope: honorific and humble verbs in generated drills, the "usually kana" headword review of existing words (display field, canonical records unchanged), usage notes and Help revisions from the v2.50 guidance, the 手数 correction and 4 recorded words, and a vocabulary source study with no promotion. No new vocabulary batch.

- [x] R26-001 — Requirements baseline approved (2026-12-12).
- [x] R26-002 — Documentation alignment: README, roadmap, project memory describe v2.50.0 as released and v2.60 as current; draft release notes `docs/releases/v2.60.0.md` (2026-12-12).
- [x] F26-007 — Tooling: verifier on `feature/v2.60-*` (2026-12-12), CI passes on the v2.60 PR; shared pipelines with earlier outputs unchanged.
- [x] F26-001 — Honorific and humble verbs in generated patterns: なさる/承る in `KEIGO_SKIP`; V260-KEIGO-SHEET-001 56 ACCEPT, 122 exclusions applied (2026-12-12).
- [x] F26-002 — "Usually kana" headword review: V260-HEADWORD-SHEET-001 to 003, 91 ACCEPT, applied (2026-12-13).
- [x] F26-003 — Usage notes UN000645–UN000655 accepted on V260-USAGE-SHEET-001 (2026-12-12).
- [x] F26-004 — Help revisions for HT000117, HT000121, HT000126, HT000127 accepted on V260-HELP-SHEET-001 (2026-12-12).
- [x] F26-005 — 手数 corrected, V001600 安神 withdrawn, 損する/得する conjugation and verb limits applied; 夏バテ, とんかつ, 損する, 得する promoted 2026-12-13 on owner authorization (Master 5,744).
- [x] F26-006 — Vocabulary source study: 982 words judged (every 10th of the 9,811 unused Source006 words), yield 10.3%; report `docs/studies/v260-vocabulary-source-study.md` (2026-12-14).
- [x] R26-003 — Version identity 2.60.0 (owner approval 2026-12-14).
- [x] R26-004 — Release acceptance on `040a142`; merged `6f345df` (PR #107, after requirements PR #106), tag `v2.60.0`, GitHub Release 2026-12-14.

## v2.70 — verb drill correctness and everyday vocabulary (released 2026-12-15)

Requirements baseline: `docs/requirements/v2.70-requirements.md` (approved 2026-12-14; the owner approved every recommendation, OD-1 to OD-7). Scope: the owner's verb classes applied to the 6 base patterns, classification of the 515 unclassified verbs, 250 everyday words from Source006 spec1 ∪ gai1 with a rule pre-screen, usage notes from the v2.60 guidance, suite time under 6 minutes, and a report-only design study for the detection-only N3 patterns.

- [x] R27-001 — Requirements baseline approved (2026-12-14).
- [x] R27-002 — Documentation alignment; draft release notes `docs/releases/v2.70.0.md` (2026-12-14).
- [x] F27-005 — Tooling: verifier on `feature/v2.70-*`, disk cache for the shared v1.70 results, suite under 6 minutes on CI (3 min 17 s at release).
- [x] F27-001 — Verb classes in the base patterns: V270-BASE-SHEET-001/002, 342 verbs × 1,625 default drills left out; Help HT000010–015 (V270-HELP-SHEET-001/002).
- [x] F27-002 — 71 previously unclassified verbs classified (V270-CLASS-SHEET-001/002).
- [x] F27-003 — 250 words V005745–V005994 promoted 2026-12-15 on owner authorization (Master 5,994); limits for the 3 new verbs.
- [x] F27-004 — Usage notes UN000656–UN000671 (V270-USAGE-SHEET-001).
- [x] F27-006 — Design study for the detection-only N3 patterns (report only).
- [x] R27-003 — Version identity 2.70.0 (owner approval 2026-12-15).
- [x] R27-004 — Release acceptance on `5139381`; merged `e3902e4` (PR #110, after requirements PR #109), tag `v2.70.0`, GitHub Release 2026-12-15.

## v2.80 — first N3 noun-pattern generators and everyday vocabulary (released 2026-12-16)

Requirements baseline: `docs/requirements/v2.80-requirements.md` (approved 2026-12-15; the owner approved every recommendation, OD-1 to OD-7). Release notes: `docs/releases/v2.80.0.md`.

- [x] R28-001 — Requirements baseline approved (2026-12-15).
- [x] R28-002 — Documentation alignment; draft release notes `docs/releases/v2.80.0.md` (2026-12-15).
- [x] F28-007 — Tooling: verifier on `feature/v2.80-*`; parallel runner `npm run test:ci`; CI suite step 3 min 13 s on the release PR (the CI switch to `test:ci` carries over to v2.90).
- [x] F28-001 — Approved Help wording for HT000012, HT000013 and HT000015 (2026-12-15).
- [x] F28-002 — Noun-class side table (V280-NOUN-CLASS-SHEET-001 to 004, 138 ACCEPT).
- [x] F28-003 — てある result-state flag (V280-TEARU-SHEET-001, 38 ACCEPT).
- [x] F28-004 — Generators for GP000041, 042, 053, 054, 059 and 060 (11 frames, 176 confirmed renderings).
- [x] F28-005 — 150 everyday words, promoted as V005995–V006144 (Master 6,144).
- [x] F28-006 — Usage notes UN000672–UN000696.
- [x] R28-003 — Version identity 2.80.0 (2026-12-16).
- [x] R28-004 — Release acceptance on `75d74599`; merged `75a59d6` (PR #113, after requirements PR #112), tag `v2.80.0`, GitHub Release 2026-12-16.

## v2.90 — remaining noun-based N3 drills and the end of spec1 ∪ gai1 (released 2026-12-17)

Requirements baseline: `docs/requirements/v2.90-requirements.md` (approved 2026-12-17; the owner approved every recommendation, OD-1 to OD-7). Scope: PERIOD and CAUSE noun classes and generators for the Nの forms of GP000043, 055 and 066; hearsay そうだ (GP000051) inside the accepted Nによると frames; the remaining 1,340 spec1 ∪ gai1 candidates; usage notes from the v2.80 owner notes; a report-only note on the next vocabulary source; the CI switch to `npm run test:ci`.

- [x] R29-001 — Requirements baseline approved (2026-12-17).
- [x] R29-002 — Documentation alignment: README, roadmap, project memory describe v2.80.0 as released and v2.90 as current; draft release notes `docs/releases/v2.90.0.md` (2026-12-17).
- [x] F29-007 — Tooling: verifier on `feature/v2.90-*` (done); CI suite step 3 min 20 s (done); CI on `npm run test:ci` still open (needs a token with the `workflow` scope; carries over). CI on `npm run test:ci` done 2026-12-24 (PR #133, `d18ba2f`).
- [x] F29-001 — PERIOD, FAVOURABLE_CAUSE and UNFAVOURABLE_CAUSE noun classes: 85 rows accepted (V290-NOUN-CLASS-SHEET-001 to 003, 2026-12-17).
- [x] F29-002 — Generators for the Nの forms of GP000043, 055 and 066 (V290-GRAMMAR-SHEET-001 frames, V290-CONFIRM-SHEET-001 renderings; HT000078 revision live).
- [x] F29-003 — Hearsay そうだ in the accepted Nによると frames (167 noun drills across the four patterns).
- [x] F29-004 — Everyday vocabulary, rest of spec1 ∪ gai1: 268 words promoted (V006145–V006412, Master 6,412); verb limits for the 24 verbs accepted (V290-VERB-LIMITS-SHEET-001).
- [x] F29-005 — Usage notes from the v2.80 owner notes: UN000697–UN000720 (V290-USAGE-SHEET-001).
- [x] F29-006 — Next vocabulary source: options note (`docs/studies/v290-vocabulary-source-options.md`, report only).
- [x] R29-003 — Version identity 2.90.0 (owner approval 2026-12-17).
- [x] R29-004 — Release acceptance on `df15ade`; merged `d8940f9` (PR #116, after requirements PR #115), tag `v2.90.0`, GitHub Release 2026-12-17.

## v3.00 — every grammar pattern can be drilled (released 2026-12-18)

Requirements baseline: `docs/requirements/v3.00-requirements.md` (approved 2026-12-18; the owner approved every recommendation, OD-1 to OD-7). Scope: owner-ratified context items and generators for GP000050 ようだ, 056 はずだ, 057 らしい and 065 わけではない; the 1,621 spec2 rows of Source006; usage notes from the v2.90 owner notes; Help contrasts for the four topics; the CI switch to `npm run test:ci`.

- [x] R30-001 — Requirements baseline approved (2026-12-18).
- [x] R30-002 — Documentation alignment: README, roadmap, project memory describe v2.90.0 as released and v3.00 as current; draft release notes `docs/releases/v3.00.0.md` (2026-12-18).
- [x] F30-007 — Tooling: verifier on `feature/v3.00-*` (done 2026-12-18), CI on `npm run test:ci` (needs a token with the `workflow` scope), suite under 6 minutes. CI on `npm run test:ci` done 2026-12-24 (PR #133, `d18ba2f`).
- [x] F30-001 — Context items for the clause patterns (V300-CONTEXT-SHEET-001 to 004, 100 items, owner ACCEPT 2026-12-18).
- [x] F30-002 — Generators for GP000050, 056, 057 and 065 from the accepted items (no V300-CONFIRM-SHEET needed: every rendering change was owner wording).
- [x] F30-003 — The new patterns in Practice, Rule Explanations and the N3 option; default sessions unchanged (`tests/v300-generators.test.js`).
- [x] F30-004 — Everyday vocabulary from the spec2 rows (promotion needs owner authorization). 2026-12-18: all 1,619 candidates judged, 145 selected (9.0%); V300-REVIEW-SHEET-001 to 004 returned (145 ACCEPT); V300-VOCAB-CONFIRM-SHEET-001 returned (6 ACCEPT); promoted as V006413–V006557 (owner authorization 2026-12-18; Master 6,557). V300-VERB-LIMITS-SHEET-001 returned 2026-12-18 (20 ACCEPT with notes; 11 verbs' conditional ALLOWs held as CONTEXT; merged); 色とりどり attributive safeguard in place.
- [x] F30-005 — Usage notes from the v2.90 owner notes (UN000721–UN000755, 35 live; V300-USAGE-CONFIRM-SHEET-001 all ACCEPT 2026-12-18).
- [x] F30-006 — Help contrasts for HT000109, 115, 116 and 124 (V300-HELP-SHEET-001 accepted 2026-12-18; the HT000115 はずだ／わけだ contrast is live; HT000109, 116 and 124 already state their contrasts, re-checked against the drill items 2026-12-18).
- [x] R30-003 — Version identity 3.00.0 (owner approval 2026-12-18).
- [x] R30-004 — Release acceptance on `3f888a7`; merged `319074c` (PR #119, with requirements PR #118), tag `v3.00.0`, GitHub Release 2026-12-18.

## v3.10 — every grammar pattern has a generator (released 2026-12-22)

Requirements baseline: `docs/requirements/v3.10-requirements.md` (approved 2026-12-21; the owner approved every recommendation, OD-1 to OD-7). Scope: generators for the 14 N5/N4 patterns that have none, by three methods; the 3,241 news1-only rows of Source006; usage notes from the v3.00 owner notes; Help contrasts; CI on `test:ci`; the Pages site at release.

- [x] R31-001 — Requirements baseline approved (2026-12-21).
- [x] R31-002 — Documentation alignment: README, roadmap, project memory describe v3.00.0 as released and v3.10 as current; draft release notes `docs/releases/v3.10.0.md` (2026-12-21).
- [x] F31-008 — Tooling: verifier on `feature/v3.10-*` (done 2026-12-21), CI on `npm run test:ci` (needs a token with the `workflow` scope), the Pages site at release (done 2026-12-22 with owner approval: gh-pages = `web/` at `v3.10.0`, `f85f2ec`). CI on `npm run test:ci` done 2026-12-24 (PR #133, `d18ba2f`).
- [x] F31-001 — Engine-built generators for GP000007, 008, 009, 018, 019, 028 (V310-RULE-SHEET-001: 40 rows, all ACCEPT with notes 2026-12-21; 4 corrections applied; V310-CONFIRM-SHEET-001 accepted 2026-12-21).
- [x] F31-002 — Noun-list generators for GP000012, 020, 027 (V310-NOUN-SHEET-001: 87 nouns, all ACCEPT 2026-12-21; 9 renderings corrected).
- [x] F31-003 — Context-item generators for GP000010, 013, 032, 033, 034 (V310-CONTEXT-SHEET-001 to 005: 100 items, all ACCEPT 2026-12-21; 25 rows revised with owner wording; prompt lines confirmed on V310-CONFIRM-SHEET-001).
- [x] F31-004 — The new drills in default Planned Sessions: new pin `72295ab3…` in `tests/v310-generators.test.js`; the earlier pins reproduce unchanged with `{withoutV310:true}` (2026-12-21).
- [x] F31-005 — Everyday vocabulary from the news1-only rows. 2026-12-22: 286 selected from 3,241 rows; V310-REVIEW-SHEET-001 to 008 issued and returned (all 286 ACCEPT, 81 corrections); V310-VOCAB-CONFIRM-SHEET-001 accepted (5 rows); promoted with owner authorization as V006558–V006843 (Master 6,843). V310-VERB-LIMITS-SHEET-001 (14 new verbs) issued and returned 2026-12-22: all ACCEPT with notes, conditional ALLOWs held as CONTEXT.
- [x] F31-006 — Usage notes from the v3.00 owner notes: UN000756–UN000780 all live (V310-USAGE-SHEET-001 and V310-USAGE-CONFIRM-SHEET-001 accepted 2026-12-21; 11 owner rewrites); ゆうべ is a search-only reading for 昨夜.
- [x] F31-007 — Help contrasts (V310-HELP-SHEET-001: 6 rows ACCEPT 2026-12-21; 5 owner rewrites; live with the generators).
- [x] R31-003 — Version identity 3.10.0 (owner approval 2026-12-22): `package.json`, the three page labels, `tests/v310-version-identity.test.js`.
- [x] R31-004 — Release acceptance (owner approval 2026-12-22): serial `npm test` 448/448 and the local verifier (15 stages) pass on `4544687`; CI run 50980219548 passes; merged `f558eb3` (PR #122, with requirements PR #121), tag `v3.10.0`, GitHub Release 2026-12-22.

## v3.50 — practising in context (released 2026-12-26)

Requirements: `docs/requirements/v3.50-requirements.md` (approved 2026-12-24, all recommendations, OD-1 to OD-6; renumbered from v3.40 on 2026-12-26).

- [x] R35-001 — Requirements baseline approved (2026-12-24).
- [x] R35-002 — Documentation alignment and draft release notes (`docs/releases/v3.50.0.md`, 2026-12-26).
- [x] F35-001 — Context drills in manual Practice (390 items). Built 2026-12-26; `V350-UI-SHEET-001` returned the same day, 8 ACCEPT, corrections applied, rounds resume.
- [x] F35-002 — Every accepted item reachable in pattern practice (2026-12-26): 42 items that were never shown (40 GP000045, 2 GP000065) follow their word as extra questions; ordinary drills unchanged for all 68 patterns.
- [x] F35-003 — Item-level progress for context drills (2026-12-26): optional `contextItemId` on attempts, and the "Practised X of N" line.
- [x] F35-004 — Usage notes from the v3.30 owner notes. 9 drafts (UN000817–UN000825) from all 166 notes; `V350-USAGE-SHEET-001` returned 2026-12-26, 9 ACCEPT (4 owner rewrites); 9 notes live. Grammar points for a later Help check: `docs/reviews/v350-grammar-points.md`.
- [x] F35-005 — Vocabulary: none (OD-5 a; Source006 used up).
- [x] F35-006 — Tooling: verifier on `feature/v3.50-*` (done 2026-12-26); the Pages site serves `web/` at `v3.50.0` (gh-pages `340e889`, owner approval 2026-12-26).
- [x] R35-003 — Version identity 3.50.0 (owner approval 2026-12-26): `package.json`, the three page labels, `tests/v350-version-identity.test.js`.
- [x] R35-004 — Release acceptance (owner approval 2026-12-26): local verifier 15/15 and CI run 51914105880 (463/463) pass on `b6bfb99`; merged `a27ff40` (PR #138), tag `v3.50.0`, GitHub Release 2026-12-26.

## v3.70 — Help example translations (in development)

Requirements: `docs/requirements/v3.70-requirements.md` (approved 2026-12-27, all recommendations, OD-1 to OD-6).

- [x] F37-001 — 90 more examples show their accepted reading and translation (grammar examples SG…).
- [ ] F37-002, F37-004 — 118 sentences drafted; `V370-EXAMPLE-SHEET-001` and `-002` (59 rows each) issued 2026-12-27. One sentence change proposed (HX000101).
- [x] F37-003 — The 25 form examples stay as they are (OD-4 a).
- [x] F37-005 — Verifier on `feature/v3.70-*`.
- [ ] R37-003 version identity, R37-004 release acceptance (owner approval).

## v3.60 — Help pages check (released 2026-12-27)

Requirements: `docs/requirements/v3.60-requirements.md` (approved 2026-12-26, all recommendations, OD-1 to OD-6).

- [x] F36-001 — Help pages show the linked sentences with reading and translation; every topic now shows an example.
- [x] F36-002 — The 24 examples that are corpus sentences show their translation; 234 stay in Japanese only (OD-2 a).
- [x] F36-003, F36-004 — Additions to HT000080, 073, 011, 075 and 093: `V360-HELP-SHEET-001` (10 rows) issued 2026-12-26. Live 2026-12-27 (V360-HELP-SHEET-001, 10 ACCEPT).
- [x] F36-005 — Practice statements and overlapping topics checked; no revision needed. Record: `docs/reviews/v360-help-check.md`.
- [x] F36-006 — Verifier on `feature/v3.60-*`, with the Help browser test.
- [x] R36-003 — Version identity 3.60.0 (owner approval 2026-12-27): `package.json`, the three page labels, `tests/v360-version-identity.test.js`.
- [x] R36-004 — Release acceptance (owner approval 2026-12-27): verifier 16/16 and CI on `236096d`; PR #142.
- [x] Merged `08a9b73` (PR #142), tag `v3.60.0`, GitHub Release, and Pages (gh-pages `5f4b621`), each with owner approval 2026-12-27.

## v3.50.1 — kanji forms review (released 2026-12-26)

- [x] Kanji forms, usage hints and 16 meaning corrections from the three UNIT-KANJI sheets (see v3.40 below).
- [x] Version identity 3.50.1 (owner approval 2026-12-26): `package.json`, the three page labels, `tests/v3501-version-identity.test.js`.
- [x] Release acceptance (owner approval 2026-12-26): local verifier 15/15 and CI run 51921116310 (464/464) pass on `2453cb9`; release PR #140.
- [x] Merged `8511c50` (PR #140), tag `v3.50.1`, GitHub Release, and Pages (gh-pages `dafa43b`), each with owner approval 2026-12-26.

## v3.40 — unit study (released 2026-12-26)

- [x] Units and How to use tabs merged (PR #136, `dfbc388`).
- [x] Version identity 3.40.0 (owner approval 2026-12-26).
- [x] Owner review of `web/data/unit-kanji-forms.js`: `UNIT-KANJI-SHEET-001` and `-002` returned 2026-12-26, 270 ACCEPT; by the notes 106 kept, 3 changed, 161 removed; 16 meaning corrections. Released in v3.50.1.
- [x] `UNIT-KANJI-CONFIRM-SHEET-001`: 9 usage hints, returned 2026-12-26, 9 ACCEPT (5 owner rewrites), applied.
- [x] Tag `v3.40.0` on `0926d46` (PR #137) and GitHub Release (2026-12-26).

## v3.30 — context drills, completed (released 2026-12-24)

Requirements: `docs/requirements/v3.30-requirements.md` (approved 2026-12-24, all recommendations, OD-1 to OD-6).

- [x] R33-001 — Requirements baseline approved (2026-12-24).
- [x] R33-002 — Documentation alignment: README, roadmap and project memory describe v3.20.0 as released and v3.30 as current (2026-12-24).
- [x] F33-001 — Context items for the 160 older CONTEXT cells (v2.10–v2.40 verb-limit tables). Drafted 2026-12-24 (136 owner sentences verbatim, 8 owner phrases completed, 16 Claude drafts); `V330-PAIR-SHEET-001`–`004` returned 2026-12-24: 159 ACCEPT (38 owner corrections), V330P110 REJECT (stays CONTEXT). Wired 2026-12-24: 159 items in manual Practice, Rule Explanations and the N3 setting.
- [x] F33-002 — Usage notes from the v3.20 owner notes. 6 drafts (UN000811–UN000816) from 36 pool notes; `V330-USAGE-SHEET-001` returned 2026-12-24, all accepted (UN000812 in the owner's wording); 6 notes live.
- [x] F33-003 — Help check for HT000072, 073, 080, 092, 102 and 108: done 2026-12-24, no revision needed, so no sheet (`docs/reviews/v330-help-check.md`).
- [x] F33-004 — Access: context items keep the v3.20 access (OD-4 a).
- [x] F33-005 — Vocabulary: none in v3.30 (OD-5 a; Source006 is used up).
- [x] F33-006 — Tooling: verifier on `feature/v3.30-*` (done 2026-12-24); the Pages site serves `web/` at `v3.30.0` (gh-pages `88ff8be`, owner approval 2026-12-24). CI on `npm run test:ci` done 2026-12-24 (PR #133, `d18ba2f`).
- [x] R33-003 — Version identity 3.30.0 (owner approval 2026-12-24): `package.json`, the three page labels, `tests/v330-version-identity.test.js`.
- [x] R33-004 — Release acceptance: serial `npm test` 454/454 and the local verifier 15/15 on `4189b3d` (2026-12-24); release PR #130, CI run 51489012627 green. Merged `8c18b9e` (main CI 51504854936), tag `v3.30.0`, GitHub Release 2026-12-24.

## v3.20 — drills in context (released 2026-12-23)

Requirements: `docs/requirements/v3.20-requirements.md` (approved 2026-12-22, all recommendations, OD-1 to OD-6).

- [x] R32-001 — Requirements baseline approved (2026-12-22).
- [x] R32-002 — Documentation alignment: README, roadmap and project memory describe v3.10.0 as released and v3.20 as current (2026-12-22).
- [x] F32-001 — Clause-form drills for GP000043, 055 and 066 (60 context items). Drafted; `V320-CONTEXT-SHEET-001`–`003` issued 2026-12-22. Returned 2026-12-22 and imported (all accepted). Wired 2026-12-23 (manual Practice, Rule Explanations, N3 setting): all 60 live; V320C040 shows its ironic label (`V320-CONFIRM-SHEET-001` accepted 2026-12-23, owner zh verbatim).
- [x] F32-002 — Context items for the 72 CONTEXT verb-pattern pairs from v2.90–v3.10. Drafted (65 owner sentences verbatim); `V320-PAIR-SHEET-001`–`002` issued 2026-12-22. Returned 2026-12-22 and imported (all accepted, V320P014 rejected); wired 2026-12-23: the 71 items are drilled in manual Practice, Rule Explanations and the N3 setting; each cell stays CONTEXT (the bare verb is still refused).
- [x] F32-003 — Usage notes from the v3.10 owner notes. 30 drafts (UN000781–UN000810) from 97 pool notes; `V320-USAGE-SHEET-001` returned 2026-12-23, all accepted (11 owner rewrites); 30 notes live.
- [x] F32-004 — Help contrasts 間／間に and おかげで／せいで. The contrasts are already present; HT000078's "not drilled" sentences are revised on `V320-HELP-SHEET-001` (issued 2026-12-22, accepted); the revision is live since 2026-12-23, with the clause items it describes.
- [x] F32-005 — Vocabulary: none in v3.20 (OD-5 a; Source006 is used up).
- [x] F32-006 — Tooling: verifier on `feature/v3.20-*` (done 2026-12-22), CI on `npm run test:ci` (needs the `workflow` scope), the Pages site at release (owner approval 2026-12-23: gh-pages `3e64079` serves `web/` at v3.20.0). CI on `npm run test:ci` done 2026-12-24 (PR #133, `d18ba2f`).
- [x] R32-003 — Version identity 3.20.0 (owner approval 2026-12-23): `package.json`, the three page labels, `tests/v320-version-identity.test.js`.
- [x] R32-004 — Release acceptance (owner approval 2026-12-23): serial `npm test` 451/451 and the local verifier (15 stages) pass on `19611e7`; CI run 51289702057 passes; merged `2f233be` (PR #126, with requirements PR #125), tag `v3.20.0`, GitHub Release 2026-12-23.
