# Japanese Engine — Persistent Project Memory

**Purpose:** Current cross-session handoff context for humans and coding agents.  
**Repository:** `chenmarvin/japanese-engine`  
**Current integration baseline:** `main` @ `4bcb5ca0c6d1ff5655ede4b46239f872600aeecb`  
**R6-004 documentation integration:** PR #59 merged into `main` as `37abb2920ecd069d10492de94838a9d62bccaad3`  
**Current package:** `1.60.0` (published baseline; v1.70 remains provisional development)  
**Latest published baseline:** `v1.60.0` (historical tags and releases preserved)  
**Last synchronized:** 2026-10-23

**Owner continuation preference (2026-10-23):** Continue authorized v1.70 work and deliver an hourly status report until the owner says otherwise; repeated “Continue” messages are not required. The enabled `Japanese Engine Progress` automation was successfully created on 2026-10-23 with an hourly schedule in the account's Asia/Taipei timezone. Each run must inspect the live branch/CI, advance substantive authorized work, preserve source and AI-review governance, and report verified changes or genuine execution blockers. This schedule is a recurring execution request, not evidence that work or notification delivery has already succeeded. No merge, tag, release, version change or provisional promotion is authorized. Preserve expected-head checks and avoid overlapping writes. Existing CI and 2,000-approved-word watchers remain monitoring-only.

