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
- v0.3.0: CF001–CF017 Conjugation Engine; 15 paradigms × 17 forms = 255 verified surfaces; 行く/ある/する/来る/帰る cases covered.
- v0.4.0: GP000001–GP000006 Grammar Engine; 6 patterns × 6 representative paradigms = 36 generated expressions.
- v0.5.0: merged to main at `9aa8ca43fcd4a9d43ccfaefd9c5377f1e29e397d`, annotated tag `v0.5.0`. Adds 16 Help topics HT000001–HT000016, Help Engine/UI and CF/GP cross-links, plus structured generated readings including irregular 来る readings. User verified 12-suite release baseline.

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
- SP000011 `XにV` verb-governed target/endpoint, controlled initially for 会う/聞く/入る/立つ/座る examples

Important detector principle: specific semantic/particle constructions precede broad topic/verb patterns. Regexes must allow zero intervening characters where Japanese permits immediate particle→predicate adjacency (`学校へ行きます`, `猫が好きです`, `先生に聞きます`).

### Core Example coverage evidence
A non-gating `tests/sentence-coverage.test.js` audits all canonical 200 Core Examples. After SP000010/SP000011 fixes, user locally verified all 15 suites pass and reported:

- classified: **187/200 = 93.5%**
- unclassified: **13/200**
- distribution: SP000001=26, SP000002=29, SP000003=64, SP000004=21, SP000005=10, SP000006=3, SP000007=9, SP000008=3, SP000009=9, SP000010=8, SP000011=5.

Remaining unclassified canonical examples:
- S000049 `きれいな花です。` — attributive な-adjective noun phrase / fragment-like copular expression.
- S000079 `お茶はあまり飲みません。` — topic + verb with GP-like adverb/negative construction.
- S000081 `ご飯はもう食べました。` — topic + verb with aspect/time adverb.
- S000082 `父はまだ帰っていません。` — topic + verb plus まだ and ～ていません.
- S000090 `小さいけれども、便利です。` — clause connector けれども.
- S000091 `先生、おはようございます。` — address + greeting.
- S000092 `先生、こんにちは。` — address + greeting.
- S000093 `こんばんは。今日は寒いですね。` — discourse/multiple sentences.
- S000095 `すみません。駅はどこですか。` — discourse + question.
- S000096 `遅くなって、ごめんなさい。` — linked clause + apology.
- S000100 `今日は帰ります。また明日。` — sentence + discourse expression.
- S000103 `昨日は家にいました。` — topic + existence/location verb; requires structural decision.
- S000171 `名前を書いてください。` — object structure plus GP000001 ～てください; should not create a duplicate SP solely for the GP.

Do NOT force 100% SP coverage. Remaining items should be separated among genuine sentence structures, existing/future GP constructions, and a future expression/discourse layer where appropriate.

### v0.6 verification baseline
User locally verified all **15 suites pass** after commit `39264ac` (SP000010 immediate-adjacency fix). Suite includes prior v0.5 regression tests plus sentence-patterns, sentence-engine and 200-example sentence-coverage audit.

Relevant v0.6 commits include:
- `5a73c870` SP foundation
- `0c805d6a` Sentence Engine foundation
- `3de00b56` destination adjacency fix
- `758f0f8d` Core Example coverage audit
- `9a65750d` precedence/SP000011 detector correction
- `1fb59b66` expanded SP000001–SP000011 engine regression tests
- `39264ac` SP000010 adjacency correction

## Next architectural step
Before adding SP000012+, classify the 13 remaining examples by layer. Likely direction:
1. Add only reusable sentence-level structures justified by corpus (e.g. topic + verbal predicate and possibly location/existence/topic handling).
2. Preserve GP ownership of constructions such as ～てください and future grammar such as adverb-negative/aspect/connectors.
3. Introduce a separate controlled expression/discourse concept if greetings, apologies, address forms, multi-sentence discourse and formulaic expressions warrant it; do not misuse SP IDs for them.
4. Sentence Engine currently returns one primary `sentencePatternId`; consider future `patternMatches`/multiple structural relations rather than pretending arbitrary Japanese has only one relation.
5. `extractParticles` is coarse substring metadata, not tokenization; improve before treating it as linguistic parsing.

## Help/Reference standing requirement
Help is a Japanese-learning reference manual, not app instructions. All useful concepts/rules/exceptions/terminology/usage notes/contrasts/common errors arising from Vocabulary/CF/GP/SP/examples/JLPT should be considered for Help. Preserve controlled terminology and links. Current Help registry is HT000001–HT000016 and should expand as v0.6 learning concepts stabilize.

## Workflow
Requirement → decision → feature branch → tests → review → PR/merge → release verification → tag.

Work only on `feature/v0.6-sentence-engine` until explicit release authorization. Do not silently modify unrelated files. Avoid broad local `git add .` because untracked utility scripts/backups may exist. Connector writes cannot execute the user's local `npm test`; only claim tests passed when user supplies output or CI evidence exists.
