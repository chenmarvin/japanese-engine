# Japanese Engine — Persistent Project Memory

**Purpose:** Current cross-session handoff context for humans and coding agents.  
**Repository:** `chenmarvin/japanese-engine`  
**Current development branch:** `feature/v0.8-n5-curriculum-expansion`  
**Current package:** `0.8.0-dev`  
**Last synchronized:** 2026-09-18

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
- v0.2.0: aggregate Master Vocabulary V000001–V000200 + exactly 200 Core Examples. `web/data/vocabulary.js` itself is the original 50-record seed; the released 200-record corpus is the aggregate of that seed plus vocabulary batches through N5-B007.
- v0.3.0: CF001–CF017; 15 paradigms × 17 forms = 255 verified surfaces.
- v0.4.0: GP000001–GP000006 Grammar Engine; 6 × 6 = 36 generated expressions.
- v0.5.0: HT000001–HT000016 Help/Reference plus structured readings.
- v0.6.0: Sentence Engine Phase 2 at merge `ae414409cb5d05270419eac99be9f0121483ccbe`; 200 V / 200 S / 17 CF / 10 GP / 16 SP / 7 EP / 16 HT; frozen analytical baseline 200/200.
- **v0.7.0:** controlled N5 corpus expansion at merge `6a3d6968b8ac9ffa0023dee3c95060c61768d535`; annotated tag `v0.7.0`, user verified. Released content: **233 V / 233 Core Examples / 17 CF / 11 GP / 17 SP / 7 EP / 29 HT**. Formal controlled analytical acceptance **231/233**, with deliberate gaps S000230 `左へ曲がります。` and S000232 `今、勉強します。`.

Released tags are immutable. Correct documentation forward rather than rewriting published tags.

## v0.7 released architecture
GP000001–GP000006 remain the only bare-verb generative Grammar Engine patterns (36 generated expressions). GP000007–GP000011 are detection-only productive/context constructions. GP000011 is `Vた後で～` and uses CF005 traceability.

SP000001–SP000017 preserve distinct structural roles. SP000017 is nominal-predicate question `XはYですか／Xは何ですか`; SP000016 retains precedence for `Xはどこですか`. Particle evidence distinguishes action-location で, means/instrument で, temporal 後で, companion/quotation と, and controlled lexical/discourse lookalikes.

EP000001–EP000007 remain formulaic/discourse patterns. Help is append-only through HT000029 with CF/GP/SP/EP cross-reference support.

The v0.7 N5 expansion established a controlled pipeline:
`candidate inventory → deterministic reconciliation → explicit lexical review → append-only promotion → Core Example → analytical audit`.

Candidate Batch 001 contained 100 records: 67 canonically present and 33 missing against the released 200-record aggregate. `N5-REVIEW-001` contains **33 explicit lexical decisions**, all accepted for that release. Public study-list evidence is curriculum evidence only; the project explicitly does **not** claim an official JLPT vocabulary list. N5-B008 promoted the accepted set append-only to V000201–V000233 with candidate/review traceability.

`web/data/master-vocabulary.js` is the current aggregate corpus entry point. The historical 200-record aggregate remains independently tested. Exactly one primary Core Example exists for each released vocabulary record through S000233.

## Current v0.8 development
Branch `feature/v0.8-n5-curriculum-expansion` starts from released v0.7.0/main. Package is `0.8.0-dev`.

### v0.8 objective
Continue building the finite controlled N5 curriculum beyond 233 vocabulary records using the v0.7 evidence pipeline rather than bulk-importing an alleged official list. New candidate batches must:
- preserve released V000001–V000233 and S000001–S000233 unchanged;
- reconcile canonical keys against the **current released 233-record corpus**;
- explicitly review missing candidates, including aliases/orthographic variants where relevant;
- preserve candidate/review/promotion traceability;
- add exactly one primary Core Example for every promoted vocabulary record;
- analytically audit examples without inventing SP/GP/EP merely to increase coverage;
- add Help content when genuinely new controlled Japanese-learning concepts arise.

### v0.8 first planned slice
Create **N5 Candidate Batch 002** as a new, non-overlapping candidate inventory, reconcile it against the v0.7 released 233-record corpus, then stop at the review gate before promotion. Candidate provenance and review evidence must be auditable and must distinguish public study-list evidence from project curriculum decisions.

## Help/Reference standing requirement
Help is a Japanese-learning reference manual, not app instructions. Useful concepts/rules/exceptions/terminology/usage notes/contrasts/common errors arising from Vocabulary/CF/GP/SP/EP/examples/JLPT should be considered for Help. Preserve controlled terminology, stable IDs and cross-layer links.

## Engineering quality rule
User verification is not the discovery mechanism for foreseeable integration failures. Before handing a material slice to the user, inspect downstream tests/dependencies and close predictable invariant breaks. Preferred sequence: **inspect → derive → impact-map → design → implement complete atomic slice → focused regression → integration reasoning → user full-suite verification**. Historical/provenance tests must use an immutable release snapshot rather than a mutable current aggregate. When a failure occurs, capture its root cause and generalize the prevention rule instead of only patching the symptom.

## Workflow
Requirement → decision → feature branch → tests → review → PR/merge → release verification → tag.

Work on `feature/v0.8-n5-curriculum-expansion` for v0.8 development. Do not silently modify unrelated files. Avoid broad local `git add .`. Connector writes cannot execute local `npm test`; only claim tests passed when user supplies output or CI evidence exists. Final merge/tag actions require explicit user authorization.