> **Current v1.70 development handoff (2026-10-23):** Published baseline is v1.60.0 at `main` commit `4bcb5ca0c6d1ff5655ede4b46239f872600aeecb`. Active draft PR #79 uses `feature/v1.70-integrated-learning`. The main workbook and generated browser preview contain **500 provisional entries**, exposed as **20 selectable practice batches of 25**. The supplementary workbook contains 100 separate provisional entries. Master Vocabulary remains **1,500**, with **zero new approvals or promotions**. Independent linguistic adjudication remains pending; structural tests do not establish linguistic accuracy. See `docs/v1.70-provisional-learning-milestone.md` for the controlled milestone and verification commands.
>
> Practice retains answered-question feedback across search/language changes until Next, labels all batches with one-based ranges, and rejects answers after session completion. The browser interaction regression exercises all 500 entries and all 20 batches without persistent progress APIs. Latest verified pre-change full CI: `47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a`, PR run 39981448569 and push run 39981442467. The earlier meaning-review commit cd70cbc67df2389c3280c9e98071a9545e89776a also passed push/PR runs 39204859454/39204864304. New implementation work requires CI on its own commit. No merge, tag, release, version change, or provisional promotion is authorized by this handoff.
>
> Known linguistic risks now travel with the generated preview and appear on cards, questions, and feedback in EN/zh-TW. The current 63 flagged entries have 64 reason assignments: 23 source-reading conflicts, 8 nonstandard spellings, 30 example/headword surface checks, one example-reading check, and two meaning checks. All 500 entries still await independent linguistic review; these notices neither resolve risks nor approve vocabulary. Strict generation CI checks every preview risk array against authoritative triage.
>
> Eighteen dictionary-backed contextual draft reading amendments now align romanization and example readings while retaining original Source005 kana. See `docs/development/v170-provisional-reading-amendments.md`. Historical or alternative readings are not declared invalid. The amendments do not close any of the 63 risks or supply independent reviewer sign-off.
>
> Proposed canonical spellings/readings are now checked against the live Master in both reserve and staged review paths. Corrected identities cannot bypass exact collisions or same-kana review; normalized duplicate canonical proposals are blocked across mixed batches. See `docs/development/v170-canonical-collision-controls.md`. These checks do not alter source evidence, provisional content, or editorial decisions.
>
> The 花鳥 example kana now uses えがかれて, checked through existing CF011 passive and CF009 te-form generation. Five kinship romanizations now match the dictionary-backed kana already used in their examples. The new example-reading risk remains pending even after the provisional repair; no reviewer sign-off is inferred.
>
> Reviewer dossiers now export snapshot version 3, including amended readings/romanization, source POS evidence, and canonical collision IDs. Imports bind all source/content fields to both the export baseline and current live risk queue; stale versions 1/2 require regeneration. See `docs/development/v170-review-handoff-snapshots.md`. Snapshot agreement is not reviewer authentication or linguistic approval.
>
> Example-only linguistic corrections now require the current example Japanese/kana snapshot and complete corrected example kana. Every downstream gate and queue closure checks application of that reading. All 63 production risks remain unresolved; process-local regression declarations supply no editorial approvals.
>
> Snapshot-bearing resolutions are rechecked against current examples on every assessment. Verified-as-is evidence cannot authorize a different proposed example Japanese/kana, and queue closure also checks proposal source identity. Legacy direct resolutions without snapshots remain compatible; portable imports always carry them.
>
> Reviewer file assessments are available through `npm run v170:assess-review -- dossier.json reviewed-records.json assessment.json`, with optional editorial/proposal JSON arrays. Reports preserve imported evidence and remaining queue counts, refuse file overwrites and apply no production changes. See the handoff contract for formats and exit codes.
>
> All-entry editorial dossiers now cover the full main workbook in 20 batches of 25: `npm run v170:editorial-review -- export editorial-dossier.json`, then `assess DOSSIER RETURNED DECISIONS` to validate completed records and emit a decision array for the existing risk assessment. Imports bind complete current bilingual draft/evidence snapshots. No production approvals are applied. See `docs/development/v170-editorial-review-handoff.md`.
>
> The 我 draft now aligns its われ/ware reading and I/self bilingual gloss; 弓 uses standalone ゆみ/yumi and ゆみを in its example. Original source あれ/ゆ remain intact. Both newly tracked source-reading risks remain pending, bringing triage from 54 to 56. Existing exports for these changed entries require fresh review.
>
> 客, 結う and 門 now use contextual きゃく/kyaku, ゆう/yuu and もん/mon while retaining original source かく/いう/と. The three new persistent source-reading flags bring current triage to 59 unresolved entries. Japanese examples/translations remain unchanged; the 客 gloss now describes the selected guest reading without a rare-reading label.
>
> Compound-only examples 公/きみ in 公園, 虚/そら in 虚偽 and 詞/ことば in 歌詞 no longer count as target-lexeme evidence. Both lexical gates block them. The full 500-example audit retains 497 supported surfaces and three explicit review gaps; this is not linguistic approval. Two new flagged entries bring current triage to 61; 詞 has overlapping reading/surface reasons. See `docs/development/v170-compound-example-controls.md`.
>
> 興業 and 次点 now have cited provisional sense/translation amendments in both locales, retaining original content snapshots and all pending flags. MEANING_REQUIRES_REVIEW is localized on cards/questions/feedback and included in reviewer actions. Immutable bilingual snapshots bind imported meaning reviews to current content and every readiness path. Current triage is 63 unresolved entries; all 500 editorial decisions remain pending. See `docs/development/v170-provisional-sense-amendments.md`.
>
> The branch now includes the separate AI-assessment governance policy and newer compound-only closure/snapshot-v3 guards, reading adjudication, five-case evidence packets and consolidated remediation/coverage gates. AI recommendations remain separate from legacy editorial decisions and risk resolutions.
>
> A first scoped AI recommendation batch identifies the current amended 机/つくえ, 客/きゃく and 極める/きわめる proposals as existing Master identities V000147/V000758/V001437. It recommends against adding these identities again and preserves all source readings. Export with `npm run v170:export-ai-assessment -- report.json`; see `docs/reviews/v170-ai-canonical-duplicates-2026-10-23.md`. Three scoped recommendations are not 500 completed reviews; 497 entries are outside this batch. No editorial decision, risk closure, slot replacement or promotion is applied.
>
> A second AI batch supplies 15 reading-only recommendations, with full-entry DEFER_FOR_EVIDENCE. Together with the three duplicate recommendations this covers all 18 contextual amendments in disjoint limited scopes; 482 entries have no AI recommendation and zero full-entry approvals exist. Export with `npm run v170:export-ai-assessment -- report.json reading`; see `docs/reviews/v170-ai-contextual-readings-2026-10-23.md`. These recommendations preserve historical/source alternatives, all 500 PENDING decisions and all 63 unresolved risks.
>
> A third AI batch assesses lexical evidence/example gaps in 詞, 五, 具, 児 and 事由, with five DEFER_FOR_EVIDENCE recommendations. Dictionary evidence attests 詞/ことば, counting 五/いつ and lexical 児/こ; it does not settle current examples or curriculum fit. 具/つま reading and historical 具/ぐ spouse evidence must not be conflated or treated as proof of a 妻 typo. See `docs/reviews/v170-ai-priority-lexical-2026-10-23.md`; export with the `priority` selector. Across all three batches, 23 distinct entries have scoped recommendations (exactly the source-reading-conflict inventory), 477 have none and zero have full-entry approvals. All 500 decisions and 63 risks remain pending. Next work is full-entry assessment, not relabelling these limited findings as completed reviews.
>
> Full-entry AI assessment has begun with practice batch 1 (N4S005B003-208–232): all 25 entries considered across 11 dimensions, yielding 22 AI acceptance recommendations, two bilingual correction proposals (簡潔 Chinese example and 何かと glosses) and one romaji-convention deferral (運良く/unyoku). None is a legacy approval; corrections are not applied. Exact JLPT levels remain UNVERIFIED. See `docs/reviews/v170-ai-full-entry-batch-1-2026-10-23.md`; export with the `full-entry` selector. Coverage after batch 1 was 25/500 full-entry AI assessments, 475 without one, and 48 distinct entries with any AI recommendation (452 without any) including the earlier 23 separate limited assessments. All 500 editorial decisions and 63 risk records remain pending; Master stays 1,500. Next assess practice batch 2 in full and carry all unresolved findings.
>
> Practice batch 2 adds 25 full-entry AI assessments: 21 acceptance recommendations, one unapplied bilingual register clarification (お袋 chiefly male usage tendency), and three curriculum-family deferrals (お客様/客, お子様/子供・子, お天気/天気). Canonical noncollision does not settle separate-slot suitability. Source cohort snapshots and related Master identity/POS/meanings are bound to reports; サボる source kana remains katakana. Coverage after batch 2 was 50/500 full-entry assessments, 450 without one, with 43 AI acceptance recommendations, three proposed corrections and four deferrals. Across all limited/full reports 73 distinct entries have some AI recommendation and 427 have none. See `docs/reviews/v170-ai-full-entry-batch-2-2026-10-23.md`; use `full-entry-2` for this batch and `full-entry-coverage` for current union counts. Existing batch-1 exports remain report-scoped. All 500 decisions/63 risks stay pending and Master remains 1,500. Next assess practice batch 3.
>
> Git commits/tags and verified tests are stronger evidence than stale prose. Read recent `docs/development/implementation-log.md` as well.

