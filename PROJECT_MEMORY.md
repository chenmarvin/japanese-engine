# Japanese Engine — Persistent Project Memory

**Purpose:** Current cross-session handoff context for humans and coding agents.  
**Repository:** `chenmarvin/japanese-engine`  
**Current development branch:** `feature/v0.6-sentence-engine`  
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
Master Vocabulary → Conjugation (CF) → Grammar (GP) → Sentence Pattern (SP) / Sentence Engine → Core Examples / Practice
                                      ↕ Help / Reference
```

Layers are distinct but traceable. Generated forms are not vocabulary records. GP is a grammatical construction attached to a predicate; SP is sentence-level structural relation/pattern and must not duplicate GP merely to increase coverage. Linguistic logic stays separate from UI. Stable IDs must not be casually renumbered. JLPT level is project curriculum classification, not an official fixed vocabulary list.

Stable ID families: `V######`, `S######`, `CF###`, `GP######`, `HT######`, `SP######`.

## Released baselines
- v0.1.0: first verified prototype.
- v0.2.0: 200 Master Vocabulary `V000001–V000200` + exactly 200 Core Examples, one primary example per vocabulary.
- v0.3.0: CF001–CF017 Conjugation Engine; 15 paradigms × 17 forms = 255 verified surfaces.
- v0.4.0: GP000001–GP000006 Grammar Engine; 6 patterns × 6 representative paradigms = 36 generated expressions.
- v0.5.0: merged to main at `9aa8ca43fcd4a9d43ccfaefd9c5377f1e29e397d`, annotated tag `v0.5.0`. Adds HT000001–HT000016 Help/Reference, Help Engine/UI and CF/GP cross-links, plus structured generated readings. User verified 12-suite release baseline.

## Current v0.6 development — Sentence Engine
Branch `feature/v0.6-sentence-engine` was created from frozen `v0.5.0`. `package.json` is `0.6.0-dev`.

### Controlled Sentence Patterns
SP000001–SP000011 currently exist:
- SP000001 `XはYです` topic + nominal predicate
- SP000002 `XはAです` topic + adjective predicate
- SP000003 `XをV` object + verb
- SP000004 `Xへ／にV` destination + motion verb
- SP000005 `XでV` action location + verb
- SP000006 `XとV` companion + verb
- SP000007 `TにV` time point + verb
- SP000008 `XがV／A` subject + predicate
- SP000009 `(Lに)Xがあります／います` existence
- SP000010 `Xが好き／嫌い／上手／下手／分かる` preference/ability/understanding
- SP000011 `XにV` verb-governed target/endpoint

### Multi-layer Sentence analysis
The Sentence Engine now retains backward-compatible `detectPattern` while also exposing multiple structural SP matches, surface-detected controlled GP matches, canonical `grammarLinks`, vocabulary traceability and structured `particleEvidence`. A sentence may legitimately contain multiple structural relations and a GP simultaneously; coverage is evidence, not a target to maximize.

Key commits:
- `fb972b3` multi-layer Sentence analysis
- `e4ce1b9` multi-layer SP/GP regression tests
- `55971fb` 200-Core-Example multi-layer audit

The initial multi-layer audit produced 192/200 structural coverage but was inflated by substring/regex false positives (especially raw `で`). This result is historical diagnostic evidence, not the accepted baseline.

### Controlled particle evidence
Raw kana occurrence must not be treated as proof of a particle. `web/particle-evidence.js` now supplies controlled evidence used by the Sentence Engine for structural `で` and `と` roles. It distinguishes known structural uses from lexical/discourse lookalikes and analyzes discourse segments independently.

Relevant commits:
- `e031738` initial structural-relation hardening
- `cd1638f` regression guards for lexical kana false positives
- `fce377f` narrow `とても` companion false-positive fix
- `2733144` secondary SP000005/SP000006 evidence audit
- `07f19c0` controlled Particle Evidence layer
- `e3e0697` Sentence Engine consumes Particle Evidence
- `db70d91` Particle Evidence tests
- `13a5a7f` 16th suite integration
- `a1285ad` isolate discourse segments before particle evidence
- `8debf2d` distinguish copula `です` from particle `で`

`extractParticles` remains backward-compatible coarse substring metadata; new linguistic consumers should prefer `particleEvidence`.

