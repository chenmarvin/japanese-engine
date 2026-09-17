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

Current conceptual pipeline:

```text
Master Vocabulary → Conjugation (CF) → Grammar (GP)
        │                                │
        └────────────→ Sentence Pattern (SP) / Expression (EP)
                                         │
                                  Core Examples / Practice
CF / GP / SP / EP ←──────────────→ Help / Reference
```

Layers are distinct but traceable. Generated forms are not vocabulary records. GP is a productive grammatical construction; SP is sentence-level structural relation/pattern; EP represents formulaic expressions and discourse markers. Do not duplicate layers merely to increase coverage. Linguistic logic stays separate from UI. Stable IDs must not be casually renumbered. JLPT level is project curriculum classification, not an official fixed vocabulary list.

Stable ID families: `V######`, `S######`, `CF###`, `GP######`, `HT######`, `SP######`, `EP######`.

## Released baselines
- v0.1.0: first verified prototype.
- v0.2.0: 200 Master Vocabulary `V000001–V000200` + exactly 200 Core Examples, one primary example per vocabulary.
- v0.3.0: CF001–CF017 Conjugation Engine; 15 paradigms × 17 forms = 255 verified surfaces.
- v0.4.0: GP000001–GP000006 Grammar Engine; 6 patterns × 6 representative paradigms = 36 generated expressions.
- v0.5.0: HT000001–HT000016 Help/Reference, Help Engine/UI and CF/GP cross-links, plus structured generated readings.
- v0.6.0: Sentence Engine Phase 2 release at merge commit `ae414409cb5d05270419eac99be9f0121483ccbe`; annotated tag `v0.6.0`. Frozen controlled baseline: 200 V, 200 Core Examples, CF001–CF017, GP000001–GP000010, SP000001–SP000016, EP000001–EP000007 and HT000001–HT000016. User verified full automated suite before release. Analytical coverage is 200/200 with structural SP=191/200, detected GP=7/200 and EP=7/200.

The v0.6.0 tag intentionally remains immutable even though some documentation in that tag contains earlier Phase 2 taxonomy/metrics. Correct documentation forward; do not rewrite the published tag.

## v0.6 final controlled taxonomy
### Grammar Patterns
GP000001–GP000006 remain the original generative-from-bare-verb Grammar Engine set. GP000007–GP000010 are controlled productive/context constructions detected in sentences but not generated from a bare verb:
- GP000007 `あまり～ません`
- GP000008 `もう～ました`
- GP000009 `まだ～ていません`
- GP000010 `～けれども、～`

Grammar Engine `applyAll()` intentionally generates only GP000001–GP000006.

### Sentence Patterns
SP000001–SP000016 are controlled structural patterns. Phase 2 additions include:
- SP000014 な-adjective attributive noun relation (`AなNです`)
- SP000015 location-state with `にいます／いました`
- SP000016 location question `Xはどこですか`

SP000005 remains action-location で. SP000012 separately represents means/instrument で. SP000006 remains companion と and SP000013 separately represents quotation と. These semantic distinctions must remain controlled.

### Expression / Discourse Patterns
EP000001–EP000007:
- EP000001 `だから`
- EP000002 `おはようございます`
- EP000003 `こんにちは`
- EP000004 `こんばんは`
- EP000005 `すみません`
- EP000006 `ごめんなさい`
- EP000007 `また明日`

Quoted greetings are excluded from utterance-level EP detection.

### Verified v0.6 analytical baseline
User-verified audit:
- 200/200 Core Examples have at least one controlled SP, GP or EP analysis.
- structural SP coverage: **191/200**
- detected GP coverage: **7/200**
- EP coverage: **7/200**
- multi-SP sentences: **26**
- SP+GP sentences: **3**
- no SP/GP but EP-covered: **5** — S000091, S000092, S000093, S000096, S000100.

Do not force these five formulaic examples into artificial SPs. Controlled analytical coverage is not a claim of complete syntactic parsing.

## Current v0.7 development
Branch `feature/v0.7-controlled-coverage` was created from frozen `v0.6.0`. Package is `0.7.0-dev`.

### Phase 1 — Help/Reference integration
Implemented and user verified on 2026-09-17:
- Help registry expanded append-only from HT000001–HT000016 to **HT000001–HT000027**.
- Existing Help IDs remain stable.
- Help traceability now supports `cfRefs`, `gpRefs`, `spRefs`, `epRefs`.
- Help Engine supports reverse retrieval from CF/GP/SP/EP and multilingual/reference search.
- New Help topics cover GP000007–GP000010, SP000014–SP000016, EP000001–EP000007 and the CF/GP/SP/EP layer model.
- User ran complete `npm test`; all suites passed with the new Help assertions and the existing 200/200 analytical audit unchanged.

Current controlled content: 200 V, 200 Core Examples, 17 CF, 10 GP, 16 SP, 7 EP, **27 HT**.

## Next architectural step — v0.7 Phase 2 controlled N5 expansion
Do not simply append an arbitrary number of words. First define a finite project-controlled N5 target set and explicit coverage rules. Then expand canonical Vocabulary, one primary Core Example per vocabulary, and only add CF/GP/SP/EP/Help concepts when the corpus demonstrates a real controlled need.

Key requirements:
1. Preserve V000001–V000200 and all released stable IDs; append only.
2. Define target-set provenance and inclusion rules. JLPT does not publish an official fixed vocabulary list, so project N5 membership must be explicit and reproducible.
3. Maintain canonical vocabulary versus generated-form separation.
4. Keep one primary Core Example per Master Vocabulary record unless the data model is deliberately revised and tested.
5. Audit new examples through SP/GP/EP without inventing patterns solely to achieve a percentage.
6. Expand Help whenever new learning rules, exceptions, contrasts or terminology stabilize.
7. Add deterministic tests for target completeness, uniqueness, references and analytical coverage.

## Help/Reference standing requirement
Help is a Japanese-learning reference manual, not app instructions. Useful concepts/rules/exceptions/terminology/usage notes/contrasts/common errors arising from Vocabulary/CF/GP/SP/EP/examples/JLPT should be considered for Help. Preserve controlled terminology, stable IDs and cross-layer links.

## Workflow
Requirement → decision → feature branch → tests → review → PR/merge → release verification → tag.

Work on `feature/v0.7-controlled-coverage` for v0.7 development. Do not silently modify unrelated files. Avoid broad local `git add .` because untracked utility scripts/backups may exist. Connector writes cannot execute the user's local `npm test`; only claim tests passed when user supplies output or CI evidence exists. Final merge/tag actions require explicit user authorization.