> **Historical full-entry handoff — batch 3:** 75/500 assessed across 11 dimensions; 425 without full-entry assessment. Cumulative AI recommendations: 62 accept, 6 correct, 6 defer, 1 reject; these are not editorial decisions. Batch 3 adds 19/3/2/1 respectively. Unapplied corrections concern 萎れる Chinese precision, 愛用 English fondness and 擽ったい Chinese ticklishness. ぼやける full-page lookup failed (502, citation UNVERIFIED); 執拗い spelling/example remains deferred. 惹かれる overlaps Master V001399 引かれる: reject the additional variant slot, preserve the source and same-kana blocker, and assess reconciliation/replacement later. Negative/deferred AI reports may retain unchanged collision blockers; positive reports cannot. See `docs/reviews/v170-ai-full-entry-batch-3-2026-10-23.md`; export `full-entry-3` and cumulative `full-entry-coverage`. Earlier 23 limited assessments remain distinct: 98 any-AI / 402 none. All 500 decisions remain PENDING, all 63 production-risk entries unresolved, Master 1,500. Next assess practice batch 4 and retain every pending editorial case. Current changes require full CI on their own commit. Earlier coverage paragraphs below/above describe historical slices.

> **Historical full-entry handoff — batch 4:** 100/500 entries assessed across all 11 dimensions; 400 without full-entry assessment. Cumulative AI recommendations: 80 accept, six correct, nine defer, five reject. Batch 4 adds 18 accept, three defer and four reject; no correction is applied or editorial decision issued. Deferrals concern だらし無い exact spelling/example presentation, とんでも無い written presentation and こんなに separate-slot suitability relative to V000563 こんな. Additional variants 彼処/あそこ, 彼の/あの, 彼/あれ and 居らっしゃる/いらっしゃる overlap Master V000212/V000512/V000513/V000644; source identities/readings and same-kana blockers are preserved. 大辞泉 explicitly cautions against the 居 spelling in 居らっしゃる, and any later example reuse needs reviewed correction. Discovery raw POS/source metadata bind to actual packet sources; controlled POS remains null/PENDING. See `docs/reviews/v170-ai-full-entry-batch-4-2026-10-23.md`; export `full-entry-4` and `full-entry-coverage`. Earlier 23 limited assessments remain separate: 123 any-AI / 377 none. All 500 decisions and 63 production-risk entries stay pending; Master 1,500. Next practice batch 5, carrying all prior corrections, five priority source-reading cases and other evidence/editorial decisions. Current changes require CI on their own commit.