### Verified v0.6 evidence baseline — 2026-09-17
After `8debf2d`, user locally ran `npm test` and verified all **16 suites PASS**.

200 Core Example audit:
- structural SP coverage: **186/200**
- surface-detected GP coverage: **3/200**
- multi-SP sentences: **24**
- SP+GP sentences: **3**
- no controlled SP/GP layer match: **14**

Primary SP counts:
`SP000001=26, SP000002=29, SP000003=64, SP000004=21, SP000005=9, SP000006=2, SP000007=9, SP000008=3, SP000009=9, SP000010=8, SP000011=5`.

Structural SP counts:
`SP000001=26, SP000002=29, SP000003=69, SP000004=21, SP000005=25, SP000006=5, SP000007=9, SP000008=3, SP000009=9, SP000010=8, SP000011=6`.

Secondary SP000005 evidence is now 16 corpus examples; false discourse `でも` is gone. Secondary SP000006 evidence is exactly three genuine companion examples: S000108 `友達と学校へ行きます。`, S000175 `友達と映画を見ます。`, S000183 `母と買い物に行きます。`. Quotation `と` and lexical `と` are no longer counted as companion evidence.

The 14 currently unmatched examples are:
- S000049 `きれいな花です。`
- S000079 `お茶はあまり飲みません。`
- S000081 `ご飯はもう食べました。`
- S000082 `父はまだ帰っていません。`
- S000089 `今日は寒いです。だから、家にいます。`
- S000090 `小さいけれども、便利です。`
- S000091 `先生、おはようございます。`
- S000092 `先生、こんにちは。`
- S000093 `こんばんは。今日は寒いですね。`
- S000095 `すみません。駅はどこですか。`
- S000096 `遅くなって、ごめんなさい。`
- S000100 `今日は帰ります。また明日。`
- S000103 `昨日は家にいました。`
- S000153 `先生は「おはよう」と言います。`

Do NOT force 100% SP coverage. These expose future layers: attributive adjective syntax, adverb/negative/aspect grammar, clause/discourse connectors, quotation, greetings/formulaic expressions, questions and richer existence/location handling.

### Important SP000005 semantic issue
SP000005 is currently labelled action-location `XでV`, but corpus evidence includes both true location (`図書館で本を読みます`) and means/instrument (`電車で学校へ行きます`, `飛行機で日本へ行きます`). These are distinct grammatical roles. Do not silently broaden or relabel stable SP000005. Next architectural work should separate location-で from means/instrument-で if the controlled corpus/evidence justifies a new stable SP.

## Next architectural step
Sentence Engine Phase 2 development adds SP000014–SP000015 and a separate EP000001–EP000012 expression/discourse layer. The 200-Core-Example analytical audit passes 200/200 via SP/GP/EP; structural SP coverage is 190/200, GP surface coverage 3/200. Local 17-suite `npm test` passed. See `docs/design/sentence-phase2.md` and Step 049 of the implementation log. This is development work, not a release. The earlier 14-unmatched list and 16-suite baseline below are historical Phase 1 evidence.

1. Separate location-で from means/instrument-で deliberately while preserving SP000005 semantics/stable ID.
2. Represent quotation-と separately only if it belongs in the controlled sentence-pattern taxonomy; do not misclassify it as companion.
3. Classify the 14 unmatched examples by SP, GP, syntax/reference and future expression/discourse layers rather than chasing a coverage percentage.
4. Improve controlled predicate evidence over time; current Particle Evidence is an incremental controlled regex/evidence layer, not a full morphological tokenizer.
5. Expand Help/Reference as these learning concepts stabilize.

## Help/Reference standing requirement
Help is a Japanese-learning reference manual, not app instructions. All useful concepts/rules/exceptions/terminology/usage notes/contrasts/common errors arising from Vocabulary/CF/GP/SP/examples/JLPT should be considered for Help. Preserve controlled terminology and links. Current Help registry is HT000001–HT000016 and should expand as v0.6 learning concepts stabilize.

## Workflow
Requirement → decision → feature branch → tests → review → PR/merge → release verification → tag.

Work only on `feature/v0.6-sentence-engine` until explicit release authorization. Do not silently modify unrelated files. Avoid broad local `git add .` because untracked utility scripts/backups may exist. Connector writes cannot execute the user's local `npm test`; only claim tests passed when user supplies output or CI evidence exists.
