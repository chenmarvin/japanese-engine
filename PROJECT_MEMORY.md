# Japanese Engine — Persistent Project Memory

**Purpose:** Current cross-session handoff context for humans and coding agents.  
**Repository:** `chenmarvin/japanese-engine`  
**Current development branch:** `feature/v0.7-controlled-coverage`  
**Current package:** `0.7.0-dev`  
**Last synchronized:** 2026-09-17

> Git commits/tags and verified tests are stronger evidence than stale prose. Read recent `docs/development/implementation-log.md` as well.

## Session continuation rule
1. Read this file first.
2. Read the recent relevant implementation log.
3. Inspect branch/recent commits/affected source/tests before changes.
4. Preserve stable IDs and layer separation.
5. Update this memory after material architecture/release/invariant changes.
6. Final merge/tag requires explicit user authorization.

## Product goal and architecture
Japanese Engine is a finite-canonical-content + reusable-rule Japanese learning system, initially JLPT N5→N4→N3→N2, later Professional Japanese/N1. Explanations support JA, zh-TW and EN.

```text
Master Vocabulary → Conjugation (CF) → Grammar (GP)
        │                                │
        └────────────→ Sentence Pattern (SP) / Expression (EP)
                                         │
                                  Core Examples / Practice
CF / GP / SP / EP ←──────────────→ Help / Reference
```

Layers are distinct but traceable. Generated forms are not vocabulary records. GP is productive/context grammar; SP is sentence-level structural relation/pattern; EP is formulaic/discourse content. Do not duplicate layers merely to increase coverage. Linguistic logic stays separate from UI. Stable IDs must not be casually renumbered. JLPT level is a project curriculum classification, not an official fixed vocabulary list.

Stable ID families: `V######`, `S######`, `CF###`, `GP######`, `HT######`, `SP######`, `EP######`.

## Released baselines
- v0.1.0: first verified prototype.
- v0.2.0: aggregate Master Vocabulary V000001–V000200 + exactly 200 Core Examples. Important: `web/data/vocabulary.js` itself is the original 50-record seed; the released 200-record corpus is the aggregate of that seed plus released vocabulary batches through N5-B007.
- v0.3.0: CF001–CF017; 15 paradigms × 17 forms = 255 verified surfaces.
- v0.4.0: GP000001–GP000006 Grammar Engine; 6 × 6 = 36 generated expressions.
- v0.5.0: HT000001–HT000016 Help/Reference plus structured readings.
- v0.6.0: Sentence Engine Phase 2 release at merge `ae414409cb5d05270419eac99be9f0121483ccbe`; annotated tag `v0.6.0`. Frozen taxonomy: 200 V, 200 Core Examples, 17 CF, 10 GP, 16 SP, 7 EP, 16 HT. Frozen analytical baseline: 200/200; structural SP=191/200, GP=7/200, EP=7/200.

The v0.6.0 tag is immutable. Correct documentation forward rather than rewriting the published tag.

## v0.6 controlled taxonomy
GP000001–GP000006 are generative from bare verbs. GP000007–GP000010 are detection-only productive/context constructions: `あまり～ません`, `もう～ました`, `まだ～ていません`, `～けれども、～`. Grammar Engine generation remains GP000001–GP000006 only.

SP000001–SP000016 include SP000014 `AなNです`, SP000015 location-state `Lにいます／いました`, and SP000016 `Xはどこですか`. SP000005 action-location で remains distinct from SP000012 means/instrument で; SP000006 companion と remains distinct from SP000013 quotation と.

EP000001–EP000007 are `だから`, three greetings, `すみません`, `ごめんなさい`, `また明日`. Quoted greetings are excluded from utterance-level EP detection.

The five v0.6 examples with no SP/GP but valid EP coverage remain S000091, S000092, S000093, S000096 and S000100. Do not create artificial SPs for them.

## Current v0.7 development
Branch `feature/v0.7-controlled-coverage` was created from frozen v0.6.0. Package is `0.7.0-dev`.

### Help/Reference expansion
Help is append-only through **HT000029**. HT000017–HT000027 integrate released Phase 2 GP/SP/EP concepts and layer separation. HT000028 documents GP000011 `Vた後で～`; HT000029 documents SP000017 nominal-predicate questions. Help schema/engine supports `cfRefs`, `gpRefs`, `spRefs`, `epRefs` and multilingual/reference search.