> **Historical full-entry handoff — batch 5:** 125/500 full-entry AI assessments across 11 dimensions; 375 without one. Cumulative recommendations: 80 accept, six correct, 12 defer, 27 reject. Batch 5 adds 22 selected-sense duplicate-slot rejection recommendations and three deferrals, no approvals or applied corrections. Distinct interjection おや/親 and suffix さん/三 remain deferred for homophone/curriculum adjudication; お姐さん remains deferred for 姐 versus 姉 sense/context. Explicit authored sense/POS relationships prevent those cases from being exported as duplicate rejections. Dictionary page-title readings do not replace source おてあらい/さっき/こちら/おなか. The failed お菓子 bilingual lookup remains UNVERIFIED; inspected 菓子 evidence and Master V000527 comparison have limited, explicit scopes. See `docs/reviews/v170-ai-full-entry-batch-5-2026-10-23.md`; export `full-entry-5` and current `full-entry-coverage`. Earlier 23 limited assessments remain separate: 148 any-AI / 352 none. All six prior correction proposals remain unapplied, all 500 decisions/63 production-risk entries pending, Master 1,500. Twenty provisional practice batches remain selectable. No slot replacement/source change/promotion is applied; 27 negative recommendations still require editorial/variant/replacement decisions. Next practice batch 6 (discovery 30–54), retaining all prior and five priority source-reading cases. Current implementation requires full CI on its own final commit.

> **Historical full-entry handoff — batch 6:** 150/500 full-entry AI assessments across 11 dimensions; 350 without one. Cumulative recommendations: 80 accept, six correct, 14 defer, 50 reject. Batch 6 adds 23 selected-sense duplicate-slot rejection recommendations and two deferrals: unresolved exact 而して/そして evidence (publisher full page timed out; snippet-only citation UNVERIFIED) and particle と versus Master 戸 (distinct homophone/curriculum placement). Dictionary-attested unit/ateji readings and exact 洋杯 character are preserved. Master V001114 もし and V001127 やっと retain existing zh-TW 待審 placeholders; explicit comparison limitations prevent complete bilingual-equivalence claims and appear in coverage. No Master content is repaired or approved by these observations. The CI V170_AI_NEXT_SOURCE_HANDOFF contains next batch-7 source/packet evidence only (positions 151–175, discovery 55–79), explicitly not assessed coverage. See `docs/reviews/v170-ai-full-entry-batch-6-2026-10-23.md`; export `full-entry-6` and current `full-entry-coverage`. Earlier 23 limited assessments remain separate: 173 any-AI / 327 none. All six earlier correction proposals remain unapplied; all 500 decisions/63 production-risk entries stay pending; Master 1,500. Next batch 7, retaining all five priority source-reading cases and pending editorial/variant/replacement decisions. No source/draft, slot, version or promotion changes. Current implementation requires full CI on its own final commit.

> **Historical full-entry handoff — batch 7:** 175/500 full-entry AI assessments across 11 dimensions; 325 without one. Cumulative primary recommendations: 80 accept, six correct, 27 defer, 62 reject. Batch 7 adds 12 selected-sense variant-slot rejection recommendations and 13 deferrals. Distinct homophones are not duplicate-rejected. 安神/あんしん is dictionary-attested but its draft reading-check example あんじん and lexical/register use remain unresolved. 意志/意思 and 異常/異状 receive four snapshot-bound, unadjudicated peer comparisons; usage distinctions are not universal disjointness. Two unapplied proposals under deferral remove 易しい’s unqualified variant gloss label and fix 異常’s Chinese finding-agent translation. Coverage now distinguishes six primary correction recommendations from eight entries with proposed changes. All eight proposals remain unapplied. Four comparisons retain existing Master locale placeholders (previous two plus V001054 ファックス and V001125 優しい); no Master repair or bilingual approval is implied. Full native workbook/source/packet snapshots and five existing surface flags remain intact. See `docs/reviews/v170-ai-full-entry-batch-7-2026-10-23.md`; export `full-entry-7` and current `full-entry-coverage`. Earlier 23 limited assessments remain separate: 198 any-AI / 302 none. All 500 decisions/63 production-risk entries remain pending; Master 1,500, twenty provisional batches selectable. Next batch 8 (discovery 80–104, positions 176–200); its CI source-only handoff is explicitly not assessed. Retain the five priority scoped deferrals and all pending editorial/evidence/peer/variant/replacement decisions. No source/draft/slot/version/promotion changes. New implementation requires full CI on its own final commit.

> **Latest full-entry handoff — batch 8:** 200/500 full-entry AI assessments across 11 dimensions; 300 without one. Cumulative primary recommendations: 80 accept, six correct, 39 defer, 75 reject. Batch 8 adds 13 selected-sense variant-slot rejection recommendations and 12 deferrals. Authored additional Master comparisons distinguish 医師/医者 semantic overlap despite different kana from 曳く/引く overlap versus separate 弾く; every batch-8 same-kana Master identity is explicitly compared. 一杯 cupful/fullness is related polysemy; 依る/浦/映る selected-sense differences do not imply unrelated origins. 遺志 adds two cross-batch pending peer comparisons to 意志/意思. One unapplied proposal adds most to １番’s English gloss under overall REJECT_CANDIDATE; nine entries now carry proposed changes versus six primary correction outcomes. All nine remain unapplied. Three new Master placeholder limitations (V001170 寄る, V001046 引っ越す, V001168 葉) bring limitation-bearing provisional comparisons to seven, without Master edits or bilingual approval. Source 羽/は, 餌/え, 引越す/ひっこす, rare glyphs, nine existing surface flags and all native snapshots stay intact. See `docs/reviews/v170-ai-full-entry-batch-8-2026-10-23.md`; export `full-entry-8` and current `full-entry-coverage`. Earlier 23 limited assessments remain separate: 223 any-AI / 277 none. All 500 decisions/63 production-risk entries pending, Master 1,500, twenty provisional batches selectable. Next batch 9 (discovery 105–129, positions 201–225); its CI source-only handoff is not assessed. Retain all five priority scoped deferrals and pending editorial/evidence/peer/semantic/variant/replacement decisions. No source/draft/slot/version/promotion changes. Current implementation requires full CI on its own final commit.

## Historical v1.60 status (2026-10-15)

- R6-001 Source005 traceability: merged PR #56.
- R6-002 controlled requirements baseline: merged PR #57; `docs/requirements/v1.60-requirements.md` retains its approved acceptance criteria.
- R6-003 version identity: merged PR #58; `main` merge `441e462`; package and browser identify `v1.60.0` and `tests/v160-version-identity.test.js` is registered.
- Post-merge CI for `441e462`: `Full regression (Node 22)` completed successfully, workflow run 38570741328.
- R6-004 documentation alignment: PR #59 merged into `main` as `37abb292`; AC-004-01 through AC-004-03 passed post-merge document review. PR CI run 38577597347 passed; no post-merge CI run was confirmed by the available pull-request-run query.
- R6-005 release acceptance: pending. F6-001–F6-005 remain approved planning scope, not implemented or authorized by this documentation update.
- No `v1.60.0` tag or GitHub Release has been created. No release is authorized by this record.
- The v0.7–v0.9 material below is retained as **historical development context**, not current branch, package, corpus acceptance or release status.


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
- **v0.8.0:** N5 curriculum expansion merged to `main` at `69af9821395076448fe06a22f6ea0b436c6a2d4f`; user-verified pre-merge baseline **320 V / 320 Core Examples**, full analytical audit **311/320** with 9 explicit reviewed gaps. Tag creation was authorized; confirm remote tag independently when release metadata matters.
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

## Released v0.8 development record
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