### N5 target and controlled expansion
`web/data/n5-target.js` defines project target `JE-N5-TARGET-001`; target membership is an Engine curriculum decision, not an official JLPT list. The released V000001–V000200 aggregate is the seed. Candidate Batch 001 contains 100 candidate records; deterministic canonical-key reconciliation reports 67 present / 33 missing.

`N5-REVIEW-001` currently accepts all 33 exact-key-missing candidates, and N5-B008 promotes those accepted records append-only to V000201–V000233 with candidate/review traceability. This review mechanism is mechanically derived from exact-key absence and remains a release-readiness methodology debt: exact-key missing is not by itself proof of lexical novelty, and aliases/orthographic variants should be considered. Candidate source metadata naming public study lists is planning/provenance metadata and must not be represented as independently source-audited until source evidence is verified.

Each V000201–V000233 has exactly one Core Example S000201–S000233. `web/data/master-vocabulary.js` exposes the **current 233-record aggregate corpus** while preserving the historical 200-record aggregate baseline separately. The original `vocabulary.js` seed remains 50 records.

### v0.7 linguistic additions and hardening
- GP000011 `Vた後で～`, category temporal-sequence, detection-only; Grammar Engine still generates only GP000001–GP000006 and remains 36 expressions.
- SP000017 nominal-predicate question `XはYですか／Xは何ですか`; SP000016 retains precedence for `Xはどこですか`.
- SP000007 recognizes controlled clock-time `TにV` cases such as `九時に始まります`.
- SP000015 recognizes controlled location-state cases such as `午前は学校にいます`.
- Particle evidence masks temporal `後で` from SP000005 and quoted content from surrounding-clause で evidence.
- Subject-が detection masks controlled lexical `が` sequences so `左へ曲がります` does not falsely become SP000008.

GP000011 legitimately changes the current analysis of the historical 200 examples: detected GP becomes **8/200** and SP+GP becomes **4**, while analytical coverage remains 200/200. This is a forward semantic improvement, not a change to frozen v0.6 release history.

### Current verified v0.7 acceptance
User verified full `npm test` green after integration:
- historical aggregate vocabulary baseline: 200 records V000001–V000200
- current Master Vocabulary: **233** records V000001–V000233
- Core Examples: **233/233**, exactly one primary example per vocabulary
- CF: 17
- GP: **11**; generative subset still GP000001–GP000006 = 36 generated expressions
- SP: **17**
- EP: 7
- Help: **29**
- historical 200-example current-engine analysis: analytical 200/200, structural 191/200, GP 8/200, EP 7/200
- Batch 008 analytical audit: 31/33
- formal v0.7 analytical acceptance: **231/233**
- reviewed intentional gaps: S000230 `左へ曲がります。` and S000232 `今、勉強します。`

Do not create SP/GP/EP solely to turn 231/233 into 233/233. Controlled analytical coverage is not complete syntactic parsing.

## Release-readiness debts before v0.7 release
1. Audit Candidate Batch 001 provenance. Do not claim public-list cross-check as verified unless actual source evidence is reviewed.
2. Revisit `N5-REVIEW-001`: current code mechanically accepts exact canonical-key-missing candidates. Explicit per-candidate decisions/alias review would be stronger release evidence.
3. Harden GP000011 detection against false positives with positive/negative regression cases beyond current corpus evidence.
4. Review remaining stale design/UI documentation for 200/27/10/16-era counts and update forward where appropriate.
5. Keep historical 200 baseline tests separate from current 233 corpus tests.
6. Final PR/merge/tag requires fresh explicit user authorization.

## Help/Reference standing requirement
Help is a Japanese-learning reference manual, not app instructions. Useful concepts/rules/exceptions/terminology/usage notes/contrasts/common errors arising from Vocabulary/CF/GP/SP/EP/examples/JLPT should be considered for Help. Preserve controlled terminology, stable IDs and cross-layer links.

## Workflow
Requirement → decision → feature branch → tests → review → PR/merge → release verification → tag.

Work on `feature/v0.7-controlled-coverage` for v0.7 development. Do not silently modify unrelated files. Avoid broad local `git add .`. Connector writes cannot execute local `npm test`; only claim tests passed when user supplies output or CI evidence exists. Final merge/tag actions require explicit user authorization.