### v0.8 current verified slice
Candidate Batch 002 contained 50 candidates: 7 canonically present and 43 missing against the immutable v0.7 233-record snapshot. All 43 missing records received explicit lexical review and were promoted append-only as N5-B009 V000234–V000276 with candidate/review traceability. Core Examples S000234–S000276 provide exactly one primary example per promoted record. Current corpus is **276 V / 276 Core Examples**. User-verified controlled analytical acceptance is **273/276**: released v0.7 remains 231/233 unchanged; Batch009 is 42/43. Reviewed current gaps are S000230 `左へ曲がります。`, S000232 `今、勉強します。`, and S000246 `明日は晴れます。`. SP000009 was legitimately extended for topic-first inanimate existence and quantity-existence questions while SP000015 precedence for `～にいます` location-stay is regression-protected.

Browser aggregation must use the actual globals exported by the legacy-named modules: `n5-adjectives.js` → `JapaneseVocabularyBatch002`, `n5-lexical.js` → `JapaneseVocabularyBatch003`. A browser-context regression test protects both the immutable 233-record v0.7 aggregate and current 276-record aggregate.

## Help/Reference standing requirement
Help is a Japanese-learning reference manual, not app instructions. Useful concepts/rules/exceptions/terminology/usage notes/contrasts/common errors arising from Vocabulary/CF/GP/SP/EP/examples/JLPT should be considered for Help. Preserve controlled terminology, stable IDs and cross-layer links.

## Engineering quality rule
User verification is not the discovery mechanism for foreseeable integration failures. Before handing a material slice to the user, inspect downstream tests/dependencies and close predictable invariant breaks. Preferred sequence: **inspect → derive → impact-map → design → implement complete atomic slice → focused regression → integration reasoning → user full-suite verification**. Historical/provenance tests must use an immutable release snapshot rather than a mutable current aggregate. When a failure occurs, capture its root cause and generalize the prevention rule instead of only patching the symptom. **Coverage preservation is a hard invariant:** current-corpus denominators grow with the corpus; historical 200/233 subsets never substitute for current acceptance; every current example remains in the analytical audit even when unmatched; unexplained coverage decreases block handoff. Pattern expansion requires collision/precedence regression against established patterns, not only positive tests for new examples.

## Workflow
Requirement → decision → feature branch → tests → review → PR/merge → release verification → tag.

Work on `feature/v0.8-n5-curriculum-expansion` for v0.8 development. Do not silently modify unrelated files. Avoid broad local `git add .`. Connector writes cannot execute local `npm test`; only claim tests passed when user supplies output or CI evidence exists. Final merge/tag actions require explicit user authorization.

- v0.8 Batch003 review/promotion: N5-REVIEW-003 accepted 44 exact-key-missing candidates; N5-B010 promotes them as V000277-V000320 with S000277-S000320 Core Examples. Current corpus denominator is 320 vocabulary / 320 examples. Analytical acceptance must audit all 320.
- Semantic correction: 箸で is controlled instrument evidence (SP000012), not action-location SP000005. Copular 母と一緒です is not companion+verb SP000006; S000276 must remain an explicit reviewed gap unless a linguistically justified pattern is added later. Coverage numbers may decrease when removing a false positive; correctness outranks preserving a misleading percentage.

- Semantic collision rule: lexical strings containing particle-looking kana must not create structural particle evidence. In particular, きっと contains lexical と and must not trigger companion SP000006. S000280 is therefore an explicit analytical gap; current 320-example denominator is preserved even when correctness lowers matched coverage.

## Current v0.9 development
Branch `feature/v0.9-n5-curriculum-expansion` starts from merged v0.8 main. Package is `0.9.0-dev`. Preserve V000001–V000320 and S000001–S000320 unchanged. Continue the controlled candidate → reconciliation → explicit review → promotion → Core Example → full analytical-audit pipeline. The v0.8 acceptance denominator is 320/320 with 9 explicit reviewed gaps; do not narrow it or manufacture SP/GP/EP to improve percentages.

### Current integration state (2026-09-18)
Released v0.8.1 is tagged at merge `9f2197761526ffc6a29f91de76f38e80390fee1a`: 320 V / 320 examples, analytical acceptance 314/320 with six reviewed gaps, past destination-motion detection and HT000030. The v0.9 branch now incorporates those fixes with append-only N5-B011–N5-B015: **479 V / 479 primary Core Examples / 30 HT**. Browser startup loads all 479 records and supports vocabulary ID search. Full analytical audit covers 464/479 and lists all 15 unmatched sentences; the v0.8.1 prefix stays 314/320. Keep the 15 gaps visible and review each linguistic case before adding any new pattern. v0.9 is in development; no v0.9 tag or main merge has been made by this integration.

### に target review slice (2026-09-18)
SP000011 now includes the controlled `に止まります` stopping-point and `に泊まります` lodging-place uses; HT000031 explains both against location-stay SP000015 and destination-motion SP000004 in zh-TW/EN. The full corpus remains **479 V / 479 primary examples**; analytical acceptance is **466/479** with 13 explicit gaps. Released v0.8.1 remains 314/320 and v0.7 remains 231/233. Help totals **31** topics. These are constrained lexical additions to the existing SP, not a new generic に detector.

### Analytical gap classification rule (2026-09-19)
Current v0.9 audit remains 479/479 with 466 analytically matched and 13 visible gaps. All 13 are explicitly classified: 8 intentional lexical/simple-clause gaps (S000230, S000232, S000246, S000276, S000280, S000335, S000467, S000469) and 5 capability-review cases (S000316, S000325, S000337, S000358, S000461). Classification does not itself justify adding a pattern or changing coverage. Before changing an expected gap, derive the exact S ID → sentence mapping from the authoritative corpus; the prior S000469/S000470 off-by-one error showed that a new analytical layer on an already-covered sentence does not change aggregate coverage.


### Reviewed analytical capability implementations (2026-09-19)
User-verified full npm suite is green after two constrained existing-SP extensions. S000316 `山に登ります。` is now SP000011 as a verb-governed に endpoint; collision guards keep `山を登ります。` / `山で登ります。` outside SP000011. S000358 `兄弟は二人います。` is now SP000009 as topic-first counted existence, parallel to S000319 `子供が二人います。`; non-existence lookalikes remain guarded. Current corpus remains **479/479** and controlled analytical coverage is **468/479**, with **11 explicit gaps = 8 intentional lexical/simple-clause + 3 review-capability**. No new SP/GP/EP IDs were created. The immutable 320-example v0.8 corpus analyzed by the current engine is 315/320 because S000316 legitimately gains current SP000011 coverage; this is not a historical corpus mutation.

### Batch016 verified analytical baseline (2026-09-19)
N5-CAND-009 reconciled 27/27 exact-key-missing katakana-tail candidates against the immutable 479-record pre-Batch016 snapshot; N5-REVIEW-009 explicitly accepted all 27 with no same-kana or intra-batch collision. N5-B016 promotes them append-only as V000480–V000506 with exactly one primary Core Example S000480–S000506 each. User-verified full npm suite is green at the 506-record corpus. Batch016 analytical audit is **27/27**, so current controlled analytical coverage is **495/506 (97.83%)** with the same **11 explicit pre-Batch016 gaps**: 8 intentional lexical/simple-clause (S000230, S000232, S000246, S000276, S000280, S000335, S000467, S000469) and 3 deferred/review capability cases (S000325, S000337, S000461). Batch016 adds zero analytical gaps and no new SP/GP/EP IDs. The pre-Batch016 snapshot must remain immutable by composition from the pre-Batch015 snapshot + Batch015, never from mutable current Master Vocabulary.

### Batch017 verified analytical baseline (2026-09-19)
N5-CAND-010 cross-source reconciliation against the immutable 506-record pre-Batch017 snapshot found 33 exact-key-present and 17 exact-key-missing candidates. N5-REVIEW-010 explicitly accepted 10 distinct canonical items and deferred 7 duplicate-prone orthographic/script variants to existing canonical records. N5-B017 promotes only the 10 accepted items as V000507–V000516 with exactly one primary Core Example S000507–S000516 each; the seven variants remain unpromoted. User verified corpus invariants at **516 vocabulary / 516 Core Examples / 516 primary links**. The full analytical audit is **505/516 (97.87%)**; Batch017 is **10/10**, adds zero gaps, and preserves the same **11 explicit gaps = 8 intentional lexical/simple-clause + 3 review-capability**. No new SP/GP/EP IDs were required. Historical Batch016 remains 27/27. Frozen pre-Batch017 state is composed immutably from pre-Batch016 + Batch016, not from mutable current Master Vocabulary.
