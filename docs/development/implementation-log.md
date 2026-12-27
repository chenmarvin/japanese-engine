# Japanese Engine — Step-by-Step Implementation Log

**Document ID:** JE-DEVLOG-001  
**Purpose:** Chronological engineering record of how the Japanese Engine application is designed, implemented, verified, and released.  
**Repository:** `chenmarvin/japanese-engine`  
**Started:** 2026-09-16

---

## How this log is maintained
This is a living development record. Material implementation steps record objective, implementation, rationale, verification, limitations/release state and Git evidence. Git history/tags remain the detailed source of truth. For continuation, read `PROJECT_MEMORY.md` first.

# Development History

## Steps 001–010 — v0.1 foundation and verified prototype
**Date:** 2026-09-16  
**Status:** Completed / released

Established bounded N5–N2 architecture, stable vocabulary model, EN/zh-TW support, separated engine/UI and automated conjugation tests. v0.1.0 tagged at `c2c1539ac80f6767b6b787aa248ad446b17a0d60`.

## Steps 011–027 — v0.2 Master Vocabulary Foundation
**Date:** 2026-09-16  
**Status:** Completed / released

Built aggregate V000001–V000200 with exactly 200 primary Core Examples, bilingual content, POS-safe Word Detail and automated QA. The data architecture is batched: `web/data/vocabulary.js` is the original 50-record seed; the 200-record release corpus is seed + released batches through N5-B007. v0.2.0 merged/tagged at `99247a0b5f6d22fb2f44883ba05421d5b71e3e6f`.

## Steps 028–034 — v0.3 Conjugation Engine
**Date:** 2026-09-16–17  
**Status:** Completed / released

Established CF001–CF017, V1/V2/V3 morphology, 15 paradigms × 17 forms = 255 verified surfaces, applicability/teaching-validity controls and irregular/exception handling including 行く, ある, する, 来る and 帰る. User completed representative UI acceptance. v0.3.0 merged/tagged at `3dc9f25fc3e339b876daf01649321ad2964c021a`.

## Steps 035–038 — v0.4 Grammar Engine
**Date:** 2026-09-17  
**Status:** Completed / released

Created GP000001–GP000006: ～てください, ～ている／～ています, ～たい／～たいです, ～てもいいです, ～てはいけません, ～なければなりません. Grammar remains distinct from conjugation. Six patterns × six representative paradigms = 36 generated expressions verified. v0.4.0 merged/tagged at `d880a768c0ecf76f7e5001dfde02fbbe3c3a5560`.

## Steps 039–043 — v0.5 Help/Reference, readings and release
**Date:** 2026-09-17  
**Status:** Completed / released

Established PROJECT_MEMORY/AGENTS, HT000001–HT000016, Help Engine/UI, multilingual search, CF/GP links and structured orthographic surface + kana readings. PR #25 merged to main at `9aa8ca43fcd4a9d43ccfaefd9c5377f1e29e397d`; annotated tag v0.5.0 points to that release baseline.

## Steps 044–050 — v0.6 Sentence Engine Phase 2 and release
**Date:** 2026-09-17  
**Status:** Completed / released

Built Sentence Engine, controlled particle evidence and final taxonomy SP000001–SP000016, GP000001–GP000010 and EP000001–EP000007. Final frozen v0.6 audit: analytical 200/200; structural 191/200; GP 7/200; EP 7/200. PR #26 merged at `ae414409cb5d05270419eac99be9f0121483ccbe`; annotated v0.6.0 tag is immutable.

## Steps 051–061 — v0.7 controlled N5 corpus expansion
**Date:** 2026-09-17–18  
**Status:** Completed / released

Expanded Help to HT000029; established the project-controlled N5 target and candidate/review pipeline; reconciled Candidate Batch 001 (100 candidates, 67 present / 33 missing); promoted the reviewed 33 append-only to V000201–V000233; added S000201–S000233; added GP000011 `Vた後で～` and SP000017 nominal-predicate questions; hardened particle and false-positive behavior; and created the current 233-record Master Vocabulary aggregate.

Formal controlled analytical acceptance is 231/233. S000230 `左へ曲がります。` and S000232 `今、勉強します。` remain deliberate gaps rather than motivating artificial SP/GP/EP entries.

Before release, N5 review methodology was strengthened from mechanical exact-key acceptance to **33 explicit lexical decisions** in `N5-REVIEW-001`, with public study-list evidence explicitly distinguished from an official JLPT specification. GP000011 positive/negative regression coverage was also hardened. User verified the complete integrated `npm test` suite green.

PR #27 merged to main at `6a3d6968b8ac9ffa0023dee3c95060c61768d535`; user created and verified annotated tag **v0.7.0** at that release baseline. Released controlled content: **233 V / 233 Core Examples / 17 CF / 11 GP / 17 SP / 7 EP / 29 HT**.

## Step 062 — v0.8 development baseline
**Date:** 2026-09-18  
**Status:** In progress

Created `feature/v0.8-n5-curriculum-expansion` from released main/v0.7.0 and advanced package metadata to `0.8.0-dev`. v0.8 continues finite N5 curriculum expansion using the evidence pipeline established in v0.7:

`candidate inventory → deterministic reconciliation → explicit lexical review → append-only promotion → Core Example → analytical audit`.

First planned slice is N5 Candidate Batch 002. It must reconcile against the released **233-record** corpus, preserve all released V/S IDs, avoid claims of an official JLPT vocabulary list, and stop at an explicit review gate before promotion.

## Steps 063–068 — v0.8 Candidate Batch 002 through 276-record controlled corpus
**Date:** 2026-09-18
**Status:** In progress / integrated slice user-verified

Candidate Batch 002 reconciled 50 candidates against an immutable v0.7 233-record vocabulary snapshot: 7 present / 43 missing, with four same-kana review flags. N5-REVIEW-002 made 43 explicit lexical decisions including homophone/orthographic/semantic relationships; N5-B009 promoted all 43 append-only as V000234–V000276. Core Examples S000234–S000276 restored the current one-primary-example-per-vocabulary invariant at **276/276**.

A historical-test failure exposed an architecture error: provenance tests had depended on mutable current Master Vocabulary. The correction introduced immutable released-v0.7 aggregation and established the rule that historical acceptance must never freeze a mutable current aggregate.

The current analytical denominator was expanded to all **276** examples rather than leaving acceptance at a historical 200/233 subset. SP000009 was extended for topic-first inanimate existence (e.g. 本は本棚にあります) and quantity-existence questions (e.g. りんごは幾つありますか). An initial broad form also captured ～にいます and regressed SP000015; user verification exposed the precedence collision. The fix restricted the extension and added an explicit SP000015 collision regression. User then verified the complete suite green at HEAD `1f47f82`: current acceptance **273/276**, v0.7 preserved **231/233**, Batch009 **42/43**. Current reviewed gaps remain S000230, S000232 and S000246; no artificial patterns are added merely for percentage.

Engineering rules generalized from this slice: current coverage denominators must grow with the corpus and omissions stay visible; historical subsets cannot substitute for current acceptance; unexplained coverage loss blocks handoff; and any detector/pattern expansion requires collision/precedence tests against established patterns, not only new positive examples.

A separate consolidation fix corrected browser-global aggregation: `n5-adjectives.js` actually exports `JapaneseVocabularyBatch002` and `n5-lexical.js` exports `JapaneseVocabularyBatch003`. Master and released-v0.7 wrappers now use those actual globals, with a VM/browser-script regression test protecting v0.7=233 and current v0.8=276. This browser-wiring consolidation awaits the next user full-suite verification.

# Current Development State
As of 2026-09-18:
- v0.1.0 through **v0.7.0** are released/tagged and immutable.
- v0.7.0 merge baseline: `6a3d6968b8ac9ffa0023dee3c95060c61768d535`.
- Current branch: `feature/v0.8-n5-curriculum-expansion`.
- Package: `0.8.0-dev`.
- Released corpus baseline: 233 V / 233 Core Examples; current v0.8 development corpus: 276 V / 276 Core Examples.
- Controlled registries: 17 CF / 11 GP / 17 SP / 7 EP / 29 HT.
- Grammar generation remains GP000001–GP000006 = 36 generated expressions.
- Released v0.7 formal analytical acceptance: 231/233; reviewed gaps S000230 and S000232.

# Release control
A release is not merged merely because implementation is complete. Final PR merge/tag actions require explicit user authorization.

### Step 069 — Batch003 promotion / Batch010 atomic integration
Promoted 44 reviewed candidates as V000277-V000320 and authored S000277-S000320. Advanced Master Vocabulary, browser aggregate, Core Example, and analytical denominators to 320. Corrected known semantic debt: 箸で now resolves as means/instrument SP000012; copular 母と一緒です no longer falsely resolves as companion+verb SP000006. Current analytical audit executes all 320 records and reports all gaps rather than narrowing the denominator. Awaiting user full-suite verification.

### Step 070 — lexical と collision hardening
Audited S000280 `明日はきっと晴れます。`: the と in きっと is lexical, not companion particle evidence. Added lexical masking/regressions and made S000280 an explicit Batch010 gap. The full 320-example denominator remains mandatory; semantic corrections may reduce matched coverage rather than preserving a false positive.

### Step 071 — Batch010 complete gap baseline
Full-suite execution exposed S000316 `山に登ります。` as a legitimate simple lexical/directional clause gap. It is retained explicitly rather than inventing a pattern or narrowing the denominator. Batch010 reviewed gaps are S277, S278, S280, S285, S316; expected current matched analytical coverage is 311/320: 2 released-v0.7 gaps + 2 additional Batch009 gaps + 5 Batch010 gaps = 9 total gaps, hence 320 - 9 = 311. The temporary 310 expectation was an arithmetic test-oracle error, not an engine defect.

### Step 072 — v0.9 Candidate Batch 004 reconciliation gate
Started v0.9 from merged v0.8 main and froze an immutable 320-record released-v0.8 vocabulary snapshot for historical reconciliation. Candidate Batch 004 adds N5C000201-N5C000250. Pre-handoff reconciliation was derived against all current vocabulary batch sources: 15 exact canonical keys are already present and 35 are missing; three missing items require same-kana review against current canonical items: N5C000207 吹く|ふく, N5C000211 買物|かいもの versus existing 買い物|かいもの, and N5C000236 着る|きる. No promotion has occurred. Candidate-level evidence semantics were tightened: each Batch004 item cites only JapaneseTest4You (N5-SRC-003), whose public list was individually inspected for this batch; Tanos remains batch-level cross-check context rather than an unverified per-item claim. Full-suite user verification remains required because connector writes cannot execute Node tests.

Batch004 first full-suite verification exposed one omitted reconciliation warning: N5C000211 買物|かいもの shares its reading with existing V000183 買い物|かいもの. This is an orthographic-variant review signal, not evidence for automatic promotion. Root cause: the pre-handoff manual collision inventory considered homophones but failed to derive all same-kana candidates programmatically. Prevention: future candidate handoffs must derive the complete same-kana warning set from the frozen baseline rather than manually enumerating expected collisions.

### Step 073 — v0.9 explicit lexical Review004
After user full-suite verification confirmed Candidate Batch004 reconciliation at 15 present / 35 exact-key-missing / 3 same-kana warnings, reviewed all 35 missing candidates explicitly against the immutable 320-record v0.8 baseline. Review004 accepts 34 and defers N5C000211 買物|かいもの because existing V000183 買い物|かいもの is the canonical controlled item; exact-key mismatch therefore does not justify duplicate promotion. Explicit relationship reviews also cover 吹く/服, 風/風邪, 警官/警察官, and 着る/切る. Candidate-level provenance is N5-SRC-003 only; N5-SRC-002 remains batch-context evidence and is not asserted per item. Master Vocabulary remains 320 pending promotion. Next promotion slice, if verified, must append exactly the 34 accepted decisions as V000321-V000354 while preserving the deferred orthographic variant outside Master Vocabulary.

### Step 074 — v0.9 Batch011 promotion + full-denominator audit
After user full-suite verification of Review004, promoted exactly its 34 accepted decisions as V000321-V000354 and authored exactly 34 primary Core Examples S000321-S000354. Deferred N5C000211 買物 remains outside Master Vocabulary because V000183 買い物 is canonical. Master Vocabulary and browser wiring now target 354; released-v0.8 V000001-V000320 is asserted unchanged by identity. Historical Candidate004/Review004 tests were converted from mutable-current-count assumptions to immutable-baseline assertions before handoff, preventing the provenance regression seen in earlier expansions. Added v09-controlled-coverage.test.js: all 354 examples are always analyzed; the nine v0.8 gaps must remain unchanged, and every Batch011 unmatched sentence is reported as an explicit pending gap rather than omitted or covered by artificial SP/GP/EP. Exact Batch011 analytical match/gap counts are intentionally derived by the engine at test execution instead of hand-predicted, avoiding coupled arithmetic/oracle errors while preserving the 354 denominator.

### Step 075 — Candidate005 from frozen 354-record baseline
After user verified the 354/354 v0.9 corpus and the SP000011 答える correction (342/354 analytical matches, 12 explicit gaps), froze an immutable pre-Batch012 vocabulary snapshot V000001-V000354. Added N5-CAND-005 (N5C000251-N5C000300), the next 50 individually evidenced items from the JapaneseTest4You public N5 study list after 答える; officialListClaim remains false. Reconciliation test derives present/missing and same-kana sets from the frozen baseline instead of hard-coding guessed counts, while preserving the complete 354-record prefix by identity. This makes the next lexical-review gate evidence-driven and append-safe before any promotion.

### Step 076 — Review005 explicit lexical decisions
User full-suite verification established Candidate005 reconciliation at 50 candidates: 18 exact-key present, 32 missing, and one same-kana case, N5C000255 奇麗|きれい → V000074 きれい|きれい. Added N5-REVIEW-005 covering all and only the 32 derived missing candidates. 31 are accepted as distinct controlled lexical items; N5C000255 is deferred as an orthographic variant so the existing canonical V000074 remains authoritative and no duplicate vocabulary record is created. Review tests bind decisions back to the immutable 354-record pre-Batch012 baseline and preserve the full current prefix. No promotion occurs in this slice.

### Step 077 — Batch012 promotion and 385/385 current-corpus audit
After user verified Review005 in the full suite (18 present, 32 missing, 31 accepted, 1 deferred orthographic variant), promoted exactly the 31 accepted decisions as N5-B012 V000355-V000385 and authored exactly one Core Example S000355-S000385 per promoted item. Integrated Batch012 into Master Vocabulary, browser aggregate tests, example 1:1 coverage, explicit promotion traceability, and the current-corpus analytical audit. The v0.9 analytical denominator now grows from 354 to 385; Batch012 matches/gaps are derived at runtime, while the frozen 354-record prefix and historical v0.8 results remain protected. No SP/GP/EP was added merely to increase coverage.

### Step 078 — Prevent blind count replacement in boundary assertions
The first Batch012 handoff failed because a broad 354→385 replacement accidentally changed the preserved Batch011 boundary assertion at index 353 from V000354 to V000385. Corrected both Node and browser boundary tests to assert index 353=V000354, index 354=V000355, and index 384=V000385. Prevention rule: corpus-growth edits must distinguish total-count constants from historical boundary IDs; never use blind global numeric replacement across assertions.

### Step 079 — v0.9 stabilization before further corpus growth
After the user verified the 385/385 Batch012 baseline, hardened two semantic で classifications exposed by current-corpus auditing: 鉛筆で now resolves as SP000012 means/instrument rather than SP000005 action-location, while これで結構です no longer creates false で structural evidence and remains SP000001. Added positive/negative regression cases. Also made Batch012's promotion test append-safe by freezing only its owned V000001-V000385 prefix rather than requiring the mutable current Master to remain exactly 385. This is stabilization work; the 385 denominator and 14 explicit analytical gaps are unchanged.

### Step 080 — v0.8.1 fixes integrated into the 479-record v0.9 branch
The existing v0.9 branch had promoted reviewed Batch011–Batch015 records to 479 vocabulary and 479 Core Examples, but its browser still loaded only the initial 200 and its sentence detector preceded the released v0.8.1 past-motion correction. Integrated the released sentence rule, HT000030 bilingual destination-motion Help and traceability, browser Master Vocabulary and example wiring through Batch015, ID search, and regression tests. Retained the historical 200/233 baselines and the immutable v0.8 prefix. The full Node suite passes: 479/479 primary example links, v0.8.1 analytical 314/320, current analytical 464/479 with 15 explicit unmatched sentences, and 30 Help topics. Browser startup test checks the final vocabulary and example IDs, unfiltered count, status, ID search, and HT000030. v0.9 remains a development branch pending separate release authorization.

### Step 081 — に target and lodging analysis
Reviewed S000432 `バスは駅に止まります。` and S000478 `ホテルに泊まります。` as existing SP000011 target/endpoints rather than creating a generic に relation. Extended the same constrained verb check in both primary and multi-pattern detection to cover stopping and lodging, while preserving precedence for destination SP000004, location-stay SP000015, and temporal SP000007. Added negative collisions for で, transitive 止めます, and bare verbs. HT000031 gives bilingual learner guidance on these に roles and their SP links. Full Node suite passes: unchanged v0.8.1 314/320, current 466/479 with 13 named gaps, 31 Help topics and 479/479 primary examples. Do not treat the remaining gaps as interchangeable merely because they share a missing analytical label.

## v1.60 R6-001–R6-003 integration and Step 78–80 verification
**Date:** 2026-10-14  
**Status:** R6-001–R6-003 merged; R6-004 documentation alignment in progress; R6-005 pending

- **R6-001:** Source005 end-to-end traceability assurance integrated through PR #56. Preserve the documented limitations in `docs/requirements/v1.60-requirements.md`.
- **R6-002:** v1.60 requirements and acceptance baseline approved and merged through PR #57. Requirements/acceptance identifiers and release gates remain controlled; this log does not expand implementation authorization.
- **R6-003:** `package.json` version and three browser labels aligned to `v1.60.0`, with `tests/v160-version-identity.test.js` added to the full test script. Historical v1.50 identity is checked against the immutable `v1.50.0` tag by `tests/v150-acceptance.test.js`. PR #58 merged into `main` as `441e462819ac774332d8e195752f14ffdada9303` (parents `b51f550` and `210d1cf`).
- **Step 78:** PR #58 pre-merge review verified four-file scope, successful `Full regression (Node 22)` CI and clean mergeability; no merge occurred during the review.
- **Step 79:** GitHub subsequently reported PR #58 merged; the merged commit and exact four-file diff were verified. The merge was attributed by GitHub to `chenmarvin`.
- **Step 80:** Post-merge `main` HEAD `441e462`; GitHub Actions workflow run [38570741328](https://github.com/chenmarvin/japanese-engine/actions/runs/38570741328), `Full regression (Node 22)`, completed with success. Package/browser version consistency, v1.50 historical acceptance protection and unchanged v1.50 tag were checked.
- **R6-004:** Documentation-only alignment planned for README, project memory, roadmap, this implementation log and v1.60 requirements matrix. Completion of this documentation commit does not itself establish R6-004 acceptance, main integration, R6-005 completion or v1.60 release authorization.

Evidence: [PR #56](https://github.com/chenmarvin/japanese-engine/pull/56), [PR #57](https://github.com/chenmarvin/japanese-engine/pull/57), [PR #58](https://github.com/chenmarvin/japanese-engine/pull/58), [merge commit 441e462](https://github.com/chenmarvin/japanese-engine/commit/441e462819ac774332d8e195752f14ffdada9303).

## v1.60 R6-004 post-merge integration verification (2026-10-15)

- **Step 87:** PR #59 merged into `main` using a merge commit `37abb2920ecd069d10492de94838a9d62bccaad3`, containing only the five authorized documentation files.
- **Step 88:** `main` HEAD and merge commit matched. AC-004-01 through AC-004-03 passed post-merge document inspection. PR #59 CI workflow run [38577597347](https://github.com/chenmarvin/japanese-engine/actions/runs/38577597347), `Full regression (Node 22)`, succeeded. The available pull-request-triggered workflow query returned no post-merge run for `37abb292`; post-merge CI is not claimed as passed.
- **Step 90:** Read-only status audit identified stale pre-merge R6-004 descriptions. This follow-up changes documentation status only; R6-005 remains pending, F6-001–F6-005 remain planning-only, and v1.60 remains unpublished.

Evidence: [PR #59](https://github.com/chenmarvin/japanese-engine/pull/59), [merge commit 37abb292](https://github.com/chenmarvin/japanese-engine/commit/37abb2920ecd069d10492de94838a9d62bccaad3).


## v1.70 Cycle A — Integrated learning foundation (2026-10-16)

- Published starting baseline: v1.60.0, main `4bcb5ca`; v1.70 development branch `feature/v1.70-integrated-learning`, draft PR #79.
- Established `docs/requirements/v1.70-integrated-learning.md` with WP1–WP8 and acceptance criteria AC-170-01 through AC-170-21.
- Added v1.60 corpus protection and Source005 reserve inventory/queue tests. Frozen 426 selections / 330 reviewed promotions / 96 unpromoted selections are **historical source-cohort counts**, not new acceptance decisions.
- Read-only `web/data/v170-source005-review-queue.js` preserves source identity and exact/same-kana Master collision evidence. All 96 records remain `PENDING_LEXICAL_REVIEW`.
- Added `web/data/v170-lexical-quality-gate.js` and test to require controlled curriculum, orthography, register, reading, bilingual, quality, and Core Example review before an individual proposed record can be marked eligible. The gate checks review evidence **presence and declared review decisions**; it does not independently prove translation accuracy, romaji accuracy, or example naturalness. No candidate is approved by this implementation.
- GitHub Actions full regression succeeded at `dc79eca` (run 38819794093); the later quality-gate commits require independent CI confirmation.
- No Master mutation, new V/S IDs, actual vocabulary promotion, merge, tag, or release has occurred. Existing frozen contracts and published v1.60.0 remain unchanged.

## v1.70 — Complete provisional practice regression (2026-10-19)

- Inspected PR #79 at `f3537098ef68019c53c71156604daa871108933a`, the provisional workbook/generator, linguistic review gates, release audit, and browser practice implementation. Full regression CI run 39187658683 succeeded on that pre-change head, including generation and strict generated-browser equality checks. The 500-entry provisional milestone already exists; this change does not claim 500 approved additions.
- Fixed one-based batch range labels (for example, batch 2 is `26–50`) and retained the answered question and its bilingual feedback until the learner chooses Next. Search/language rerenders no longer advance practice or discard feedback; retry and last-question completion follow the same rule.
- Completed sessions reject null, undefined, stale, and noninteger answer indices without changing counters. Exposed review-count pairs are frozen so snapshots cannot be altered by callers.
- Added `tests/v170-practice-batches-interaction.test.js` to `npm test`. It runs the actual browser exports in a VM with a minimal event/DOM fixture, exercises every entry in all 20 selectable batches, checks bilingual explanations, provisional flags, option uniqueness, answer gating, duplicate clicks, completion, restart, wraparound, and feedback through search/language changes and retries. The sandbox has no storage/progress APIs. This is deterministic interaction coverage, not a claim of real-browser rendering or independent linguistic approval.
- Local verification: the new interaction regression passed on Node 24.19.0. Reintroducing each original batch-label, feedback-rerender, and completed-session defect separately made that regression fail. The full suite still requires Node 22 CI on the resulting commit: the workspace Git proxy is unreachable, so only focused source files and dependencies could be restored through the GitHub connector.
- Updated current project memory and the provisional milestone documentation. Canonical vocabulary, examples, source evidence, linguistic approval records, package identity, and release boundaries are unchanged. No merge, tag, release, or promotion performed.

## v1.70 — Expose controlled linguistic risks in provisional study (2026-10-19)

- Continued from `7e54938d67e20c472ec71a66aec517fe20fd5789`, whose push and PR full Node 22 CI passed (runs 39191623667 and 39191628218). CI reported 500 provisional entries, 53 flagged risks, zero accepted editorial decisions, and unchanged approved vocabulary at 1,500. The risks comprise 18 source-reading conflicts, 8 nonstandard spellings, and 27 example/headword surface checks.
- Inspection found that generated browser records omitted this existing risk information. Added immutable per-entry `linguisticRisks` arrays derived from the authoritative triage module. Generator tests compare every preview entry against live triage, including empty arrays on unflagged drafts. No risk is silently resolved and no editorial decision is fabricated.
- Cards, practice questions, and answer feedback now expose matching localized notices for reading, spelling, and example-form risks. Entries without known flags continue to say linguistic review is pending; they are not described as verified or approved. Unknown future risk codes use a conservative localized description rather than exposing internal identifiers.
- Expanded the existing all-500/all-20 browser interaction regression to check notices in EN, zh-TW, and bilingual modes, immutable metadata, all three controlled risk categories on questions and answer feedback, and continued pending status for unflagged drafts. Focused regression passed locally on Node 24.19.0. The annotated checked-in preview was reconstructed from the unchanged preview records and verified prior-CI triage snapshot because the Git proxy remains unreachable; exact equality with live workbook generation is a required CI check on this commit.
- Updated milestone documentation and project memory. Original source identities, provisional linguistic content, unresolved review decisions, approved vocabulary, and package version are preserved. No merge, tag, release, vocabulary promotion, or independent linguistic certification occurred.

## v1.70 — Eight dictionary-backed contextual draft readings (2026-10-19)

- Continued from `46fe0cd6e07a77e75ef3d9bcd5f70c662b6e190e`, whose build, push and PR CI passed. Inspected live dictionary entries from 漢字ペディア and コトバンク's 大辞泉/日本国語大辞典. Recorded per-entry locators, access date, and contextual reasoning in `docs/development/v170-provisional-reading-amendments.md` and the immutable amendment module.
- Amended provisional romanization for 改定, 破れる, 机, 鬼, 境, 極める, 左右, and 酸味. Separate `correctedKana` retains the contextual draft reading while original Source005 `kana` and identities remain untouched. 鬼 and 境 example kana now match おに and さかい. Documented alternative/historical かいじょう, そう, and すみ are preserved rather than called nonexistent readings.
- The amendment function binds changes to the original headword, source reading, romanization and Japanese example and refuses reviewed/validated input. All quality flags and editorial decisions remain pending; no independent reviewer evidence is invented. All 53 risk flags remain open.
- Browser generation carries contextual reading metadata to cards. Added source/context drift, review-boundary, and all-eight preview checks to `npm test`; generation regression compares contextual kana and romanization with the live workbook for all 500 records. Existing all-500/all-20 interaction coverage remains registered.
- Focused amendment and practice regressions passed locally on Node 24.19.0. The checked-in browser artifact is reconstructed from the previous verified artifact and the same amendment metadata due to the unreachable Git proxy; exact live workbook generation and full Node 22 regression must pass on the resulting commit. No canonical vocabulary, Japanese example text, bilingual gloss/translation, approved review decision, version identity, merge, tag, release, or promotion was changed.

## v1.70 — Corrected canonical identity collision controls (2026-10-19)

- Continued from `2b7d0042628b052a2b94e213068a6d68090316a9`, whose build, push and PR full CI passed. Inspection found that reserve/staged quality gates relied on original source collision metadata and did not recheck corrected canonical identities. Several proposed modern spellings already exist in the live Master (for example, 考える/かんがえる V000739), so source mismatch alone cannot justify an additional entry.
- Added a shared read-only canonical collision gate using NFKC/trim normalization, proposed canonical headword, and corrected reading when present. Both lexical review paths now reject exact Master collisions and require their existing explicit distinct-lexeme declaration for same-kana matches. `NOT_APPLICABLE` cannot bypass a live same-kana match.
- Reserve, staged, and mixed reserve/discovery proposal batches now reject every proposal sharing a normalized canonical headword/reading pair, independently of selection-ID uniqueness. Existing source-identity and editorial/linguistic gates remain in place.
- Added regression coverage for all 1,500 Master identities, eight concrete orthographic target collisions, normalization, malformed identity, corrected readings, path-specific same-kana declarations, and duplicate proposed identities. Tests execute the actual gate implementations with process-local source fixtures and the real Master; fixtures are not reviewer signatures or approvals. Updated the existing staged-workflow fixture to declare same-kana review explicitly instead of incorrectly using NOT_APPLICABLE for its homophonic first candidate.
- Focused regression passed locally on Node 24.19.0. Separately removing the reserve, staged, and mixed-batch checks made it fail, confirming coverage of the identified bypasses. Full source/workbook integration requires Node 22 CI on this commit because the workspace remains a partial connector-restored source tree.
- Updated project memory, milestone documentation, and the canonical-collision contract. Master Vocabulary remains 1,500; provisional workbook remains 500 entries and 20 practice batches; all 53 linguistic risk flags remain unresolved. No source edits, content amendments, review decisions, vocabulary promotions, version changes, merge, tag, or release occurred.

## v1.70 — Kinship reading alignment and controlled passive example repair (2026-10-19)

- Continued from `6981163775998fff90efe6449c8fcc9246ece869`, whose push and PR full CI passed. Content inspection found an unflagged missing-kana error in V170S005D000136: 描かれています was written えがれています. Five existing kinship examples also used dictionary-backed readings that disagreed with their romanization.
- Added cited provisional reading amendments for 義兄, 義姉, 義弟, 義母, and 義妹, bringing the contextual amendment set to thirteen. Inspected the live 大辞泉/日本国語大辞典 entries via コトバンク and retained original source kana and alternative-reading adjudication boundaries. Japanese examples, meanings, translations, validation flags and review decisions are unchanged for these five.
- Repaired the 花鳥 example kana to えがかれて. Regression derives 描かれる/えがかれる through existing CF011, then 描かれて/えがかれて through CF009 for the passive ichidan form; no new morphology implementation, CF/GP/SP IDs, or promoted vocabulary are introduced.
- Added persistent EXAMPLE_READING_REQUIRES_REVIEW triage, reviewer instructions and EN/zh-TW/bilingual notices. The tracked inventory increases from 53 to 54 unresolved records because the formerly unflagged example now requires independent verification even after its provisional repair. No risk is closed automatically.
- Focused example-repair, all-thirteen amendment, and all-500/all-20 interaction regressions passed locally on Node 24.19.0. Updated live-triage assertions, practice coverage and documentation. The checked-in preview is reconstructed from the prior verified artifact plus the same amendment metadata; strict generation and full Node 22 CI must verify exact workbook equality on the resulting commit.
- Master Vocabulary remains 1,500; the provisional workbook remains 500 entries in 20 practice batches. No reviewer signatures, editorial acceptances, source identity changes, vocabulary promotions, version changes, merge, tag, or release occurred.

## v1.70 — Complete current-content binding for reviewer imports (2026-10-19)

- Continued from `818e99dabf3beb0c2b5810940536b4ef3b3d4fc0`, whose push and PR full CI passed. The handoff importer compared original headword/kana and Japanese example text but omitted example kana, translations, meanings, amended headword readings, notes and risk metadata. It also trusted the supplied export baseline without checking current live draft content, allowing stale reviewed material to refer to an updated draft.
- Extended reviewer risk rows with proposed draft headword/kana/romanization, source POS and same-kana evidence, and Master collision IDs for the proposed canonical identity. Source and draft readings remain separate; collision evidence creates no lexical decision.
- Imports now compare every exported source/content field with both the supplied baseline and the current full risk queue. They reject edited content, stale or changed baselines, and duplicate source identities. Only submitted rows must be current, preserving partial-review usability when unrelated rows change. EN/zh-TW object-key reordering remains compatible with JSON round trips.
- Export schema is V170-LINGUISTIC-REVIEW-HANDOFF-2 with snapshotVersion 2. Old exports require fresh generation and review; relabeling an incomplete version 1 file cannot replace missing current evidence. Existing reviewer provenance, risk-resolution, editorial and lexical promotion gates remain independent. This snapshot check does not authenticate reviewer identities or independently certify linguistic accuracy.
- Added portable snapshot regression and expanded live queue/handoff/export tests; updated the existing example-repair fixture for the canonical-evidence dependency. Focused snapshot and example-repair regressions passed locally on Node 24.19.0. Removing the edited-content or live-baseline check separately made the snapshot regression fail. Full workbook integration still requires Node 22 CI on this commit.
- Updated project memory, milestone documentation and the handoff contract. All 54 risks remain pending, with zero production review decisions, 500 provisional entries, 20 practice batches, and the unchanged 1,500-entry Master. No content edits, vocabulary promotions, version identity changes, merge, tag, or release occurred.


## v1.70 — Example-only linguistic correction lifecycle (2026-10-19)

- Continued from a06f1c676af11a8d2ac9df69648f6bd39bd5b1ce with successful push/PR full CI. Inspection confirmed CORRECTED could not express example-only repairs and downstream checks omitted example kana.
- Added current example snapshots to triage and additive correctedExampleKana to snapshot-v2 reviewer forms/imports. Example-only repairs and example-reading-risk corrections require complete kana and matching current source examples; no-op repairs fail. Legacy lexical corrections without example-kana evidence remain compatible.
- Reserve, staged, controlled-promotion and queue-closure paths require supplied corrected example kana to be applied. Expanded existing registered regressions to exercise imports, independent evidence, stale/no-op rejection and every downstream path with process-local fixtures.
- Focused handoff, canonical-gate and CF011/CF009 example-repair tests pass locally on Node 24.19.0. Full Node 22 source/workbook integration is verified separately by CI on the resulting commit; the local workspace remains a partial source tree.
- No production resolution, reviewer signature, editorial decision, source amendment or promotion was added. Master remains 1,500; main provisional workbook remains 500 entries/20 batches; all 54 known risks remain pending. No merge, tag, release or version change.


## v1.70 — Preserve reviewed-as-is example evidence through assessment (2026-10-19)

- Continued from aaa98d69566b0ed747dc096c1f0202980f0d4445, verified successful in push run 39195434580 and PR run 39195438653. Inspection found imported as-is example evidence was retained but ignored after import, allowing a changed proposed example or stale imported resolution to reuse it.
- Resolution assessment now rechecks any supplied source example Japanese/kana pair against live triage for both dispositions. Partial/blank snapshot pairs fail. Legacy direct resolutions omitting both fields remain compatible; all portable imports already include them.
- Reserve/staged and controlled-promotion paths reject changed as-is example Japanese/kana with LINGUISTIC_REVIEW_CONTENT_MISMATCH. Risk-queue closure checks the same content plus source identity/reference whenever a proposal is supplied; current live as-is reviews still need no correction proposal.
- Expanded registered snapshot/canonical regressions cover late draft edits, partial snapshots, both example fields, both lexical paths, queue closure and isolated controlled promotion. Removing each resolution/reserve/staged/controlled check separately caused the relevant regression to fail. Focused regressions and the all-500/all-20 browser interaction regression passed locally on Node 24.19.0; full Node 22 integration requires CI on this commit.
- Updated reviewer contract and memory, including the legacy compatibility limit. No production review decisions, content amendments or promotions were added. All 54 risks and 500 provisional editorial reviews remain pending; Master remains 1,500; no merge, tag, release or version change.


## v1.70 — Read-only reviewer file assessment command (2026-10-19)

- Continued from 0f7fd3477a51f81e0f3c83539c09da492bce95c1 with successful push run 39195906791 and PR run 39195911269. The existing export command had no file-based companion for safely assessing returned reviewer records.
- Added v170-assess-linguistic-review.js and npm run v170:assess-review. The command validates the versioned dossier, completed-record JSON array and optional editorial/proposal arrays through existing live import/readiness/queue APIs. It exclusively creates an assessment report containing imported resolutions and remaining work; it never updates production data. Argument, validation and success exit codes are explicit.
- Expanded registered portable snapshot tests for malformed JSON/schema, missing paths, missing evidence, duplicate/forged records, empty input, optional-array forwarding, CLI execution and overwrite/input protection. These pass locally on Node 24.19.0, alongside canonical controls and all-500/all-20 practice interaction tests. The workspace forbids subprocess spawning, so local CLI behavior is tested by executing the actual main block in a VM with captured process/console interfaces.
- Added full-corpus export-to-assessment tests, including a real CLI subprocess, real readiness counts, an unapplied correction that remains outstanding, and unchanged live queue/Master assertions. These require full Node 22 CI because this workspace contains only a partial restored source tree.
- Documented formats, limitations and usage in the handoff contract, milestone and memory. All test reviewer declarations are temporary fixtures. No production reviewer evidence or decisions were introduced; all 54 risks and 500 editorial reviews remain pending. Master remains 1,500, with no merge, tag, release, version change or vocabulary promotion.


## v1.70 — Full 500-entry editorial dossier and validated decision handoff (2026-10-19)

- Continued from ed13178d4ac18114582b0c1e781e5ebf75ce2ac7, with successful push run 39196400082 and PR run 39196404479. Risk dossiers covered 54 flagged entries, but no equivalent portable editorial return path covered all 500 entries, including the 446 unflagged candidates that still require review.
- Added a pure all-entry handoff with complete cloned/frozen workbook source snapshots, bilingual draft content, risk reasons and canonical collision IDs. Default export preserves main-workbook order in 20 batches of 25. Returned completed records must match both the export baseline and current live content/evidence; object-key reorder is accepted, stale/altered content and duplicate identities are rejected. Partial reviews use the existing provenance/decision manifest.
- Added npm run v170:editorial-review export/assess commands. Assessment exclusively creates an editorial decision JSON array directly consumable by the existing risk-assessment command and reports pending/reviewed counts. It performs no production writes beyond the requested output file; no reviewer identity or evidence is invented.
- Added a registered portable regression for both locales, stale/forged snapshots, risk/collision metadata, partial decisions, provenance, CLI exit paths and overwrite protection. Removing either the submitted-content or live-baseline snapshot comparison made the regression fail. Local editorial, risk snapshot/file and all-500/all-20 browser tests pass on Node 24.19.0.
- Extended the full-corpus manifest test to verify all 500 dossiers, 20 batches, all 54 risk flags, a real CLI editorial import and actual downstream risk assessment. It asserts the live queue/Master remain unchanged and that an editorial ACCEPT alone closes no linguistic risks. Full Node 22 CI on the resulting commit is required because the local source tree is partial.
- Updated memory, milestone and the new editorial contract, including the legacy direct-manifest compatibility limit. All production editorial decisions (500) and linguistic risks (54) remain pending. No provisional content amendments, Master additions, promotions, version change, merge, tag or release.

- Repository comparison caught an existing module with the proposed handoff filename before final verification. The new snapshot/file workflow is isolated in v170-editorial-review-dossier.js; the existing v170-editorial-review-handoff.js API (prepare pagination, evaluate, evaluateBatches and workstreams) is preserved. Added a portable compatibility regression for all four legacy entry points and consolidated the correction into this implementation commit.


## v1.70 — Standalone bow reading and pronoun sense repairs (2026-10-19)

- Continued from 7b4a165306ddd3a74d0a6391fcdd49dc1cff3444, with successful push run 39197254693 and PR run 39197257553. Content inspection found two previously unflagged problems: 弓 used yu and ゆを in a standalone archery example, and 我 was glossed as demonstrative that despite its example quoting われ.
- Inspected the live 大辞泉/精選版日本国語大辞典 entries on コトバンク for 弓 and 我. Added contextual amendments for ゆみ/yumi and われ/ware, bringing the cited amendment set to 15. Retained authoritative Source005 ゆ and あれ; both are attested in other contexts. Changed only the authored 我 bilingual gloss to I/self (literary pronoun), preserving its Japanese example and translations. Corrected only 弓 example kana; its meanings/translations remain unchanged.
- Added persistent SOURCE_READING_CONFLICT triage for both entries. Current inventory is 56 unresolved entries (20 source-reading, 8 orthographic, 27 surface, 1 example-reading); no production risk was closed. Updated current documentation and explicit risk-count tests without rewriting historical log records.
- Expanded the registered amendment regression to execute actual draft authoring modules with source fixtures, compare readings/glosses with the preview, preserve original kana and pending quality flags, and verify the new flags through actual triage. All-15 amendment, CF example-repair and all-500/all-20 practice tests pass locally on Node 24.19.0.
- Reconstructed the browser artifact from the previously verified dataset plus the same amendment metadata using the real generator with fixture rows, because the local workspace remains a partial source tree. Strict generation equality and full Node 22 integration require CI on this commit.
- Master remains 1,500; all 500 editorial decisions remain pending. No synthetic reviewer evidence, promotions, source-identity edits, version change, merge, tag or release. Content changes invalidate stale dossiers for the affected entries through existing snapshot checks.


## v1.70 — Guest, hair-tying and gate contextual readings (2026-10-19)

- Continued from 7b4ed304e9d3d14089aa1c67dccf51361720c4c1, verified successful in push run 39200572491 and PR run 39200576504. Further content inspection found kaku mismatched with おきゃくさん, iu/いう in a contemporary hair-tying example, and to/と in a gate-passage example, all previously unflagged.
- Inspected the live 大辞泉/精選版日本国語大辞典 entries for 客, 結う and 門 on コトバンク. Added cited provisional contextual amendments きゃく/kyaku, ゆう/yuu and もん/mon, preserving Source005 かく/いう/と and alternative-reading adjudication. The amendment set now has 18 entries. Removed the rare-reading label from the selected 客 guest/visitor gloss in both locales; Japanese examples and all translations remain unchanged.
- Integrated the shared amendment helper into authored draft sets 013 and 014 with the same pending quality guards already used elsewhere. Extended actual-authoring regression coverage to both sets, original-source identity, preview equality and independent triage flags.
- Added three persistent SOURCE_READING_CONFLICT flags. Current tracked inventory is 59 unresolved entries (23 source-reading, 8 orthographic, 27 surface, 1 example-reading), with 441 unflagged entries still requiring review. No production risk resolution or editorial acceptance was supplied.
- All-18 amendment and all-500/all-20 interaction regressions pass locally on Node 24.19.0. The browser artifact was reconstructed through the real generator from the verified prior dataset plus the shared amendments because the local source tree is partial; strict full-corpus generation equality and full Node 22 CI must pass on this commit.
- Updated current contracts, milestone and memory while retaining historical log counts. Master remains 1,500; 500 editorial decisions remain pending. No synthetic review evidence, source-identity change, promotion, version change, merge, tag or release.


## v1.70 — Reject compound-only kanji as target-lexeme evidence (2026-10-19)

- Continued from a29832a1bb4acc331bae0e6f657c97fbdbe12da8 with successful push run 39202660326 and PR run 39202666420. The surface checker accepted every literal headword substring, including 公/きみ in 公園, 虚/そら in 虚偽 and 詞/ことば in 歌詞, though the example readings use different compounds.
- Added a shared controlled compound-only check keyed by headword/reading and compound, independent of selection ID. Every occurrence is inspected; separate literal target occurrences remain visible. This is deliberately not a general tokenizer and preserves suffix/counter/honorific uses such as 家/け, 個/こ and 客/きゃく. Existing generated/orthographic evidence is retained.
- Surface audit now explicitly reports 497 supported surfaces and three known review gaps across all 500 examples, preserving the full denominator instead of asserting false 500/500 support. Reserve/staged lexical gates block the three unsupported cases, and controlled readiness propagates those blockers. Editorial triage now marks concrete mismatches instead of only the single-kanji heuristic.
- Added persistent surface triage for 虚 and 公; 詞 also acquires a surface reason alongside its existing source-reading flag. Current inventory is 61 unresolved entries with 62 reasons (23 reading, 8 orthographic, 30 surface, 1 example-reading). All 500 editorial decisions remain pending.
- Added a registered portable regression for repeated/separate occurrences, alternate IDs/readings, valid counterexamples, both lexical gates, controlled promotion, actual triage/editorial paths and browser flags. Removing the compound-only veto causes the regression to fail. Focused compound, amendment, CF example-repair, canonical-gate, editorial and all-500/all-20 interaction regressions pass locally on Node 24.19.0. Full source/workbook Node 22 CI and exact browser regeneration remain required on this commit.
- Updated current documentation and memory with the explicit review gaps. Preview changes carry only risk metadata; no provisional Japanese, kana, meanings or translations were changed. Master remains 1,500, with no review signatures, production decisions, promotions, version change, merge, tag or release.

- Initial full CI exposed an additional workbook invariant that still required surface evidence for every provisional row. Updated that consumer to enumerate exactly the same three compound-only gaps and reject any additional unexplained gap while retaining all 500 rows. Checked stored repository test consumers of the surface helper and consolidated this integration correction before final verification.

- The impact check also identified editorial submission reconciliation as a consumer of the shared surface helper. Its existing orthographic case remains unchanged; added explicit portable and full-corpus regressions showing all three compound-only submissions remain blocked even with fixture review signoffs.


## v1.70 — Cited bilingual sense and election-translation alignment (2026-10-19)

- Continued from afd8c3db0e577017edd1d2d1c2323250653e7609 with successful push run 39203546956 and PR run 39203550532. Content inspection found the 次点 election translation assumed second overall, while 興業 supplied only the entertainment sense without its primary enterprise/industry sense.
- Inspected live 大辞泉/精選版日本国語大辞典 entries for both. Selected enterprise/industry for the provisional 興業 draft while explicitly preserving dictionary-attested historical performance usage in the rationale. Clarified the general next-highest-score sense and electoral highest-ranked-unsuccessful-candidate translation for 次点. Both locale pairs are aligned; Japanese examples, kana, romanization and source identities remain unchanged.
- Added an immutable, cited sense-amendment module retaining original/replacement meanings and translations. It binds all original locale/context fields and refuses reviewed/validated drafts. Authored draft sets 012/018 use the helper; no reviewer identity, signoff or approval is generated.
- Added MEANING_REQUIRES_REVIEW triage, reviewer instructions and localized card/question/feedback notices. Both amendments remain independently unresolved. Current triage is 63 entries with 64 reasons (23 reading, 8 orthographic, 30 surface, 1 example-reading, 2 meaning); all 500 editorial decisions remain pending.
- Added registered regressions for both cited amendments, source/context drift, both locale pairs, immutable evidence, unapproved-only application, actual draft-module integration, preview equality, triage/actions and independent evidence. Expanded all-500/all-20 UI interaction coverage to the new risk category. Focused sense, reading, compound, CF, editorial and snapshot tests pass locally on Node 24.19.0.
- Browser artifact reconstructed through the real generator from the verified previous dataset and the same sense-amendment metadata; full-corpus generation equality and full Node 22 integration must pass in CI on this commit because the local source tree is partial.
- Updated current documentation/memory. The 500-example surface audit still has 497 supported surfaces and three explicit compound-only gaps. Master remains 1,500, with no production decisions, risk closures, promotions, version change, merge, tag or release.

- Completed the new meaning-review lifecycle in the same slice: triage carries current bilingual content; imports retain immutable sourceMeanings/sourceExampleTranslations; resolution assessment requires current snapshots for meaning risks. Reserve/staged, controlled readiness and queue closure bind those snapshots through both dispositions. Added portable and full-corpus import regressions plus four-locale-field proposal drift coverage so a lexical correction cannot bypass reviewed sense evidence.


## v1.70 — Separate AI recommendation schema and first duplicate assessment batch (2026-10-23)

- Resumed by verifying cd70cbc67df2389c3280c9e98071a9545e89776a passed both full CI runs (39204859454/39204864304). The remote branch had advanced to 9f0109a4956c75aac8ae3778623476cde3456f59, also green in push/PR runs 39731167864/39731171921. Restored the newer compound-only closure/snapshot-v3, reading-adjudication, pending-packet and consolidated coverage/remediation changes instead of overwriting them from the older partial workspace.
- Read the new AI-assessment governance policy. Added a separate recommendation schema and authored initial three-record batch, explicitly reviewerType AI / reviewerId GPT-6, with actual model-family/session limitations. No recommendation is a legacy ACCEPT or linguistic disposition.
- Inspected current dictionary pages for 机, 客 and 極める on 2026-10-23 and compared their amended canonical identities with the real Master. Recommendations reject adding the current duplicate identities again: V170S005D000198 → V000147, V170S005D000225 → V000758, V170S005D000272 → V001437. Source つき/かく/きめる remains unchanged; literary reading and polysemy adjudication remains outstanding. No replacement candidate was selected.
- The report retains actual sourceRef/full workbook snapshot, original/proposed values, exact Master identity/sense snapshot, dictionary provenance, rationale, confidence, limitations and remaining evidence. HIGH confidence concerns exact current canonical collision only, not full linguistic approval. Counts distinguish three scoped assessments from the other 497 allocated entries and zero full-entry approvals.
- Added an exclusive-create export command and strict round-trip validation against authored expectations, current source/draft/risk and Master content. Portable regressions reject forged provenance/recommendations, stale source/meaning/collision evidence and incorrect counts while preserving the live source. Full-corpus integration checks source references, all 500 slots/1,500 Master entries and explicit rejection by legacy editorial/risk APIs; it exports the evaluated report in CI logs for review.
- Updated project memory and added a source-cited review report. Local portable AI, sense, compound, practice and current handoff tests pass. The reading test passes its portable checks but its newer adjudication integration requires the missing full workbook; that integration and the new live-source AI test require Node 22 CI because the workspace is a partial tree. No source/draft, Master, production editorial decision, risk resolution, slot allocation, version, merge, tag, release or promotion is changed.


## v1.70 — Fifteen contextual-reading-only AI recommendations (2026-10-23)

- Continued from ae81826564efd5470d7e6898018da54c8424ff2d after verifying successful push/PR full CI runs 39893221804/39893227284.
- Inspected current dictionary pages for the 15 contextual amendments outside the existing three duplicate recommendations. Authored a separate batch with AI_RECOMMEND_ACCEPT strictly for selected contextual readings and fullEntryRecommendation DEFER_FOR_EVIDENCE. Each record identifies AI/GPT-6, actual session/model limitations, original/proposed values, source/draft snapshots, current canonical evidence, citations, rationale, scoped confidence and outstanding evidence. Historical/alternative readings remain preserved. Kinship meaning coverage and all full-entry linguistic checks remain pending.
- Added a distinct batch selector while preserving the original default duplicate export. Both separately authored batches use the existing schema and validate against live data; the reading batch also binds amendment metadata. Exclusive-create output and invalid-selector rejection prevent accidental overwrite. No recommendation becomes a legacy editorial decision or risk disposition.
- Added portable tamper/staleness regressions and full-source integration checks. The 15 reading recommendations and three duplicate recommendations cover exactly the 18 contextual amendments with no overlap: 482 of 500 entries have no scoped AI recommendation; zero have full-entry approvals. Local focused AI tests pass. Full actual workbook and browser regeneration on Node 22 CI remain required for this commit because the local workspace is partial.
- Updated source-cited review documentation and project memory. No source/draft content, Master entry, production decision, risk resolution, allocation, version, merge, tag, release or promotion is changed. All 500 decisions and 63 risk records remain pending.


## v1.70 — Dictionary evidence assessment for five priority lexical cases (2026-10-23)

- Verified branch head 8d515141a69f99ab31d9e09beea6d55dcdd7dcc3 and successful push/PR full CI runs 39896481653/39896485997 before editing. Read current governance and five-case evidence/remediation packets. Recorded the owner's request for continued authorized work and hourly verified reports; recurring execution is configured, not evidence of completed work or notification delivery.
- Inspected current authoritative dictionary pages for 詞, 五/五つ, 具, 児 and 事由. Authored five separate AI DEFER_FOR_EVIDENCE recommendations. 詞/ことば and 児/こ are attested lexical variants; 五/いつ is attested for counting aloud. Current examples still do not demonstrate those exact standalone identities. 具 has out-of-table つま evidence and a separately attested historical spouse sense under ぐ, which does not establish the exact pair or a 妻 typo. 事由 lexical identity and absence-reason collocation are attested; curriculum and register/sense coverage remain pending.
- Added the priority export selector, exact authored report validation, immutable source/draft/risk/collision snapshots, explicit actual-model limitations, scoped confidence, citations and UNVERIFIED remaining evidence. No new example, source change or replacement is applied; existing legacy decisions, risk dispositions and blocked routes retain their requirements.
- Added portable tamper/staleness/file protection regressions and full-source integration that reconciles the 3+15+5 disjoint scoped recommendations exactly with all 23 source-reading-conflict IDs. This is 23 limited assessments and 477 entries without any AI recommendation, not 23 completed full-entry reviews. Local focused AI tests pass; full Node 22 workbook and generation CI remain required for the final commit.
- Updated source-cited report and persistent handoff. Master remains 1,500, all 500 editorial decisions PENDING and all 63 risks unresolved. No published version, merge, tag, release, promotion, source content, draft content or allocation change.


## v1.70 — First 25 full-entry AI assessments (2026-10-23)

- Verified branch head 0d98eaa8ea373463d6baca690a41434022fb7385 with green push/PR full CI 39902803718/39902807529, then assessed the first practice batch: N4S005B003-208 through N4S005B003-232. Read the source retained-selection metadata and current complete bilingual draft content. Inspected authoritative dictionary pages for all 25 selected identities or their explicitly attested forms/uses; 運よく meaning is supported by the accessible Progressive bilingual dictionary, not a Cambridge page that returned 403.
- Authored record-specific judgments across 11 dimensions, distinguishing dictionary evidence, AI reading/translation/usage/curriculum judgments and repository collision/source checks. All exact JLPT levels remain UNVERIFIED; curriculum rationales concern general vocabulary expansion. MEDIUM confidence does not imply human review or editorial approval.
- Recommendations: 22 AI_RECOMMEND_ACCEPT, two AI_RECOMMEND_CORRECT and one DEFER_FOR_EVIDENCE. Proposed removing writing-specific Chinese wording from 簡潔 and tightening the various-matters glosses of 何かと. Deferred endorsement of 運良く/unyoku until a syllabic-n-before-y romanization convention is documented. These proposals do not modify content, source evidence or production review state.
- Added the full-entry export selector and exact authored validation binding all 11 dimensions, original/proposed bilingual values, retained-selection source/POS metadata, first-batch allocation, current draft/risk content and canonical collisions. Added portable tamper/staleness/file regressions and full-corpus integration, including explicit rejection by legacy decision/risk APIs. Focused AI tests pass locally; full Node 22 corpus, generation and practice checks remain required for this commit.
- Current coverage: 25 full-entry AI assessments and 475 without one. With the earlier 23 separate limited-scope recommendations, 48 distinct entries have some AI recommendation and 452 have none. Full-entry assessment is not resolution of every issue: zero editorial approvals, 500 PENDING decisions and 63 unresolved production risks. Updated the evidence report and persistent handoff; next assess practice batch 2. No Master, draft/source content, allocation, version, merge, tag, release or promotion change.

- Initial CI identified an incorrect integration-test expectation: the first 25 entries are outside the existing risk queue, so the risk API rejects their AI records as unknown risk selections before checking dispositions. Corrected the assertion to require that exact rejection; production behavior and all risk flags remain unchanged. Consolidated the correction into this assessment batch before final verification.


## v1.70 — Full-entry AI assessment of practice batch 2 and cumulative coverage (2026-10-23)

- Verified head 052bd52f7ac5ab85efabe6b50b73440a82d595f4 and successful push/PR full CI 39910283356/39910289474. Read the governance policy, handoff and latest log. Read both live retained-selection source files for batch 2 before authoring 25 immutable expected snapshots, preserving the two source ID formats and original kana including サボる.
- Inspected authoritative dictionary entries for all 25 selected forms/senses. Authored 11-dimension AI assessments: 21 AI_RECOMMEND_ACCEPT, one AI_RECOMMEND_CORRECT (お袋 glosses qualify the dictionary-supported chiefly male usage tendency without exclusivity), and three DEFER_FOR_EVIDENCE for separate-slot curriculum decisions on お客様, お子様 and お天気 relative to existing Master families. All examples/translations and morphology/reading distinctions were considered; exact JLPT levels remain UNVERIFIED and no proposal is applied.
- Extended the full-entry validator with an explicit two-batch registry, preserving batch-1 report output and default export. Added full-entry-2 and full-entry-coverage exports. Related Master identity/POS/meanings are checked alongside source identity, POS, complete draft/risk/proposed bilingual snapshots, allocation and canonical collision evidence. The cumulative summary validates all registered batches, rejects duplicate coverage and retains correction/deferred IDs.
- Added portable regressions for both source schemas, related-Master drift, old/new batch allocation/content/risk drift, immutable batch-1 output, missing dimensions, forged approval/deferral changes, cumulative counts and output-file protection. Expanded actual-source integration to all 50 full-entry records and explicit legacy API rejection. Focused full-entry tests pass locally; full Node 22 corpus/generation and all-500/all-20 checks remain required on the final commit.
- Current full-entry coverage: 50/500, with 450 without a full-entry assessment. Cumulative recommendations: 43 accept, three correct, four defer (AI recommendations only). Including the earlier 23 separate limited records, 73 distinct entries have some AI recommendation and 427 have none. Historical per-report counts remain scoped to their reports; use the new cumulative export for current totals. Updated reports/memory; next practice batch 3. Master remains 1,500, editorial decisions PENDING 500, unresolved risks 63, zero production approvals/promotions. No source/draft, allocation, version, merge, tag or release change.


## v1.70 — Full-entry AI assessment of practice batch 3 (2026-10-23)

- Verified head 6db03bf64eed363fd6061496ab4fd49c361a1cd0 and successful push/PR full CI 39915979090/39915983905 before changes. Read governance/current handoff/log and live Source005 Batch004 selection evidence. Authored 25 fixed full-entry plans for workbook positions 51–75, with all 11 dimensions and explicit AI provenance.
- Recommendations: 19 AI accept, three unapplied bilingual precision corrections (萎れる, 愛用, 擽ったい), two evidence deferrals (ぼやける failed full-page lookup; 執拗い exact spelling/example) and one rejection of an additional attraction-sense slot for 惹かれる overlapping Master V001399 引かれる. Preserve dictionary-attested spelling and the same-kana blocker; no slot replacement is selected. Exact JLPT remains UNVERIFIED.
- Extended the registered export/coverage to batch 3 and retained rejected IDs. Permit unchanged blockers in negative/deferred evidence reports only; prohibit positive authored plans with blockers, unverified citations or deferred/correction dimensions. Production legacy editorial/risk/promotion behavior is unchanged. Added authored-plan mutation, related-Master/source drift, strict round-trip and exclusive-export tests, plus full-corpus integration and legacy API rejection across all 75.
- Cumulative scope: 75 full-entry assessments / 425 without; 62 AI accept, 6 correct, 6 defer, 1 reject. Earlier 23 disjoint limited assessments remain separate: 98 any-AI / 402 none. No original/provisional content, source, allocation, Master or pending flag changes. Master 1,500; all 500 editorial decisions PENDING and all 63 production-risk entries unresolved. Next practice batch 4; no merge/tag/release/version/promotion.
- Focused batch-3, batch-2 and batch-1 regressions pass locally on Node 24. Full Node 22 corpus, generation and all-500/all-20 checks must pass on this commit in CI; the partial local workspace cannot establish those results.


## v1.70 — Full-entry AI assessment of practice batch 4 across reserve/discovery sources (2026-10-23)

- Verified branch head 960b933d5feb84c81492480d8f1ade0ed6b63e67 and successful push/PR full CI 39928862992/39928870529. Read AGENTS, memory, latest log and governance before changes. Assessed positions 76–100: 21 reserve entries and the first four discovery entries. Read the live retained selection and packet/staging/discovery/reconciliation code. The large snapshot connector request failed; recovered original first-four source IDs/readings/raw POS from the successful baseline CI log V170_DISCOVERY_FIRST_60, without inventing evidence. Authored source metadata is rechecked against real packets in CI.
- Individually considered all 11 dimensions for 25 entries: 18 AI acceptance recommendations, three evidence/slot deferrals (だらし無い, とんでも無い, こんなに), four rejection recommendations for additional variant slots (彼処, 彼の, 彼, 居らっしゃる) matching Master V000212/V000512/V000513/V000644. Preserve historical readings, original written forms and same-kana blockers. 大辞泉 explicitly cautions against 居らっしゃる; record a correction requirement for any future reuse, without applying a change. コツコツ diligence uses the separately inspected effort-sense dictionary entry rather than tapping-sound evidence.
- Registered batch 4 and its exclusive export. Added discovery packet source comparison while preserving raw POS, null controlled decisions and historical report outputs. Generalized the positive guard to cover correction-required findings, with an authored-plan regression. Portable tests cover packet source/category/POS drift, actual Master comparison changes, known blockers, bilingual snapshots, allocation, coverage and exclusive exports. Expanded full-corpus integration to all 100 and explicit packet/legacy API checks.
- Focused batch 1–4/scoped AI tests and the all-500/all-20 interaction regression pass locally on Node 24. Full Node 22 source corpus, generation, editorial coverage and remediation checks remain required on this commit because the local tree is partial. Updated the cited report and persistent handoff.
- Current full-entry scope 100/500 (400 without); 80 AI accept, six correct, nine defer, five reject. Earlier 23 disjoint limited assessments remain separate: 123 any-AI / 377 none. All six correction proposals remain unapplied; all 500 editorial decisions and 63 production-risk entries remain pending. Master stays 1,500; no source/draft content, allocation, published version, merge, tag, release or promotion changes. Next practice batch 5 and unresolved evidence/editorial decisions.


## v1.70 — Full-entry AI assessment of practice batch 5 with homophone/sense controls (2026-10-23)

- Verified head c5498473d7994c0e4387622a062a23bd4ad00fe5 and successful push/PR full CI 39936771338/39936775546. Read AGENTS, memory, latest log and governance before edits. Read original discovery 5–29 identities/raw POS from the successful baseline CI log and freshly inspected packet/staging/discovery/reconciliation code at that head. All authored packet fields bind to real source packets in integration CI.
- Individually assessed all 11 dimensions for positions 101–125: 22 AI selected-sense duplicate-slot rejection recommendations and three evidence/adjudication deferrals. Interjection おや differs from 親 parent; honorific suffix さん differs from numeral 三; お姐さん needs source 姐 versus ordinary family 姉 sense/context adjudication. No same-kana automatic rejection is inferred. Raw int/suf and tea n/vi/vs evidence remain intact, controlled POS null and editorial decisions pending.
- Recorded inspected dictionary evidence for marked variants and separate readings within 御手洗, 先 and 此方 pages. Kept お中/おなか distinct from address-label おんちゅう. The failed お菓子 bilingual lookup is UNVERIFIED with no invented HTTP status; 菓子 base-sense evidence and current Master comparison remain explicitly scoped. Base request/thanks dictionary entries are not overclaimed as the complete polite formula. Family my/own use is context-dependent, not categorically rejected where the dictionary permits it.
- Added an explicit authored Master sense/POS relationship, bound to related current Master snapshots and same-kana IDs. Missing/unsupported relationships, invented adjudication and distinct/ambiguous relationships exported as duplicate rejections are refused. Historical batch 1–4 report shapes are preserved. Registered full-entry-5 and cumulative coverage. Added portable mutations for homophone/sense/ID/POS/evidence drift, full-source integration across all 125 and legacy API rejection.
- Focused full-entry 1–5, prior scoped AI and all-500/all-20 interaction tests pass locally on Node 24. Full Node 22 corpus/generation, editorial coverage and remediation checks remain required on the final commit because the local tree is partial. Updated the cited report and current handoff.
- Scope 125/500 full-entry assessments, 375 without; 80 AI accept, six correct, 12 defer, 27 reject. Earlier 23 disjoint limited assessments remain separate: 148 any-AI / 352 none. Six earlier correction proposals remain unapplied. All 500 decisions and 63 production-risk entries remain pending; Master 1,500. No original/provisional content, source, slot allocation, published version, merge, tag, release or promotion changes. Next practice batch 6 (discovery 30–54), keeping pending evidence/editorial and replacement decisions visible.


## v1.70 — Full-entry AI assessment of practice batch 6 and Master-locale evidence limitations (2026-10-23)

- Verified head de33c07efe82920e828d1b400f5f905845b1169a and successful push/PR full CI 39956936695/39956944435. Read AGENTS, memory, latest implementation log and AI governance before edits. Read original discovery 30–54 IDs/readings/raw POS from that successful CI log and freshly inspected packet/staging/discovery/reconciliation code; authored packet snapshots bind to actual sources in integration CI.
- Individually considered all 11 dimensions for positions 126–150: 23 AI selected-sense additional-slot rejection recommendations and two deferrals. Retained exact 而して/そして pending evidence: inspected dictionary 而して uses しこうして, kana そして sense is supported, and the relevant publisher full page timed out. Source reading is not declared invalid. Particle と differs from noun 戸 and remains pending homophone/curriculum placement, not an automatic duplicate.
- Inspected authoritative unit and written-form evidence, including 瓩/キログラム, 粁/キロメートル, 瓦/グラム and exact 洋杯/コップ from 漢字ペディア. Preserved numerical quantities/readings, dictionary category distinctions and current source glyphs. Noted the Chinese completed-了 versus Japanese nonpast measurement context for later review without applying a correction. The 咖哩 exact written form is source-only within the inspected food-sense comparison.
- Found and preserved existing Master V001114/V001127 Traditional Chinese 待審 placeholders in related snapshots. Authored locale limitation evidence and its coverage IDs now prevent omitted/stale limitations or full bilingual-equivalence claims. These limited selected-sense comparisons do not approve or edit Master translations. Added ambiguous-source-reading relationship support, retaining negative/deferred-only known-blocker handling and all legacy editorial/risk/promotion requirements.
- Added registered portable regressions for source/POS/draft/risk/character/unit drift, ambiguous-reading/distinct-particle rejection, unchanged Master placeholders, locale overclaims and exclusive exports. Expanded real-source integration to all 150 assessments and legacy API rejection. CI emits the next 25 source/packet snapshots under EVIDENCE_ONLY_NOT_ASSESSED for continuation, explicitly disjoint from assessed coverage.
- Focused full-entry 1–6, earlier scoped AI and all-500/all-20 interaction tests pass locally on Node 24. Full Node 22 corpus/generation, editorial coverage and remediation checks remain required on the final commit because the local tree is partial. Updated the cited report and persistent handoff.
- Current scope 150/500 full-entry assessments, 350 without; 80 AI accept, six correct, 14 defer, 50 reject. Earlier 23 limited assessments remain separate: 173 any-AI / 327 none. Six earlier correction proposals remain unapplied. All 500 decisions and 63 production-risk entries remain pending; Master 1,500. No original/provisional content, source, slot allocation, published version, merge, tag, release or promotion changes. Next batch 7 (discovery 55–79), with priority and all pending editorial/evidence/replacement cases retained.


## v1.70 — Full-entry AI assessment of practice batch 7 and provisional peer controls (2026-10-23)

- Verified live head 572a37f4f22874f82b8ba2482381abc61471aa6d and successful full push/PR CI 39966843757/39966851871. Read AGENTS, project memory, latest implementation log and AI governance. Compared native next-source handoff exactly with successful CI job 120458802399 before authoring positions 151–175 (discovery 55–79). PR #79 remains draft/open/unmerged.
- Individually considered all 11 dimensions for 25 entries: 12 AI selected-sense additional-slot rejection recommendations and 13 deferrals. Inspected dictionary evidence supports distinct homophones rather than automatic duplicate rejection. 安神/あんしん is attested by 字通; quotation-only example あんじん and lexical/register use remain unresolved. Preserved fullwidth ＦＡＸ despite canonical FAX normalization, rare glyphs and inclusive numerical bounds.
- Added four authored, unadjudicated native-source/risk-bound comparisons for 意志/意思 and 異常/異状. Dictionary usage distinctions allow overlap; peer changes, invented adjudication and rejection through an overridden Master relationship are refused. Batch-7 plans now bind entire native workbook rows as well as normalized draft/source/packet/Master/collision snapshots. Five existing surface flags remain pending.
- Added two unapplied proposals under DEFER_FOR_EVIDENCE: 易しい glosses without the misleading unqualified variant label, and 異常 Chinese example 發現機器有異常。 instead of assigning finding to the machine. Coverage now exposes all eight proposed-change IDs separately from six primary correction recommendations. Existing Master V001054/V001125 待審 placeholders remain unverified, bringing explicit limitation comparisons to four; no Master content changes.
- Registered full-entry-7 exports and expanded real-source integration to 175 assessments, native source/POS/pending-state comparisons, legacy API rejection including the five flagged entries, unchanged Master/workbook/readiness and next batch-8 evidence-only handoff. Focused portable regressions and all-500/all-20 interaction checks pass locally on Node 24; full Node 22 corpus/generation/editorial/remediation CI remains required on this final commit because the local tree is partial.
- Current scope 175/500 full-entry assessments, 325 without; 80 AI accept, six primary correct, 27 defer, 62 reject. Earlier 23 disjoint limited assessments remain separate: 198 any-AI / 302 none. Eight proposal-bearing entries remain unapplied, all 500 decisions/63 production-risk entries pending, Master 1,500. No source/draft/slot/published-version/merge/tag/release/promotion changes. Next batch 8 (discovery 80–104), preserving five priority scoped deferrals and all pending correction/evidence/peer/editorial/variant/replacement decisions.


## v1.70 — Full-entry AI assessment of practice batch 8 and semantic Master comparisons (2026-10-23)

- Read AGENTS, memory, latest implementation log and governance. Verified live head 47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a, successful full push/PR CI 39981442467/39981448569 and draft/open/unmerged PR #79. Freshly fetched native source handoff from successful push job 120509470646 before authoring positions 176–200 (discovery 80–104); no newer active run was visible.
- Individually considered all 11 dimensions for 25 entries: 13 AI selected-sense additional-slot rejection recommendations and 12 deferrals. Freshly inspected dictionary and character evidence preserves source 羽/は, 餌/え, 引越す/ひっこす, 一寸/ちょっと, fullwidth numeric forms, exact 噓 and old 醫/畫. Mixed 一しょ/一生けんめい spellings remain source-only within the inspected selected-sense evidence; all nine existing surface flags remain pending.
- Added snapshot-bound additional Master comparisons: 医師/医者 semantic overlap across different kana remains deferred, while 曳く's overlap with 引く is separated from instrument-playing 弾く. Related semantic overlap cannot be exported as rejection/acceptance; invalid bases, stale identities/POS/meanings/locales, invented adjudication and incomplete batch-8 same-kana coverage are refused. 一杯 cupful/fullness remains related polysemy, and dictionary shared-origin notes for 依る/浦/映る are not mislabeled unrelated homonymy.
- Added two unadjudicated cross-batch 遺志 comparisons against 意志/意思. Added one unapplied １番 English gloss proposal first; number one; most, retaining Chinese 第一；最 and the negative additional-slot recommendation. Nine proposal-bearing entries remain separate from six primary correction outcomes. New current-Master 待審 limitations V001170/V001046/V001168 bring explicit limitation-bearing comparisons to seven; no Master repair or translation approval.
- Registered full-entry-8 exports, portable negative regressions and real-corpus integration through 200 assessments, including flagged-entry legacy API rejection and unchanged Master/workbook/readiness. Next source-only handoff advances to batch 9 (discovery 105–129), disjoint from assessed coverage. Focused local Node 24 checks pass; complete Node 22 corpus/generation/all-500/all-20/editorial/remediation CI remains required on this final commit because the local workspace is partial. Updated cited report and project handoff.
- Current scope 200/500 full-entry assessments, 300 without; 80 AI accept, six primary correct, 39 defer, 75 reject. Earlier 23 disjoint limited assessments remain separate: 223 any-AI / 277 none. Nine unapplied proposal-bearing entries; five assessed entries with six peer links; two additional Master-comparison entries; seven Master-limitation comparisons. All 500 decisions/63 production-risk entries pending, Master 1,500. No source/draft/slot/published-version/merge/tag/release/promotion changes. Next batch 9, preserving the five priority scoped deferrals and all remaining source, correction, peer, semantic, curriculum and editorial/variant/replacement decisions.


## v1.70 — Full-entry AI assessment of practice batch 9 with suffix and display-evidence controls (2026-10-23)

- Read AGENTS, memory, latest log and governance. Verified live head 235851a139dfe89ca7b5f668bd3af65e71a24364, successful full push/PR CI 39984436288/39984442214, and draft/open/unmerged PR #79. Freshly fetched native batch-9 source handoff from successful push job 120519833873 before authoring positions 201–225 (discovery 105–129); no newer active run was visible.
- Individually considered all 11 dimensions for 25 entries: 12 AI selected-sense variant-slot rejection recommendations and 13 deferrals. Inspected lexical subentries preserve よむ/えき/その/いつ/どちら readings and old glyph evidence; shortened 下る/さがる and mixed 黄いろい retain explicit written-form limitations. Seven existing surface flags remain pending.
- Added bound suffix usage evidence for 家/け in 田中家/たなかけ, explicitly not standalone lexical evidence, a production compound-gate exception or completed placement decision. Source suf, full example/segment identity, complete kana, inspected citation and pending state bind the report. Missing host/changed reading, fake noun/standalone/adjudicated claims and changed proposals are refused.
- Inspected current JMdict publisher 奇怪しい entry and official EDRDG sK documentation. Search-only form evidence binds source ID/form/reading/tag and regular-display recommendation false; missing documentation or fabricated display approval is refused even with unrelated collision blockers removed. Related Source005/JMdict provenance is not counted as independent human review, and sK is not misrepresented as proof every tagged form is invalid.
- Added RELATED_DOMAIN_SENSES for 化学/科学, related 家/うち inside/home polysemy, two snapshot-bound Master 家/いえ comparisons and two pending home-noun/surname-suffix peer links. Three new unapplied proposals clarify 詠む Chinese composition, prefer 押しました for door pushing and use kana おかしい for later reviewed reuse. Twelve proposal-bearing entries stay separate from six primary correction recommendations. No Master-locale edits or new limitation-bearing comparisons; earlier seven remain.
- Registered full-entry-9 exports, negative portable regressions, actual-source integration through 225 assessments and the next batch-10 evidence-only source handoff. Focused local Node 24 checks pass; complete Node 22 corpus/generation/all-500/all-20/editorial/remediation CI remains required on this final commit because the workspace is partial. Updated cited report and handoff.
- Current scope 225/500 full-entry assessments, 275 without; 80 AI accept, six primary correct, 52 defer, 87 reject. Earlier 23 disjoint limited assessments remain separate: 248 any-AI / 252 none. Twelve unapplied proposal entries, seven peer-compared entries/eight directed links, four additional Master-comparison entries and seven Master-limitation comparisons. All 500 decisions/63 production-risk entries pending; Master 1,500. No source/draft/slot/published-version/merge/tag/release/promotion changes. Next batch 10, preserving five priority scoped deferrals and every pending source, example, suffix/display, peer, semantic, curricular and editorial/variant/replacement decision.


## v1.70 — Full-entry AI assessment of practice batch 10 with effective-reading and scope-overlap controls (2026-10-23)

- Continued after verified batch-9 commit 7667d7030a2c987deca6c1081efceae4a38af736 and successful full push/PR CI 40036399105/40036404386. AGENTS, latest memory/log and governance remain in scope; read the updated handoff and native next-source snapshots from completed push job 120696835518 before authoring positions 226–250 (discovery 130–154). Branch/CI/PR checks remain mandatory before protected writes.
- Individually considered all 11 dimensions for 25 entries: eight AI selected-sense additional-slot rejection recommendations and 17 deferrals. Fresh dictionary evidence distinguishes complete 果物／菓物 fruit/courtly senses, 唄 song/genre scope, 華 brilliance versus flower/nose, separate 花鳥/海上 subentries and original 學/會 glyphs. Seven production-risk records remain flagged: four surface, one example-reading and two source-reading.
- Added first full-entry assessments for pre-existing 我/改定 contextual reading amendments without applying new source/draft changes. Original あれ/かいじょう are preserved; proposed effective kana われ/かいてい now agrees with collision inspection and carries explicit pre-existing-amendment/no-new-application provenance. Empty current same-kana results bind an explicit relationship, while source-kana Master comparisons are separately validated and cannot masquerade as effective-kana collisions. Pending source-reading amendments cannot bypass full-entry deferral/rejection requirements. Quotation-only 我 and historical 改定 readings retain evidence/curriculum limitations.
- Extended authored target evidence to numeric counter 十画/じっかく with raw ctr binding, numeral-host/current-example/kana checks and no standalone or morphology approval; source 画/え remains separately compared to 絵. Added peer comparisons for 課程/過程 and 過多/過度, and five additional-Master comparison entries spanning weekday, brilliance/nose, pronoun, meeting and original-source venue evidence. Existing amended 花鳥 example and derived 懐疑的 context stay explicit and pending.
- Added three unapplied proposals: broader 歌謡 bilingual wording, deduplicated 過程 Chinese gloss and selected stroke glosses for 画/かく. Fifteen proposal-bearing entries stay separate from six primary correction outcomes. 皆んな source みな versus example みんな remains deferred; existing Master 皆 待審：everyone raises explicit limitation-bearing comparisons to eight without Master edits.
- Registered full-entry-10, portable negative regressions and real-corpus integration through 250 full-entry assessments. The 23 earlier limited assessments now overlap in 我/改定, so the unique union is 271 (229 none), not 273; new V170_AI_SCOPE_COVERAGE_REPORT emits exact overlap IDs and zero decisions/closures. Next batch-11 handoff is source evidence only. Focused local Node 24 full-entry/scoped AI and all-500/all-20 interaction checks pass; full Node 22 corpus/generation/editorial/remediation CI remains required on this final commit because the workspace is partial. Updated cited report and handoff.
- Current scope 250/500 full-entry assessments, 250 without; 80 AI accept, six primary correct, 69 defer, 95 reject. Fifteen unapplied proposal entries, 11 peer-compared entries/12 directed links, nine additional-Master comparison entries and eight Master-limitation comparisons. All 500 editorial decisions and 63 production-risk entries pending, Master 1,500. No source/draft/slot/version/merge/tag/release/promotion changes. Next batch 11, retaining five priority scoped deferrals and all remaining evidence, reading, counter/suffix/display, peer, semantic, curriculum and editorial/variant/replacement decisions.


## v1.70 — Practice batch 11 full-entry AI assessment and bound-prefix evidence controls (2026-10-24)

- Read AGENTS.md, PROJECT_MEMORY.md, latest implementation log and AI governance; verified remote HEAD 3f0e37105796bc4ab18c7da387904c452fff0d37 and successful full push/PR CI 40038051101/40038055050 before changes. Native source-only handoff from completed job 120702264145 supplies workbook positions 251–275 (Source005 discovery 155–179); it is evidence, not prior assessment.
- Individually assessed all 25 entries across 11 dimensions with inspected lexical pages (2026-10-23 UTC) and explicit GPT-6 AI recommendations, dated 2026-10-24 after midnight. Fifteen deferrals and ten selected-sense additional-slot rejection recommendations; no human review or editorial ACCEPT. Retained source raw POS, original bilingual drafts, two existing batch flags and all pending decisions. Distinguish lexical subentries from page-title readings, old 學 glyphs, expressive 愉 variants and generic versus selected senses.
- Added BOUND_PREFIX_IN_EXAMPLE for 各教室/かくきょうしつ: inspected lexical prefix citation, pref binding, nonempty following host, Japanese/kana placement/current-or-proposed whole example checks, false standalone/adjudication claims and mandatory deferral. Prefix-only rows from batch 11 require evidence. Historical suffix/counter controls remain intact; no production lexical/morphology rule changes.
- Preserved pre-existing 破れる source われる/effective やぶれる amendment and pending source-reading flag. Separate source-kana comparison to Master 割れる/われる from empty current effective-kana collision evidence; retain Chinese 待審：break; split as unverified. Other additional semantic comparisons concern 外/と→外/そと and 角/かく→角/かど. 空ける/開ける and 渇く/乾く remain related-sense deferrals rather than automatic duplicate conclusions.
- Five unapplied proposals address 空ける room-vacating example/gloss, 格 Chinese status, 角 geometric-angle gloss, 笠 unexpressed bamboo material and 渇く thirst/drying distinction. Twenty entries now bear unapplied proposals versus six primary correction outcomes. 核 atomic-specific translation and 滑降 skiing inference remain explicit contextual limitations.
- Registered full-entry-11 and batch-specific date while preserving historical report dates; added portable negative regressions and extended native integration allocation, legacy approval/resolution rejection, unchanged Master/workbook/readiness and exact scope union. All portable full-entry/scoped checks pass locally; complete Node 22 source/generation/all-500/all-20/editorial/remediation CI is required on this final commit. Updated cited report and project handoff.
- Current scope: 275/500 full-entry AI assessments, 225 without; 80 accept, six correct, 84 defer, 105 reject. Earlier 23 limited scopes overlap in 我/改定/破れる: 295 distinct any-AI / 205 none. Twelve additional-Master comparison entries, nine locale-limitation entries, 11 peer-compared entries/12 links. All 500 editorial decisions/63 risk entries pending, Master 1,500, twenty selectable batches. Five priority cases remain scoped deferrals. Next batch 12 source-only handoff, positions 276–300/discovery 180–204, and every pending evidence/editorial/variant/replacement decision. No source/draft/slot/version/merge/tag/release/promotion changes.


## v1.70 — Practice batch 12 full-entry AI assessment with mirrored display evidence and prefix linkage (2026-10-24)

- Continued after verified batch-11 commit 0c5912814721b6238c00e5b211aed9128ebcf13f and successful full push/PR CI 40045156856/40045160108. Read current handoff and completed native source-only snapshots from job 120725093655, positions 276–300/discovery 180–204; rechecked remote HEAD before authoring. Governance and original pending evidence remain binding.
- Individually considered all 25 entries across 11 dimensions: 16 GPT-6 AI deferrals and nine selected-sense additional-slot rejection recommendations. Every source/packet/native row, raw POS, bilingual draft/example and current collision/Master snapshot is preserved and bound. No editorial ACCEPT or fabricated human review.
- Inspected exact 危い/欣しい entry IDs and sK metadata on JapanDict mirrors, with official JMdict search-only display guidance. Direct primary JMdictDB entry access for 欣しい showed a site access page; retained UNVERIFIED/null verification citation, explicitly distinguishing mirror inspection from direct primary access. Tag evidence does not declare source forms invalid or apply spelling changes. 幾 prefix context 幾つ/いくつ uses NINJAL lexical-prefix evidence plus exact whole-word evidence and Master 幾つ semantic linkage, without standalone or production morphology approval.
- Full-entry 机 assessment preserves source つき and existing contextual つくえ, current exact Master duplicate V000147 and pending source-reading flag. Sense-family deferrals distinguish 干る intransitive drying from Master 乾く/干す, 看る care from 見る/診る scope, 簡短 brevity from 簡単 simplicity, 倚る leaning from selected 寄る visiting, and 帰す sending home from Master 返す/帰る. Official cultural-agency usage guidance is labelled separately from dictionaries and is not a universal prohibition.
- Two unapplied proposals restore explicit doctors in 看る English and clarify 帰す Chinese sending-home gloss. Twenty-two proposal-bearing entries remain distinct from six primary correction outcomes. Existing Chinese Master placeholders in 間に合う/喜ぶ/寄る remain unverified; 12 provisional comparison entries now carry limitations. No Master repair or bilingual approval.
- Registered full-entry-12; extended portable mirror/display/prefix/reading/locale/scope regressions and native allocation, legacy editorial/risk rejection and unchanged Master/workbook/readiness checks through 300 records. Focused AI checks pass locally; full Node 22 source/generation/all-500/all-20/editorial/remediation CI is required on this final commit. Cited review, historical notices and project handoff updated.
- Current scope 300/500 full-entry AI assessments, 200 without; 80 accept, six correct, 100 defer, 114 reject. Earlier 23 limited scopes overlap in four entries (我/改定/破れる/机), yielding 319 distinct any-AI / 181 none. Twenty-two unapplied proposals, 16 additional-Master comparison entries, 12 locale-limitation entries, 11 peer entries/12 links, two prefix-evidence entries and three search-only form entries. All 500 editorial decisions/63 production-risk entries pending, Master 1,500, twenty selectable batches. Five priority cases remain scoped deferrals. Next batch 13 source-only handoff, positions 301–325/discovery 205–229; preserve all pending evidence/editorial/variant/replacement decisions. No source/draft/slot/version/merge/tag/release/promotion changes.


## v1.70 — Practice batch 13 full-entry AI assessment with current-only voiced-suffix evidence (2026-10-24)

- Read AGENTS.md, PROJECT_MEMORY.md, latest implementation log and AI governance; inspected remote HEAD d62873838ce336ac355ce3b93b4202ebb71e0667, successful full push/PR CI 40045885917/40045889519 and draft/open/unmerged PR #79 before changes. Native source-only handoff from completed job 120727388017 supplies positions 301–325/discovery 205–229; re-read remote HEAD before writes. No overlapping run or changed branch was observed.
- Individually considered all 25 entries across 11 dimensions: 16 GPT-6 AI deferrals and nine selected-sense additional-slot rejection recommendations. All raw source/packet/native rows, bilingual originals, seven existing SOURCE_READING_CONFLICT flags and pending editorial decisions remain intact. No editorial ACCEPT, human review or promotion is fabricated.
- Inspected separate noun 気味/きみ and suffix 気味/ぎみ entries including 風邪気味. Added current-only contextual suffix evidence with source n/kana retention, complete following-suffix host/current-example binding, inspected citation, false standalone/canonical-change/adjudication claims and mandatory deferral. Reports do not substitute a proposed example for current evidence. No new productive voicing/morphology or production lexical-gate rule. Negative regressions reject missing/forged scope, source/kana/host/citation claims and attempted canonical mutation; a test-only collision relief confirms independent deferral control.
- Preserved pre-existing contextual 鬼/義兄/義姉/義弟/義母/義妹/客 readings and source alternatives. Authored original-source Master comparisons remain separate from empty effective-kana results or exact 客 Master collision; seven flags stay pending. Kinship dictionaries distinguish affinal/agreed/non-blood and mother adoptive/step/spouse senses; bare examples do not specify every relation. New snapshot-bound peers cover 飢え/飢える and 休校/休講; additional comparisons preserve feeling, company-register and causative event families.
- Added three unapplied proposals: separate 気味 noun-reading example with full kana/bilingual translations, contextual address/register glosses for 貴方, and adoptive-mother scope for 義母 with retained source-reading annotation. Twenty-five proposal-bearing entries remain distinct from six primary correction outcomes. Exact 滊車 ID/sK evidence inspected via JapanDict with official JMdict tag documentation; 氣 old glyph supported separately. Two new Master Chinese placeholders (よろしい/久しぶり) remain unverified, bringing limitation-bearing entries to 14 without Master edits or bilingual approval.
- Registered full-entry-13, updated portable fixture aggregates and native allocation/source/legacy editorial/risk rejection/readiness integration through 325 records, plus exact 11-entry scope overlap. Focused AI regression checks pass locally; full Node 22 source/generation/all-500/all-20/editorial/remediation CI is required on this final commit. Cited report, historical notice and project handoff updated.
- Current scope: 325/500 full-entry AI assessments, 175 without; 80 accept, six correct, 116 defer, 123 reject. Earlier 23 limited scopes overlap in 11 entries, giving 337 distinct any-AI / 163 none. Twenty-five unapplied proposals, 27 additional-Master comparison entries, 14 locale limitations, 15 peer-compared entries/16 links, 11 full-entry existing-reading-amendment records and four search-only forms. All 500 editorial decisions/63 production-risk entries pending, Master 1,500, twenty selectable batches. Five priority cases remain scoped deferrals. Next batch 14 source-only handoff, positions 326–350/discovery 230–254, plus every pending evidence/editorial/variant/replacement decision. No source/draft/slot/version/merge/tag/release/promotion changes.


## v1.70 — Practice batch 14 full-entry AI assessment with pre-existing sense-amendment evidence (2026-10-24)

- Read AGENTS.md, current memory/latest implementation log and governance; inspected HEAD a2363206810af9c55ae15e74f46f4e8926bd5314 and successful full push/PR CI 40066418851/40066423092 before changes. Completed job 120790529237 supplies native source-only batch-14 handoff positions 326–350/discovery 230–254; re-read remote HEAD before writing and retain expected-head protection.
- Individually considered all 25 entries across 11 dimensions: 18 GPT-6 AI deferrals and seven selected-sense extra-slot rejection recommendations. Native/source/packet/raw POS/bilingual snapshots and three existing risk entries (弓/境 source readings, 興業 meaning) remain intact. No human review, editorial ACCEPT or promotion is fabricated.
- Added explicit existingSenseAmendment provenance for 興業, binding the entire pre-existing provisional amendment record and current draft meaning/example/translation. Reports preserve pre-amendment draft show-business wording, current enterprise/industrial wording, original 2026-10-19 citation and pending status without applying a new correction. SourceMeanings/sourceTranslations are labelled pre-amendment bilingual draft evidence, not invented raw Source005 translations. Exact evidence/current content/pending flag/status checks refuse drift, erased meaning risk and positive pending-amendment outcomes. Dictionary historical performance usage remains attested; sense/context adjudication stays pending.
- Preserved 弓 source ゆ/effective ゆみ and 境 source きょう/effective さかい, with separate original-source Master comparisons and no source invalidation. Master 湯 Chinese 待審 placeholder remains unverified. New prefix evidence covers 旧校舎; 卿's quote/title mention stays deferred. Full-width ９つ/９日 remain intact, with distinct nine-item/calendar/duration evidence and no digit-to-kanji normalization rule. Exact 勁い/訓える sK metadata inspected on JapanDict; publisher sense-specific 訓える evidence retained separately.
- Three unapplied gloss proposals clarify 京 imperial-capital scope, 競走 racing scope and 卿 historical office/title functions. Twenty-eight proposal-bearing entries stay separate from six primary correction outcomes. Six new directed peers bind 境/境界, 興す/興業 and 興業/興行; historical industry/entertainment and related broader/narrower or polysemous senses require adjudication.
- Registered full-entry-14, portable sense-evidence/flag/citation/proposal/prefix/numeric/display/scope negative regressions and native integration through 350 records with legacy editorial/risk API rejection and unchanged Master/workbook/readiness. Focused AI tests pass locally; full Node 22 source/generation/all-500/all-20/editorial/remediation CI must pass on this final commit. Cited review, historical notice and project handoff updated.
- Current scope 350/500 full-entry AI assessments, 150 without; 80 accept, six correct, 134 defer, 130 reject. Earlier 23 limited scopes overlap in 13 entries: 360 distinct any-AI / 140 none. Twenty-eight unapplied proposals, 32 additional-Master comparison entries, 15 locale limitations, 20 peer entries/22 links, 13 existing-reading and one existing-sense record, six search-only forms and three prefix examples. All 500 editorial decisions/63 production-risk entries pending, Master 1,500, twenty selectable batches. Five priority cases remain scoped deferrals. Next batch 15 source-only handoff, positions 351–375/discovery 255–279, and every pending evidence/editorial/variant/replacement decision. No source/draft/slot/version/merge/tag/release/promotion changes.


## v1.70 — Practice batch 15 full-entry AI assessment with retained compound-only example provenance (2026-10-24)

- Read AGENTS.md, memory/latest log and governance; inspected remote HEAD 86f04f87a7958a491579f4e41557519d0a7ec635 and successful full push/PR CI 40073544497/40073547002 before edits. Native source-only evidence from completed job 120811950919 covers positions 351–375/discovery 255–279; preserve fresh remote HEAD and expected-head protection.
- Individually considered all 25 entries across 11 dimensions: 15 GPT-6 AI deferrals and 10 selected-sense additional-slot rejection recommendations. Original Source005/native/packet/raw POS/bilingual drafts remain bound and unchanged; four batch risk entries retain their surface/source-reading flags. No fabricated human review, editorial ACCEPT or promotion.
- Reused existing pure compound-only detector for 公/きみ in 公園 and 虚/そら in 虚偽. Authored expectedCompoundExampleEvidence binds current Japanese/kana, controlled cases and invalid surface result; reports explicitly state CURRENT_DRAFT_EXAMPLE_ONLY and false standalone claims. Missing/stale evidence, removed flags, invented gaps and positive outcomes fail. An unapplied replacement proposal cannot erase current gap provenance. No new production gate/tokenizer/morphology rule; 497 supported surfaces and all three compound gaps remain.
- Preserved existing 極める/結う original versus contextual readings and flags, exact 極める Master collision, empty effective 結う collision and separately labelled original-source Master comparisons. Dictionary-attested alternative いう is preserved. Exact 沓下 rK is not confused with another form's sK; 硏究 ID 1258520 sK is mirror-inspected with official tag guidance and unchanged glyph. Existing 迎える Chinese placeholder remains unverified. Selected variant/hardness/shape/animal/meeting senses do not imply universal interchangeability.
- Three unapplied proposals narrow 鶏 domestic-fowl and 撃つ projectile glosses and preserve よくありません as not good in 欠く English. 駆ける/走る semantic comparison and 欠く/欠ける two-way native peers retain curriculum/transitivity granularity decisions. Thirty-one proposal-bearing entries remain distinct from six primary correction outcomes.
- Registered full-entry-15; portable negative regressions and native allocation/source/legacy editorial/risk rejection/readiness integration now cover 375 records and exact 15-entry limited/full overlap. Cited report, historical notice and project handoff updated. Full Node 22 source/generation/all-500/all-20/editorial/remediation CI must pass on this final commit.
- Current scope 375/500 full-entry AI assessments, 125 without; 80 accept, six correct, 149 defer, 140 reject. Earlier 23 limited scopes overlap in 15: 383 distinct any-AI / 117 none. Thirty-five additional-Master comparison entries, 16 locale limitations, 22 peers/24 links, 15 existing-reading and one existing-sense record, seven search-only forms and two retained current compound gaps. All 500 editorial decisions/63 production-risk entries pending, Master 1,500 and twenty selectable batches. Five priority cases remain scoped deferrals. Next batch 16 source-only handoff positions 376–400/discovery 280–304 includes 詞/五; retain every pending evidence/editorial/variant/replacement decision. No source/draft/slot/version/merge/tag/release/promotion changes.


## v1.70 — Practice batch 16 full-entry AI assessment and priority numeral/lexeme evidence (2026-10-24)

- Continued after verified c32f658398cf61dda5054e5aeb0916eb47f3cbc9 with full push/PR CI 40076552902/40076556584 successful. Completed native job 120821012862 supplies source-only positions 376–400/discovery 280–304. Re-read remote HEAD before edits; preserve expected-head protection and no overlapping writes.
- Individually considered all 25 entries across 11 dimensions: nine GPT-6 AI deferrals and 16 selected-sense additional-slot rejection recommendations. Native/source/packet/raw POS, full bilingual drafts and three flagged entries/four assignments remain unchanged. No human review, editorial ACCEPT or promotion fabricated.
- Priority 詞/ことば and 五/いつ now have full-entry deferrals. Inspected dictionary explicitly attests 詞/ことば and generic/literary senses, while current 歌詞/かし is compound-only with both flags intact. 五/いつ is attested for spoken counting/pre-noun use, while current 五つ/いつつ is whole-lexeme evidence. New controlled numeralLexemeEvidence requires exact source/POS/current segments, distinct inspected source and lexeme citations, pending flag, false standalone/canonical-change/adjudication claims and mandatory deferral. Negative regressions isolate this control from fixture collision/family blockers. No productive suffix/number/morphology or source-reading rule; 497 supported surfaces/three gaps unchanged.
- Preserved 門 original と/current もん amendment with source-kana 戸 comparison and pending flag. Bound 個 三個/さんこ counter and 御 御案内/ごあんない prefix contexts; current 御 mention stays pragmatically deferred. 語 contains both 日本語 suffix and separate noun occurrence, so is not falsely compound-only. Mixed 呉れる giving/Master くれる versus distinct 暮れる is individually compared. Full-width ５つ/５日 and exact old/source glyphs preserved.
- Three unapplied proposals correct 視える Chinese distance placement, qualify 五 native-numeral gloss and provide clearer 語 noun example with full kana/translations. Exact 視える ID 1259140, 元氣 1260720 and 玄關 1263400 sK metadata inspected via JapanDict with official tag documentation; no fabricated direct-primary inspection or external JLPT adoption. Master 見える Chinese placeholder remains unverified. New peers bind 詞/語 and 五/５つ; source numeral/family/curriculum decisions remain pending.
- Registered full-entry-16 and extended portable/native allocation, snapshot, stale report/coverage, export and legacy editorial/risk rejection/readiness integration through 400 entries. Cited review/historical notice and project handoff updated; full Node 22 source/generation/all-500/all-20/editorial/remediation CI required on this final commit.
- Scope 400/500 full-entry AI assessments, 100 without; 80 accept, six correct, 158 defer, 156 reject. Earlier 23 limited scopes overlap in 18: 405 distinct any-AI / 95 none. Thirty-four unapplied proposals versus six primary corrections, 39 additional-Master entries, 17 locale limitations, 25 peers/27 links, 16 existing-reading and one existing-sense record, ten search-only forms. 詞/五 have full-entry deferrals; 具/児/事由 still only scoped. All 500 editorial decisions/63 production-risk entries pending, Master 1,500 and twenty selectable batches. Next batch 17 source-only positions 401–425/discovery 305–329; retain all pending evidence/editorial/variant/replacement decisions. No source/draft/slot/version/merge/tag/release/promotion changes.


## v1.70 — Practice batch 17 full-entry AI assessment and preserved quotation-reading proposals (2026-10-24)

- Continued after verified 5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac, successful full push/PR CI 40077546918/40077548877 and completed native job 120824089043 source-only handoff positions 401–425/discovery 305–329. Re-read remote HEAD before edits and retain expected-head protection.
- Individually assessed all 25 across 11 dimensions: 19 GPT-6 AI deferrals and six selected-sense extra-slot rejection recommendations. All native/source/packet/raw POS/bilingual drafts and existing flags remain intact. No human review, editorial ACCEPT, closure or promotion fabricated.
- Preserved 勘える source かんがえる/current quote かんえる and 高価い source たかい/current quote こうかい; both current kana insert という absent from Japanese. Added complete unapplied neutral quoted-verification proposals with source glyphs, full kana and both translations. Inspected 勘える ID 1281020 rK versus 高価い ID 1283190 sK without declaring sources unattested or clearing NONSTANDARD_ORTHOGRAPHY. Existing flawed drafts remain separately auditable.
- Other unapplied proposals qualify 幸 こう-noun gloss, supply independent 江 inlet and 稿 rereading examples and remove 講演 English in-person attendance inference. 侯/幸/江 larger-lexeme contexts explicitly defer independent example evidence; separate actual 稿/鋼 noun occurrences are not falsely compound-only. These scoped AI findings do not rewrite the existing 497-supported/three-controlled-gap mechanical audit or risk queue. Semantic comparisons preserve あつい polysemy versus heat, 絞める/締める versus 閉める, mining/manufacturing and 講演/講義; new directed 公演→興行 peer is native-bound.
- Exact 公苑 ID 1273270, 廣い 1278410 and 高価い 1283190 sK mirror metadata inspected with official tag guidance; 勘える/此処 rK stays distinct. Source 此処 pn versus Master N is preserved. Master 港 Chinese placeholder remains unverified. Forty proposal-bearing entries remain separate from six primary correction outcomes.
- Registered full-entry-17, extended portable quotation/proposal/source/display/semantic/locale/peer/export regressions and native all-425 source/allocation/legacy editorial/risk rejection/readiness integration. New native remaining-source handoff emits exactly 75 distinct unassessed rows for batches 18–20, original identity/kana/POS and pending/non-promoting status, no assessed overlap, first-25 agreement with next handoff and false assessment/approval claims. This enables consolidated remaining review without miscounting source snapshots as assessments. Full Node 22 source/generation/all-500/all-20/editorial/remediation CI required on this final commit; cited review/historical notice and handoff updated.
- Scope 425/500 full-entry AI assessments, 75 without; 80 accept, six correct, 177 defer, 162 reject. Earlier 23 limited scopes overlap in 18: 430 distinct any-AI / 70 none. Forty unapplied proposals, 42 additional-Master entries, 18 locale limitations, 26 peers/28 links and 13 search-only forms. 詞/五 have full-entry deferrals; 具/児/事由 still only scoped. All five editorial decisions and all 500 decisions/63 production-risk entries pending, Master 1,500 and twenty selectable batches. Next batch 18 source-only positions 426–450/discovery 330–354 includes 具; retain all pending evidence/editorial/variant/replacement decisions. No source/draft/slot/version/merge/tag/release/promotion changes.


## v1.70 — Final 75 full-entry AI assessments and source sense-restriction controls (2026-10-24)

- Continued after verified `818025f1de15908f07acd6f9c71f881875babbd6`, full push/PR CI `40078571854` / `40078574539` and completed native source-handoff job `120827128658`. Read AGENTS, memory, latest log and governance; inspected remote branch/CI before edits and re-read unchanged HEAD before writing. Final update requires expected-head protection.
- Individually assessed remaining 75 entries, positions 426–500 / discovery 330–404, across eleven dimensions: **44 GPT-6 AI deferrals and 31 selected-sense extra-slot rejection recommendations**. Registered batches 18–20 with exact native source, packet, workbook, bilingual draft and collision snapshots. All **500 full-entry / 500 distinct any-AI / zero outside**; earlier 23 limited scopes fully overlap. No human review, editorial ACCEPT, risk closure or promotion fabricated.
- Priority 具, 児 and 事由 now have full-entry deferrals; 詞 and 五 retain theirs. Current mirror ID 1294330 explicitly restricts wife to 妻. New controlled sourceSenseRestrictionEvidence separates inspected Takoboto mirror from unavailable direct-primary entry and NOT_RECONSTRUCTED original Source005 restrictions; retains source つま, current ぐ example and pending flag; requires deferral. Negative regressions reject forged licensing, form, sense, scope or primary verification, erased flags, changed identities, positive/rejection outcomes and stale reports/coverage. Original source licensing remains pending.
- Publisher independently attests 児/こ noun, rather than inherently bound-only treatment. Current じ character example/flag remain; proposed noun gloss/example is unapplied. Publisher 事由 supports じゆう and absence collocation with separate legal sense; curriculum/register and 理由 family remain pending. Exact 最后 retrieval failed; explicit UNVERIFIED evidence/deferral replaces any claim of inspected spelling or unattestedness.
- Added proposed-only 再確認 prefix and 三誌 counter evidence, separate from retained current examples, plus explicitly current 十才 counter evidence and scope regressions. 左右 そう/さゆう and 酸味 すみ/さんみ alternatives retain original-source Master comparisons; all 18 existing reading amendments now have full-entry assessments. 次点 binds the entire existing sense amendment, original 2026-10-19 citation and pre-amendment bilingual draft wording; both existing sense amendments now have full-entry assessments. No invented raw Source005 translations.
- Six new unapplied proposals cover 坐る chair translation detail, 再 bound example, 刷る print gloss, 児 noun scope/example, 誌 counter gloss/example and 次官 office scope/foreign-affairs detail. **46 proposal-bearing entries** remain separate from six primary correction outcomes. Cumulative primary recommendations: **80 accept, six correct, 221 defer, 193 reject**; 51 additional-Master entries, 26 locale limitations, 26 peers/28 links and 17 search-only forms. Current larger-lexeme AI findings remain separate from the unchanged 497-supported/three-controlled-gap production audit.
- Extended portable all-500 coverage/export and negative controls; native integration checks all-500 source/allocation, all-five priority deferrals, legacy editorial/risk rejection and unchanged readiness. Next/remaining unassessed source handoffs are empty with null batch numbers and false approval/assessment claims. No invented batch 21. All 21 portable AI test files pass locally; full Node 22 source/generation/all-500 practice/all-20 batches/editorial/remediation CI is required on this final commit. Updated cited final 75-entry report, historical batch-17 notice, milestone and handoff.
- Master remains **1,500**, provisional corpus **500**, selectable batches **20**, editorial PENDING **500**, unresolved risks **63 entries / 64 assignments**, package **1.60.0** unchanged. Remaining work is pending evidence, curriculum, variant/replacement and editorial adjudication plus fresh rechecking of 46 unapplied proposals. No merge, tag, release, version change or provisional promotion.


## v1.70 — Scoped recheck of 46 unapplied AI proposals (2026-10-24)

- Read AGENTS, project memory, latest implementation log and AI governance; inspected remote HEAD 08b9256 and successful full push/PR CI 40081113058/40081116658 before changes. Completed native job 120834696720 supplies exact original full-entry snapshots for the 46 proposal-bearing entries. Re-read unchanged remote HEAD before writing; retain expected-head protection and no overlapping writes.
- Individually reconsidered all 46 proposed bilingual candidates against retained current/source content: 42 retained for editorial review and four AI-only wording revisions. 空ける uses an unambiguous free-seat example with full kana / both translations; 笠 includes sun/rain/snow and does not infer male farmer; 卿 separates title/honorific from peerage-only Chinese using publisher 卿/サー evidence; 誌 clarifies publication types rather than copies and uses idiomatic Chinese. Original proposals remain auditable and all candidate versions remain unapplied.
- Added fresh lexical citations for five entries. 簡潔 direct publisher URL is separate from original double-percent-encoded citation and original 2026-10-23 date. Retained prior citations are explicitly not fresh lookups. 誌 counting-type evidence from the inspected reading-guide table is labelled SECONDARY_LANGUAGE_REFERENCE, not direct original-book verification. Dictionary support does not certify AI example/translation naturalness or JLPT level.
- New V170-AI-PROPOSAL-RECHECK-1 compiler/validator and proposal-recheck CLI selector bind entire original native full-entry reports, source/current/proposed bilingual content, risk flags, recommendation/collision/usage scopes and citation provenance. Missing/duplicate allocation, stale snapshots, unauthorized canonical/reading changes, incomplete bilingual example revisions, positive/editorial outcomes, secondary-source relabelling, fabricated fresh-citation claims and stale reports fail. Existing full-entry reports/current drafts are untouched; exports refuse overwriting.
- Preserved distinct example scopes:圧す→押す and奇怪しい→おかしい are Master-variant reuse;勘える/高価い quote repairs stay form mentions;幸 stays compound-context-only;五 stays numeral/whole-lexeme evidence;再/誌 bound examples stay proposed-only. Current次官 remains in外務次官. None clears flags or changes the mechanical 497-supported / three-controlled-gap audit. All five priority full-entry deferrals persist; only五/児 receive this scoped proposal recheck.
- Portable regressions and native integration cover all46, complete revisions/provenance/negative controls, legacy editorial/risk rejection and unchanged Master/workbook/readiness. Full Node 22 push/PR CI required on this final commit. Updated scoped 46-entry report and project handoff.
- Scope remains500 full-entry / 500 distinct any-AI, zero new full-entry coverage. Primary recommendations 80 accept / six correct / 221 defer / 193 reject; 46 overlapping proposal-bearing entries, not 50 or 546. Master 1,500, provisional 500, twenty selectable batches, 500 editorial PENDING, 63 unresolved risks / 64 assignments and version 1.60.0 unchanged. Remaining source 具/最后 evidence and all pending proposal/editorial/curriculum/variant decisions persist. No merge, tag, release, version change, promotion or fabricated human review.


## v1.70 — Exact historical 最后 attestation and six-record source-capability audit (2026-10-24)

- Read AGENTS, latest memory/log and governance; inspected unchanged remote HEAD 490a6f2 and successful full push/PR CI 40092549071/40092552286 before changes, then re-read HEAD before writing. Preserve expected-head protection and no overlapping run.
- Investigated exact 最后/さいご source gap. Inspected Aozora digital transcription of 宮沢賢治「イギリス海岸」 with explicit 最后（さいご）の一人. Its footer reports 1996-03-25 base edition; no printed edition/manuscript inspected. Current Takoboto ID 1293810 shows only 最後, so it cannot license source 最后 spelling. Original failed JapanDict citation remains UNVERIFIED/null; modern frequency/display, original dictionary-version licensing and curriculum remain pending.
- Added controlled historicalUsageEvidence to existing D346 assessment with PRIMARY_TEXT_TRANSCRIPTION provenance, exact quote/form/kana/work/URL/date/base-edition scope, false print inspection/current change/adjudication and NOT_RECONSTRUCTED original licensing. Mandatory DEFER preserves primary counts and all current source/draft content. Negative regressions isolate forged historical-to-modern/source verification, changed quote/identity, erased failed lookup and positive/rejection outcomes from canonical blockers.
- Native integration now reads exact five priority plus 最后 records from genuine frozen snapshot and pair metadata, requires exact identity/schema matches and emits V170_AI_SOURCE_CAPABILITY_REPORT. Those layers preserve tags, not original upstream gloss/sense-restriction payloads. Current bilingual meanings are explicitly provisional drafts, not raw source glosses. Absence in two layers is not absence upstream; noun POS cannot reconstruct wife-sense licensing for 具. The audit has assessmentPerformed false and zero new full-entry scope. Original source files remain untouched.
- Updated historical/source-boundary report and project handoff, including the narrowed 最后 evidence gap and remaining original 具 licensing need. Portable tests preserve all existing 500-entry coverage/proposal controls; full Node 22 source/generation/all 500 / all 20/editorial/remediation CI required on this final commit, including exact six-record native assertions. Large-blob transport failed during read-only investigation; native CI supplies source inspection instead of claiming local access.
- Counts unchanged: 500 full-entry / 500 distinct any-AI, 80 accept / six correct / 221 defer / 193 reject AI recommendations,46 unapplied proposals, Master 1,500, provisional 500, twenty selectable batches, 500 editorial PENDING, 63 unresolved risks / 64 assignments, version 1.60.0. One historical evidence supplement and six source-capability checks add no new entry assessment or approval. All five priority cases remain DEFER; no merge, tag, release, version change, promotion or human-review fabrication.


## v1.70 — Consolidated read-only owner editorial packet (2026-10-24)

- Read AGENTS, latest memory/log and AI governance; inspected unchanged remote HEAD `57e6676993e0d9129dfc35929c884c8ad4be5a91` and successful full push/PR CI `40096892962` / `40096897697`. Re-read remote HEAD before writing; retain expected-head protection and no overlapping run.
- Original upstream retrieval did not succeed: the local proxy was unreachable, large connector retrieval failed, and an added-network request was aborted. No new upstream dictionary entry or original selected-sense licensing is claimed. Repository connectors and native CI remain usable; proceeded with concrete owner review material from verified existing evidence.
- Added read-only `V170-AI-EDITORIAL-PACKET-1` compiler/validator joining all 500 current source-bound full-entry AI assessments, 20 batches and 46 scoped proposal rechecks. Preserves complete eleven-dimension assessments, all source/current snapshots, original/unapplied and revised proposal versions, source/reading/POS identity, risk/canonical limitations and UNVERIFIED citations. Every entry has six bilingual current/original-candidate/effective-candidate comparisons and editorial PENDING with false approval/mutation claims. Four revised versions remain part of the same 46 proposal-bearing entries.
- Added non-overwriting JSON/Markdown exporter and registered npm command. Markdown covers all 500 entries with current/candidate meanings, Japanese, full kana and both translations, one-based 20-batch ranges, pending flags, rationale and remaining evidence; the four revisions also show prior-versus-revised versions. Complete evidence/citation provenance stays in JSON. Escapes table delimiters, line breaks and HTML without altering stored evidence.
- Added development-branch CI generation of both review files, SHA-256 output and 30-day artifact upload named by run ID. Missing files fail upload. Delivery is not claimed until final-commit full CI and artifact metadata are verified. No deployment, release or approval path added.
- Portable tests cover all 500 records/20 boundaries/46 proposals/four revisions, 18 reading/two sense amendments, source/historical distinctions, false approval or mutation, stale allocation/source/proposals, incomplete candidates, safe Markdown and overwrite refusal. Native integration matches every row to its full-entry assessment, rejects every row through legacy editorial/risk APIs and asserts unchanged Master/workbook/readiness. All 24 portable AI test files pass locally; full Node 22 push/PR CI and artifact steps remain required on this final commit. Updated packet guide and handoff.
- Scope unchanged: 500 full-entry / 500 distinct any-AI, zero new linguistic assessments, 80 accept / six correct / 221 defer / 193 reject AI recommendations, 46 unapplied proposal-bearing entries, 500 editorial PENDING, 63 unresolved risk entries / 64 assignments, Master 1,500 / provisional 500 / 20 selectable batches, version 1.60.0. All five priority deferrals and remaining original 具 licensing, modern 最后 display/source/curriculum and proposal/variant/editorial decisions persist. No merge, tag, release, version change, promotion or fabricated human review.


## v1.70 — Source-bound kana lookup and provisional reading display (2026-10-24)

- Read AGENTS, project memory, latest implementation log and AI governance. Inspected remote HEAD `38f3d1070e305cce21f59f261ef6ccde9dbad63d`, successful full push/PR CI 40110362840 / 40110365696 and no active branch CI before changes; re-read unchanged HEAD before writing. Final branch update uses expected-head protection.
- Investigated priority source licensing through public search and direct EDRDG production/demo entry endpoints; direct endpoints remained inaccessible. No original upstream gloss/sense payload, fresh primary licensing or closed priority case is claimed. Existing evidence and all five full-entry AI deferrals remain intact.
- Fixed a concrete preview gap: original kana was omitted from browser search data and cards showed kana only when amended. Generator now emits a separate immutable all-500 source-reading index directly from workbook kana, retaining every existing draft/review snapshot unchanged. Search includes original/effective and example kana, with lookup-only Unicode width/case and hiragana/katakana normalization. Original source script is preserved.
- Cards, practice questions and answer feedback now display localized draft-reading labels. All 18 existing amendments also display separately labelled original readings; source そう and draft さゆう both find 左右. Five priority identities/readings, current mismatched examples and all pending notices remain unresolved. Rendering is escaped and missing source readings fail rather than being inferred.
- Extended native generator tests to require exact 500-ID/original-kana workbook agreement, immutable index, 18 amendments, unchanged risk arrays/Master and strict checked-in generated equality; emits compact V170_BROWSER_READING_SUMMARY. Extended real browser interaction regression across all 500 questions/20 batches, kana searches, question/card/feedback readings, both source/amended labels, all locales, script preservation, width normalization, missing-reading and escaping controls; existing retry/restart/feedback/completion protections retained.
- Portable all-500 interaction regression passes locally. Local source-dependent tests cannot complete because frozen-source/workbook modules are absent; partial PASS lines are not complete verification. Full Node 22 push/PR CI must verify generation against real source, entire suite, editorial/remediation controls and packet artifacts on this final commit. Updated reading-display guide and handoff.
- Zero new linguistic/full-entry assessments, draft corrections or approvals. Existing 500 full-entry GPT-6 AI recommendations, primary 80 accept / six correct / 221 defer / 193 reject, 46 unapplied proposal-bearing entries with four revised versions. Master 1,500 / provisional 500 / 20 selectable batches, 500 editorial PENDING, 63 risk entries / 64 assignments and version 1.60.0 unchanged. Original Source005 restrictions, modern 最后 display/source/curriculum and all pending proposal/editorial/variant decisions remain. No merge, tag, release, version change or promotion.


## v1.70 — Five scoped official-reading-table AI recommendations (2026-10-24)

- Read AGENTS, project memory, latest implementation log and AI governance. Inspected unchanged remote HEAD `d2cd4436c9d898ee57cfb53f1d4f064690e35ee1`, successful full push/PR CI 40114284885 / 40114290032 and no active branch CI before changes; re-read remote HEAD before writing and retain expected-head protection.
- Inspected 文化庁 official 2010-11-30 常用漢字表 reading index and PDF text: six selected character entries across 詞/五/具/児/事由, plus preface/use notes. 五/いつ is explicitly listed with 五日, and 事由 itself is a 由/ユウ example. 詞/ことば, 具/つま and 児/こ are absent from main reading columns; omission does not disprove dictionary-attested lexemes, imply bound-only status or justify automatic rejection. Listing does not certify selected sense, JLPT, curriculum or translations.
- Added five source-bound GPT-6 AI orthographic recommendations, all DEFER_FOR_EVIDENCE, separate scope PRIORITY_ORTHOGRAPHY_ONLY. Bind unchanged current original/source/draft/risk/canonical snapshots through the existing five-case producer. Preserve source identities, all flags, existing full-entry reports and unapplied proposals. No original upstream selected-sense restrictions recovered or reconstructed. PDF page numbers are explicitly one-based and inspection is of text, without a claim of original dictionary inspection.
- Registered separate CLI selector and validator dispatch; exports refuse overwrites. Development CI adds priority-orthography.json beside existing owner packet JSON/Markdown, hashing all three before upload. Existing owner packet evidence is unchanged; the new file clearly distinguishes five scoped recommendations from 500 existing full-entry assessments and 46 proposal rechecks. Updated packet guide, cited five-case report and project handoff.
- Added portable regressions for all five findings, source/snapshot/collision/flag preservation, listed 五 versus unlisted counterparts, explicit 事由 example, PDF/index provenance, one-based pages, stale evidence, false human/editorial/full-entry claims, fabricated dictionary licensing/JLPT/curriculum claims and overwrite refusal. Native integration matches each source/original/collision snapshot to the corresponding real full-entry assessment, rejects the new records through legacy editorial/risk APIs and retains unchanged Master/workbook/readiness. Full Node 22 push/PR CI required on the final commit.
- New scope is five orthographic AI recommendations, 495 entries outside that scope; zero new full-entry assessments or distinct-entry coverage. Existing full-entry scope 500/500, primary 80 accept / six correct / 221 defer / 193 reject. Master 1,500 / provisional 500 / 20 selectable batches / 500 editorial PENDING / 63 unresolved risk entries and 64 assignments / 46 unapplied proposal-bearing entries with four revised versions / package 1.60.0 unchanged. All five full-entry AI deferrals, original Source005 licensing, modern 最后 source/display/curriculum and other pending editorial/variant/proposal decisions remain. No merge, tag, release, version change, promotion or fabricated human review.


## v1.70 — Deterministic practice option order and grading regressions (2026-10-25)

- Read AGENTS, project memory, latest implementation log and AI governance. Inspected remote HEAD `bf7465b3a683938f6f89183739be3c595d5c82da`, successful full push/PR CI 40161227755 / 40161230503 and no active branch CI before changes. Re-read unchanged HEAD before writing; final ref update retains expected-head protection and no overlapping writer.
- Verified a concrete practice defect: expected meanings occupied option zero in all 500 questions across all 20 batches. Added a deterministic selection-ID-seeded permutation of a copied four-record candidate array. Correctness stays tied to the expected meaning, not slot; corpus records, meanings and distractor selection are unchanged. Correct positions now occur 111/121/150/118 times. Global random state is unused.
- Extended mounted all-500/all-20 interaction regression with 2,000 option-grade cases, frozen/unique answer contracts, independent browser-context reloads, reversed call-order stability, search/all-locale rerenders in each batch, unchanged input data and a complete first-button-only pass yielding 111/500. Existing duplicate-answer, retry, restart, feedback, reading/source labels, pending warnings and completion controls remain. New compact V170_PRACTICE_OPTION_ORDER_SUMMARY records actual tested scope. Updated older first-50 assertion to require unique deterministic options instead of enforcing the defect.
- Portable browser interaction, five-case orthography and owner-packet regressions pass locally. Local native source modules remain incomplete; full Node 22 push/PR CI must verify real generation, the complete suite, editorial/remediation checks and all three existing artifact exports on the final commit. Added option-order guide and updated handoff. No new linguistic evidence or assessments are claimed by this implementation correction.
- Counts unchanged: 500 full-entry AI assessments / 500 distinct entries, primary 80 accept / six correct / 221 defer / 193 reject; 46 scoped proposal rechecks and five orthographic recommendations remain separate overlapping scopes. Master 1,500 / provisional 500 / 20 selectable batches / 500 editorial PENDING / 63 unresolved risk entries and 64 assignments / package 1.60.0. All five priority full-entry AI deferrals and all 46 unapplied proposals persist, with original Source005 licensing and all pending example/curriculum/variant/editorial decisions unresolved. No source/draft correction, risk closure, human-review fabrication, merge, tag, release, version change or promotion.


## v1.70 — 詞/ことば exact contextual attestation supplement (2026-10-25)

- Read AGENTS, memory, latest log and governance; inspected unchanged remote HEAD `c60eb200cf68e28ba5788a5d433f91b52d7c79e3`, successful full push/PR CI 40163616834 / 40163620482 and no active branch CI. Re-read HEAD before writing and retain expected-head protection. Large frozen-file connector reads still did not expose original upstream sense payloads; no source licensing recovered or inferred.
- Newly inspected Aozora rendered transcription of 森林太郎『新訳源氏物語』初版の序 with explicit 詞/ことば in a word-to-meaning context, and 日本伝統俳句協会's 2017 haiku introduction with explicit seasonal-word usage. Reported January 1912 document date and 1965/1971 base editions remain transcription metadata; no print/manuscript inspected. Preserve association's decomposed reading ことは\u3099 and explicit NFC comparison. Contemporary domain evidence does not prove general frequency or curriculum suitability.
- Added separately dated/AI-labelled lexicalContextEvidence to the existing batch-16 entry, preserving original full-entry date, source/draft/collision/flag snapshots and prior dictionary citation/date. No proposed current-content change. Exact source/context/scope/quotes/Unicode/provenance and false source-license/current-example/curriculum claims are checked; mandatory DEFER persists independently of rejection paths. Current 歌詞/かし remains compound-only and both pending flags stay, with unchanged 497-supported/three-gap production audit.
- Coverage and read-only owner packet expose the one-entry evidence inventory. Markdown shows two short excerpts, inspected URLs and unresolved-current-example warning; complete metadata survives in JSON. Added focused positive/negative/stale/provenance controls; native integration verifies the exact real report, current example and flags, plus all-500/20-batch/readiness/legacy boundaries. All 26 portable AI test files pass locally; full Node 22 push/PR CI and artifact export/upload required on final commit. Added cited evidence report, historical batch-16 notice and handoff updates.
- New evidence scope is one existing entry / two contexts; zero new full-entry assessments or distinct-entry coverage. Existing full-entry primary counts 80 accept / six correct / 221 defer / 193 reject, 46 unapplied proposal-bearing entries with four revised versions and five separately scoped orthographic recommendations. Master 1,500 / provisional 500 / 20 selectable batches / 500 editorial PENDING / 63 risk entries and 64 assignments / version 1.60.0 unchanged. All five priority full-entry cases remain AI deferrals. Original Source005 licensing, current example, curriculum/variant/editorial and modern 最后 decisions remain unresolved. No source mutation, risk closure, human-review fabrication, merge, tag, release, version change or promotion.


## v1.70 — 事由 register and receptive/productive learning-role AI proposal (2026-10-25)

- Read AGENTS, memory, latest log and governance. Inspected unchanged remote HEAD `e73212578acc4d332ab7ffe92e9039aa31a23795`, successful full push/PR CI 40167416571 / 40167420196 and no active branch CI; re-read before writes and retain expected-head protection.
- Newly inspected MHLW employment glossary English and Traditional Chinese pages, Yame municipal terminology guidance and 庵 功雄's pedagogical presentation. Four verified documents support contextual Reason/理由 correspondence, locally scoped terminology unification and an understanding/production framework using the pair. The presentation reports 2017-02-25, not the URL directory year 2016. Individual word roles are not explicitly assigned on the inspected slide.
- Added separately dated/AI-labelled curriculumRegisterEvidence to the existing 事由 batch-20 record. Propose formal receptive recognition with productive 理由 priority as GPT-6 AI synthesis, MEDIUM confidence, not an author quotation, official syllabus, JLPT assignment, universal legal substitution or slot approval. Current source/bilingual/example/risk/collision snapshots and prior citations remain. No content amendment/proposal applied; 46 content-proposal-bearing entries remain.
- Preserve one related 2012 forum PDF retrieval failure as HTTP_503_UNVERIFIED with null verification date; search snippets are not inspected full-text evidence. Preserve Master 理由 V001148 Chinese 待審：reason and existing locale limitation; external glossary Chinese does not certify or repair Master. Original Source005 licensing and current absence-example translations are not certified by the separate employment glossary example.
- Added controlled scope/provenance/locale/date/page/AI-attribution/failed-reference/Master-limitation checks and stale/approval/overgeneralization regressions. Native integration verifies exact source-bound evidence, unchanged flags and no new content proposal. Coverage and owner packet expose the one-entry supplement; Markdown presents bilingual objective, source URLs and pending limits. Full Node 22 push/PR CI required on final commit, including source/generation/all 500/20/editorial/remediation and artifact steps. Added cited report, historical final-75 notice and updated handoff.
- New scope one AI register/learning-role recommendation, four inspected documents, one unverified reference; zero full-entry or distinct-entry increment. Existing 500 full-entry AI assessments, primary 80 accept / six correct / 221 defer / 193 reject, 46 unapplied content proposals with four revised versions, five scoped orthographic recommendations and the earlier one-entry/two-context 詞 supplement remain separate. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risk entries and 64 assignments / package 1.60.0 unchanged. All five priority full-entry deferrals and pending source/example/curriculum/variant/editorial decisions persist. No source mutation, risk closure, human review fabrication, merge, tag, release, version change or promotion.


## v1.70 — 児 sense-specific noun/variant AI recommendation (2026-10-25)

- Read AGENTS, project memory, latest log and governance; inspected unchanged remote HEAD `ed0bb644e42dac79a8d72a8327cf967c6552d18b`, successful full push/PR CI 40171328690 / 40171332392 and no active branch CI. Re-read remote HEAD before writes and use expected-head protection.
- Inspected two new NINJAL-hosted IPAL PDFs (six entry sense headings and selected noun/morphology fields; manual cover and selected notation sections) and reinspected 漢字ペディア. Preserve sense-specific variant lists, broader own-child attestation in the comparison dictionary and nonexhaustive notation. Keep bracket status, headword versus sense ordering, old convention versus unmeasured modern frequency and separate compound readings distinct.
- Added a separate GPT-6 AI scoped report proposing sense-specific linkage to Master 子 for editorial review. MEDIUM confidence/DEFER, no automatic merge/slot/JLPT approval. Bind the complete current source/full-entry/proposal/collision/Master record; do not rewrite the old full-entry/recheck reports or citation dates. Current じ character example, source flag and original unapplied bilingual noun proposal stay unchanged and uncertified. Source005 sense licensing remains unreconstructed.
- Read-only owner packet exposes exactly one scoped report in JSON/Markdown with pending warnings and inspected URLs. Added portable stale/provenance/false scope/approval regressions and native integration against real Source005/Master/workbook, including rejection through legacy editorial/risk APIs. Full final-commit push/PR Node 22 CI, all-500/20 allocation, editorial/remediation and artifact steps required. Updated cited report and handoff.
- New scope one AI recommendation / two newly inspected PDFs / one dictionary reinspection; zero full-entry/distinct-entry/content-proposal increment. Existing 500 full-entry AI assessments, primary 80/6/221/193, 46 unapplied proposals/four revisions, five orthographic recommendations and earlier 詞/事由 supplements remain separate overlapping scopes. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risk entries and 64 assignments / version 1.60.0 unchanged. All five priority full-entry AI deferrals and source/example/variant/slot/curriculum/editorial decisions persist. No source mutation, risk closure, human-review fabrication, merge, tag, release, version change or promotion.


## v1.70 — evidence-aware priority remediation routing (2026-10-25)

- Read AGENTS, memory, latest log and governance; inspected unchanged remote HEAD `15b9a3f4112c5c86d50102e83797067abcf005ff`, successful full push/PR CI 40174874566 / 40174877768 and no active branch CI. Re-read before writes; use expected-head protection.
- Found older workflow actions still presenting 妻 as a candidate for 具, 児 bound-form routing and repeated requests for already recorded standalone attestation. Centralized five current review routes using existing GPT-6 AI evidence. Preserve source-selected forms and unresolved example, original sense licensing, variant/Master, register and curriculum decisions; introduce no fresh linguistic recommendations or source inspections.
- All four original blocked suggestions remain verbatim as labelled historical unapplied proposals; original pending-evidence/instruction objects are preserved. Current candidate fields are null. Route the five cases consistently through reading-conflict adjudication, pending packet, four-entry blocked worklist, consolidated 63-entry remediation and read-only owner packet. Legacy dictionaryVerified booleans are explicitly limited to old routing scope, not bilingual/approval certification.
- Bind source identities/references and current-example snapshots; owner-packet integration requires current AI DEFER/source-reading flags. Add connected portable pipeline regressions for stale identities/examples/status, historical provenance, forged replacement/approval, immutable data and unchanged inputs. Native integration compares all five routes and bilingual snapshots to real source/full-entry records and rejects them through legacy editorial/risk APIs. Full final-commit push/PR Node 22 CI and original source/generation/all-500/20/editorial/remediation/artifact steps required. Updated routing documentation and handoff.
- Scope five workflow routes / four historical blocked suggestions / zero active replacement candidates / zero new linguistic, scoped or full-entry assessments / zero fresh lookups. The 46 unapplied content proposals/four revisions remain separate and unchanged. Existing 500 full-entry AI assessments, primary 80/6/221/193, and prior orthography/詞/事由/児 supplements persist as overlapping scopes. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risk entries and 64 assignments / 23 source-reading conflicts with 18 amendments, four blocked routes and one verification route / version 1.60.0 unchanged. All five full-entry AI deferrals and pending source/example/variant/slot/curriculum/editorial decisions persist. No source/draft mutation, risk closure, human-review fabrication, merge, tag, release, version change or promotion.


## v1.70 — mechanical current-example scope audit (2026-10-25)

- Read AGENTS, memory, latest log and governance; inspected unchanged remote HEAD `1bfe2a3f3bf663be125fc56f453f126b2870128c`, successful full push/PR CI 40178822029 / 40178825202 and no active branch CI. Re-read before writes and use expected-head protection.
- Replaced misleading DICTIONARY literal-match label with LITERAL_SURFACE and explicit mechanical-only/no-verification metadata. Keep the existing surface valid/invalid, conjugation and orthographic behavior unchanged. The packet regression caught historical compound snapshot incompatibility; a two-field adapter now preserves the old full-entry evidence/plans instead of rewriting them.
- Added 500 current-example annotations with eleven controlled scopes already recorded in prior AI rationales: seven form mentions, three compound-only gaps, one numeral lexeme, with 489 usages left unclassified. Exact current/source/kana/effective-reading snapshots and prior assessment paths are preserved. Unknown examples are not lexically certified and no general tokenizer, reading or dictionary authority is claimed. The 497/3 surface tally is explicitly separate from ordinary lexical validity.
- Owner packet JSON/Markdown expose all annotations, unclassified summary and eleven warnings. Portable stale source/reference/example/reading and false approval/certification regressions cover all 500 generated fixtures. Native integration compares real workbook/full-entry/packet annotations and reports the eleven existing AI rationales plus 489 unclassified IDs. Full final-commit push/PR Node 22 source/generation/all-500/20/suite/editorial/remediation/artifact steps required. Updated audit documentation and handoff.
- New scope 500 mechanical annotations / eleven compiled existing classifications / zero new linguistic, scoped or full-entry AI assessments / zero fresh lookups / zero content proposals. Existing 500 full-entry AI assessments, primary 80/6/221/193, 46 unapplied content proposals/four revisions and prior orthography/詞/事由/児 supplements remain distinct overlapping evidence. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risk entries and 64 assignments / version 1.60.0 unchanged. All five priority AI deferrals and source/example/variant/slot/curriculum/editorial decisions persist. No source/draft mutation, risk closure, human-review fabrication, merge, tag, release, version change or promotion.


## v1.70 — separately scoped 詞/ことば bilingual example proposal (2026-10-25)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD `18d21d189e9c4a7a30d747e455e8363bd07bf128`, successful full push/PR CI 40183132473 / 40183137233 and no active branch CI. Re-read before writes and use expected-head protection.
- Authored one new scoped GPT-6 AI example recommendation for 詞/ことば: 俳句に使う詞を選びました。 with full はいくに つかう ことばを えらびました。 and aligned English/Traditional Chinese translations. The haiku-writing domain reuses retained lexical/context evidence; no fresh source lookup, exact source-sentence attestation, independent kana/translation certification, everyday spelling recommendation or slot approval is claimed. MEDIUM confidence/DEFER and editorial PENDING.
- Separate module binds current/source/full-entry/retained contexts/citations/Master 言葉 snapshots. Preserve the original full-entry empty proposal and current 歌詞/かし example, both flags and all source/draft content. Check mechanical headword presence without lexical certification. Stale evidence/source/citation/Master changes and forged source quotation, certification, approval or applied-content claims are rejected.
- Owner packet presents the separate unapplied candidate and bilingual comparisons; compiler itself authors no assessments. Original 46 full-entry proposals and their 46 scoped rechecks/four revisions remain unchanged; one new scoped example brings the distinct unapplied union to 47. Export metadata, validation and documentation distinguish all counts. Portable tests cover author/source boundaries and unchanged inputs; native integration binds the report to actual source/Master/full-entry records and rejects it through legacy editorial/risk APIs. Full final-commit Node 22 push/PR source/generation/all-500/20/suite/editorial/remediation/artifact checks required. Updated cited report and handoff.
- New scope one scoped bilingual-example AI recommendation / one additional unapplied proposal-bearing entry / zero new full-entry or distinct-entry coverage / zero fresh lookups. Existing 500 full-entry AI assessments, primary 80/6/221/193, and prior orthography/詞-context/事由-role/児-variant scopes remain separate overlapping evidence. Current 500 mechanical annotations and 497/3 tally unchanged. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risk entries and 64 assignments / version 1.60.0 unchanged. All five priority full-entry AI deferrals and source/example/variant/Master/slot/curriculum/editorial decisions persist. No source/draft mutation, risk closure, independent-review fabrication, merge, tag, release, version change or promotion.


## v1.70 — 具/つま scoped form/sense evidence boundaries (2026-10-25)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD `5b3867245eaf72deaf7fabc3a08f3d3777f8d653`, successful full push/PR CI 40187165214 / 40187167329 and no active branch CI. Re-read before writes and use expected-head protection.
- Inspected five assessed resources: three case-specific new resources (Kotobank kana/妻 definitions and NINJAL IPAL scope note), and two Kanjipedia/Takoboto reinspections. IPAL explicitly separates its wife headword from garnish/accompaniment/roof uses; preserve this dictionary-specific policy without claiming universal segmentation. Separate character-reading evidence, culinary kana meaning, printed 妻 wording and current mirror wife-only restriction. These scopes do not reconstruct original Source005 form/sense restrictions/version or independently certify a 具 culinary mapping. Preserve the spouse-labelled draft as an unverified claim rather than recovered original gloss.
- Direct JMdict retrieval was inaccessible through the tool; academic PDF returned HTTP 429. Both remain UNVERIFIED/null with separate 2026-10-25 attempt statuses; full bodies, quoted print dictionary content and search snippets are not claimed verified. Preserve all older full-entry citation dates and failed-source flags.
- Added one separately scoped GPT-6 AI evidence assessment, MEDIUM/DEFER, with no content proposal, canonical change or approval. Bind current/source/full-entry/restriction/Master snapshots; reject false component-to-source licensing, wife/garnish amendments, inspected-PDF/print claims, snippet promotion, certification and approval. Owner packet exposes all resource scopes and failures in JSON/Markdown. Portable stale/provenance/false approval regressions and native Source005/full-entry/Master/packet/legacy rejection checks cover the report. Full final-commit Node 22 push/PR source/generation/all-500/20/suite/editorial/remediation/artifact steps required. Updated cited report and handoff.
- New scope one scoped AI recommendation / five inspected resources (three new for this case, two reinspections) / two failed references / zero new full-entry or distinct-entry coverage / zero content proposals. Existing 500 full-entry AI assessments, primary 80/6/221/193, original 46 proposal rechecks/four revisions and 47 distinct unapplied entries (46 original plus 詞 example) remain unchanged. Prior scoped reports and 500 mechanical annotations remain separate overlapping evidence. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risk entries and 64 assignments / version 1.60.0 unchanged. All five priority full-entry AI deferrals and source/form-sense/example/Master/variant/slot/curriculum/editorial decisions persist. No source/draft mutation, risk closure, human-review fabrication, merge, tag, release, version change or promotion.


## v1.70 — localized provisional practice answer choices (2026-10-25)

- Read AGENTS, memory, latest log and governance; inspected unchanged remote HEAD b729a983e070a65ea557fc22d215a3b45b3dfd99, successful full push/PR CI 40191809452 / 40191812320 and no active branch CI. Re-read before writes; expected-head protection required.
- Verified all locale modes displayed English options; direct Chinese mapping would duplicate labels in three question sets. Render existing meanings in EN/zh-TW/bilingual and grade in the displayed question locale. Reject unsupported locales; retain English default, null missing questions, frozen option identities, deterministic selection-ID order and 111/121/150/118 correct slots. Require distractor labels unique in both languages without editing meanings. Preserve session-only/no-persistence, feedback, source/draft readings and all pending notices.
- Extended portable browser interaction regression to 6,000 localized option grades and all 20 mounted batches in all three locales: 1,500 first-pass answers plus 60 retries after deliberate misses. Cover candidate-bound labels, unique choices, independent reloads, stable identities across language switches, search/feedback/duplicate/completion/restart controls and unchanged corpus. Local interaction passes. Source-dependent browser test is unavailable locally because the partial workspace lacks n4-source005-reviewable-evidence.js; final-commit full native Node 22 push/PR CI must verify it along with generation/source equality, complete suite, editorial/remediation checks and artifacts. Updated documentation and handoff.
- Scope zero new linguistic/full-entry/scoped assessments, source lookups, content proposals or editorial decisions. Existing 500 full-entry GPT-6 AI recommendations, primary 80/6/221/193, separate overlapping scoped reports, 46 original proposal rechecks/four revisions and 47 distinct unapplied proposal-bearing entries remain unchanged. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risk entries and 64 assignments / version 1.60.0 unchanged. All five priority AI deferrals and original Source005 licensing/example/variant/Master/curriculum/editorial decisions persist. No source/draft mutation, risk closure, human-review fabrication, merge, tag, release, version change or promotion.


### Localization integration correction (2026-10-25)

- Initial localization commit 3c67538653cb88f0a3ed4315af8172d292023ea4 failed full push/PR CI 40195807961 / 40195811775 in tests/browser-session-momentum.test.js: that legacy whole-page DOM fixture initializes the language selector to an empty string. New strict practice-locale validation rejected it. This was not a verified milestone; later editorial/remediation/artifact checks were skipped.
- Restore the existing Traditional Chinese default for empty mounted selectors while retaining explicit API locale validation and displayed-locale grading. Add empty-initialization label and successful-answer regression alongside the all-500/all-20/all-three-locale coverage. Both prior runs completed before publishing the correction; re-read HEAD and use expected-head protection. Full native Node 22 push/PR CI required on the final follow-up commit. No vocabulary/assessment/source/editorial/version changes.


## v1.70 — scoped 五 numeral and learning-boundary AI recommendation (2026-10-25)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD 16dc623e1c3d92dd98622407228de10fd94001f2, successful full push/PR CI 40196217649 / 40196223761 and no active branch run. These runs completed the prior localization milestone and corrected empty-selector regression. Re-read before writing and use expected-head protection.
- Inspected four scoped resources: two new public-text sources (Kyoto University character/word-reading lesson and NINJAL Japanese 五つ headword/examples), plus two retained dictionary pages reinspected with separate 2026-10-25 dates. Dictionaries attest 五/いつ counting/pre-noun use; Kyoto character-reading instruction and NINJAL furigana within 五つ do not independently certify spoken 五/いつ. No lesson audio/exercise, source-original/print edition or Indonesian/EN/zh-TW translation inspection claimed. Related Culture Agency PDF exceeded tool content-length limit (13,847,729 bytes); record UNVERIFIED/null, not a verified counter table or search-snippet claim.
- Added one scoped GPT-6 AI MEDIUM/DEFER synthesis: prioritize existing Master 五/ご and 五つ/いつつ for ordinary productive practice while treating 五/いつ as a separate counting/reading recognition target pending curriculum review. Project roles are AI recommendations, not source-assigned or editorial decisions. Bind original Source005 num/いつ, current apple example, existing unapplied bilingual gloss proposal, Master homophone/related numerals, provisional ５つ peer and original citation dates. Preserve all flags and current content; no canonical substitution, suffix rule, modern-frequency/archaic-only verdict, JLPT or slot approval.
- Owner packet JSON/Markdown exposes the new report, scoped count, source limits and failed PDF. Portable stale/current/source/proposal/Master/peer and false inspection/licensing/approval regressions pass with all 33 portable AI files. Native integration compares actual workbook/Master/peer/full-entry/packet evidence, rejects legacy editorial/risk import and emits V170_AI_ITSU_LEARNING_BOUNDARY_REPORT. Final full Node 22 push/PR CI must pass complete suite, generation/source equality, all-500/20 controls, coverage/remediation and review artifacts. Updated cited documentation and handoff.
- New scope one scoped AI recommendation / four inspected resources (two new, two reinspected) / one failed related reference / zero new full-entry or distinct-entry coverage / zero content proposals. Existing 500 full-entry AI recommendations, primary 80/6/221/193, earlier overlapping scopes, 46 original proposal rechecks/four revisions and 47 distinct unapplied entries remain unchanged. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risk entries and 64 assignments / version 1.60.0 unchanged. All five priority full-entry AI deferrals and original licensing/example/Master/variant/slot/curriculum/editorial decisions persist. No source/draft mutation, risk closure, human-review fabrication, merge/tag/release/version change/promotion.


## v1.70 — additional scoped 五 spoken-counting example proposal (2026-10-25)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD a15673961ca8951f4cc91cae3a9db2637ebbfec7, successful full push/PR CI 40200272699 / 40200275800 and no active branch run. Re-read before writing; expected-head protection required.
- Authored one GPT-6 AI MEDIUM/DEFER example candidate: 「五、む、なな、や」と声に出して数えました。 with full kana 「いつ、む、なな、や」と こえに だして かぞえました。, English I counted aloud, “five, six, seven, eight.” and Traditional Chinese 我出聲數了「五、六、七、八」。 The short sequence reuses the retained 大辞泉 counting fragment; complete reporting sentence/kana/translations are AI composition, not a fresh lookup, inspected corpus occurrence or independent bilingual certification. Quoted native counting is distinct from ordinary productive item-count use; no modern-frequency, archaic-only, JLPT or slot decision follows.
- Bind current source/draft, prior gloss candidate, original proposal, earlier learning-boundary/Master/peer/citation evidence. Preserve the actual apple example and SOURCE_READING_CONFLICT. Combine the new example only in a hypothetical packet candidate when the old proposal recheck matches; do not rewrite that recheck or original assessment. JSON/Markdown/CLI totals distinguish two scoped example proposals: 詞 on one additional entry and 五 on one original proposal entry. The 46 original proposal/recheck records and four older revisions remain unchanged; union stays 47, with zero additional proposal-bearing entries.
- Added portable stale/source/current/proposal/authorship/attestation/reading/translation/approval regressions and native full-entry/recheck/packet/legacy-import rejection. An older packet test conflated candidate and current example scope; split assertions retain NUMERAL_LEXEME_ONLY for actual current/old recheck and label the new candidate PROPOSED_NATIVE_SPOKEN_COUNTING_UTTERANCE_IN_QUOTATION. Native marker V170_AI_ITSU_EXAMPLE_PROPOSAL_REPORT and summary expose exact scopes. All 34 portable AI regression files pass; connected packet regression also rejects a stale prior candidate/recheck. Final full Node 22 push/PR CI required for complete suite, generation/source equality, all-500/20, coverage/remediation and artifacts. Updated cited review and handoff.
- New scope one scoped AI recommendation / one content proposal / zero fresh lookups / zero new full-entry or distinct-entry coverage / zero new proposal-bearing entries. Existing 500 full-entry AI recommendations, primary 80/6/221/193 and earlier overlapping scope counts remain unchanged. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risk entries and 64 assignments / version 1.60.0 unchanged. All five priority full-entry deferrals and source licensing/full-example/Master/variant/slot/curriculum/editorial decisions persist. No source/draft mutation, risk closure, human-review fabrication, merge/tag/release/version change/promotion.


## v1.70 — distinct written forms in provisional practice choices (2026-10-25)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD b40a3c02ce08f562dc899272b4501d79718db3b8, successful full push/PR CI 40205191460 / 40205194988 and no active branch run. Re-read before writing; expected-head protection required.
- Verified six question sets contained two records with the same written headword 家 or 外, including two where the duplicate matched the target. Different readings remain displayed/preserved; this does not prove the senses equivalent or any prior grade incorrect. Require four distinct NFKC written-form comparison keys alongside existing EN/zh-TW label uniqueness; check distractor-to-distractor as well as target collisions. Never normalize stored/displayed source text or infer semantic unambiguity.
- Direct comparison against the preceding implementation verifies exactly six changed option sets (D000125/126/127/156/157/158), repeated-form sets 6→0 and all 500 correct slots unchanged, retaining 111/121/150/118. Extended existing portable interaction regression covers 1,500 localized question sets, synthetic A/Ａ exclusion with original fullwidth display, and rejection when too few distinct choices exist. All 6,000 localized grades, 1,500 mounted first-pass answers/60 retries, all 20 batches in all three locales and prior reading/risk/search/feedback/session guards pass locally. New native-visible marker V170_PRACTICE_DISTINCT_FORM_SUMMARY explicitly denies semantic certification. Full final-commit Node 22 push/PR CI must verify native source/generation equality, complete suite, editorial/remediation and artifacts. Updated cited development documentation and handoff.
- Scope zero new linguistic/full-entry/scoped assessments, source lookups, content proposals or editorial decisions. Existing 500 full-entry AI recommendations, primary 80/6/221/193, overlapping scopes, 46 original proposal rechecks/four older revisions, two scoped examples and 47 distinct unapplied entries remain unchanged. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risk entries and 64 assignments / version 1.60.0 unchanged. All five priority full-entry deferrals and source licensing/example/Master/variant/slot/curriculum/editorial decisions persist. No source/draft mutation, risk closure, human-review fabrication, merge/tag/release/version change/promotion.


## v1.70 — focused read-only five-priority review docket (2026-10-25)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD 9598b2299f0af01de0b6e79f85395bb4e874a512, successful full push/PR CI 40209448221 / 40209450962 and no active branch run. Re-read before writing; expected-head protection required.
- Added deterministic read-only compilation of the five unresolved priority records from the validated owner packet. Preserve full records verbatim, including source/raw POS/readings/current examples, older and combined candidates/rechecks, all original/scoped AI evidence, citations and failed-reference dates/statuses. Markdown shows current/earlier/combined candidate comparisons and existing review actions/requirements. URL inventory records occurrence paths and explicitly assigns no inspection/verification authority.
- Keep subset and corpus denominators separate: five existing full-entry references/five editorial PENDING/three proposal-bearing entries/two scoped examples/five flagged entries with six assignments; full corpus remains 500 full-entry AI recommendations, 20 batches and 47 distinct unapplied entries. No new AI assessment or content recommendation authored. Add exclusive JSON/Markdown exporter and package command; CI hashes/uploads both docket files alongside the three existing artifacts without rewriting the original packet.
- Portable tests reject stale/current-to-candidate/citation-date/failure-status/scope/approval/link-verification mutations, preserve inputs and enforce no overwrite. A compiler syntax error was corrected locally before publication. All 34 portable AI regression files pass. Native integration compares the five complete source-bound owner records and rejects them through legacy editorial/risk APIs, emitting V170_AI_PRIORITY_DOCKET_SUMMARY. Full final-commit Node 22 push/PR CI required for generation/source equality, complete suite, editorial/remediation, five-file hashes and artifacts. Updated development documentation and handoff.
- Scope zero new linguistic/full-entry/scoped assessments, source lookups, content proposals or editorial decisions. Existing 500 full-entry AI recommendations, primary 80/6/221/193, overlapping scopes, 46 original proposal rechecks/four older revisions, two scoped examples and 47 distinct unapplied entries remain unchanged. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risk entries and 64 assignments / version 1.60.0 unchanged. All five priority full-entry deferrals and source licensing/example/Master/variant/slot/curriculum/editorial decisions persist. No source/draft mutation, risk closure, human-review fabrication, merge/tag/release/version change/promotion.


## v1.70 — review bundle manifest and offline consistency verifier (2026-10-25)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD 37e0a06ede2585dc11b7340af71d529b8b561081, successful full push/PR CI 40214740771 / 40214745987 and no active branch run. Re-read before writing; expected-head protection required. Workspace resumed successfully; repository access available.
- Added deterministic five-file artifact manifest recording exact byte sizes/SHA-256 hashes, caller-supplied expected branch commit and bounded scope counts. Node-built-in-only verifier recomputes all-500 batch/recommendation/risk/proposal totals, exact five-record docket equality and orthography source/original snapshot consistency. Enforce pending/no-approval/no-applied-change boundaries. Bind Markdown bytes without claiming semantic validation; commit argument is a workflow/caller assertion, not independent Git authentication or a signature.
- Exclusive manifest creation refuses overwrite; read-only verification rejects changed Markdown, missing files, stale/mixed docket/orthography, count/approval drift, wrong expected commit and manifest tampering. Synthetic portable fixtures test artifact integrity only. All 35 portable AI regression files pass. CI provides PR head or push SHA, creates/verifies after the five original exports and hashes/uploads all six files. V170_AI_REVIEW_BUNDLE_SUMMARY exposes actual verified file count and full-corpus/priority scopes. Full final-commit Node 22 push/PR CI required on actual exports plus complete suite, generation/source equality, coverage/remediation and artifacts. Updated documentation and handoff.
- Scope zero new linguistic/full-entry/scoped assessments, source lookups, content proposals or editorial decisions. Existing 500 full-entry AI recommendations, primary 80/6/221/193, overlapping scopes, 46 original proposal rechecks/four older revisions, two scoped examples and 47 distinct unapplied entries remain unchanged. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risk entries and 64 assignments / version 1.60.0 unchanged. All five priority full-entry deferrals and source licensing/example/Master/variant/slot/curriculum/editorial decisions persist. No source/draft mutation, risk closure, human-review fabrication, merge/tag/release/version change/promotion.


## v1.70 — candidate version-specific assessment lineage (2026-10-25)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD 3856f975ec3c4092160cbf0924702a77ec8d1d77, successful full push/PR CI 40240815836 / 40240818768 and no active branch run. Re-read before writing; expected-head protection required. Continued implementation beyond the separately recorded blocked 具 retrieval path without claiming a new source inspection.
- Added mechanical provenance annotations for all 500 latest packet candidates versus their original full-entry AI proposed drafts. Compare exact recorded example/recheck candidates and content fields; reject non-content/identity changes, unknown content fields, changed versions without a scoped record, stale annotations and fabricated full-entry coverage. Preserve original full-entry reports/dates/commits and all current/source/proposal/recheck snapshots.
- Comparison finds 494 unchanged snapshots and six later changed candidates: D155/D173/D237/D390 scoped revisions, D286/D291 scoped examples. Zero new full-entry reassessments are recorded for these updated versions. Unchanged versions imply no linguistic/source certification or approval. Owner packet JSON/Markdown show all-500 summary and six warnings; five-priority docket carries exact annotations and warnings for 詞/五.
- Portable tests cover unchanged/revised/example cases, forged/unrecorded/stale versions, snapshot immutability and exact 500/494/6/4/2 counts. All 36 portable AI regression files pass. Native integration compares original full-entry references to actual source-backed records and emits V170_AI_CANDIDATE_VERSION_LINEAGE_SUMMARY. Full final-commit Node 22 push/PR CI required for complete suite, generation/source equality, editorial/remediation, review exports, bundle consistency and artifacts. Updated development documentation and handoff.
- Scope zero new linguistic/full-entry/scoped assessments, source lookups, content proposals or editorial decisions. Existing 500 full-entry AI recommendations, primary 80/6/221/193, overlapping scopes, 46 original proposal rechecks/four older revisions, two scoped examples and 47 distinct unapplied entries remain unchanged. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risk entries and 64 assignments / version 1.60.0 unchanged. All five priority full-entry deferrals and source licensing/example/Master/variant/slot/curriculum/editorial decisions persist. No source/draft mutation, risk closure, human-review fabrication, merge/tag/release/version change/promotion.


### Candidate lineage serialization correction (2026-10-26)

- Initial commit 0c670ff62aeb054b87976e7bc3b9e7425a7a73b6 failed full push/PR CI 40247234769 / 40247238301 in exact priority-docket preservation: an undefined originalAssessmentCommit property was dropped by JSON cloning. Original full-entry records have no per-record commit property. The all-500/494/6 lineage count checks passed; no completed milestone is claimed.
- Preserve absent original provenance as explicit null rather than inventing a commit or weakening the preservation assertion. Add missing-commit JSON round-trip regression and all-500 native commit/null and round-trip checks; document the failed integration accurately. All 36 portable AI regression files pass after correction. Both prior runs completed before publishing a correction; re-read HEAD and use expected-head protection. Full native Node 22 push/PR CI required on the final follow-up commit. No source/draft/linguistic/proposal/editorial/version change.


## v1.70 — six updated-candidate full-entry AI reassessments (2026-10-26)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD e64a78d279b64b6f81a9cc1be00d281eb7a6befe, successful full push/PR CI 40247791806 / 40247795645 and no active branch run. Re-read before writing; expected-head protection required.
- Authored six new GPT-6 AI full-entry evaluations of the exact updated unapplied candidates (D155/D173/D237/D286/D291/D390), all eleven dimensions each = 66 judgments, all MEDIUM/DEFER. Reuse recorded dictionary/source/Master/prior scoped evidence with original dates, zero fresh retrievals. No independent human review or sentence/kana/translation certification. Keep seat-request pragmatics, 笠 farming-household/occupational agent narrowing, 卿 form/title mention, 詞 literary/domain scope, 五 quoted native counting, and 誌 bound-counter/full-kana limits explicit.
- Source-bound plans contain exact candidates, canonical input fingerprints and authored dimensions. Preserve original full-entry reports/current/source/all proposal/recheck/scoped snapshots; reject stale inputs, missing dimensions, altered citation dates, false new-entry/fresh-lookup/certification/approval claims and applied content. Add zero content proposals. Preserve every pending flag and original 80/6/221/193 primary count.
- Lineage remains 494 unchanged/six later-changed versions; six new candidate-version full-entry reassessments are now recorded, leaving zero missing version reports. This closes version coverage only, not editorial or linguistic evidence gaps. Full-corpus distinct vocabulary coverage stays 500; candidate recommendation counts separately six DEFER. Docket refers to two of these reports (詞/五), not a new reassessment of all five priority cases. Updated packet/docket Markdown and JSON, bundle scope checks and regression fixtures keep these denominators distinct.
- Added portable stale/scope/66-dimension/provenance/certification/immutability regressions and native actual source/current/candidate/original/citation comparison plus legacy editorial/risk rejection. A copied test-fixture variable collision was corrected locally before publication. Native marker V170_AI_CANDIDATE_FULL_ENTRY_REASSESSMENT_SUMMARY exposes exact counts. All 37 portable AI regression files pass. Full final-commit Node 22 push/PR CI required for complete suite, generation/source equality, coverage/remediation, exports/bundle consistency and artifacts. Updated reassessment report, related controls and project handoff.
- New scope six full-entry candidate-version AI assessments / zero distinct-entry coverage increment / zero source lookups / zero new content proposals or editorial decisions. Original 500 full-entry AI records, all earlier overlapping scopes, 46 original rechecks/four older revisions/two scoped examples/47 distinct unapplied entries remain unchanged. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risk entries and 64 assignments / published 1.60.0. All five original priority deferrals and source licensing/bilingual/example/register/Master/variant/slot/curriculum/editorial decisions persist. No source/draft mutation, risk closure, fabricated human review, merge/tag/release/version change/promotion.


## v1.70 — keyboard focus across provisional practice batches (2026-10-26)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD 54c10927f9311e32e56fbb0e643cae6133b44518, successful full push/PR CI 40253225144 / 40253229865 and no active run. Re-read before writing; expected-head protection required. The preceding source-retrieval attempt produced no new milestone; no downloaded JMdict evidence is assumed.
- Reproduced focus loss at batch selection in the mounted DOM event regression: replacing quiz children detached the focused selector. Keep focus on the replacement selector; after Next/Restart/Next batch focus the new Japanese prompt or completion message via tabindex=-1. Preserve disabled unanswered Next, retry/score/order, completion and wrap; initial mount/search/language events do not request focus. Optional focus API preserves partial legacy fixtures.
- Extended mounted regression across all 500 entries, 20 batches and three locales: 60 picker checks, 1,560 Next checks including retries/completion, 60 restarts, 60 next-batch checks including wrap, and 1,500 additional answers traversing restarted batches. Retain prior 6,000 localized grades/1,500 first-pass answers/60 retries and all source/risk/no-persistent-progress assertions as separate scopes. New V170_PRACTICE_FOCUS_SUMMARY describes the DOM fixture, not a real-browser or screen-reader certification. See docs/development/v170-practice-keyboard-focus.md. Full final-commit Node 22 push/PR CI required; do not infer success from local tests.
- Scope zero new full-entry/candidate-version/scoped linguistic assessments, source lookups, content proposals or editorial decisions. Existing 500 original full-entry AI recommendations (80/6/221/193), six candidate-version AI reassessments/66 judgments/all DEFER, 47 distinct unapplied proposal-bearing entries, five priority deferrals, 63 risk entries/64 assignments and all source/candidate evidence remain unchanged. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / published 1.60.0. No merge/tag/release/version change/promotion or fabricated human review.


### Practice focus CI assertion correction (2026-10-26)

Initial 055fd5916c17e72b61e0e50bf1100156e74da0df push/PR CI 40271512440 / 40271516785 failed the legacy browser study test's literal render() source assertion after focus destinations were added. The mounted interaction regression passed locally. Remove three brittle source-string assertions for advancing/restarting; existing and extended mounted behavior tests verify fresh sessions, cleared feedback, duplicate-answer protection, unanswered Next, retries, restart and wrap directly. Preserve the legacy test's actual source/browser equality and all other assertions. Do not claim a completed milestone until full final correction-commit push/PR CI succeeds. No linguistic/source/content/editorial/version changes.


## v1.70 — scoped 理由 related-Master locale dependency proposal (2026-10-26)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD 9a626ef6d14353a49a2c7133750055d4d08fec5f, successful full push/PR CI 40271938262 / 40271943196 and no active run. These verify the preceding keyboard-focus correction. Re-read before writes and use expected-head protection. No prior blocked JMdict retrieval is assumed successful.
- Inspected two fresh dictionary text pages: 小学館 プログレッシブ和英中辞典 第4版 via コトバンク (理由/りゆう; general reason vs contextual grounds/excuse), and 教育部 國語辭典簡編本 (Traditional Chinese 理由, explanatory reason). Cambridge Japanese–English page returned HTTP 403; preserve UNVERIFIED/null, full page not inspected and no search-snippet certification. No audio inspection.
- Authored one scoped GPT-6 AI MEDIUM/AI_RECOMMEND_CORRECT proposal on related Master V001148: Chinese 待審：reason → 理由, with English reason unchanged. Cross-dictionary alignment is AI synthesis, not independent bilingual certification or full Master-entry assessment. This targets a dependency of 事由 D396; its original full-entry recommendation stays DEFER and its provisional content proposal remains empty. Actual Master/source/current/candidate content is untouched.
- Bind the complete Master record and exact D396 workbook row. Preserve older curriculum evidence verbatim, including 2026-10-25 dates, Master placeholder limitation, false bilingual-validation flag and failed reference. JSON/Markdown owner packet and five-priority docket expose the scoped Master proposal separately from the 47 provisional proposal-bearing entries. Strict portable baseline/tamper/certification/approval/mutation regressions and native actual source/Master/old-report equality plus legacy-import rejection are required. New marker V170_AI_MASTER_LOCALE_DEPENDENCY_REPORT records the full bounded report. Full final-commit Node 22 push/PR CI must pass the suite, all-500/20 controls, editorial/remediation, review exports/bundle and artifacts before claiming a milestone. See docs/reviews/v170-riyuu-master-locale-dependency-2026-10-26.md.
- New scope one scoped AI recommendation / one related-Master gloss proposal / two inspected resources / one failed reference / zero new provisional proposals, full-entry assessments or distinct-entry coverage. Existing 500 original full-entry AI recommendations, primary 80/6/221/193, six candidate-version reassessments/66 judgments/all DEFER, 47 distinct unapplied provisional entries and five priority deferrals remain unchanged. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risks/64 assignments / published 1.60.0. All original Source005 licensing/example/kana/bilingual/register/curriculum/slot/editorial decisions persist. No Master or provisional data mutation, risk closure, human-review fabrication, merge/tag/release/version change/promotion.


## v1.70 — offline preservation of the scoped Master locale proposal (2026-10-26)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD 821b683d7368cf9744168e2fe3db4957f344c42f, successful full push/PR CI 40283525521 / 40283530659 and no active run. Re-read before writing; expected-head protection required. These runs verify the preceding scoped 理由 proposal; no new source lookup or linguistic recommendation authored here.
- Found the offline bundle verifier did not cover that newly recorded Master-only report or its separate count. Paired packet/docket deletion reached only generic manifest/hash mismatch. Require exactly one existing scoped report on D396/Master V001148, with exact source/curriculum snapshot linkage and canonical recorded-report SHA-256. Baseline 6f3a41a0e036cc30f288d263e10874bd37187306557867f19b015c12c61dcb5a matches the prior verified native report. This binds recorded contents/dates/pending boundaries; it is not source truth, signature, independent Git authentication or approval.
- Manifest/native bundle summary distinguish one existing related-Master scoped AI recommendation and one unapplied Master-only gloss proposal from the unchanged 47 provisional proposal-bearing entries, 500 original full-entry AI recommendations and six candidate-version reassessments. The verifier itself adds no assessments or proposals. Deliberate future report revisions require updating the matching-source verifier baseline with native source-bound checks.
- Portable regressions cover missing/duplicate/count drift, paired changes to candidate/approval/certification/dates/failed-reference/source evidence and older curriculum snapshots. Equivalent object-key order passes canonical comparison with a fresh byte manifest. An isolated VM allows only fs/path/crypto imports; actual CLI use on real exports remains native-CI scope. Full final-commit Node 22 push/PR CI required for suite, all-500/20/source equality, editorial/remediation, exports, manifest verification and artifact upload. See docs/development/v170-review-bundle-integrity.md.
- New scope zero linguistic/full-entry/candidate/scoped assessments, lookups, content proposals or editorial decisions. Existing original 500 full-entry AI records, primary 80/6/221/193, six candidate-version reports/66 judgments/all DEFER, 47 distinct unapplied provisional entries and one separate Master-only gloss proposal remain unchanged. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risks/64 assignments / published 1.60.0. All five priority deferrals and original evidence/linguistic/editorial decisions persist. No data mutation, risk closure, human-review fabrication, merge/tag/release/version change/promotion.


## v1.70 — recorded full-entry AI advice in provisional practice (2026-10-26)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD ea02b048154691aff3156c67d77afb01d38b35ca, successful full push/PR CI 40323462117 / 40323469484 and no active run. Re-read before writes; expected-head protection required. Blocked official entry retrievals remain uninspected, not new evidence.
- Practice previously exposed pending risk notices without the original full-entry recommendation. Project all 500 existing GPT-6 AI recommendations into a frozen browser advice map with explicit AI/full-entry/PENDING provenance. Require exact actual workbook/source snapshots, all eleven named dimensions, unchanged 80/6/221/193 counts, 500 unique ordered IDs and non-approval/no-applied-proposal flags. Native source-bound generation must match the checked-in asset; locally its new map is assembled from recorded plan values, with only template equality verified against synthetic generator bindings.
- Cards, questions and feedback distinguish AI acceptance/correction/evidence-deferral/rejection advice in English, Traditional Chinese and bilingual modes, always stating editorial review is pending. Rejection concerns the candidate for this expansion and does not assert universal lexical invalidity. Legacy missing/invalid provenance or advice shows unavailable/pending rather than fabricating acceptance. All 500 entries and 20 batches remain selectable; no grading, order, risk, source-reading, session or Master content change. Six candidate-version reassessments of unapplied versions and the separate Master-only gloss proposal are excluded from the original-draft map; 事由 remains DEFER.
- Portable projection tests cover stale/missing/duplicate/reordered data, false HUMAN/approval/applied-change/scope/count claims, named dimensions, frozen output, synthetic generator serialization and UI fallback. Mounted tests verify 1,500 cards/questions/first-pass feedback messages across 20 batches/three locales with existing 6,000 option grades, 60 retries, focus/restart/wrap and no-recording guards. Native integration joins all 500 browser recommendations to actual full-entry records, emitting V170_BROWSER_AI_ADVICE_BINDING_SUMMARY; mounted marker V170_PRACTICE_AI_ADVICE_SUMMARY exposes display scope. Full final-commit Node 22 push/PR CI required for actual generation/source equality, complete suite, editorial/remediation, review exports/bundle and artifacts. See docs/development/v170-practice-ai-advice.md.
- New scope zero linguistic/full-entry/candidate/scoped assessments, lookups, content proposals or editorial decisions. Existing original 500 full-entry AI reports, primary 80/6/221/193, six candidate-version reports/66 judgments/all DEFER, 47 unapplied provisional entries and one separate Master-only gloss proposal remain unchanged. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risks/64 assignments / published 1.60.0. All five priority deferrals and source/example/kana/bilingual/Master/variant/register/curriculum/slot/editorial decisions persist. No source/draft mutation, risk closure, human-review fabrication, merge/tag/release/version change/promotion.


## v1.70 — unselected 笠 alternative with full-entry AI assessment (2026-10-26)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD d3337601fd23982789caf64a28ab45748dec2918 with successful full push/PR CI 40346647860 / 40346657003 and browser-builder 40346647757; no active run. These verify the previous practice-advice milestone. Re-read before writes and use expected-head protection. Blocked priority-source lookups remain uninspected evidence gaps.
- Address the recorded 笠 farming-household/occupation translation narrowing with an unselected neutral-person AI example alternative: あの人は笠をかぶっています。 / あの ひとは かさを かぶって います。 / That person is wearing a traditional hat. / 那個人戴著笠。 All four fields are AI composition, not source quotations or independently certified full sentence/kana/translations. Reuse retained dictionaries with original dates; zero fresh lookups, no source licensing reconstruction.
- Authored one new GPT-6 AI MEDIUM/DEFER full-entry alternative-version assessment covering all eleven dimensions. Preserve the complete earlier candidate-version assessment, original full-entry/source/current snapshots, prior combined candidate and citations. Strict previous-source fingerprints bind the input. The alternative does not replace the combined candidate, update the source/current draft, enter the original-draft browser advice map or close any risk/editorial decision.
- Owner packet JSON/Markdown exposes the four-field comparison and all eleven rationales separately. Docket full-corpus alternative scope is one / priority subset zero. Bundle checks require one unselected report, exact source/current/prior-candidate/prior-assessment/citation linkage, exactly four example-field changes and no selection/application/certification/new-entry claims. Separate counts preserve 500 original reports, six combined-candidate reassessments/66 judgments, 47 provisional proposal-bearing entries and one Master-only gloss proposal. Native marker V170_AI_KASA_ALTERNATIVE_REPORT binds actual source/prior/citation versions and legacy-import rejection. Portable VM comparisons were corrected to compare serialized values across realms; a synthetic fixture citation mismatch was corrected before publication. Full final-commit Node 22 push/PR CI required for native source bindings, complete suite, all-500/20, editorial/remediation, review exports/bundle and artifacts. See docs/reviews/v170-kasa-alternative-full-entry-2026-10-26.md.
- New scope one alternative full-entry AI assessment / eleven dimension judgments / one alternative content proposal / zero new scoped-only assessments, distinct-entry or proposal-bearing increments, lookups or editorial decisions. Original 500 primary recommendations remain 80/6/221/193; all six prior combined-candidate reports and all five priority deferrals remain unchanged. Master 1,500 / provisional 500 / 20 batches / 500 editorial PENDING / 63 risks/64 assignments / published 1.60.0. All source/example/kana/bilingual/Master/variant/register/curriculum/slot/editorial decisions persist. No selected/applied content, source/draft mutation, risk closure, human-review fabrication, merge/tag/release/version change/promotion.


### 笠 alternative native rejection assertion correction (2026-10-26)

Initial 4f873da5777f9946e7e910c5119b409b6c0bad1a full push/PR CI 40362860542 / 40362871800 failed the new risk-import rejection assertion. D173 is not a heuristic flagged-risk selection, so the legacy API correctly throws Unknown linguistic risk selection before checking a disposition. The test incorrectly expected the disposition-stage error used for flagged priority cases. Correct the expected rejection stage and explicitly assert the unchanged empty risk list; do not add a risk flag or weaken the legacy API. Portable 40-file AI regressions passed before publication; no completed milestone is claimed from those failed native runs. Both initial runs completed before correction publication; fresh HEAD and expected-head protection required. All authored alternative fields/dimensions, old reports, candidate/source snapshots, counts and pending/editorial boundaries remain unchanged. Full corrected-commit push/PR CI remains required.


## v1.70 — feedback live-region containment and real-browser regression (2026-10-26)

- Read AGENTS, memory, latest log and governance; inspected unchanged remote HEAD 5d4b8b425563f20f406f85268deb20794db0f4ab with successful full push/PR CI 40363636253 / 40363646088 and no active branch CI. Re-read HEAD before writing, compare every affected existing file with that exact remote revision and use expected-head protection before publishing. The prior failed primary PDF attempt supplies no new evidence.
- Found the practice feedback paragraph wrapper contains block paragraphs. On an answered-question locale/search rerender, HTML parsing can close/reparent that wrapper, leaving the live region empty while the feedback text remains elsewhere in the quiz. Change only the wrapper to div, retaining aria-live and existing answer/session/Next logic. Extend the portable fixture to recognize div; it remains a simplified event fixture rather than an HTML parser.
- Add a required dependency-free Chrome/Chromium CI regression. It requires the specific containment failure from the recorded old UI at 5d4b8b4, then verifies current UI through all 20 batches/three locales: 1,500 first-pass answers, 120 retries, 720 answered language/search rerenders, 2,340 feedback descendant checks, 1,620 Next clears and 60 completed batches. Bind pending AI/risk notices, readings, examples/translations and answer result to the feedback region, not whole-page text; preserve attempt/duplicate guards, complete browser data and zero storage writes. Missing browser/history/result fails, never skips. See docs/development/v170-practice-feedback-dom.md.
- Local mounted all-500/20/three-locale regressions pass. Local Chromium launch is blocked by sandbox socket permission (setsockopt Operation not permitted); this is not a passing real-browser result or a repository access failure. Full final-commit push/PR CI must reproduce the old defect and pass the new browser step plus complete Node 22 suite, source/corpus/editorial/remediation gates, exports/bundle/artifacts before any milestone claim.
- New scope zero linguistic/full-entry/scoped AI assessments, source lookups, content proposals or editorial decisions. Preserve original 500 full-entry AI reports, six combined-candidate reassessments/66 judgments, one unselected alternative assessment/11 judgments, 47 unapplied provisional proposal-bearing entries and one Master-only gloss proposal. All five priority cases remain deferred; Master 1,500 / provisional 500 / batches 20 / editorial PENDING 500 / risks 63 entries and 64 assignments / published 1.60.0. No source/draft mutation, risk closure, human-review fabrication, merge/tag/release/version change/promotion.


## v1.70 — scoped 児 historical noun-context evidence (2026-10-26)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD 375d7e08f315c1106356b1fbe8f84cd86b7d57ea with successful full push/PR CI 40415998303 / 40416005112 and no active branch CI. Those runs verify the preceding real-browser feedback milestone. Compare affected existing files with exact remote content; re-read HEAD and use expected-head protection before publication. Earlier inaccessible primary references are not assumed recovered.
- Inspected two fresh Aozora text documents: 若松賤子 黄金機会 and 高村光雲 幕末維新懐古談 私の子供の時のはなし. Selected この児（こ）は occurrences with surrounding parent/child narrative explicitly support lexical noun contexts; syntactic interpretation is a GPT-6 AI judgment. Preserve historical scope: first text footer reports four 1893 publication dates with exact occurrence issue undetermined, 1977/1983 base printings; second reports 1929 parent edition and 1995/1997 base printings. Transcription creation dates differ from publication/inspection dates. No print edition, modern frequency or universal sense coverage is certified; search snippets were navigation only.
- Authored one scoped GPT-6 AI MEDIUM/DEFER recommendation for D376 / Source005:1307770, two resources/two contexts, zero full-entry/distinct-entry/content-proposal increment. A separate module preserves complete original full-entry/current/source/proposal evidence and prior IPAL/variant report verbatim, including older dates/citations. Exact proposed この児は元気です, full kana and bilingual translations remain AI-authored/unapplied and not attested by these contexts. Current じ character practice, SOURCE_READING_CONFLICT, original Source005 restrictions and Master 子/slot/register/curriculum/editorial decisions remain pending. See docs/reviews/v170-ko-historical-contexts-2026-10-26.md.
- Owner packet/priority docket expose the supplement with separate counts. Offline bundle binds one exact authored report, old full/variant/source/current/proposal links and canonical digest; preservation is not linguistic certification or independent Git authentication. Portable stale/tamper/false-inspection/frequency/license/certification/scope/approval tests plus paired-export mutations are required. Native integration binds the authored report to actual Source005/full/variant records and rejects legacy risk/editorial import; marker V170_AI_KO_CONTEXT_REPORT records its bounded scope. Full final-commit push/PR CI required for complete Node 22/source/corpus/real-browser/editorial/remediation/export/bundle/artifact verification before claiming a milestone.
- New scope one scoped AI recommendation / two newly inspected texts / two contexts / zero full-entry assessments, proposals, editorial decisions, source/current changes or risk closures. Preserve 500 original full-entry AI reports (80/6/221/193), six combined-candidate reassessments/66 judgments, one unselected alternative assessment/11 judgments, 47 unapplied provisional proposal-bearing entries and one Master-only gloss proposal. All five priority deferrals persist. Master 1,500 / provisional 500 / batches 20 / editorial PENDING 500 / risks 63 entries and 64 assignments / published 1.60.0. No human-review fabrication, merge/tag/release/version change/promotion.


## v1.70 — reconciled current handoff and source-access diagnostic (2026-10-27)

- Read AGENTS, memory, latest log and governance; inspected unchanged HEAD 56682ceec600f843cbf79e9db61b41daae8ad53b, successful full push/PR CI 40423284683 / 40423291513 (all steps), draft/unmerged PR79 and no active branch CI. Compare affected files with that exact remote revision; re-read HEAD and use expected-head protection before publishing.
- Found top-of-memory current labels and the milestone's pre-change CI/version-2 wording could send a new run toward historical partial-coverage work or omit the required real-browser check. Add docs/development/v170-current-handoff.md with an explicit verified implementation baseline, exact overlapping scope ledger, five-case evidence/remaining-action matrix, current CI/artifact links, real versus portable browser limits and safe continuation requirements. Link it from memory/milestone, mark older handoffs as history and preserve chronology/source evidence. Original full-entry coverage is 500/500, not an unfinished batch queue; AI recommendations are not editorial ACCEPT.
- On 2026-10-27, navigation through the JapanDict JMdictDB link for 1294330 returned the official password-access page. Only that access page was inspected, not the dictionary entry body; original Source005 restrictions remain unreconstructed. Record this as a new access diagnostic, without changing older failed-reference statuses, verification dates, linguistic reports or pending flags. No new linguistic assessment or source licensing is inferred. Possible evidence sources are not declared exhausted.
- Workspace operations were interrupted during preparation; no commit was inferred from an interrupted call. Remote HEAD remained unchanged. Publication continues through the available GitHub connector from exact remote baseline files and requires remote CI; local execution success is not assumed after the interruptions.
- Documentation-only scope: zero new full-entry/scoped AI assessments, lexical evidence resources, proposals, editorial decisions, current/source mutations or risk closures. Preserve 500 original full-entry AI reports (80/6/221/193), six combined-candidate reassessments/66 judgments, one unselected alternative assessment/11 judgments, 47 provisional proposal-bearing entries, one Master-only gloss proposal, five priority deferrals and 500 editorial PENDING. Master 1,500 / provisional 500 / batches 20 / risks 63 entries and 64 assignments / package 1.60.0. Full final-commit push/PR CI remains required; no merge/tag/release/version change/promotion.


## v1.70 — contextual Help return and accurate preview scope (2026-10-27)

- Read remote AGENTS, memory, latest implementation log, current handoff and AI governance; inspected unchanged HEAD b9b8509d1e84f21856cff5f5c0e5abc3db2d3c3c with successful full push/PR CI 40447624079 / 40447628458 and no active branch CI. Re-read HEAD and use expected-head protection before publication. Local Help UI/Engine/topic files differ from the remote baseline; preserve them and work in /workspace/v170-help-return-review using exact remote snapshots. No local divergent file is overwritten.
- Found contextual draft Help restored view/scroll but not keyboard focus, including after hidden draft controls were rebuilt by locale/search changes. Restore a connected original trigger or resolve the corresponding current card/feedback control by controlled Help ID and draft selection identity; ignore unrelated controls and use search/prompt fallbacks when absent. Keep Help topic browsing origin and existing Detail/CF/GP/Practice/direct-tab behavior. Add non-visible card selection identity. No grading/session/source/AI/pending data changes.
- Found the production preview intro still said 50. Correct both languages to 500 provisional entries / 20 selectable batches with explicit Master/progress/JLPT exclusion. Published version stays 1.60.0. The real-browser fixture now extracts the production preview section and checks displayed counts against actual data.
- Portable existing Help/UI returns and all-500 mounted practice pass. Eighteen new portable focus cases pass across retained/recreated/missing card/feedback triggers in three locales; the recorded remote old Help source fails that new focus guard. New Chrome scope is 15 mapped entries / 17 links / three locales, 153 focus/scroll returns and 51 feedback Next clears, requiring old b9b8509 Help/UI focus failure plus retained old 5d4b8b4 parser failure. Existing full traversal remains separately 1,500 first-pass / 120 retries / 720 rerenders / 2,340 feedback checks. Native Chrome is not locally claimed; full Git baseline/history and final-commit CI remain required. See docs/development/v170-practice-help-return.md.
- New scope zero linguistic/full-entry/scoped AI assessments, source lookups, proposals, editorial decisions, source/current vocabulary changes or risk closures. Preserve 500 original AI reports (80/6/221/193), six combined-candidate reassessments/66 judgments, one unselected alternative assessment/11 judgments, 47 unapplied provisional proposal-bearing entries and one Master-only gloss proposal. Five priority cases remain DEFER; editorial PENDING 500; Master 1,500 / provisional 500 / batches 20 / risks 63 entries and 64 assignments. Full final-commit push/PR CI, all source/browser/editorial/remediation/export/bundle/artifact checks required. No merge/tag/release/version change/promotion.


## v1.70 — selected-language practice controls and Help titles (2026-10-27)

- Read remote AGENTS, memory, latest implementation log, current handoff and AI governance; inspected unchanged HEAD 25ae656d334abfe169ccd1bf8b39f61d40e6ac58, successful full push/PR CI 40453882262 / 40453886172, and no active branch CI. Re-read HEAD before changes/publication and use expected-head protection. Preserve divergent local files; continue in the isolated exact-baseline workspace.
- Found bilingual draft-card Help buttons omitted English titles although feedback included both. Practice headings, controls and session/approval/count notices also ignored the selected locale. Add controlled English/Traditional Chinese copy with bilingual composition; keep stable Help IDs, option identities, grading, retry, focus, no-persistence and source/AI/pending semantics. Localize card boundaries, counts, batch controls, pending-review labels, score/result/session and completion/restart/next-batch text. No Japanese vocabulary/content changes.
- Extend the existing all-500 portable suite: 1,500 localized cards/boundaries, 51 Help titles, 60 batch-control states, 1,500 first-pass result labels and 60 completion states, retaining 6,000 localized option grades and existing retries/focus/restart/wrap. Replace three brittle fixed-copy source assertions with mounted-control behavior coverage. Native first-50 Source005 equality remains mandatory; the partial local workspace lacks that module and cannot claim that test passed.
- Required real-Chrome test reproduces the old heading-language failure at 25ae656d334abfe169ccd1bf8b39f61d40e6ac58, retains original parser/Help-focus baseline failures, and adds 60 control / 2,340 localized feedback / 60 completion checks. Help returns compare all numeric score values across display-language changes. Existing full traversal remains 1,500 first-pass/120 retries/720 rerenders/2,340 containment/1,620 clears/60 sessions; new checks overlap it. Native Chrome/full-source CI is required before verification claims. See docs/development/v170-practice-language-controls.md.
- New scope zero linguistic/full-entry/scoped GPT-6 AI assessments, source lookups, vocabulary proposals, editorial decisions, source/current vocabulary changes or risk closures. Preserve 500 original AI reports (80/6/221/193), six combined-candidate reports/66 judgments, one unselected alternative/11 judgments, 47 unapplied provisional proposal-bearing entries, one Master-only gloss proposal and all five priority DEFER recommendations. Master 1,500/provisional 500/20 batches/editorial PENDING 500/risks 63 entries and 64 assignments/package 1.60.0. Full final-commit push/PR source/browser/editorial/remediation/export/bundle/artifact checks required. No merge/tag/release/version change/promotion.


## v1.70 — scoped 事由 absence-context supplement (prepared 2026-10-27; publication resumed 2026-10-28)

Read remote AGENTS, memory, latest log, current handoff and governance; inspected unchanged HEAD 609b79e8adcf79dd15f3ef3ada0619a9f23838cf, successful full push/PR CI 40537753442 / 40537761676 and no active branch CI. Preserve divergent local files and work in /workspace/v170-jiyuu-context-review. GitHub tree/blob writes were interrupted without verified publication; CLI fallback reports an invalid GH_TOKEN. Do not infer a commit, source update or native CI success from those calls. Prepared files/patch are pending publication, not a verified repository milestone. Re-read HEAD and use expected-head protection when publishing; own final-commit full CI is required.

Recovery on 2026-10-28: after the owner reconnected GitHub, connector blob creation returned the expected `bd7495a14a6467ce4191cc3051ef28bd6dc506df`. CLI authentication remains invalid; connector publication is the available route. All 42 portable AI regression files passed against the prepared overlay, with no product assertion changes. Native source integration remained unavailable in the partial workspace: two missing frozen Source005 modules total 41,029,130 bytes and connector reads failed. A separate local keyboard-browser attempt failed at Chromium startup with an OS permission error, and its later attempt was interrupted without a result; no keyboard/browser success is inferred. Keep those diagnostics distinct from the final-commit remote CI required for this supplement. Recheck HEAD and CI before protected publication; no other active branch run was observed.

One new scoped GPT-6 AI recommendation for D396 / Source005:1314510, MEDIUM/DEFER: two primary university documents/two contexts support explaining absence grounds with 事由 and the English phrase pairing 欠席の事由 / Reason for Absence. One landing page is navigation only; an older indexed PDF's extracted-text/HTTP404 screenshot discrepancy is a diagnostic, not lexical evidence. The separately linked current one-page PDF was visually inspected. See [bounded evidence and limitations](../reviews/v170-jiyuu-absence-contexts-2026-10-27.md). Exact project sentence, full kana and complete English/Traditional Chinese certification, original Source005 restrictions, curriculum/Master/slot decisions remain pending. No new Chinese evidence or publication date inferred from an upload path.

The separate module preserves the original batch-20 plan, citations/dates, source/current snapshot, empty proposal and prior curriculum evidence. Packet/docket counts and canonical offline bundle checks preserve one bounded report and source/current/prior-evidence links. Portable report, packet/docket fixture and paired-export tamper tests pass; full final-commit native push/PR CI remains required. Original 500 full-entry AI reports, six combined-candidate reports/66 judgments, one unselected alternative/11 judgments, 47 unapplied provisional proposal-bearing entries and one Master-only gloss proposal remain unchanged. All five cases remain DEFER and 500 editorial decisions PENDING. Master 1,500/provisional 500/20 batches/package 1.60.0. Zero new full-entry assessments, proposals, source/current changes, risk closures, editorial decisions, human-review fabrication, merge/tag/release/version change/promotion.


## v1.70 — verified scoped 事由 implementation and current handoff (2026-10-28)

- Published the recovered 13-file supplement as c08c2f4c827457976741c8cb7dbd90748b9e2c4e with expected-head protection from 609b79e. Both complete push/PR CI runs 40629776520 / 40629779689 passed every step, including native Source005 integration, required real Chrome, editorial/remediation gates, exports, bundle validation and artifact upload. Artifacts 12790444840 / 12790684562 both contain 1,019,820 bytes; all six exported file hashes match across runs. Native scoped-report canonical SHA-256 matches 2fc7e7e718cd07da0c75a9e35d544c1efa041aec471396f3c61cd1d16e680f6a. Original priority-orthography export remains byte-identical to 609b79e.
- Newly committed scope is one previously prepared GPT-6 AI recommendation / two primary documents / two contexts; zero new full-entry assessments, distinct-entry coverage, content proposals or editorial decisions. All five priority cases remain DEFER; original Source005 evidence, original full-entry plans/citations/dates, current drafts, prior curriculum evidence and pending flags remain intact.
- Reconcile current handoff, memory and draft PR description with actual completed coverage and verified CI instead of the old foundation-only description. This reconciliation authors zero linguistic assessments. Preserve original 500 full-entry reports (80/6/221/193), six combined-candidate reports/66 judgments, one unselected alternative/11 judgments, 47 unapplied provisional proposal-bearing entries, one Master-only gloss proposal and 500 editorial PENDING. Master 1,500 / provisional 500 / batches 20 / risks 63 entries and 64 assignments / package 1.60.0. Verify complete CI on the final documentation commit; no merge/tag/release/version change/promotion.


## v1.70 — required native keyboard practice regression (2026-10-28)

- Read remote AGENTS, memory, latest log, handoff and AI governance; inspected unchanged HEAD 769aa0ab86088073bc98e18a1800146753127715 and successful full push/PR CI 40630828000 / 40630833791, with no active branch run. Work in /workspace/v170-native-keyboard-review, preserving divergent local files and the earlier unpublished Python runner. Re-read HEAD and use expected-head protection before publication.
- The current real-Chrome regression checks HTML parsing and click flows, not native keyboard activation. Add a separate required CI step and dependency-free Node 22/CDP test using native Tab/Enter/Space input. Require an old-source focus failure at 54c10927f9311e32e56fbb0e643cae6133b44518 (before focus implementation 055fd5916c17e72b61e0e50bf1100156e74da0df), then all 500 entries / 20 batches / three locales. Traverse contextual Help controls before Next, ignore duplicate activations, verify completion/next-batch/restart focus, count trusted keydowns and reject storage writes/draft mutations. Locale and initial focus are scripted setup; no locale-selector, arbitrary batch-selection, retry, Help-activation, layout or screen-reader coverage is inferred.
- Required successful scope: 1,500 first-pass answers / 1,500 ignored duplicate activations / 1,500 Next focus/clear checks / 60 completions / 57 next-batch activations / three restarts. Syntax check passes; actual native execution and these counts require final-commit full push/PR CI. Earlier local Chromium permission failures remain failures, not success for the old runner. No browser skip, missing-history fallback or synthetic DOM key event is accepted. See docs/development/v170-native-keyboard-regression.md.
- Persist the owner’s explicit stop/resume reporting preference: state whenever execution stops, saved verification and exact resume action, without inventing unattended execution. New linguistic/full-entry/scoped AI assessments, proposals and editorial decisions: zero. Original 500 full-entry reports and overlapping scoped/candidate reports remain unchanged; all five priority cases DEFER, editorial PENDING 500, risks 63 entries / 64 assignments, Master 1,500 approved / 500 provisional / 20 batches / published version 1.60.0. No source/content changes, approvals, merge, tag, release or promotion.


## v1.70 — native keyboard implementation verified (2026-10-28)

Commit 487a24213af2f2e69cd2ae4d9a55607e8dad207a passed every step of full push/PR CI 40633737032 / 40633742049, including the new mandatory native-keyboard gate, native Source005 integration, existing parser/Help/localization regressions, editorial/remediation gates, exports, bundle verification and artifact upload. Both keyboard summaries match: three locales × 20 batches; 1,500 first-pass answers, 1,500 ignored duplicate activations, 1,500 Next prompt-focus/feedback-clear checks, 60 completions, 57 native next-batch activations, three native restarts and 12,228 trusted keydowns; zero untrusted keydowns/storage writes/draft mutations. Baseline 54c1092 reproduces missing prompt focus. Artifacts 12792828409 / 12792547925 both contain 1,019,821 bytes; all six exported hashes match, and the five review payloads remain byte-identical to 769aa0a. Reconcile the handoff and verification note with these actual results. This verification/documentation work adds zero linguistic/full-entry/scoped AI assessments, proposals, editorial decisions or risk closures; all five cases remain DEFER and 500 editorial PENDING. The separate earlier local Python runner remains unsuccessful. Require full CI on the final documentation commit; no merge/tag/release/version change/promotion.


## v1.70 — exact original bilingual-correction candidate full-entry AI cohort (2026-10-28)

- Read AGENTS, remote memory/latest log/governance and inspected unchanged HEAD 21961b41cbf8ab9910a6e65554b1c6c865d10928 with full push/PR CI 40634580628 / 40634585106 successful and no active branch run. Work in /workspace/v170-bilingual-candidate-review, preserving divergent files and old source/keyboard diagnostics. Re-read HEAD and use expected-head protection before publishing.
- Downloaded prior native-CI artifact 12792943727 from run 40634580628. Verified ZIP SHA-256 3a246f774398634066e051ede0a653740cdcf55f80825f58db4547abb3c441a7, packet SHA-256 5407672dc05711859cab770512d77468c577ee4c140c8b03f7f26fc24b0aa9f7 and the matching-commit five-file bundle. This supplies exact project snapshots, not new dictionary or linguistic certification.
- Authored six new full-entry GPT-6 AI assessments / 66 dimension judgments of unchanged original bilingual-correction proposal versions: 簡潔, 何かと, お袋, 萎れる, 愛用, 擽ったい. All MEDIUM/DEFER; zero scoped-only assessment increment, original-corpus increment or new content proposal. Residual AI findings include adverbial gloss scope, nonexclusive speaker-register tendency, Taiwan learner register for 萎蔫, happiness versus favored use in 愛用 and trait versus felt sensation in 擽ったい. No new lookup or exact replacement wording is authored; all prior citations/dates and original current/source/proposal versions remain.
- Add a separate strict source/current/original-proposal/recheck fingerprinted module and authored data. Packet/lineage summaries distinguish six original proposal full-entry reassessments from the six existing later updated versions; all 12/132 judgments overlap the original 500. The unselected 笠 alternative/11 judgments remains separate. Priority scope is six/66 across the full corpus and zero in the five-case subset. Offline verification binds each of the six exact report digests and relationships, rejecting forged dimensions, dates, certification, counts or flags even with rehashed files/manifests. Legacy editorial/risk APIs must reject these AI reports.
- Seven relevant local regression files pass, including the new module, packet/docket, lineage, bundle tampering, prior updated candidates/alternative and browser original-AI projection. Verified-artifact recompilation preserves every previous packet field after removing only the new cohort/lineage annotations. Native integration/syntax checks are implemented, but final-commit live Source005 and required Chrome/keyboard/full CI remain pending. Do not substitute the local snapshot-based compiler check for native CI.
- Original full-entry reports remain 500/500 (80/6/221/193), proposal-bearing union 47 unapplied plus one separate Master gloss proposal, five priority DEFER, editorial PENDING 500, risks 63 entries/64 assignments, Master 1,500 approved / provisional 500 / batches 20 / package 1.60.0. Zero source/current mutation, proposal application, risk closure, human-review fabrication, editorial decision, merge/tag/release/version change/promotion.


## v1.70 — six original correction-candidate AI reports verified in native CI (2026-10-28)

Implementation b5c1f72b0bdfaf004d9222c464dc5c93b0eb99c1 passed every step of full push/PR CI 40638375508 / 40638381995. Native Source005/current/proposed bindings and legacy editorial/risk rejection passed for all six newly authored full-entry candidate-version reports / 66 judgments. Each native report matches its authored canonical digest; push/PR reports match exactly. All six exported file hashes match between runs, and the five review payload hashes match the locally compiled snapshot-based result. Original priority-orthography bytes are unchanged. Artifacts 12793954459 / 12794607168 are nonexpired and each 1,051,151 bytes, tied to that exact commit. All 43 portable AI regressions, full native integration, required parser/Help/localization and native keyboard, editorial/remediation and offline bundle checks passed.

The cohort remains six MEDIUM/DEFER GPT-6 AI recommendations about exact unapplied original bilingual-correction versions, separate from six updated-candidate reports/66 judgments and one alternative/11. Original 500/500 primary reports (80/6/221/193), proposal union 47 plus one Master gloss proposal, five priority deferrals, 500 editorial PENDING, 63 risk entries/64 assignments, Master 1,500 approved / 500 provisional / 20 batches / published 1.60.0 remain unchanged. No fresh lookup, new corpus coverage, content proposal, current/source mutation, risk closure, editorial decision or promotion is inferred. Reconcile memory, current handoff and the review note with these verified results; this documentation step authors zero further assessments and requires its own final-commit full CI.


## v1.70 — canonical guards for retained candidate reports (2026-10-28)

Read AGENTS, memory, latest log, handoff and governance; inspected unchanged remote HEAD 3dc54c70185362652ea1138e8366aa676f7f3b50 and successful full push/PR CI 40639781298 / 40639787045, with no active branch CI. Preserve divergent local files and work in /workspace/v170-retained-candidate-canonical-review. Re-read remote HEAD before publication and use expected-head protection. A bounded 具 search supplied no newly inspected original sense-licensing evidence; no new linguistic report or source reconstruction was authored.

Reproduced two offline integrity gaps: after rehashing, the prior verifier accepted a synthetic false translation-certification flag on retained D155 and an invented human-certification claim in D173's alternative rationale. Add stable-JSON canonical digests for all six retained updated-candidate reports and the one alternative, alongside six existing bilingual-report digests. Expose 13 canonically guarded candidate-version reports in the manifest. Native fixture content matches packet SHA-256 cb849d6e611b03e054ba6aef2e0f718926d0ea01d2010f14c18176421847e0a0 from verified baseline CI; it authors no new linguistic assessment. Only synthetic row ordinal/batch placement is adjusted in the unit layout.

Portable bundle regression passes with altered certification, attestation, source licensing, confidence and dimension text, fresh-manifest rejection and paired packet/docket rewrites. Both saved forged bundles are rejected by the patch; five unchanged native export payloads pass. Full final-commit native source, Chrome/parser/Help/localization, trusted keyboard, editorial/remediation, export/bundle and artifact push/PR CI remains required. See docs/development/v170-retained-candidate-canonical-controls.md for trust limits: recorded-content identity is not linguistic certification or independent Git authentication.

Scope increment: zero full-entry/scoped GPT-6 AI assessments, evidence certifications, new proposals, original-corpus coverage, editorial decisions, source/current vocabulary mutations or risk closures. Preserve 500 original full-entry reports (80/6/221/193), 12 combined-candidate reports/132 judgments plus one unselected alternative/11 judgments, 47 unapplied provisional proposal-bearing entries, one Master-only gloss proposal, all five priority DEFER and 500 editorial PENDING. Master 1,500 approved / provisional 500 / 20 batches / 63 risk entries and 64 assignments / published 1.60.0 remain unchanged. No merge/tag/release/version change/promotion.


## v1.70 — retained-report integrity implementation verified (2026-10-28)

Protected publication from 3dc54c7 created implementation 62727f903bdfdec7f27892585e4a194097b301fa. Every step of full push/PR CI 40642648096 / 40642657480 passed: complete suite and native Source005 integration, required real-browser parser/Help/localization, trusted keyboard, 500-entry editorial coverage, linguistic remediation, all exports, canonical bundle validation and artifact upload. Both run manifests expose canonicalCandidateVersionReports 13. All six exported file hashes match; the five review payloads remain byte-identical to verified 3dc54c7. Nonexpired artifacts 12796781115 / 12796566284 each contain 1,051,165 bytes and are tied to the exact implementation commit. Trusted keyboard retains 1,500 answers/duplicate guards/focus checks, 60 sessions, 12,228 trusted keydowns and zero storage writes.

Reconcile memory, current handoff and controls note with verified results; this documentation follow-up authors zero new linguistic assessments, proposals or decisions and requires full CI on its own final commit. Original 500 full-entry GPT-6 AI reports (80/6/221/193), six updated-candidate reports/66 judgments, six original bilingual-candidate reports/66 judgments and one unselected alternative/11 judgments remain separate overlapping scopes. All five priority cases remain DEFER, 500 editorial decisions PENDING, 47 provisional proposal-bearing entries plus one Master-only gloss proposal unapplied, 63 risk entries/64 assignments unresolved. Master 1,500 approved / provisional 500 / 20 batches / published 1.60.0 remain unchanged. No source/current vocabulary mutation, risk closure, promotion, merge, tag, release or version change.


## v1.70 — scoped 児 contextual register and notation evidence (2026-10-28)

Read AGENTS, memory, latest log, current handoff and AI governance; inspected unchanged remote HEAD 08eeefd4d799dc782a09f9c5802b7cfde63c6d1b with successful full push/PR CI 40643753630 / 40643758808 and no active branch run. Continue in /workspace/v170-ko-register-review using exact remote files; preserve divergent workspace content. Re-read remote HEAD before publication and use expected-head protection. A bounded 具 search and inspected imidas 具/ぐ page supplied no original 具/つま sense license; no new 具 assessment or licensing claim is authored.

One new scoped GPT-6 AI recommendation, MEDIUM/DEFER: three assessed resources, two newly inspected documents and one dictionary reinspection. NINJAL learner-dictionary Indonesian spelling/usage notes are explicitly AI interpretation; printed examples use 子. A NIER 2011 survey reproduces two unnamed dictionaries, separating unmodified noun register from attributively modified phrases. Visually inspect PDF page 8 to avoid extraction-order errors and preserve the sense-specific scope of its final rare-suffix note. Reinspect 漢字ペディア word entry without rewriting the old citation date. No underlying print edition, present-day frequency, exact candidate sentence/kana/translations or original Source005 restrictions are certified. See docs/reviews/v170-ko-contextual-register-2026-10-28.md.

Add immutable source/current/original-proposal/prior-historical-report bindings, read-only packet/docket scope and Markdown visibility, canonical offline report checks, paired-export/rehashed-manifest tamper regressions, native integration and legacy editorial/risk rejection. Package adds one portable regression, yielding 44 portable AI commands plus one native AI integration command. Relevant local regressions pass; snapshot-based compiler equality preserves all old packet fields when only the new report/count are removed. This local result is not live Source005 verification. Full final-commit push/PR source/browser/keyboard/editorial/remediation/export/bundle/artifact CI remains required.

New scope one scoped AI recommendation / zero full-entry assessments, distinct-entry coverage, corpus occurrences, content proposals, editorial decisions, source/current vocabulary mutations or risk closures. Preserve original 500 reports (80/6/221/193), 12 combined-candidate reports/132 judgments plus one alternative/11 judgments, 47 unapplied provisional proposal-bearing entries and one Master-only gloss proposal. All five priority DEFER and 500 editorial PENDING remain; Master 1,500 approved / provisional 500 / 20 batches / risks 63 entries and 64 assignments / published 1.60.0. No merge/tag/release/version change/promotion.


## v1.70 — scoped 児 register evidence verified in native CI (2026-10-28)

Expected-head publication from 08eeefd created implementation 8bd0d538e4bfa66fb9ec259bacabbbade6ff1d24. Every step of full push/PR CI 40647426855 / 40647431879 passed: all 44 portable AI regressions, native Source005/full-entry/previous-report bindings and legacy rejection, complete suite, required real-browser parser/Help/localization and trusted keyboard, editorial/remediation gates, exports, canonical bundle checks and artifacts. Both native reports match the authored report and canonical SHA-256 0b917a41d91297c0f415759a8ac81a096937ad2bd2b40844520ed58b075273af. All six export hashes match across runs; five payload hashes match the snapshot compiler that preserves every prior packet field after removing only the new report/count. Priority-orthography bytes are unchanged. Nonexpired artifacts 12798810713 / 12797839726 each contain 1,071,851 bytes and are bound to the exact implementation commit.

Verified new scope is one scoped GPT-6 AI recommendation / three resources (two newly inspected documents plus one dictionary reinspection), MEDIUM/DEFER. Zero new full-entry reports, distinct-entry coverage, corpus occurrences, content proposals, editorial decisions, source/current vocabulary changes or risk closures. Preserve original 500 reports (80/6/221/193), 12 combined-candidate reports/132 judgments plus one alternative/11, all five priority deferrals, 500 editorial PENDING, 47 provisional proposal-bearing entries plus one Master gloss proposal unapplied, Master 1,500 approved / provisional 500 / 20 batches / risks 63 entries and 64 assignments / published 1.60.0. Reconcile current handoff/memory/review note; own final-commit CI is required for this documentation follow-up. No merge/tag/release/version change/promotion.

Read-only automation inspection confirms the existing hourly progress task is enabled with an hourly recurrence and Asia/Taipei timezone; detailed lookup has no recorded run/result or next-run time and delivery status unknown. Configuration is not execution or notification proof. Do not create a duplicate or run overlapping writers; existing development authorization persists.


## v1.70 — complete unchanged 児 noun-candidate AI reassessment (2026-10-28)

Read AGENTS, memory/latest log, handoff and governance; inspected unchanged HEAD 30bf98c8c0244c033a0b9223b3a2cc6fe8e842db with successful full push/PR CI 40648814971 / 40648819009 and no active branch run. Work in /workspace/v170-ko-candidate-review with exact remote files, preserving divergent workspace content. Re-read remote HEAD before publication and use expected-head protection.

Author one new full-entry candidate-version GPT-6 AI report / eleven judgments for D376's unchanged original noun proposal. Use the existing complete source/current/candidate/proposal/recheck and all three scoped noun/variant, historical and register reports; zero fresh source lookup. Local input packet SHA-256 47bf6698750ec3d6261a250cd1ea55306f54cc607d66f4af8e1e34556d646d49 matches successful native CI at 30bf98c; do not claim a new artifact download or lexical inspection. Assess full Japanese/kana/bilingual wording and register/Master/source issues explicitly as AI judgments. Chinese 異體寫法 annotation may blur spelling choice and character-form identity; this is a pending AI editorial concern, not a verified invalidity or a new wording proposal. Recommendation remains MEDIUM/DEFER.

Add a strict fingerprinted module and authored eleven-dimension plan, genuine native-row fixture, lineage annotation, separate packet/docket scope and Markdown judgments, canonical offline report guard, paired rehashed-export tamper regression, and live native/legacy-import checks. Prior thirteen report digests remain; canonical candidate-report count is now 14. Version ledger keeps 494 unchanged/six later-changed snapshots and now records seven unchanged proposals with later complete AI reports (six bilingual plus 児). The compiler authors no AI assessment. Package has 45 portable AI regression commands plus one native AI integration command.

Relevant local report/lineage/packet/docket/bundle/historical/register/bilingual/browser regressions pass. Snapshot compilation preserves all old packet evidence/content after removing only the new report/summary and restoring intentional lineage annotations/counts. Full final-commit native Source005, complete suite, required Chrome/parser/Help/localization/trusted keyboard, editorial/remediation, exports/bundle/artifacts push/PR CI remains required. See docs/reviews/v170-ko-candidate-full-entry-2026-10-28.md.

New scope one full-entry candidate-version report / eleven judgments / zero new scoped-only assessments, original-corpus or distinct-entry coverage, lookups, content proposals, editorial decisions, source/current/candidate mutation or risk closures. Combined candidate cohorts become 13 reports/143 judgments plus one separate alternative/11; original 500 reports remain 80/6/221/193. Preserve all five DEFER, 500 editorial PENDING, 47 provisional proposal-bearing entries plus one Master gloss proposal unapplied, Master 1,500 approved / 500 provisional / 20 batches / risks 63 entries and 64 assignments / published 1.60.0. No merge/tag/release/version change/promotion.


## v1.70 — complete 児 candidate AI report verified in native CI (2026-10-28)

Expected-head publication from 30bf98c created implementation 68ca609bd1c5eb7556d368ed56196f83aa8a1ea2. Every step of full push/PR CI 40651981540 / 40651988579 passed: 45 portable AI regressions, native Source005/current/candidate/scoped-evidence bindings and legacy-import rejection, complete suite, required real-browser parser/Help/localization and trusted keyboard, editorial/remediation, exports, canonical bundle checks and artifacts. Native reports match authored canonical SHA-256 2e6252fe68261bf4b67ded0f8567c5a86bc95285e7513119dcf904e829d11dd0 and agree between runs. All six export hashes match; five payload hashes match snapshot recompilation preserving prior content/evidence plus intended lineage updates. Priority-orthography bytes are unchanged. Nonexpired artifacts 12800256846 / 12799379949 each contain 1,123,384 bytes, tied to the exact implementation commit.

Verified new scope is one full-entry candidate-version GPT-6 AI report / eleven judgments, MEDIUM/DEFER; zero new scoped-only assessments, source lookups, content proposals, distinct-entry or original-corpus coverage. Candidate cohorts total 13 combined reports/143 judgments plus one separate unselected alternative/11. Seven unchanged originals now have later full-entry reports (six bilingual plus 児), alongside six later-updated versions; 14 candidate-version report digests are guarded and previous thirteen remain unchanged. Reconcile current memory/handoff/review note; own final-commit full CI is required for this documentation follow-up.

Preserve original 500 AI reports (80/6/221/193), all five priority DEFER, 500 editorial PENDING, 47 provisional proposal-bearing entries plus one Master gloss proposal unapplied, Master 1,500 approved / provisional 500 / 20 batches / risks 63 entries and 64 assignments / published 1.60.0. No source/current/candidate content mutation, risk closure, human-review fabrication, editorial ACCEPT, merge/tag/release/version change/promotion.


## v1.70 — native batch-picker and incorrect-retry verification extension (2026-10-28)

Read AGENTS, memory/latest log, current handoff and AI governance; inspected unchanged remote HEAD 9ae4d4c1af441bc37b1da53db5938cf22810865b with full push/PR CI 40653013812 / 40653019407 successful and no active branch run. Work in /workspace/v170-picker-retry-review using exact remote files; preserve divergent local files. Re-read remote HEAD and use expected-head protection before publishing. Bounded 具 searches and reinspection of selected Kotobank 妻 dictionary material supplied no new original spelling–reading–sense license; no new linguistic recommendation, citation-date rewrite or source reconstruction is authored.

The required native-keyboard regression covered all 20 batches through sequential advance but explicitly excluded arbitrary picker selection and incorrect retries. Extend the existing mandatory test, with no production UI/data change: native Shift+Tab and Home/End/arrows select all twenty ranges in end/start order in three locales (60 choices). Assert exact options and batch value, focused picker after rerender, actual question/answer options, zero score/feedback reset, disabled unanswered Next, native answer/duplicate rejection and Next prompt focus/clear. Add one full wrong-answer/retry session per locale: three wrong first answers, 72 correct remaining first-pass answers, three correct queued retries, 78 attempts/duplicate guards/Next checks, three completions and three restarts. Record separate trusted-keydown, untrusted-keydown, storage and data-preservation proofs; retain original 1,500-answer/60-session native traversal and old-source focus reproduction. No locale-selector, all-500 native retry, full-app navigation, Help activation, screen-reader or layout claim.

Node syntax passes; the portable mounted 500-entry/20-batch/three-locale control regression passes against exact remote UI/assets. Portable events and previous native summaries do not verify this new native scope. Full final-commit native Chrome, source/complete suite, parser/Help/localization, editorial/remediation, exports/bundle/artifact push/PR CI remains required. The partial local workspace and earlier Python Chrome failure are not retroactively declared successful.

New scope zero linguistic/full-entry/scoped GPT-6 AI assessments, new proposals, editorial decisions, source/current/candidate vocabulary changes, source certifications or risk closures. Preserve original 500 reports (80/6/221/193), 13 combined candidates/143 judgments plus one alternative/11 and all earlier scoped evidence. Five priority DEFER, 500 editorial PENDING, 47 provisional proposal-bearing entries plus one Master-only gloss proposal unapplied, Master 1,500 approved / provisional 500 / 20 batches / risks 63 entries and 64 assignments / published 1.60.0 remain unchanged. No merge/tag/release/version change/promotion.


## v1.70 — native picker and incorrect retries verified in full CI (2026-10-28)

Expected-head publication from 9ae4d4c created implementation 11bd8574cdb9d90eb7675a4ad945a0cbfa32e919. Every step of full push/PR CI 40656804004 / 40656810115 passed: complete suite/native source, parser/Help/localization, expanded required keyboard test, editorial/remediation, exports, canonical bundle checks and artifacts. Both native summaries match: 60 checked picker targets across all 20 batches/three locales with 867 trusted keydowns; three complete batch-1 wrong-answer/retry sessions, 78 attempts with 630 trusted keydowns. Each includes duplicate rejection, Next focus/clear and data preservation; zero untrusted keydowns/storage writes. The original separate 1,500-answer/60-session traversal and 12,228 trusted keydowns remain unchanged, with old-source focus failure reproduced. Intermediate arrow changes are not additional counted picker targets; do not claim native retries for all entries or native locale-selector/Help/full-app/screen-reader coverage.

All six export hashes match between runs. Five linguistic payloads remain byte-identical to 9ae4d4c. Nonexpired artifacts 12802133927 / 12802736099 each contain 1,123,384 bytes and are tied to the exact implementation commit. Production UI/vocabulary/source, all AI reports, proposals/dates and pending flags remain unchanged. Reconcile current handoff, memory and keyboard guide with these verified results; own final-commit full CI remains required for this documentation follow-up.

New linguistic/full-entry/scoped AI assessments zero, content proposals zero, editorial decisions zero, source/current/candidate changes and risk closures zero. Preserve original 500 reports (80/6/221/193), 13 combined-candidate reports/143 judgments plus one alternative/11, five priority DEFER and 500 editorial PENDING, 47 provisional proposal-bearing entries plus one Master gloss proposal unapplied. Master 1,500 approved / provisional 500 / 20 batches / risks 63 entries and 64 assignments / published 1.60.0 remain unchanged. No merge/tag/release/version change/promotion.


## v1.70 — final handoff exposed Chrome profile cleanup race (2026-10-28)

At final handoff b115ab003db5bf8ef1dd29cec6a280bd76a68e3d, push CI 40658543484 passed, but PR run 40658550584 / job 122715501005 failed on ENOTEMPTY deleting the temporary Chrome profile after the complete native behavior summary. Subsequent editorial/remediation/export/artifact steps were skipped for that PR run. Preserve this failure history; b115ab0 is not fully verified. The earlier implementation 11bd857's two successful full CI runs remain valid, but do not verify the failed final commit.

Harden shutdown: register close observation at spawn, distinguish signalCode from null exitCode, await process/stdio closure, escalate only while running and preserve bounded failure. Profile removal uses bounded filesystem retries rather than ignoring deletion errors. Add a deterministic non-AI cleanup regression to npm test: simulate a final profile write between exit and close, signalled/already-closed processes, unresponsive SIGTERM requiring SIGKILL, and a process that never closes. Local lifecycle regression and Node syntax pass; new native/full final-commit push/PR CI is required. These harness changes do not change production UI, keyboard scenarios, vocabulary, report content, pending flags, approvals or published 1.60.0. No linguistic assessment, content proposal, editorial decision, source/current mutation, risk closure, merge/tag/release/version change/promotion.


## v1.70 — local evidence reconciliation (2026-10-29)

Inspected required governance/handoff files, clean feature/v1.70-integrated-learning at 886b94318f565ee42344ea6230e0959bd15381ee and read-only remote HEAD (branch matches; default main 4bcb5ca). No other Node/npm writer observed. Extracted retained results archive into /tmp, checked all six SHA256SUMS successfully, and independently reran matching offline bundle verification: PASS. Its full runner log records local suite/native browser/native keyboard/editorial/remediation/export/bundle/UI PASS at 886b943. Previous-session unchanged-five-payload comparison is retained evidence, not repeated here. Reconciled memory/current handoff; preserve failed b115ab0 PR cleanup history. Local PASS is not green GitHub CI. Owner reports Actions billing-blocked; no retry/push authorized.

Zero new linguistic assessments or proposals. Original 500 GPT-6 full-entry reports remain 80 accept / 6 correct / 221 defer / 193 reject; combined candidate reports 13/143 judgments plus separate alternative 1/11. All five priority deferrals and 500 editorial PENDING persist. Master 1,500 / provisional 500 / 20 batches / risks 63 entries and 64 assignments / published 1.60.0 unchanged. Source005 evidence, dates, flags and unapplied content preserved.


## v1.70 — reproducible local verification runner (2026-10-29)

Authored with actual assistant model `gpt-6-sol`. This session authored zero linguistic or editorial assessments; retained historical GPT-6 report labels identify earlier reports only. Added `scripts/v170-verify-local.js` to run the development branch's local CI-equivalent stages against a clean, fixed commit: generated Source005 browser corpus, complete suite, required native Chrome parser and keyboard checks, editorial/remediation, five exports, manifest creation/verification and browser UI. It uses an exclusive per-checkout lock, records stage status, retains logs on failure, checks that the checkout stayed unchanged and emits six SHA-256 hashes. The result explicitly distinguishes local PASS from GitHub CI. A regression exercises nonzero and missing-command failure, retained output and fail-fast behavior. No report/source/content/decision mutation or promotion.


## v1.70 — scoped 詞 candidate reassessment (2026-10-29)

Actual model `gpt-6-luna`; one scoped reassessment of the existing unapplied haiku example / eleven judgments, MEDIUM / DEFER_FOR_EVIDENCE, editorial PENDING. Directly inspected Kotobank Digital Daijisen 詞 and Japan Traditional Haiku Association haiku guidance (both inspected 2026-10-29); cited URLs and page scope are recorded in `docs/reviews/v170-kotoba-luna-candidate-reassessment-2026-10-29.md`. Dictionary evidence supports 詞/ことば and broad senses; the association shows the form in haiku-seasonal terminology. Neither source attests the proposed full sentence/translations or resolves everyday orthography, Source005 licensing, Master 言葉 overlap or curriculum. Retained prior report citations/dates/source/current text and both pending flags unchanged. This is an additional scope on an existing entry, not full-entry coverage or a new candidate proposal. Original 500 full-entry reports remain 80/6/221/193; candidate cohorts remain 13/143 plus separate alternative 1/11. All five priority cases remain DEFER; all 500 editorial decisions PENDING. No source/current edits or risk/approval/promotion changes.


## v1.70 — model identity regression and project authorization preference (2026-10-29)

Added `tests/v170-kotoba-luna-reassessment.test.js` to `npm test`. It verifies the new scoped review names actual model `gpt-6-luna`, exact selection/source, eleven-judgment scope, DEFER/PENDING status, retained risk flags, and no approval/promotion claims; it rejects GPT-6-family assessment labeling for this report. Test and complete `npm test` both pass. Added the owner preference to project memory: persist recorded requests and authorizations as project context, consult before re-asking, and continue already authorized local work; platform permission gates remain authoritative. No production vocabulary, source, editorial status, or release changes.



## v1.70 — scoped 五 candidate reassessment (2026-10-29)

Actual model `gpt-6-luna`; one scoped reassessment of the existing spoken-counting candidate / eleven judgments, MEDIUM / DEFER_FOR_EVIDENCE, editorial PENDING. Directly inspected Kotobank Digital Daijisen and Nihongo Kokugo Daijiten 五/いつ and 五つ/いつつ pages, Kyoto University lesson, and NINJAL 五つ entry; all inspections dated 2026-10-29 in `docs/reviews/v170-itsu-luna-candidate-reassessment-2026-10-29.md`. The exact short spoken-counting fragment is directly attested; the separate 五つ examples remain whole-lexeme evidence. Full AI-composed sentence, kana, translations, curriculum and Source005 restrictions remain pending. Prior citations/dates, proposal, source/current snapshots and flag unchanged. This scope adds no original/full-entry or distinct-entry coverage and no proposal/approval. Existing counts remain 500 full-entry (80/6/221/193), 13 combined candidates/143 and separate alternative 1/11. All five priority cases remain DEFER; 500 editorial decisions PENDING.


## v1.70 — complete local verification at 25e3cfa (2026-10-29)

`node scripts/v170-verify-local.js` completed with PASS at `25e3cfa4c59e31259e05505733d8607b589db12a` (Node v22.23.4, feature branch). All 15 stages passed: browser corpus generation/source equality, full npm test, required Chrome parser/Help/localization, native keyboard, editorial coverage, remediation, five review exports, bundle create/verify and browser study UI. All six output hashes are retained in `/tmp/v170-local-verification-r1scZz/SHA256SUMS`; the canonical offline bundle verifier passed. This is local verification, not GitHub CI. The run exposed an interim-summary defect (`FAIL` while tests were running); corrected in the next local change so an active run reports RUNNING. GitHub Actions remains separately billing-blocked; no Actions retry/push.

The review bundle preserves approved Master 1,500, provisional 500 / 20 batches, 500 original reports with 80/6/221/193 recommendations, 13 combined candidates/143 judgments, separate alternative 1/11, 47 proposal-bearing entries, 500 pending editorial decisions, 63 risks/64 assignments, zero new full-entry assessments and zero applied decisions/promotions. Two separate `gpt-6-luna` scoped candidate reassessments (詞 and 五; eleven judgments each) are not included in canonical bundle totals or distinct-entry coverage.


## v1.70 — verifier lifecycle fix and latest full local verification (2026-10-29)

Implementation at local commit `240e7ec76c3687aa2345b4dc6be622de0d7b8349` fixes the verification summary lifecycle so active executions are reported as `RUNNING` rather than `FAIL`; regression coverage checks the initial summary state and retained process output. Actual implementation-session model: `gpt-6-sol`. No linguistic/editorial assessment was authored. A full `node scripts/v170-verify-local.js` run passed at that exact commit (Node `v22.23.4`, all 15 stages), with its terminal summary at `/tmp/v170-local-verification-KfB8Gg/verification-summary.json`.

The documentation reconciliation commit `d5b6837e41edda1012dee044ac8a3cc6be413cca` was then verified independently by the same full local runner (Node `v22.23.4`, all 15 stages PASS, `githubCI: false`). Summary: `/tmp/v170-local-verification-yB9TpO/verification-summary.json`; six output hashes: `/tmp/v170-local-verification-yB9TpO/SHA256SUMS`. The complete suite, required Chrome parser/Help/localization, native keyboard, editorial/remediation, all five exports, offline bundle verification and browser study UI passed. This is local verification only; Actions remains billing-blocked and was not retried. At that handoff check, the worktree was clean and branch was seven local commits ahead of remote `886b94318f565ee42344ea6230e0959bd15381ee`. Original corpus/report counts, Source005 evidence and pending flags, editorial decisions, vocabulary and release version are unchanged.

The final handoff documentation commit `7c625bb2064adcd565f4743d7c5855a39e67c80f` also passed the full local runner (Node `v22.23.4`, all 15 stages, `githubCI: false`). Summary: `/tmp/v170-local-verification-E0Hh1q/verification-summary.json`; six output hashes: `/tmp/v170-local-verification-E0Hh1q/SHA256SUMS`. This establishes local verification on the exact commit, not GitHub CI. All existing assessment totals, source evidence, pending decisions and release boundaries remain unchanged.


## v1.70 — timestamped local verification lifecycle (2026-10-29)

Extended `scripts/v170-verify-local.js` so it writes the initial `RUNNING` summary as soon as the result directory exists, records `startedAt`, then records terminal `finishedAt` and `durationMs` in the final summary. An interrupted process therefore leaves a visible RUNNING summary with a start time and no fabricated finish time. The focused `node tests/v170-local-verification-runner.test.js` regression passes, checking the timestamp contract alongside existing fail-fast/log retention behavior. No assessment, corpus, Source005, decision, or vocabulary data changed. The initial implementation commit's full verification is recorded in the following entry; Actions is not invoked.

## v1.70 — timestamped verifier full run (2026-10-29)

`node scripts/v170-verify-local.js` passed at exact commit `d9e64baa6b7fe82fd4239a6c765beac47990f940` on `feature/v1.70-integrated-learning`, Node `v22.23.4`: all 15 stages passed in `635189 ms`. The terminal summary confirms `githubCI: false`, `startedAt: 2026-10-29T05:05:34.495Z`, and `finishedAt: 2026-10-29T05:16:09.683Z`. Summary and hashes are retained in `/tmp/v170-local-verification-VQiOZU/verification-summary.json` and `SHA256SUMS`. This verifies local gates, not GitHub CI. No assessment or vocabulary/source/current/editorial data changed.


## v1.70 — active-run lock diagnostics (2026-10-29)

Improved `scripts/v170-verify-local.js` lock contention handling. A second verifier now reports the existing lock's PID, checkout root and result directory when available, or clearly reports unreadable/malformed metadata. It never overwrites or removes the existing lock; callers must inspect the recorded run before any manual cleanup. The focused runner regression passes with both valid and malformed lock fixtures and asserts their bytes are preserved. Full local verification follows in the next entry; no overlapping run was started, no linguistic assessment was authored, and project data/release status did not change.

## v1.70 — lock-diagnostics commit full local verification (2026-10-29)

`node scripts/v170-verify-local.js` passed at exact commit `87b0ae412d8afe03ea329d55c0a897633511adc8` on `feature/v1.70-integrated-learning`, Node `v22.23.4`: all 15 stages passed in `614602 ms`. The terminal summary confirms `githubCI: false`, `startedAt: 2026-10-29T06:20:16.576Z`, and `finishedAt: 2026-10-29T06:30:31.181Z`. Summary and hashes are retained in `/tmp/v170-local-verification-mExgrI/verification-summary.json` and `SHA256SUMS`. This verifies local gates, not GitHub CI. No assessment or vocabulary/source/current/editorial data changed.


## v1.70 — actual model identity rule clarified (2026-10-29)

Recorded the owner's instruction in AI governance and persistent project memory: new assessments must identify the actual serving model, and may be labeled GPT-6 only when GPT-6 performed that assessment. Historical `reviewerId: GPT-6` remains unchanged as legacy designation metadata, while original headers already mark exact model `NOT_EXPOSED`; new summaries must not represent that legacy field as model provenance. Updated the scoped-review regression to assert the governance rule and verify the 詞/五 reports each identify actual model `gpt-6-luna`, remain MEDIUM/DEFER and PENDING, and do not call themselves GPT-6 assessments. Focused `node tests/v170-kotoba-luna-reassessment.test.js` passed. No historical reports, Source005 data, citations, dates, flags, vocabulary, or editorial decisions were rewritten. Full local verification is pending on this documentation/test commit; no Actions run.

The same regression now scans all AI assessment Markdown reports dated on or after the policy effective date. Each must record an actual model or `NOT_EXPOSED`, and reports performed by another model cannot use a GPT-6 assessment/recommendation label. This makes the owner's rule apply to future report dates rather than only the current two files.

Attempted to relabel the generated original 500-entry `modelProvenance.family` as `NOT_EXPOSED` while retaining the legacy reviewer designation. The full local verifier on `991d17c` stopped at `npm test`: archived proposal-recheck and 児 variant snapshots bind the historical provenance object exactly. The attempted rewrite and compatibility adapter were removed; archived records remain intact. Clarified governance instead: historical `reviewerId` and `modelProvenance.family` labels are designation metadata, while exact serving-model identity remains `NOT_EXPOSED`; new reports may not inherit that label. No Source005 evidence, dates, flags, draft fields, recommendations or decisions were changed by the attempt. The snapshot-preserving rollback was subsequently verified by the complete `npm test` suite and the 15-stage full local verifier at `0080eb3` (result recorded immediately below).

After restoring the archive-bound model provenance, the complete `npm test` suite passed. `node scripts/v170-verify-local.js` then passed at exact commit `0080eb3bbb503767656f8b47ced69af5d47c63b5` on `feature/v1.70-integrated-learning`, Node `v22.23.4`: all 15 stages passed in `655085 ms`. Terminal summary records `githubCI: false`, `startedAt: 2026-10-29T09:19:50.017Z`, and `finishedAt: 2026-10-29T09:30:45.104Z`. Results and hashes are in `/tmp/v170-local-verification-WxG41q/verification-summary.json` and `SHA256SUMS`. No GitHub service or remote was used. This confirms the tested local state while preserving exact historical assessment/snapshot bytes.

`node scripts/v170-verify-local.js` passed at exact commit `d9a7e849aca6db0b50b673123ada1f4f861fa62d` on `feature/v1.70-integrated-learning`, Node `v22.23.4`: all 15 stages passed in `606752 ms`. The terminal summary confirms `githubCI: false`, `startedAt: 2026-10-29T07:40:37.937Z`, and `finishedAt: 2026-10-29T07:50:44.694Z`. Summary and hashes are retained in `/tmp/v170-local-verification-CTdrgC/verification-summary.json` and `SHA256SUMS`. This continuation used only local files and Git; no GitHub service or remote refs were queried. No assessment or vocabulary/source/current/editorial data changed.

`node scripts/v170-verify-local.js` passed at exact commit `e7524b8a8c8482c1c4074832bdbb4a26386f84e1` on `feature/v1.70-integrated-learning`, Node `v22.23.4`: all 15 stages passed in `615271 ms`. The terminal summary confirms `githubCI: false`, `startedAt: 2026-10-29T07:21:01.752Z`, and `finishedAt: 2026-10-29T07:31:17.037Z`. Summary and hashes are retained in `/tmp/v170-local-verification-JWzAlb/verification-summary.json` and `SHA256SUMS`. This verifies local gates, not GitHub CI. No new assessment or vocabulary/source/current/editorial data changed.

## v1.70 — 具 reading/sense scope follow-up (2026-10-30)

Added one separate scoped AI recommendation / eleven judgments for `V170S005D000347` / Source005:1294330. Actual model family: GPT-6, as exposed by the active runtime; exact serving-model variant was not exposed. Fresh inspection of the Kotobank 具 entry and Better Home cooking glossary found that 具 is listed as an alternate/ateji spelling for culinary つま in the latter, while the Kotobank 具 entry's spouse and culinary senses are under reading ぐ. Neither establishes the selected Source005 具／つま spouse licensing. Recommendation remains MEDIUM/DEFER, editorial PENDING. No full-entry, candidate-version or distinct-entry coverage; no proposal, source/current change, risk closure or promotion. Clarified governance to distinguish a runtime-exposed GPT-6 family from an unavailable exact variant, and extended the provenance regression to check report scope/evidence boundaries. Focused regression passed before and after the wording clarification. The complete `npm test` suite passed after the report/test addition and before the final governance wording clarification; the focused regression passed again after that clarification. `git diff --check` passed. The full 15-stage runner was not repeated because this increment only changes review documentation, governance wording and its report test; latest full runner PASS remains at 0080eb3. No GitHub service or remote was used.

## v1.70 — 具 scope integrated into the canonical local review bundle (2026-10-30)

Integrated the existing eleven-judgment 具／つま usage-scope report into the 具 record in the AI editorial packet and its offline export/bundle verifier. Separate counters report one usage-scope report / eleven judgments and its Source005 selection; these do not add to original full-entry, candidate-version, or distinct-entry totals. The packet exposes the report's actual model family (GPT-6), exact variant (NOT_EXPOSED), citations, and evidence limits. Regression coverage binds the report to Source005, validates packet/export counts, and rejects report or packet tampering and scope inflation in the offline bundle. Focused packet, native integration, and bundle tests passed. Complete `npm test` passed (exit 0). `node scripts/v170-verify-local.js` passed at exact commit `49667f507b2f9d45205244d91d041aaa9b25385a`, Node `v22.23.4`, with all 15 stages passing in `688950 ms` (`githubCI: false`). Summary and six output hashes are in `/tmp/v170-local-verification-IXt4x4/verification-summary.json` and `SHA256SUMS`; start `2026-10-30T08:03:37.966Z`, finish `2026-10-30T08:15:06.916Z`. This is local verification, not GitHub CI; no GitHub service or remote was used. No Source005/current/candidate content, citation date, pending flag, proposal, risk status, editorial decision, or promotion changed. Original 500 full-entry reports remain 80/6/221/193; candidate totals remain 13 reports/143 judgments plus alternative 1/11; Master 1,500, provisional 500/20 batches, and all 500 editorial decisions PENDING remain unchanged; published version remains 1.60.0.

## v1.70 — local-only handoff baseline reconciliation (2026-10-30)

Updated the opening of `docs/development/v170-current-handoff.md` to distinguish the current local implementation commit `49667f507b2f9d45205244d91d041aaa9b25385a` (15-stage local PASS) from the current documentation HEAD `f4c4839e2fdca5c5eea316f6f04f40bf53112805`, and to relabel the earlier 11bd857 CI runs as historical. Replaced remote-CI/re-read-remote continuation instructions with the owner's local-only workflow and explicit Phase 4 next step. No source, assessment, proposal, flag or editorial-decision data changed; no remote service was queried. Documentation diff verification follows.

## v1.70 — 具 source-sense payload availability guard (2026-10-30)

Extended the existing 具 usage-scope report with a source-payload availability diagnostic. Direct local inspection of `N4-SRC-005-SNAPSHOT` confirms the captured 2026-10-01 `jmdict-eng-common 3.6.2` rows for 妻／つま and 具／つま include form/common/POS/misc metadata but no sense bodies or form-/sense-restriction fields. Inspected the official EDRDG JMdict DTD 1.07 on 2026-10-30; it defines `re_restr`, `stagk` and `stagr`, but the format specification cannot reconstruct the absent frozen entry payload. The module now guards the exact source-row shape, packet Markdown names the limitation, and the offline bundle pins the updated canonical report digest. This is an evidence-availability diagnostic, not a new linguistic recommendation: the existing scope remains one report / eleven judgments, GPT-6 family / exact variant NOT_EXPOSED, MEDIUM/DEFER, editorial PENDING. Focused report, packet and bundle tests and the complete `npm test` suite passed. The 15-stage local verifier passed at exact code commit `0c5f304c9b5574258acae88e963fb6a8734d957e`, Node `v22.23.4`, duration `763984 ms`, `githubCI: false`; retained result directory `/tmp/v170-local-verification-vvuNRx/` has six output hashes in `SHA256SUMS`. This is local verification, not GitHub CI. No source/candidate/current content, dates of prior citations, flags, proposals, risks, editorial decisions or promotions changed.

## v1.70 — 2026-11-01 scoped reports bound into the offline review bundle (2026-11-04)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). Wired the three 2026-11-01 Claude-authored scoped reports (具 sense-restriction recovery, 詞 Master-register comparison, 児 Master-headword comparison; one report / eleven judgments each) into `scripts/v170-review-bundle.js`, closing the follow-up left open in the handoff. Each report is digest-locked, must appear on exactly its priority row, must match packet counts/selection IDs/Markdown summary, must keep Claude / `claude-opus-4-8` provenance with MEDIUM/DEFER/PENDING and zero-increment counters, and must bind to the row's source snapshot, current draft and full-entry assessment. Manifest scope adds `scopedClaudeAuthoredReports: 3`, `scopedClaudeAuthoredJudgments: 33` and one counter per report. The bundle test fixture now carries the reports and eleven new tamper cases. `node scripts/v170-verify-local.js` passed all 15 stages at exact commit `6e2c37e790b81e54f19a04b43afcaae6ec94a9ca`, Node `v24.16.0`, `570256 ms`, `githubCI: false`; results and six hashes in `/tmp/v170-local-verification-QMexSq/`. Local verification, not GitHub CI. No source, draft, assessment, proposal, risk, editorial decision or promotion changed; all ledger counts unchanged. Per owner direction (2026-11-04) the branch is now pushed to `origin` (GitHub) at the end of each task; merge/tag/release/promotion remain unauthorized.

## v1.70 — owner bulk ratification, ten priority cases, first owner decisions (2026-11-04)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). Owner decisions this session: merge only once v1.70 is complete; expand to ten priority cases; editorial decisions by owner bulk ratification. Added `web/data/v170-owner-ratification.js` (sheet export from the AI editorial packet, RFC-4180 CSV with BOM, Excel-safe `sha256:` snapshot, UTF-8 guard, validated import of owner-entered rows only, staleness check), `web/data/v170-owner-editorial-decisions.{js,json}` (append-only store, latest wins), `scripts/v170-owner-ratification.js` (`sheet` / `import` / `status`, npm `v170:ratify`), `docs/reviews/owner-sheets/README.md`, and `.gitattributes` keeping sheet bytes. Release-readiness audit defaults to recorded owner decisions. Added `web/data/v170-extended-priority-cases.js` with five new priority cases (D151, D245, D256, D261, D402) bound to live records. New tests: `tests/v170-owner-ratification.test.js`, `tests/v170-extended-priority-cases.test.js`. The owner completed sheet 004 (40 rows, all AGREE → REJECT); imported as 40 PROJECT_OWNER REJECT decisions (`78deb86`). Integration/readiness tests now assert only owner decisions leave PENDING. An earlier verifier run at `d65d2d7` passed every stage but correctly refused the final PASS because the owner edited sheet 004 mid-run. `node scripts/v170-verify-local.js` passed all 15 stages at `78deb86e1933cdc23c9306a343ca989d52b78bd8`, Node `v24.16.0`, `624601 ms`, `githubCI: false`; results in `/tmp/v170-local-verification-vOUSOk/`. No draft content, AI assessment, risk flag or Master entry changed; no ACCEPT and no promotion.

## v1.70 — owner sheet 005 and spreadsheet display-cell restoration (2026-11-04)

Actual model: Claude Opus 5.5. The owner completed sheet 005 (39 AGREE→REJECT, 1 DEFER for ＦＡＸ); imported as owner decisions, total now 80 decided / 420 pending. Excel had rewritten one display cell (full-width `１` → `1`); `importSheet` now compares every non-owner column with the regenerated export, reports `displayCorrections`, never reads display cells into decisions, and the CLI writes the canonical sheet back. Regression covers the restoration. Opened sheet 006 (next 40 AI rejects). The 15-stage verifier now runs from a fresh clone of the pushed branch so owner sheet edits cannot interrupt it; it passed all 15 stages at `1a505d73536a4fe1bd0eab45ca7fd02416b2d208`, Node `v24.16.0`, `688421 ms`, `githubCI: false`, results `/tmp/v170-local-verification-UKwVrH/`. Replacement supply check: 21,851 further distinct Source005 entries are discoverable beyond the reserve; curation, not supply, is the constraint. No draft content, AI assessment, risk flag, Master entry or promotion changed.

## v1.70 — AGREE misreading corrected; 79 owner ACCEPT (2026-11-04)

Actual model: Claude Opus 5.5. The owner clarified that `AGREE` on sheets 004–005 meant "I approve this word", while the importer had mapped it to the AI suggestion (REJECT). Added a `voids` list to the owner decision store (validated; voided entries stay in history but drop out of `latest`) and voided the 79 misread REJECT entries with the reason. The owner was asked how to re-record them, was told most are rare spellings duplicating approved Master words and would stay blocked at the collision gate, and chose ACCEPT for all 79; recorded via correction sheet 007 (owner note on every row citing the chat instruction and the voided row). The importer now refuses `AGREE`/`Y`/`YES`/`OK`/`APPROVE`; only explicit ACCEPT/REVISE/REJECT/DEFER are accepted. README and governance updated. Status: 79 ACCEPT, 1 DEFER, 420 pending; audit `editorialAccepted: 79`, `promotionEligible: 0`. Full `npm test` passed; the 15-stage verifier passed from a scratch clone at `483382f28ac63dd4f7f379e08a2fa29df47ddb39`, Node `v24.16.0`, `697955 ms`, `githubCI: false`, results `/tmp/v170-local-verification-BOIzrL/`. No draft content, AI assessment, risk flag, Master entry or promotion changed.

## v1.70 — owner sheets 003/006 and ＦＡＸ correction (2026-11-04)

Actual model: Claude Opus 5.5. The owner updated sheets 003–007 but edited `suggested_decision` (the AI hint) rather than `owner_decision`. Nothing was inferred from the AI column: the owner was asked per sheet and answered in chat — sheet 006 ACCEPT all 40; sheet 003 REVISE all 6 with "apply AI proposal"; ＦＡＸ (005#12) DEFER→ACCEPT. Sheets 003/006 were rebuilt from their exports with those owner decisions and a chat-citation note; 004/005/007 were restored (already recorded); ＦＡＸ went on correction sheet 008 via new `prepareSheet({includeDecided:true})`. The importer now refuses a row whose `suggested_decision` was edited while `owner_decision` is blank, with an explicit message. Totals: 120 ACCEPT, 6 REVISE, 374 pending; audit `editorialAccepted: 120`, `promotionEligible: 0`. Full `npm test` passed; the 15-stage verifier passed from a scratch clone at `1b3842c952c60af2e88483d045839e53cd828fb1`, Node `v24.16.0`, `757745 ms`, `githubCI: false`, results `/tmp/v170-local-verification-IBv2zX/`. The 6 REVISE proposals are not yet applied to drafts. No draft content, AI assessment, risk flag, Master entry or promotion changed.

## v1.70 — sheets 001/002/009/010 and alternate spellings (2026-11-04)

Actual model: Claude Opus 5.5. Owner sheets 001–002 (80 AI-accept rows) and 009–010 (73 remaining AI-reject rows) were filled directly with ACCEPT and imported; all 193 AI-reject and 80 AI-accept entries are now owner ACCEPT (273), plus 6 REVISE; 221 AI-defer entries pending (sheets 011–012 open). On the owner's request, owner-ACCEPTed entries that duplicate an approved Master word are attached to it as alternate spellings instead of new vocabulary: `web/data/v170-alternate-spellings-source.js` derives links (Master ID cited in the AI assessment with matching kana; ties by explicit "matches/overlapping Master" phrase, rationale order, then English-meaning overlap; shared kana alone never links), `scripts/v170-generate-alternate-spellings.js` writes `web/data/v170-alternate-spellings.js`, and `web/app.js` shows 其他寫法 / Also written on the word page and matches alternate spellings in search (checked in headless Chrome: searching 其処 finds そこ). Master Vocabulary is unchanged. Result: 190 alternate spellings on 190 approved words, 0 unresolved, 83 ACCEPTs as possible new words; release audit reports `acceptedAsAlternateSpelling`. Fixed: the import regenerated alternate spellings from a cached store (now passes the store it wrote), and status listed voided sheets as open. New test `tests/v170-alternate-spellings.test.js` (staleness, cited-ID binding, homophone guard, tie-break cases, UI panel). Full `npm test` passed; 15-stage verifier passed from a scratch clone at `389f074f213850c9b47620db95988e02721e570c`, Node `v24.16.0`, `736764 ms`, `githubCI: false`, results `/tmp/v170-local-verification-PduGrT/`; the previous code commit `dc99ca9` also passed (`/tmp/v170-local-verification-jYinzd/`). No draft content, AI assessment, risk flag, Master entry or promotion changed.

## v1.70 — alternate-spelling rule tightened; owner alt: override; same-reading column (2026-11-04)

Actual model: Claude Opus 5.5. Asked how to resolve DEFER entries, Claude found that 193 of the 221 AI-deferred entries share a reading with an approved word but are mostly different words (悪 vs 開く, 液 vs 駅). Simulating ACCEPT on all 221 showed the cited-ID rule would mislink homophones (各/格/核 → 書く, 菊 → 聞く), and a shared-English-word guard still mislinked 今秋 → 今週 and 鉱業 → 工業. The rule now auto-links only AI REJECT_CANDIDATE entries; non-duplicate entries with an explicit "matches Master" phrase are listed in `ownerChoice`; owners force a link with `owner_note` `alt: <approved headword>` (unknown target → unresolved). The existing 190 links are unchanged. Sheets gain an `approved_same_reading` column (sheets 001–011 keep `LEGACY_COLUMNS` and still import); untouched sheet 012 was regenerated with the same 40 entries. Tests cover the homophone guard, owner alt override and legacy import. Full `npm test` passed; 15-stage verifier passed from a scratch clone at `9a8e6695476ab035d84d4322965e085ff8d83546`, Node `v24.16.0`, `658381 ms`, `githubCI: false`, results `/tmp/v170-local-verification-yAgd6Y/`. The owner's in-progress sheet 011 was left uncommitted. No draft content, AI assessment, risk flag, Master entry or promotion changed.

## v1.70 — sheet 011, sheets 013–016, owner-applied REVISE overlay (2026-11-24)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). Resumed from the handoff. The owner confirmed in chat that sheet 011 (all 40 rows `owner_decision` ACCEPT) was final; the owner had also edited `suggested_decision`, which was restored to the AI value before import (the importer refuses that edit otherwise). The owner delegated alternate-spelling choices ("find the best way to combine them"): お姐さん→お姉さん, 而して→そして, 一杯→いっぱい got `alt:` owner notes citing the delegation; 安神 stayed separate (not a standard spelling of 安心); true homophones stayed separate. Result: 313 ACCEPT + 6 REVISE, 181 pending; 193 alternate spellings, 0 unresolved. Opened sheets 013–016 so all 181 pending entries are on sheets 012–016; added `docs/reviews/owner-sheets/ALT-LINK-RECOMMENDATIONS-012-016.md` (recommendations only).

The 6 owner REVISE ("apply AI proposal") decisions are now applied. Editing the draft files directly broke the hash bindings in 7 test files (full-entry, bilingual-candidate, review-bundle, etc.), so the revision is an overlay instead: `web/data/v170-owner-applied-revisions.js` derives each revision from the owner REVISE in history (voids respected; later ACCEPT keeps it), checks the ratified snapshot, and requires the AI proposal to equal the packet candidate draft; `scripts/v170-apply-owner-revisions.js` writes `web/data/v170-owner-revisions.js` (also regenerated by every sheet import). `web/v170-study-ui.js` overlays it (index.html loads it first); sheet rows for revised entries show revised text marked `APPLIED (owner REVISE)`. Correction sheet 017 asks for final owner ACCEPT of the 6. New test `tests/v170-owner-applied-revisions.test.js`. Draft files, AI assessments, risk flags, Master Vocabulary and promotion unchanged. Note: `scripts/v170-verify-local.js` runs `npm test` in the directory it is launched from, so it must be launched from a scratch clone; a run launched in the working copy failed when drafts were edited mid-run.
The 15-stage verifier passed from a scratch clone at `9ded27ce01b16ce9195e8fce4cb251c7994b321b`, Node `v24.16.0`, `654179 ms` (start `2026-11-24T03:40:09.663Z`), `githubCI: false`, results `/tmp/v170-local-verification-OkrNw3/`. Local verification, not GitHub CI.

## v1.70 — replacement candidate shortlist (2026-11-24)

Actual model: Claude Opus 5.5. 193 owner ACCEPTs are alternate spellings and add no vocabulary, so 193 slots need replacements. Root cause of the many rare-spelling entries: `v170-source005-discovery.js` keeps the first surface per Source005 entry (often a rare kanji spelling). Added `web/data/v170-replacement-candidates.js` (schema `V170-REPLACEMENT-CANDIDATES-1`): 227 Claude-picked candidates (127 N4 core, 100 N3 common) from Source005 evidence with the JMdict `spelling-common` flag, no archaic/rare/slang/field/dialect marks, no Master headword/する-stem/same-reading collision, not in the workbook or reserve, kanji already used in Master. Every pick is re-validated at load and refused (not dropped) if blocked; `slotsNeeded()` derives the slot count from alternate spellings + owner REJECTs. Owner-facing list: `docs/reviews/V170-REPLACEMENT-CANDIDATES.md`. New test `tests/v170-replacement-candidates.test.js`. Shortlist only: no draft, AI assessment, decision, Master change or promotion.

## v1.70 — N4-core replacement drafts (2026-11-24)

Actual model: Claude Opus 5.5. Added `web/data/v170-replacement-drafts-001.js` (`V170-REPLACEMENT-DRAFT-001`): provisional bilingual drafts (meaning en/zh-TW, polite example, spaced kana, en/zh-TW translations) for all 127 N4-core replacement candidates, each bound to its candidate's Source005 entry. Not wired into the 500-slot workbook, not AI-assessed, no decision, no promotion. Test `tests/v170-replacement-drafts.test.js` checks coverage, bilingual completeness, kana-only example kana, romaji, headword use in the example and governance flags. Remaining: drafts for the N3 tier once the owner confirms the shortlist; full-entry AI assessment; slot assignment into the workbook; ratification sheets.
The 15-stage verifier passed from a scratch clone at `68d3b0b630c66b002c85a384c0a28bed0da22881` (`/tmp/v170-local-verification-kI3OlS/`) and at `95eba8d` (`/tmp/v170-local-verification-3e3nfc/`), Node `v24.16.0`, `githubCI: false`.

## v1.70 — N3 replacement drafts, replacement AI assessment and replacement sheets (2026-12-01)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). Owner sheets 012–017 were still unfilled, so work proceeded on owner-independent steps. Added `web/data/v170-replacement-drafts-002.js` (`V170-REPLACEMENT-DRAFT-002`): provisional bilingual drafts for the 100 N3-common candidates, so all 227 candidates are drafted. Two draft examples were tightened before assessment (一方: both clauses polite and parallel; 年中: no longer relies on the idiom 年中無休). `tests/v170-replacement-drafts.test.js` now covers both sets and checks romaji against the kana reading (Hepburn); an ad-hoc scan also confirmed every kana run of each Japanese example appears in order in its kana line.

Added `web/data/v170-replacement-assessment-data.js`: a per-entry AI assessment of all 227 drafts by Claude Opus 5.5, recorded as `reviewerType: AI`, `model: claude-opus-5-5`, `independentOfDrafter: false`, `sourceLookupPerformed: false` (self-assessment of its own drafts; no dictionary lookup). 217 `AI_RECOMMEND_ACCEPT`, 10 `DEFER_FOR_EVIDENCE` (用いる, 自ら, 一気, 長い間, 年中, 寧ろ, 割に, 心から, 中でも, 今すぐ: written/N2 register, bound or compositional forms, or overlap). Several ACCEPTs carry MEDIUM confidence with an orthography note (usually written in kana: 不味い, 有難い, 痒い, 無くす, 格好いい, その上, その内, 今更, 恐らく, 度々). 217 ≥ 193 slots needed.

Added `web/data/v170-replacement-review.js` (separate pipeline; the 500-entry hash-bound chain is untouched): replacement IDs `V170R` + candidate rank, snapshot over draft + recommendation, sheet export (`V170-REPLACEMENT-SHEET-NNN`), import with the same safeguards as the main sheets, store `web/data/v170-owner-replacement-decisions.json` (`V170-OWNER-REPLACEMENT-DECISIONS-1`, empty), stale check and status against `slotsNeeded()`. CLI `scripts/v170-replacement-ratification.js sheet|import|status`. Exported `V170-REPLACEMENT-SHEET-001`–`006` (227 rows). New test `tests/v170-replacement-review.test.js` (added to `npm test`). No owner decision, slot assignment, Master change or promotion.

Remaining for replacements: owner fills sheets R001–R006; then slot assignment of ACCEPTed replacements into the 2,000 path and their inclusion in the release-readiness audit.
The 15-stage verifier passed from a scratch clone at `ff72f7123d1b7076084d08b6deebeb1ab768cd8c` (`/tmp/v170-local-verification-gOimk8/`), `githubCI: false`. Two earlier attempts stopped before testing: one on a detached HEAD (the runner requires the feature branch) and one on a dirty tree (a stray `node_modules` symlink in the clone). Local verification, not GitHub CI.

## v1.70 — owner sheets 012–017 and R001–R006 recorded; binding owner notes (2026-12-02)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). The owner returned sheets 012–017 and replacement sheets R001–R006 with `ACCEPT` on every row (467 rows) and 256 detailed correction notes; about 25 notes contradict a plain ACCEPT ("do not accept as currently drafted", "do not promote unchanged", replacement words). All sheets passed a dry-run import (no display corrections). Asked how to record them, the owner chose **"Record + notes binding"**: import every ACCEPT exactly as written, apply text corrections as an overlay with a review list, and block release on identity changes until the owner confirms. Windows `:Zone.Identifier` side files from the owner's download were deleted, not committed.

Result: main store 500/500 decided (500 ACCEPT; the six earlier REVISE overlays persist under the sheet 017 ACCEPTs); replacement store 227/227 ACCEPT (including the 10 AI DEFERs). `EDITORIAL_REVIEW_INCOMPLETE` cleared; new blocker `OWNER_NOTE_CHANGES_PENDING`.

Binding notes: `web/data/v170-owner-note-changes.js` gives every owner note on a current decision a disposition from `web/data/v170-owner-note-dispositions.js` (main) and `-replacements.js` (written by Claude, one entry per note, each with a summary): 196 TEXT_APPLIED, 10 NO_CHANGE, 2 AFTER_RISK_RESOLUTION (左右, 酸味: owner asked to change the gloss only after source reconciliation), 48 IDENTITY_PENDING, plus 123 PROVENANCE (chat-instruction and alt: notes from sheets 006–011, recognised by pattern). Duplicate checks the notes requested were run against Master and the workbook: 外（そと） V000416, 五つ V000521, 歳 V000388, 最後 V000806, 火曜日 V000197, 乾く V000736, 幾つ V000269 exist in Master; 一気に and 簡潔 are already workbook entries (so replacement 一気 duplicates); Master うち is only "inside", so 家（うち） keeps its slot. Text changes reach learners through a second overlay `web/data/v170-owner-note-revisions.js` (generated by `scripts/v170-apply-owner-note-changes.js`, loaded after the REVISE overlay; `web/v170-study-ui.js` applies glosses, examples, kana and translations). Only TEXT_APPLIED changes are shown; identity-pending text travels with its proposal. Draft files and AI reports are unchanged. Owner-facing list of every change (before → after) and every identity proposal: `docs/reviews/owner-sheets/OWNER-NOTE-CHANGES.md`. Identity decisions: `V170-IDENTITY-SHEET-001.csv` (48 rows), store `web/data/v170-owner-identity-decisions.json`, CLI `scripts/v170-owner-note-changes.js status|identity-sheet|identity-import|report`. New test `tests/v170-owner-note-changes.test.js` (in `npm test`); release-audit and applied-revision tests updated. A consistency scan of all 211 changed entries found one pre-existing mismatch (私見 draft: comma in Japanese, not in kana) unrelated to the note.

Remaining: owner decides identity sheet 001; Claude implements accepted identity changes (headword/reading/kana display, alternate-spelling links for 火曜/最后/才, replacement words, dropped slots) and marks them IDENTITY_CONFIRMED; slot assignment of replacements; 63 linguistic risks; controlled promotion.
The 15-stage verifier passed from a scratch clone at `3d1ed519e13e2eb03cfdeb12abd42f6a7e7a336a` (import) and at `bed8f1dac3897fe119e23b555fba998e0be62f19` (binding notes, study UI overlay), `githubCI: false`. Local verification, not GitHub CI.

## v1.70 — identity sheet 001 recorded and implemented; effective entries and slot ledger (2026-12-02)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). The owner returned `V170-IDENTITY-SHEET-001` with ACCEPT on all 48 rows and an `owner_comment` on each (choices for 幾/卿/強壮/興業/孝行/幸, extra glosses, and "verify no duplicate allocation" checks). Recorded exactly as written (`web/data/v170-owner-identity-decisions.json`), then implemented with the comments treated as binding:

- `web/data/v170-owner-identity-changes.js`: one implementation per accepted row, typed DISPLAY_KANA (18: e.g. しおれる, くすぐったい, かつ, そば, かゆい … むしろ, with kanji kept as also-written; まずい keeps 不味い for bad taste only, なくす adds 失くす), RESPELL (6: みんな, 気, にわとり, はがね, 済む, 思いつく), REPLACE_WORD (13: 手短, もたれる, 虚偽, 公（おおやけ）, 歌詞, 侯爵, 親孝行, 幸運, 入り江, 初稿, 債務, 具（ぐ）, 幼児, glosses from the owner comments) and DROP (11: 火曜, 外（と）, 干る, 幾, 卿, 強壮, 興業, 五（いつ）, 最后, 才, replacement 一気). Duplicate checks were run for every new headword and reading against Master, the workbook and replacements: none collide (hits are homophones such as 木/気, 住む/済む, 用事/幼児). Owner-scoped links: 火曜 → 火曜日 (short form) and 才 → 歳 (age counter only; 才 "talent" is a different word) are added to the alternate-spelling file as `OWNER_IDENTITY_DECISION` links (195 links now). 最后 is dropped without a learner-facing link, as the owner asked. Source identity is never edited; the original headword/reading stays visible (the study UI shows the original source reading next to the new one).
- `web/data/v170-effective-entries.js`: effective entry = ratified draft → owner REVISE overlay → note text → identity change, for the 500 workbook entries and the 227 replacements, plus the slot ledger. The ledger found three exact duplicates of approved Master words among owner-accepted entries (机 V000147, 客 V000758, 極める V001437; flagged by the 2026-10-23 AI duplicate report, not linkable as alternate spellings because the spelling is identical). They add no new word. Ledger: 294 workbook words + 206 replacement words (assigned in shortlist order) = 500 new words; 20 accepted replacements in reserve.
- Note dispositions with an implemented owner ACCEPT become IDENTITY_CONFIRMED automatically: 0 pending, so `OWNER_NOTE_CHANGES_PENDING` clears. Release audit now reports the ledger and would block on `REPLACEMENT_SLOTS_UNFILLED`.
- Browser: `web/data/v170-owner-identity-overlay.js` (generated by `scripts/v170-apply-owner-identity-changes.js`, loaded after the note overlay) sets headword, reading, romaji and text; the review notice explains dropped, replaced, normalised and kana-first entries in both languages. Dropped entries stay in the 500-entry preview for traceability, labelled as removed.
- The editorial packet takes ~10 s to prepare; `v170-effective-entries.js` caches it per process.
- Tests: new `tests/v170-effective-entries.test.js`; updated note-changes and alternate-spelling tests.

Remaining blockers: 63 linguistic risks; controlled promotion (now able to use effective entries and the ledger).
The 15-stage verifier passed from a scratch clone at `1bba3eff3b8a1efdc7ed7650727c752d5f4a2b16`, `githubCI: false`.

## v1.70 — linguistic risk closure: NOT_APPLICABLE + JMdict evidence + owner risk sheet (2026-12-02)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). Classified the 63 flagged risks against the effective entries: 39 are on entries that will not become new words (29 alternate spellings, 2 dropped, 3 exact Master duplicates, 5 source words the owner replaced); 24 are on live words. Asked how to close them, the owner chose **"AI evidence + owner sheet"** (recorded in `docs/v170-ai-linguistic-editorial-governance.md`).

Live dictionary lookups were run against JMdict through the jisho.org API (2026-12-02) for the 24 live words plus 描く (for 花鳥's example reading). Extracts with URL and retrieval date are stored in `web/data/v170-risk-jmdict-evidence.json`; for 破れる and 門 both homograph entries are kept. Findings: in every source-reading conflict JMdict lists the draft reading first, and the source reading is either a further listed reading (我 あれ, 改定 かいじょう, 鬼 き, 義兄/義姉/義弟/義母/義妹 あに…, 弓 ゆ, 境 きょう, 結う いう, 左右 そう, 酸味 すみ) or a separate word (破れる われる "to break"; 門 と "door"). `web/data/v170-risk-ai-assessment.js` records 23 VERIFIED_AS_IS and 1 CORRECTED (空ける, already corrected by the owner note) recommendations, labelled AI / claude-opus-5-5.

`web/data/v170-risk-closure.js` computes closure: NOT_APPLICABLE with reason, or owner VERIFIED/CORRECTED on a `V170-RISK-SHEET` row bound to a snapshot of the effective text, recommendation and evidence (ACCEPT refused as ambiguous). Store `web/data/v170-owner-risk-decisions.json`; CLI `scripts/v170-risk-closure.js status|sheet|import`. The release audit's `LINGUISTIC_RISKS_UNRESOLVED` now follows this closure (39 closed, 24 pending owner); legacy resolution fields are unchanged. Exported `V170-RISK-SHEET-001.csv` (24 rows). New test `tests/v170-risk-closure.test.js` (in `npm test`).

## v1.70 — controlled promotion prepared and rehearsed; conjugation fix (2026-12-02)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). The owner authorized promotion ("Authorize and go ahead"; recorded in `PROJECT_MEMORY.md`). Promotion is gated per entry and switched on only when all 500 planned words pass, so the corpus never sits half-promoted; the 24 live-risk words wait on `V170-RISK-SHEET-001`.

- `web/data/v170-promotion.js`: 500 planned words (294 workbook + 206 replacements) in plan order with deterministic IDs V001501–V002000 / S001501–S002000, Master-shaped entries (jlpt N4 as corpus level; shortlist tier kept as a tag), one Core Example and primary link each, provenance (`candidateRef`, `reviewRef` owner sheet row, `sourceRef`). Gates: owner ACCEPT, no stale decision, notes applied, risk closed, no Master duplicate, POS consistent. Today: 476 ready, 24 `LINGUISTIC_RISK_OPEN`.
- `web/data/v170-promotion-pos.js`: controlled POS from JMdict evidence with reviewed overrides (Master conventions: V1 godan, V2 ichidan, V3 する). Found and fixed: もたれる had inherited godan from the replaced 倚る — REPLACE_WORD changes now declare their own POS; 愛用 → N (Master V3 headwords include する).
- Conjugation fix (separate commit `c6409f3`): one-kanji する verbs no longer get a 〜できる potential (愛する→愛せる; 決する/接する/達する/発する/察する→〜せられる restricted; 関する/対する/反する/属する/適する potential not applicable, trilingual notes). This corrects released Master V001263/V001451/V001452/V001458.
- `web/data/v170-master-baseline.js`: the v1.70 review chain and Source005 modules (and their tests) read Master V000001–V001500, so appending promoted words cannot change review computations or stale owner decisions. Sandboxed AI tests mock the baseline too.
- `scripts/v170-promote.js`: writes `web/data/n4-batch005-v170.js` and `n4-batch005-v170-examples.js`, wires them into `master-vocabulary.js` (corpus `JE-MASTER-VOCABULARY-N4-2000`, expansion v1.70.0) and `index.html`; refuses unless all 500 are ready; `--rehearse DIR` writes to a throwaway copy.
- App: `alternateSpellings()` also reads an entry's own `alsoWritten`, so kana-first words keep their kanji spellings visible and searchable.
- Tests: `tests/helpers/current-corpus.js` (1,500 before the batch exists, 2,000 after) for live corpus/app tests; new `tests/v170-promotion.test.js`, `tests/conjugation-sino-single-suru.test.js`. Rehearsal in a throwaway clone: the whole `npm test` suite (359 files) passes at 2,000 words.
Rehearsal: the full 15-stage verifier (including Chrome and native keyboard stages) passed at 2,000 words on a local-only rehearsal commit (`f4c658a`, branch tip `322c8d5` + `scripts/v170-promote.js --rehearse`, gates bypassed for the rehearsal only; never pushed). The 15-stage verifier also passed on the real branch at `67851db03b2dcee0abb1fd30385f3ffc8e9a1e54`. Local verification, not GitHub CI.

## v1.70 — risk sheet 001 recorded; 500 words promoted into Master (2026-12-02)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). The owner returned `V170-RISK-SHEET-001` with ACCEPT on all 24 rows (ACCEPT is refused on risk sheets) and a note on each. Asked, the owner confirmed "Map to AI rec": recorded as 23 VERIFIED + 1 CORRECTED (空ける), each entry keeping `ownerWrote: ACCEPT` and the confirmation text (`--accept-confirmed`). As the notes asked, closure now also requires source linkage (the stored JMdict lookup must attest both the original source reading and the selected reading); all 24 pass. Risk snapshots bind to the text shown on the sheet, so the owner's own notes do not stale them. The 24 notes are binding: 17 text changes (glosses, 詠む example with 短歌, 次点 translations …), 6 no-change records, and one identity change, 依る → kana-first よる (owner-approved via the chat answer; recorded in the identity store with the confirmation). The earlier after-risk notes for 左右 and 酸味 are superseded by the risk-sheet notes. 事由's flag turned out to be a hand-listed priority case (homophone 自由), not a detected conflict. Result: 63/63 risks closed (39 not applicable, 24 owner-ratified).

With all 500 planned words passing every gate, `node scripts/v170-promote.js` promoted them: `web/data/n4-batch005-v170.js` (V001501–V002000) and `web/data/n4-batch005-v170-examples.js` (S001501–S002000, one primary link each), Master corpus `JE-MASTER-VOCABULARY-N4-2000`, expansion v1.70.0. The release audit now treats promotion as complete only when the live Master holds exactly the planned 500 (IDs, headwords, readings, POS); `readyForRelease` is the absence of blockers and is now true. Audit-derived test expectations follow `tests/helpers/current-corpus.js`. Merge to main, version bump, tag and release remain unauthorized.
**Version 1.70.0 (2026-12-02):** package and browser labels bumped to 1.70.0 under the owner release authorization; `tests/v170-version-identity.test.js` replaces the v1.60 identity check in `npm test`.
The 15-stage verifier passed on the promotion commit `2a3dcdf199e3692230c1519fbf0a9961a011bffa` (2,000-word Master), `githubCI: false`.

## v1.70.0 released (2026-12-02)

Owner instruction: "do all three once the full check passes". After the full local verifier passed on the promotion commit `2a3dcdf`, the version was bumped to 1.70.0 (`09c6037`). Draft PR #79 (`feature/v1.70-integrated-learning` → `main`) was updated, marked ready, and both GitHub Actions "Full regression (Node 22)" runs passed on `09c6037`. It was merged with a merge commit (preserving the owner-decision history) as `727c4b05235c33e27ef8e8d77020693ab6df41a3`, whose tree is identical to the CI-tested commit. Annotated tag `v1.70.0` was pushed and the GitHub release "Japanese Engine v1.70.0 — 2,000-word Master" was published.

## v1.80 — requirements approved; R8-002 documentation alignment (2026-12-03)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). Release docs PR #80 passed both GitHub Actions runs and was merged into `main` (`75d11b5`) with owner approval. Drafted `docs/requirements/v1.80-requirements.md` (theme: teach the 2,000 words better; F8-001 adjective conjugation, F8-002 usage guidance from 105 owner review notes, F8-003 curriculum level for 79 N3-tier words, F8-004 grammar explanations, F8-005 maintenance, R8-001..R8-004). The owner approved it with all recommendations (OD-1..OD-5) and asked to start with documentation.

R8-002: AC-R8-002-01 — `docs/roadmap.md` marks the v1.60 section historical (v1.60.0 was released after it was written) and adds v1.70 (released) and v1.80 (checklist) sections. AC-R8-002-03 — README status now states v1.70.0 released with 2,000 words and v1.80 in development; `PROJECT_MEMORY.md` gains a "Current state (read first)" block and an updated baseline header. AC-R8-002-02 — this entry. No tests read these documents; no code or data changed.

## v1.80 — F8-001 adjective conjugation (2026-12-03)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). **Correction to the requirements draft:** adjectives already had an engine (`web/adjective-engine.js`, released v0.12, reached through `morphology-engine.js`) with 10 forms by key. The draft's claim that adjectives had no forms came from testing the verb-only engine. The real gaps were no stable form IDs, no readings, no te-form/conditional, no applicability notes, a suffix-based いい rule (would turn かわいい into かわよくない on a kana path) and 同じ getting な.

- `web/adjective-forms.js`: registry AF001–AF012; AF001–AF010 are the released keys and labels unchanged, AF011 te-form and AF012 conditional added (owner decision OD-5).
- `web/adjective-engine.js`: いい-type stems by explicit headword list (いい, かっこいい, 格好いい), 同じ without な, te-form (〜くて／〜で), conditional (〜ければ／〜なら), reading surfaces from the kana headword, form IDs in `formDefinitionId` (Practice keeps keying progress by form key, so saved learner progress is unaffected), labels and applicability.
- `web/adjective-applicability.js`: conditional restricted for N5 words (OD-5); な-words usually taking の before a noun (最高, 最低, 当然, 本気, 夢中, 過多, 不足, 寝不足, 機嫌) restricted for the attributive; 同じ adverbial restricted (同じように). Notes aligned ja / zh-TW / en.
- App: adjective forms render like verb forms (label, AF ID, reading, restricted marker, note) and link Help; new Help topics HT000064 (adjective forms) and HT000065 (te-form and conditional) with `afRefs`; `getTopicsForAdjectiveForm`. Practice now accepts kana answers for adjectives.
- **Pre-existing defect found:** 23 released Master records (V001183 学習, V001264 握手 … V001463 首尾; v1.00 expansion004) are V3 with noun headwords without する, so the verb engine throws and their detail pages failed to open. Code-only fix now: the detail page catches the error and shows the word without a forms panel. The data correction (V3 → N, Master convention for する-nouns) changes released records and goes to the owner for ratification (F8-005).
- Tests: count updates for the approved change (adjective forms 10 → 12, Help topics 63 → 65), new `tests/v180-adjective-conjugation.test.js` (AC-F8-001-01..06; verb outputs pinned by hash over 622 conjugable verbs, the 23 known records listed).

## v1.80 — F8-002 usage guidance: drafts, sheets and display (2026-12-03)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). The 105 guidance-bearing owner notes from v1.70 were mapped to promoted Master words (97) or recorded as not applicable (8: dropped words and reserve replacements). From them Claude drafted 85 bilingual usage notes (`web/data/v180-usage-note-drafts.js`, labelled AI / claude-opus-5-5): CONTRAST (e.g. 応える ↔ 答える, 絞める / 締める / 絞る), REGISTER (事由, 用いる, 自ら, かつ …), PATTERN (〜に沿って, 気を遣う, prefixes 各〜/旧〜/再〜, counters 〜個/〜画/〜誌), COMPOUND (歌謡曲). Notes on 我, 改定 and 事由 merge two owner notes each; 17 guidance notes are recorded with reasons instead (replacement rationale, a translation fix, reading provenance, dropped or reserve words). Every Japanese term quoted in an English note also appears in its Chinese text.

`web/data/v180-usage-notes.js` assigns stable IDs UN000001–UN000085, resolves partner words to Master IDs (unique matches only; words outside Master stay text-only), runs the ratification sheets, import and store (`web/data/v180-owner-usage-decisions.json`), and renders `web/data/v180-usage-notes-browser.js` with only owner-ACCEPTed notes, indexed by every linked Master ID so contrast notes show on both words. CLI `scripts/v180-usage-notes.js`. The word detail page has a "用法說明 / Usage notes" panel (empty until the owner accepts notes). Exported `V180-USAGE-SHEET-001` (43) and `002` (42), following OD-3. New test `tests/v180-usage-notes.test.js` (AC-F8-002-01..05). AC-06 (Help search and return) is the next increment.
The 15-stage verifier passed on `1828676e10240d2bcc1c4e92516c4cf3be6bb38b` (F8-001 complete), `githubCI: false`.

## v1.80 — usage sheets 001/002 and correction sheet 001 recorded (2026-12-03)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). The owner returned `V180-USAGE-SHEET-001` (43), `002` (42) and `V180-CORRECTION-SHEET-001` (23), all ACCEPT, each row with a note. All were imported exactly as written.

Usage notes: owner notes are binding. `web/data/v180-usage-note-revisions.js` records a disposition for each of the 85: 78 TEXT_REVISED (for example 我 no longer mentions the source reading あれ; absolute rules such as "not used on its own" softened for 各, 旧 and 再; collocations added: 要求に応える, 問いに答える, 方針に沿って, 判断を誤る, お申し込みの際; 刺す / 差す / 挿す / 指す clarified; 太い phrased without prohibition) and 7 NO_CHANGE (画, 開場, 競走, 絞める, 事由, 移す, 飼う). Revised text replaces learner-facing text; the ratified drafts stay the snapshot baseline. All 85 notes are now learner-facing (`web/data/v180-usage-notes-browser.js`), and every Japanese term in each English note also appears in its Chinese text.

Corrections: `web/data/v180-master-corrections.js` (registry, import; store `v180-owner-correction-decisions.json`) and `scripts/v180-master-corrections.js import|apply|status`. `apply` changed exactly the 23 `pos` values V3 → N in `web/data/n4-batch004-source005.js` (idempotent; IDs, headwords, readings, meanings, examples and tags unchanged, as the owner notes require). The historical traceability test now expects the ratified correction over the promotion record's V3. No Master verb fails to conjugate any more; the verb-output hash is unchanged, since those records were never conjugated. The owner's verbal-noun guidance on these rows (学習する transitive, 失格になる common, 首尾よく, 若返る instead of 若返りする, no 娯楽する …) became 23 more usage-note drafts (UN000086–UN000108) on `V180-USAGE-SHEET-003`. The two gloss refinements marked optional (足止め, 下請け) are recorded, not applied.

The 15-stage verifier passed on `ea364a094948cd1231febc0bf32445459018dc21` (F8-002 drafts), `githubCI: false`.
The 15-stage verifier passed on `2eed7dbe217c10de2fea06a9bdb4624931822015` (usage sheets 001/002 and correction sheet 001 recorded), `githubCI: false`.

## v1.80 — usage sheet 003 recorded; 交代 reading correction (2026-12-03)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). The owner returned `V180-USAGE-SHEET-003` (23 ACCEPT, each with a note); imported as written. Binding notes: 20 TEXT_REVISED (frequency claims removed for 失格 and 一人暮らし; "not taught" replaced by "not a usual everyday verb form" for 娯楽する, 若返りする and 首尾する; examples added: 大雪で駅に足止めされた, 計画を後押しする, 変更をアナウンスする, 単語を暗記する, 二つの町を行き来する (route を), けがの手当てをする / 手当を支給する, 首尾よく仕事を終えた; 人にアドバイスする, where the recipient takes に) and 3 NO_CHANGE (学習, 握手, 朝寝坊). All 108 usage notes are learner-facing.

The owner's note on row 2 asked for a controlled correction of 交代's reading こうだい → こうたい (JMdict lists こうたい first; the record's romaji was already `koutai` and its example already read こうたい). `v180-master-corrections.js` now supports `kana` corrections, authorized on a correction sheet or by an explicit owner note on another v1.80 sheet. The correction was recorded with the owner's note verbatim and applied to `web/data/n4-batch004-source005.js` (one line). Historical source files keep こうだい for traceability; `tests/source005-end-to-end-traceability.test.js` applies ratified corrections over the historical surface.
Verifier on `116290a` failed at `tests/v170-pre-expansion-gate.test.js` (historical kana comparison did not honour the ratified 交代 correction); fixed in the next commit. Full verifier on the fix not yet run.

## v1.80 — F8-002 complete: usage notes in Help search (2026-12-03)

`web/usage-note-search.js` searches owner-accepted usage notes by headword, linked words and text in either language. Help (`web/help-ui.js`) appends a "用法說明 / Usage notes" group to its results when the search matches; each result opens the word's detail page. Existing Help return navigation is unchanged (`tests/help-return-navigation.test.js`). AC-F8-002-06 is covered in `tests/v180-usage-notes.test.js`. F8-002 is complete.

## v1.80 — F8-004 engine increment: six more generative grammar patterns (2026-12-03)

Actual model: Claude Opus 5.5 (`claude-opus-5-5`). Counting grammar-pattern detections over the 2,000 Core Examples (OD-2) selects GP000036 ～て／～で (66), GP000024 ～ので (49), GP000021 になる (25), GP000014 ～ないでください (17), GP000035 ～が (16) and GP000025 ～とき (14). The requirements' illustrative list (〜に沿って etc.) is corrected in the document. `web/grammar-engine.js` now generates these from controlled inputs: verbs via CF001/CF002/CF003/CF009, adjectives via the v1.80 adjective forms (AF IDs: teForm, attributive, adverbial, polite/plain present), and nouns (〜で, なので, ですが, のとき, になる). 〜が defaults to the polite form, as in the examples. Inputs that don't apply are refused (〜ないでください is verb-only; になる is noun/adjective-only). `applyAll` still returns exactly the original six (pinned by a hash over all 622 verbs), so the v1.60 six-pattern Practice allocation is unchanged until the Practice increment; `applyAll(v,{includeV180:true})` adds the new ones. New test `tests/v180-grammar-patterns.test.js`. Next: bilingual rule explanations, Help topics, Practice/Planned Session selection.

The 15-stage verifier on `8955d83` (pre-expansion gate fix) is recorded when it completes.

## v1.80 — F8-004: Help topics and rule explanations for the six new patterns (2026-12-03)

Help topics HT000066–HT000071 (～て／～で, ～ので, ～になる／～くなる, ～ないでください, ～が, ～とき): bilingual explanation with formation rule, CF/AF references, and two linked Core Examples each (`sentenceRefs`; detector-confirmed, quoted in full; S000086 was skipped as a detector false positive for ～て). `web/rule-explanation.js` explains Grammar Recall answers for these patterns only when the answer equals the controlled generator output, citing the pattern topic and, for adjective inputs, the adjective-form topic. Help count tests updated 65 → 71. Remaining for F8-004: Practice and Planned Session selection of the new patterns.

## v1.80 — F8-004: manual Practice offers 12 grammar patterns (2026-12-03)

Grammar Practice now offers the original six plus the six v1.80 patterns. For a v1.80 pattern it draws the next word the engine can build from (adjectives and nouns included, e.g. 寒い → 寒くなる). The original six still use verbs only, and the v1.60 selection test passes unchanged. Planned Session allocation is unchanged and awaits an owner decision on how adjectives and nouns, or verb items, should receive the new patterns.

## v1.80 — F8-004 complete: Planned Sessions (2026-12-03)

The owner chose "Adjectives & nouns": `web/planned-session.js` now treats grammar as applicable to A-i, A-na and N items, which rotate across the five v1.80 patterns that apply to them (GP000021/024/025/035/036) with the existing least-allocated → unseen → lowest-accuracy → ID rule. Verb items keep the original six-pattern rotation unchanged; restore keeps saved v1.80 patterns and falls back per word class. The app's session runner builds adjective and noun grammar items. Two adaptive-practice tests that encoded "A-i has vocabulary + morphology only" were updated to the new rule (the fixture's failed grammar attempt now makes grammar its weakest mode). The 15-stage verifier passed on `8955d833ae85ad0f35a7eb83237970a6fbc1983e`, `githubCI: false`.

## v1.80 — F8-003 curriculum level (2026-12-03)

Owner decision OD-1, option A. The promotion builder (`web/data/v170-promotion.js`) adds `curriculumLevel: "N3-provisional"` to the 79 words from the N3-tier shortlist (`tier-n3-common`), and `scripts/v170-promote.js` regenerated `web/data/n4-batch005-v170.js`. A parsed comparison confirms that field is the only change (no ID, headword, reading, meaning, example or other field changed). `jlpt` stays `N4`, so the N5/N4 filters, Progress, Learning Goals and Planned Sessions behave exactly as before (AC-F8-003-03/04). The vocabulary filter gains "N3 (provisional)" (value `N3P`, matching the field), and the word page shows an "N3（暫定）/ N3 (provisional)" chip. New test `tests/v180-curriculum-level.test.js`.

## v1.80 — F8-005: retired-test inventory (2026-12-03)

`docs/development/retired-tests.md` classifies the 97 test files that are not in `npm test`: 67 pass (historical, runnable by hand) and 30 fail. All 30 also fail at the `v1.70.0` tag, so none is a v1.80 regression; they are retired release-baseline pins. The F8-004/F8-003 per-file sweep of all 362 registered tests at `93e217d` found three sandbox failures, which `7c65135` fixed.

## v1.80 — local verification (2026-12-03)

The 15-stage verifier (`scripts/v170-verify-local.js`) passed at `7c651357ffa4164f5d065c0b7780548a687cf0e6` (F8-004 complete) and at `f490fd00b2fe924ef734ff065bc33bd49e35d769` (F8-003, generic correction sheets, retired-test inventory); `githubCI: false`.

## v1.80 — correction sheet 002 imported (2026-12-04)

The owner wrote ACCEPT on `V180-CORRECTION-SHEET-002` row 1. The note confirms the proposal (これは しけんですが、かいぜんが ひつようです。) and asks to keep the spacing, meaning, Master ID and all other fields, apply the change through the controlled workflow, and check it against S001784. The import was recorded in `web/data/v180-owner-correction-decisions.json` (review date 2026-12-04). `apply` regenerated the v1.70 batches through the promotion builder. The only data change is the S001784 `kana` line in `web/data/n4-batch005-v170-examples.js`; S001784's Japanese and V001784's record are unchanged. `apply` now reports example corrections separately and checks each one against the regenerated sentence. New test `tests/v180-master-corrections.test.js` covers all 25 ratified corrections (23 POS, 1 kana, 1 example kana). This completes the F8-005 私見 item.

## v1.80 — F8-005: test-suite time (2026-12-04)

Profiling showed the slowest registered tests spent most of their time rebuilding the same Source005 review-pipeline data (`discover` alone took 119 s inside one test). The inputs are static module data (nothing is read from disk) and every result was confirmed deep-frozen, so `web/data/v180-static-memo.js` computes each result once per argument for `discover`, `stage`, `packets.prepare`, `inventory.plan`, `plan.allocate`, `workbook.prepare` and the AI editorial packet's `prepare`; `validate` compares against a cached canonical JSON of that packet. A call that throws is never cached, so argument validation still runs. No assertion was removed or weakened. Per-file sweep of the registered suite: **589 s → 207 s**, 364/364 files pass (slowest file 162 s → 6 s). The 15-stage verifier passed at `41859dd9839e2ce7ea42a983c4a1034d22f2d9b7` (290 s), `githubCI: false`. F8-005 is complete.

## v1.80 — R8-003 version identity 1.80.0 (2026-12-04)

The owner authorized the release: "All three after check" (version 1.80.0, then merge PR #81, tag and GitHub release once the full local check and GitHub CI pass). `package.json` is now 1.80.0, and the browser title, header and footer read `v1.80.0`. `tests/v180-version-identity.test.js` replaces `tests/v170-version-identity.test.js` in `npm test`; the old test is listed in `docs/development/retired-tests.md`.

## v1.90 — requirements draft (2026-12-04)

The owner asked to "go ahead with v1.90". Branch `feature/v1.90-requirements` was created from `main` @ `b13406d`. Draft requirements are in `docs/requirements/v1.90-requirements.md`; the theme is the first N3 vocabulary expansion (v1.80 OD-4). Baseline facts were measured on `b13406d`: Source005 has only common/not-common evidence with no frequency ranks or levels, and v1.70 needed 885 owner rows for 500 words. Five owner decisions are open (size, selection method, level field, review format, the 20 reserve words). No implementation starts until the owner decides them.

## v1.90 — requirements approved (2026-12-04)

Owner decisions: OD-1 1,000 words (2,000 → 3,000; chosen over the 500 recommendation), OD-2 JMdict frequency markers plus judgement, OD-3 `jlpt: "N3"` plus `curriculumLevel: "N3-provisional"`, OD-4 one row per complete entry, OD-5 include the 20 reserve words first. `docs/requirements/v1.90-requirements.md` is now APPROVED, with ID ranges V002001–V003000 / S002001–S003000 and corpus `JE-MASTER-VOCABULARY-N3-3000`.

## v1.90 — R9-002 documentation and F9-006 tooling (2026-12-04)

README and roadmap now show v1.80.0 as released and v1.90 as in development. GitHub CI runs on this branch through draft PR #83, because `ci.yml` runs on pull requests to `main`. A push that edited `ci.yml` was refused because the token lacks the `workflow` scope, so the workflow file is unchanged. `scripts/v170-verify-local.js` accepts `feature/v1.90-*` branches. AC-R9-002-02 (merge docs PR #82 or fold it in) waits for owner approval; PR #82 is still open.

## v1.90 — F9-001 Source006 and ranked candidates (2026-12-04)

- **Source006** (`web/data/v190-source-snapshot-006.js`, 2.8 MB) is generated by `scripts/v190-source006-extract.js` from EDRDG `JMdict_e.gz` (JMdict created 2026-12-03, downloaded 2026-12-04, file sha256 `7e9ece45…b88f`). The licence was checked directly on the EDRDG licence page: CC BY-SA 4.0. The pair rules are the same as Source005, and the priority markers are kept. Result: 32,979 pairs from 219,369 entries, stored as compact rows with a records hash.
- **Calibration:** 32,908 pairs are identical to Source005 (98.4%). The 539 that only Source005 has are mostly pairings that break JMdict's reading restrictions (e.g. 刻々|ギザギザ); Source006 honours `re_restr` and `re_nokanji`. 1,794 of the 2,000 Master words appear exactly; 22,515 pairs carry an `nfXX` frequency rank.
- **Candidates** (`web/data/v190-n3-candidates.js`): one per JMdict entry. Excluded: entries matching Master (surface, alternate spelling or the noun stem of a Master する-verb, 1,895), v1.70 dropped words (7), v1.70 register exclusions (393), search-only forms (30) and digit spellings (2). Then 20 reserve words, and 20,270 entries ranked by frequency band (nf01–nf48, then common-without-rank).
- **Finding for F9-002:** frequency ranking surfaces basic words that are missing from Master (右, 顔, month names). These are N5/N4-level gaps, not N3. Labelling them N3 would be wrong, so F9-002 must classify each word's level before drafting.

## v1.90 — F9-002 selection (2026-12-04)

The owner decided OD-6: basic N5/N4 words missing from Master are included within the 1,000 at their real level. Claude (Opus 5.5) judged the first 2,000 ranked Source006 candidates in order (`web/data/v190-selection.js`). Each judgement is stored as `[JMdict entry ID, headword, kana, code]`, and `prepare()` refuses any row that no longer matches its candidate, or any gap in the ranked order. A first attempt that recorded codes by position produced misalignments, caught by spot-checks (e.g. 自衛隊 recorded as S3). All chunks were re-recorded as `headword:code` tokens, each checked against its candidate.

Result: 1,000 selected words. The 20 v1.70 reserve words come first, then 980 ranked picks. Proposed levels: N3 933, N4 40, N5 27. 1,000 skips, each with a reason: above N3 535, journalese or institutional 231, proper noun 53, transparent compound 41, numeral 37, dated 13, other 50, and 4 that are the same word as a Master entry written differently (値段 = ねだん, 是非 = ぜひ, 熱心 = ねっしん, 他(た) = 他(ほか)). There are 56 ranked overflow picks to replace REJECT or DEFER decisions. Levels and skips are Claude's judgement; the owner confirms each selected word and its level on the review sheets. New test `tests/v190-selection.test.js`.

## v1.90 — F9-002 drafting/checks and F9-003 sheets; sheet 001 issued (2026-12-04)

- `web/data/v190-drafts.js` holds complete-entry drafts keyed by `headword|kana` and checked against the selection. Earlier, entry IDs typed from memory were wrong; they were replaced before anything was committed. The 20 reserve words reuse their owner-accepted v1.70 text, with a part of speech added. Orders 21–40 were drafted by Claude.
- `web/data/v190-draft-checks.js` runs eight blocking checks: controlled POS, romaji, Source006 pair (by spelling or by entry and reading, for kana-written words such as むしろ), conjugation through the morphology engine, the kana-run check, word use in the example, translation validity (no placeholder, no kana in English or Chinese text) and duplicates. It also adds three informational flags: same reading as a Master word, same spelling as a Master word, and basic level gap. The first run blocked six drafts: five English meanings used a "〜する" note, now "(suru) to …"; むしろ's JMdict spelling is 寧ろ. All 40 now pass.
- `web/data/v190-review-sheets.js` and `scripts/v190-review-sheets.js` handle export, import and status. Each row carries a 16-character snapshot of its draft. Import refuses edited draft columns, changed drafts, ambiguous answers, REVISE without a note, unknown values and re-imports. **`V190-REVIEW-SHEET-001.csv` is issued** (orders 1–40), and the owner-sheet README explains it.
- **Finding:** 170 released Master records (V001001 onward) have the placeholder 「待審：<English>」 as their Traditional Chinese meaning. It is reported to the owner; changing released records needs a ratified correction.

## v1.90 — F9-007 Traditional Chinese meanings for batch 003 (2026-12-04)

Owner decision OD-7: fix the 170 placeholders in v1.90. The placeholder comes from the generator in `web/data/n4-batch003.js` (`'待審：'+meaningEn`). It now reads `web/data/v190-zh-tw-corrections.js`, a generated overlay holding only owner-ACCEPTed `meaningZhTW` corrections, and uses the placeholder only where no correction exists. The browser loads the overlay before the batch. `web/data/v180-master-corrections.js` accepts the `meaningZhTW` field: the current value must be the placeholder, and the proposed value must contain no kana and no 「待審」. It also accepts the `V190-CORRECTION-SHEET-NNN` names. `apply` regenerates the overlay. Claude drafted the 170 meanings in `web/data/v190-zh-tw-drafts.js`. **V190-CORRECTION-SHEET-001–005 are issued** (40/40/40/40/10 rows). Learner-facing data is unchanged until the owner decides. New test `tests/v190-zh-tw-corrections.test.js`.

## v1.90 — local verification (2026-12-04)

The 15-stage verifier passed at `095285ce64e85c0210ef360f03b67c30744705fd` (branch `feature/v1.90-requirements`; sheets 001–003 and correction sheets 001–005 issued), `githubCI: false`.

## v1.90 — sheets returned: review 001–003 and correction 001–005 imported (2026-12-04)

- **Review sheets:** 120/120 ACCEPT, recorded in `web/data/v190-owner-review-decisions.json` (all snapshots valid).
  - Binding notes are in `web/data/v190-owner-note-revisions.js` (REVIEW): 34 entries change examples, translations, meanings, or POS (久々 → N).
  - 23 notes are teaching guidance, recorded verbatim for usage-note drafting: "Retain N identity and document applicable する construction separately", 割に patterns, 所々 adverbial use.
  - Verification asked for in the notes was done. None of the 120 duplicates a Master word. The flagged Master IDs are different words: 関心 vs 感心 (V001979); 自身 vs 地震 (V000831) and 自信 (V001794).
  - `web/data/v190-effective-entries.js` applies the revisions, and all 120 effective entries pass the blocking checks again.
- **Correction sheets:** 170/170 ACCEPT. 32 notes give the owner's preferred wording, which replaces the proposal through the registry (`revisedByNote`). Two notes repeat the proposal unchanged (または, 虫), and one is teaching guidance with no wording change (開く: teach 会議を開く).
  - `apply` regenerated `web/data/v190-zh-tw-corrections.js`. **No Master record shows a 「待審」 placeholder any more.**
  - `web/data/v170-master-baseline.js` now presents the historical text for these records, so the frozen v1.70 review chain (AI full-entry snapshots) is unchanged.
- **Confirmation needed:** four changes go on `V190-CONFIRM-SHEET-001` before release (`web/data/v190-confirm-sheets.js`): the 真中 → 真ん中 headword change on released record V001094, and three wordings Claude interpreted (不注意 meaning, 契約 example translation, 七月 example).

## v1.90 — sheets 004–005 issued (2026-12-04)

The full registered suite (368 files) passed file by file at `d4258e1`, after the zh-TW corrections. Drafts 121–200 follow the owner's sheet 001–003 notes: natural Taiwanese wording, no claims the Japanese doesn't make, examples that use the target word directly, no universal calendar or regional claims. **V190-REVIEW-SHEET-004 and -005 are issued.** `tests/v190-drafts-review.test.js` now derives the basic-level flags from the proposed levels instead of pinning a list.

## v1.90 — review sheets 004–005 and confirmation sheet 001 imported (2026-12-04)

- **Review sheets 004–005:** 80/80 ACCEPT. Binding notes add 24 revisions (examples, translations, meanings), recorded in `v190-owner-note-revisions.js`. Guidance notes ("Retain N; teach …", "distinguish …") are recorded for usage-note drafting; there are now 53 in total. All 200 effective entries pass the blocking checks.
- **Verification requested in the notes:**
  - 都市 is distinct from Master V000435 年 (とし, year/age).
  - Master has no other いちじ entry.
  - Numeral coverage: Master has 一, 三–七, 九, 十, 百 and 千; 二, 八 and 万 were missing, so 二 and 八 fill real gaps.
- **Confirmation sheet 001:** 4/4 ACCEPT.
  - The 七月 example English uses the owner's wording ("At our school, summer vacation starts in July.").
  - 契約: the Japanese 新しい部屋の契約をしました。 does not say rental, so 合約 stands.
  - **Identity change 真中 → 真ん中 (V001094) is applied.** The owner asked to check duplicate identity and dependent references first:
    - no other Master entry has 真ん中 or まんなか;
    - the only dependent learner-facing reference is Core Example S001094 (`n4-batch003-examples-reviewed-003.js`, matched by headword), which now reads 部屋の真ん中に大きな机があります。 with the kana unchanged;
    - `n4-candidates-003.js` is frozen source evidence and is unchanged.

    The change flows through `identityById` in the generated overlay `v190-zh-tw-corrections.js`, built only from ACCEPTed IDENTITY rows on confirmation sheets. Reading, romaji, ID and provenance are unchanged. The v1.70 review baseline presents the historical headword.

## v1.90 — candidate evidence frozen; local verification (2026-12-04)

The file-by-file sweep at `c5c14e8` found one failure: `v190-n3-candidates.js` excluded words against the *live* Master, so the confirmed 真ん中 headword shifted the ranked counts. Promoting the v1.90 words would have shifted them far more and broken the selection. Fixed at `51e0322`: candidates are now computed against Master as released at v1.80.0 (V000001–V002000, original headwords). Counts and the selection are unchanged, and the test also checks that no selected word is in live Master. The 15-stage verifier passed at `51e0322d1b3e83e3bcb51f23b71b791b301b06e4`, `githubCI: false`.

## v1.90 — review sheets 006–007 imported (2026-12-04)

- 80/80 ACCEPT; 280 words accepted in total.
- 20 binding refinements ("Accept with … refinement: X = …") are added to `v190-owner-note-revisions.js`, for 78 revised entries in total. Notes phrased as "… may be …" (衛星, 確実, 基地, 実力) are optional and leave the text unchanged. All 280 effective entries pass the blocking checks.
- Verification requested in the notes: 胸, 健康, 交通 and 作家 are not in Master.
- 健康's level: the owner asked whether N4 fits better. Claude judges N4, and the change N3 → N4 is on **V190-CONFIRM-SHEET-002**. Level changes apply only after confirmation; `v190-effective-entries.js` now supports confirmed LEVEL changes.

## v1.90 — review sheets 008–009 and confirmation sheet 002 imported (2026-12-04)

80/80 ACCEPT (360 accepted words). 19 binding refinements were added, for 97 revised entries in total. One is a kana-spacing change: 大使's example uses たいしとして. Confirmation sheet 002 ACCEPTed 健康 N3 → N4, which is now applied in the effective entries. Verification requested in the notes: 西, 道路, 二つ and 馬 are not in Master. 伝統 differs from V000978 電灯 (でんとう, electric light), which only shares its reading. All 360 effective entries pass the blocking checks.

## v1.90 — conjugation fix for v5u-s verbs; sheet 010 issued (2026-12-04)

While drafting 問う, the verb engine produced 問った/問って for the て-form and past, where 問うて/問うた is correct (JMdict class v5u-s). `web/conjugation-engine.js` now handles 問う/乞う/請う explicitly, for both surfaces and readings. No Master verb before v1.90 is in this class, so the pinned 622-verb hash and all conjugation tests are unchanged (RG-03). A new blocking check, `IRREGULAR_VERB_UNHANDLED`, stops any selected verb in an irregular JMdict class (v5u-s, v5aru, v5r-i, v1-s, vz, vs-s, v5k-s, vs-i, vk) unless the engine handles its headword explicitly; among the 1,000, only 問う is in such a class. **V190-REVIEW-SHEET-010** is issued (orders 361–400).

## v1.90 — review sheets 010–011 imported; confirmation sheet 003 issued (2026-12-04)

80/80 ACCEPT (440 accepted words). 14 binding refinements were added, for 111 revised entries in total. Among them: new owner-written examples for 圧力 and 感染, the gender-neutral 応援 translation, and 問う's English "Age does not matter.". Verification requested in the notes: 父親, 母親, 料金, 何, 何か and 何度 are not in Master. 防止, 思い, 期限 and 急 only share readings with different Master words (帽子, 重い, 機嫌, and 九/球/旧). **V190-CONFIRM-SHEET-003** (2 rows) covers 何か N4 → N5 (the owner suggested N5) and a new 何度 example without 何度も, which Claude wrote after the owner asked to teach 何度も separately. Confirmation items can now carry proposed wording (`apply`), applied only after ACCEPT.

## v1.90 — review sheets 012–013 and confirmation sheet 003 imported; confirmation sheet 004 issued (2026-12-04)

80/80 ACCEPT (520 accepted words). 24 binding refinements were added, for 135 revised entries in total. Among them: owner-written examples for 決意, 成功 and 制限; 現象's English becomes "Thunder is a natural phenomenon." because 雷 is ambiguous. Confirmation sheet 003 ACCEPTed 何か N4 → N5 and the new 何度 example (富士山に何度登ったことがありますか。), and both are applied. 選択 vs V000302 洗濯 (laundry) was checked: different words. **V190-CONFIRM-SHEET-004** (2 rows) covers 現金 N3 → N4 (the owner suggested earlier placement) and 請求's English, aligned to the owner's Chinese ("I was asked to pay for the repair.").

## v1.90 — review sheets 014–015 and confirmation sheet 004 imported; confirmation sheet 005 issued (2026-12-04)

80/80 ACCEPT (600 accepted words). 25 binding refinements were added ("prefer", "improve", "closer to source"), for 159 revised entries in total. Among them are owner-written examples for 定期, 農家, 俳優, 谷 and 逆転. Notes phrased as "may", "could" or "also possible" (大量, 挑戦, 低下, 来日, 巨人) are optional and leave the text unchanged. Confirmation sheet 004 ACCEPTed 現金 N3 → N4 and 請求's English ("I was asked to pay for the repair."), and both are applied. 銃 vs V000571 十 was checked: different words. **V190-CONFIRM-SHEET-005** (3 rows) covers the owner's suggestion to move 緑, 毎年 and 何も from N4 to N5, which Claude agrees with.

## v1.90 — review sheets 016–017 and confirmation sheet 005 imported; confirmation sheet 006 issued (2026-12-04)

80/80 ACCEPT (680 accepted words). 27 binding refinements were added, for 185 revised entries in total. Among them are the owner's examples for 得点 (彼の得点は三点でした。), 東南 and 国内外. Notes saying "acceptable", "optional" or "if desired" leave the text unchanged. Confirmation sheet 005 ACCEPTed 緑, 毎年 and 何も → N5, now applied. Verification requested in the notes: きっかけ, すでに, 教科書, 時 and 週 are not in Master, and 週刊 vs V000848 習慣 are different words. **V190-CONFIRM-SHEET-006** (5 rows) covers two headword spellings the owner asked for (切っ掛け → きっかけ; 既に → すでに, with the clearer 出発 example) and 教科書/時/週 → N5. Effective entries now support confirmed headword changes for new words (`head`); a simulation with both spellings applied passes every blocking check.

## v1.90 — review sheets 018–019 and confirmation sheet 006 imported; confirmation sheet 007 issued (2026-12-04)

80/80 ACCEPT (760 accepted words). 30 binding refinements were added, for 215 revised entries in total. Notes saying "optional", "or retain original" or "also acceptable" leave the text unchanged. Confirmation sheet 006 ACCEPTed the new-word spellings きっかけ and すでに (with the 出発 example; 既に kept as a spelling variant per the owner's note) and 教科書/時/週 → N5, all now applied. Verification requested in the notes: 線, 短期 and 底 only share readings with different Master words (千, 短気, そこ). **V190-CONFIRM-SHEET-007** (9 rows) covers the levels the owner suggested moving earlier: 先に, 太陽, 注文, 貯金, 土, 入院, 入学 and 博物館 → N4; 答え → N5.

## v1.90 — review sheets 020–021 and confirmation sheet 007 imported; confirmation sheet 008 issued (2026-12-04)

80/80 ACCEPT (840 accepted words). 28 binding refinements were added, for 243 revised entries in total; options phrased as "or …" or "acceptable" are left unchanged. 早急 records さっきゅう as an alternate reading, as the owner asked; effective entries now support `alsoRead`. Confirmation sheet 007 ACCEPTed the nine earlier levels (先に, 太陽, 注文, 貯金, 土, 入院, 入学, 博物館 → N4; 答え → N5), now applied. Verification requested in the notes: 役, 油, 位置, 抑える and 詩 only share readings with different Master words (焼く, 脂, 一/市, 押さえる, 四/死/誌). 抑える (JMdict 2836285) and 押さえる (1589080) are separate JMdict entries. **V190-CONFIRM-SHEET-008** (1 row) covers 一階 N4 → N5. 桜 stays N4, because the owner's note made N5 conditional ("if curriculum needs").

## v1.90 — all 1,000 drafts complete; review sheets 022–025 issued (2026-12-04)

Drafts 841–1000 were written following the owner's accumulated notes:
- faithful to the Japanese, with nothing implied that the source doesn't say;
- Taiwanese usage, avoiding Chinese false friends (東洋, 工作, 質量, 東西);
- neutral English;
- として without a space;
- verb-derived nouns linked to their verbs in notes rather than given automatic suru meanings.

All 1,000 drafts pass the blocking checks. **V190-REVIEW-SHEET-022 to 025** are issued, so every review sheet has now been issued. Pending owner input: review sheets 022–025 and confirmation sheet 008 (一階 → N5).

## v1.90 — local verification (2026-12-04)

The 15-stage verifier passed at `ddb7d54e0e8e824929a52895938175f18d0d5489` (all 1,000 drafts; review sheets 001–025 issued), `githubCI: false`.

## v1.90 — final review sheets 022–025 and confirmation sheet 008 imported: 1,000/1,000 ACCEPT (2026-12-04)

160/160 ACCEPT. **All 1,000 selected words are owner-accepted**, with no REJECT and no DEFER, so the 56-word overflow was not needed. 32 binding refinements were added, for 275 revised entries in total. Among them are owner-written examples for 行事, 詐欺, 人工 (人工湖), 世帯, 罰金 (court fine, for legal precision) and 文庫 (文庫本). Optional notes ("may be", "also natural", "if desired") leave the text unchanged. Confirmation sheet 008 ACCEPTed 一階 → N5. Verification requested in the notes: 加工, 人工, 贈る and 容易 only share readings with different Master words (囲う, 人口, 送る, 用意). **V190-CONFIRM-SHEET-009** (2 rows) covers 夏休み and 二階 → N5, as the owner recommended. Once it is decided, the expansion content is complete and ready for promotion (F9-004), which needs owner authorization.

## v1.90 — promotion rehearsal; promotion-safe review data and tests (2026-12-04)

`web/data/v190-promotion.js` and `scripts/v190-promote.js` are built. The script refuses to write to the repository without `--authorized`; `--rehearse DIR` writes into a copy. All 1,000 words pass every gate: V002001–V003000 and S002001–S003000; levels N3 923 / N4 39 / N5 38; corpus `JE-MASTER-VOCABULARY-N3-3000`.

A rehearsal into a clean clone, followed by a sweep of the full registered suite, found 22 failing files. Each was fixed so that the result is the same before and after promotion:
- **Corpus-count tests** (15): `tests/helpers/current-corpus.js` now recognises the v1.90 batch (3,000 words, corpus N3-3000).
- **A real defect:** once the new words exist, usage-note partner linking found extra headword matches, which would have **dropped 4 ratified usage notes** (京, 向上, 際, 作). The new `web/data/v180-master-baseline.js` (Master as released at v1.80, V000001–V002000) now binds v1.80 usage-note linking, the v1.90 draft checks and the promotion duplicate check.
- **v1.80 assertions that must stay pinned** are now restricted to V000001–V002000: the 622-verb conjugation hash, the original six grammar-pattern outputs, the six-pattern selection over the 2,000 Core Examples, the 79 N3-tier words, and "the v1.80 Master is N5/N4 only".
- **Adjective count:** 255 v1.80 adjectives plus the promoted ones.
- **Master metadata:** after promotion `developmentExpansion` is v1.90/N3 (1,000), and v1.70 moves to `previousExpansion`.

## v1.90 — F9-005 N3 level in the app (2026-12-04)

`levelChips(v)` in `web/app.js` renders level chips on the word page and in list rows. Because there is no official JLPT list, provisional levels are always marked:
- v1.70 N3-tier words keep their N4 chip plus "N3（暫定）", as in v1.80;
- v1.90 N3 words show only "N3（暫定）", with no redundant N3 chip;
- v1.90 basic gap words show their level marked provisional, e.g. "N5（暫定）".

Only controlled level values (N3/N4/N5) are rendered. The existing "N3 (provisional)" filter matches every N3-provisional word: 79 before promotion, 1,002 after. The N5/N4 filters include the gap words through `jlpt`. The learning engines (goals, planned sessions, practice) do not depend on JLPT values, so N3 words work in them unchanged; the full suite on the rehearsed promoted copy confirms this. New test `tests/v190-n3-level-app.test.js`, verified in both states.

## v1.90 — PROMOTED: 1,000 words added to Master (2026-12-04)

Owner authorization: "Please add the 1,000 words to Master." Before running it, the full registered suite (369 files) passed both before promotion and on a rehearsed promoted copy at `2484809`. `node scripts/v190-promote.js --authorized` wrote `web/data/n3-batch006-v190.js` and `web/data/n3-batch006-v190-examples.js` and wired them into `master-vocabulary.js` and `index.html`. Master is now **3,000 words** (V000001–V003000; corpus `JE-MASTER-VOCABULARY-N3-3000`). The new words are V002001–V003000 with Core Examples S002001–S003000: N3 923 (`jlpt: N3`, N3-provisional), plus N4 39 and N5 38 basic-gap words (provisional). Existing IDs, headwords, readings and conjugation outputs are unchanged.

## v1.90 — R9-003 version identity 1.90.0 (2026-12-04)

Owner authorization: "Set the version to 1.90.0". `package.json` is now 1.90.0, and the browser title, header and footer read `v1.90.0`. `tests/v190-version-identity.test.js` replaces the v1.80 identity test, which is now listed as retired. The owner also authorized "Merge into main, tag and release v1.90.0", on condition that the local verifier and GitHub CI pass.

## v1.90.0 released (2026-12-04)

Under the owner's authorizations ("Please add the 1,000 words to Master", "Set the version to 1.90.0", "Merge into main, tag and release v1.90.0"), the 15-stage local verifier passed at `a698fbd679febec9416758fdbde57369dd57a795` and GitHub Actions CI (run 47293665550) succeeded on the same commit. PR #83 was marked ready and merged into `main` with a merge commit as `2e5c12281ba9943cd0302a8c587e32340870ded8` (parents `b13406d`, `a698fbd`). The merged tree is identical to the verified commit. Annotated tag `v1.90.0` and the GitHub release "Japanese Engine v1.90.0 — first N3 expansion (3,000 words)" are published.

`PROJECT_MEMORY.md` on `main` still described the state before v1.80 was released, because PR #82 (the v1.80 record) was never merged. This record rewrites its header and "Current state" section for v1.90.0, so PR #82 is superseded. It is on `docs/v1.90.0-release-record`, which needs owner approval to merge.

## v2.00 — F20-007 tooling and F20-005 usage notes, batch 1 (2026-12-05)

Requirements baseline `docs/requirements/v2.00-requirements.md` approved by the owner on 2026-12-05 ("accept all recommendations"). Work is on `feature/v2.00-n3-completion`.

- **F20-007 (AC-01):** `scripts/v170-verify-local.js` accepts `feature/v2.00-*` branches. GitHub CI runs through a pull request to `main`, as for v1.90 (`ci.yml` is unchanged; the token cannot edit workflows).
- **F20-007 (AC-02), shared pipeline:** `web/data/usage-note-pipeline.js` holds the usage-note ratification rules (snapshot-bound sheets, validated import, ambiguous-answer and stale-row refusal, binding owner notes, ACCEPT-only display) as a factory parameterised by release tag. v2.00 uses it; the released v1.80 module stays frozen and its 108 notes are unchanged.
- **F20-005:** `web/data/v200-usage-notes.js` maps the 247 v1.90 guidance notes (`v190-effective-entries.js` `prepare().guidance`) to their promoted Master words through `v190-promotion.js`, bound to Master V000001–V003000. Drafts are in `web/data/v200-usage-note-drafts.js` (AI, claude-opus-5-5), with IDs continuing from UN000109. Batch 1 covers guidance notes 1–40 (V190-REVIEW-SHEET-001 to -005): 40 bilingual drafts, mostly PATTERN notes for verbal nouns (OD-3) plus CONTRAST notes for 市場 (いちば/しじょう), 自身/自信/地震, 中央/中心 and 二月/二か月. One partner, 市場【しじょう】, is not a Master word and is listed as unresolved. 207 guidance notes remain to be drafted.
- **Owner sheet:** `docs/reviews/owner-sheets/V200-USAGE-SHEET-001.csv` (40 rows) is open. Import with `node scripts/v200-usage-notes.js import docs/reviews/owner-sheets/V200-USAGE-SHEET-001.csv --date YYYY-MM-DD`.
- **Tests:** `tests/v200-usage-notes.test.js` (registered; 370 files; full suite passes locally in about 144 s). `tests/v105-acceptance.test.js` fails on `main` as well; it is not registered and is unrelated to this change.

## v2.00 — F20-005 usage notes, batches 2–5: all 247 guidance notes accounted for (2026-12-05)

- **Drafts:** 205 more bilingual usage notes (guidance notes 41–247), so `web/data/v200-usage-note-drafts.js` now holds 245 drafts, UN000109–UN000353 (AI, claude-opus-5-5): PATTERN 165, CONTRAST 73, REGISTER 7. The 37 verbal-noun する notes are PATTERN notes (OD-3).
- **Not drafted (2):** the notes on 解説 (V190-REVIEW-SHEET-016#28) and 論文 (V190-REVIEW-SHEET-020#36) only correct an English example translation. They matched the v1.90 guidance pattern through the word "teacher", so they are recorded in `NOT_DRAFTED` with that reason instead of becoming usage notes.
- **Checks:** every Japanese term quoted in an English note also appears in its Chinese text (two fixes: おさえる, おくる). Partner links resolve uniquely, except 市場【しじょう】, which is not a Master word. The test now requires 0 undrafted notes.
- **Partners flagged by the owner were checked against Master:** 急 (九 V000346, 球 V001697, 旧 V001698), 位置 (一 V000518, 市 V001779), 詩 (四 V000565, 死 V001783, 誌 V001785), 松/待つ V000011, 短期/短気 V001998, 底/そこ V000575, 油/脂 V001217, 抑える/押さえる V001410, 贈る/送る V000676, 容易/用意 V001140. Each is a distinct word, and the CONTRAST notes say so.
- **Owner sheets:** `V200-USAGE-SHEET-002` to `-006` (41 rows each) join sheet 001; 245 rows in total.

## v2.00 — F20-001 candidate continuation and F20-002 selection (2026-12-05)

- **F20-001:** `web/data/v200-candidates.js` reuses the frozen v1.90 Source006 ranking unchanged (records hash checked). Candidates are the 56 v1.90 overflow words (OD-6), then ranked positions from 2,000 on. Entries already in Master V000001–V003000 under any spelling are excluded: 0 overflow words, 1 ranked entry; 18,269 ranked candidates remain. The requirements text said "rank 1,998"; v1.90 actually judged positions 0–1,999, so the text is corrected.
- **F20-002 selection:** `web/data/v200-selection.js`. Claude (Opus 5.5) judged 4,109 candidates in rank order (positions 2,000–6,109) with the v1.90 codes. With the 56 overflow words this gives 750 selected words (N3 716, N4 27, N5 7), ending at 道徳 (position 5,624), plus 79 ranked spares for replacements. Skips: above N3 1,838, journalese 1,069, other 162, compound 121, proper noun 69, dated 48, numeral 23, Master duplicate 6.
- **Same-word check:** every pick was compared with Master by reading and spelling. Six are the same word as an existing Master entry and are coded M: 縦 (たて V000582), 良い (よい V000514), 背 read せい (せ V000397), 大分 (だいぶ V000925), 又は (または V001088) and 菓子 (お菓子 V000527). The other same-reading matches are different words, e.g. 依頼/以来, 鶴/釣る, 分かれる/別れる. 埋める (うめる) stays, because Master has only the different verb 埋める read うずめる.
- **Yield:** about 17% of judged candidates were selected (v1.90: 47% of its first 2,000). Further down the newspaper-frequency ranking, most candidates are journalese or above N3. Everyday words without a newspaper rank (JMdict band 49, `ichi1` only) start at position 13,453, so this method does not reach them. That is a question for v2.10 selection, not a change to v2.00.
- **Tests:** `tests/v200-selection.test.js` (registered).

## v2.00 — F20-002 complete-entry drafts and F20-003 review sheets (2026-12-05)

- **Correction to the selection: seven more Master duplicates.** Checking the drafts against Master found seven picks whose honorific form is already a Master word: 祭り (お祭り V000693), 弁当 (お弁当 V000534), 祝い (お祝い V000670), 皿 (お皿 V000372), 土産 (お土産 V000695), 見舞い (お見舞い V000694) and 小遣い (お小遣い V001297). They are the same words, like 菓子/お菓子, so they are now coded M (13 in total). The next seven ranked words replace them: 謎, 入力, 年賀状, 納豆, 破る, 不気味, 風船. The selection is now N3 718, N4 26, N5 6, ending at 風船 (position 5,639), with 72 spares. Five pairs are different words and stay: 礼 (bow, etiquette; お礼 = thanks), 飯 (casual めし; ご飯), 袋 (bag; お袋 = mum), 釣り (fishing; お釣り = change) and 得 (profit; お得 = good deal). Their drafts avoid the Master sense. `tests/v200-selection.test.js` now fails on any selected word or spare whose お/ご/御 form is in Master unless it is listed with the reason.
- **Drafts:** `web/data/v200-entry-drafts.js` holds 750 complete entries (meaning en/zh-TW, part of speech, example sentence with kana line and en/zh-TW translations), AI-drafted by claude-opus-5-5 and matched to the selection by headword and kana. `web/data/v200-drafts.js` builds them in selection order and runs the v1.90 checks against Master V000001–V003000. Result: 0 blocked. Information flags for the owner: same reading as a Master word 33, same reading as another new word 16, basic-level gap 32 (the N5/N4 picks), same spelling as Master 1 (埋める うめる vs 埋める うずめる). Parts of speech: N 651, A-na 44, ADV 20, V1 17, V2 10, A-i 3, EXP 3, PRON 1, CONJ 1. 見当たらない and 間違いない are EXP, not A-i, because i-adjective drills would generate double negatives (見当たらなくない). Katakana readings romanise as Master does (段ボール → danbooru).
- **Shared code (AC-F20-007-02):** `v190-draft-checks.js` `check()` now takes the Master baseline and selection as options (defaults unchanged). The v1.90 review-sheet logic moved to `web/data/entry-review-pipeline.js`, and `scripts/entry-review-sheets.js` holds the shared command runner; `v190-review-sheets.js` and `v200-review-sheets.js` are thin configurations. The v1.90 check results and all 25 v1.90 sheet CSVs hash identically before and after (pinned in the test).
- **Owner sheets:** `docs/reviews/owner-sheets/V200-REVIEW-SHEET-001`–`019` (18 × 40 rows + 30 = 750). Import with `node scripts/v200-review-sheets.js import <csv> --date YYYY-MM-DD`; decisions go to `web/data/v200-owner-review-decisions.json`. Replacement of REJECT/DEFER words from the spares (AC-F20-003-04) is built when the first such decision arrives.
- **Tests:** `tests/v200-drafts-review.test.js` (registered; 372 files). Full suite passes locally in 2 min 35 s.

## v2.00 — F20-003 owner review imported; F20-005 usage sheets 001–005 (2026-12-05)

- **Vocabulary sheets 001–019:** all 750 rows returned ACCEPT, each with a note. Imported with `scripts/v200-review-sheets.js import` (no edited draft columns, no stale snapshots). ACCEPT with a note means accept with the note's changes (AC-F20-003-03), so every note was read and dispositioned in `web/data/v200-owner-note-revisions.js`, following v1.90:
  - **REVIEW (206):** wording the owner supplied (meanings, example sentences and translations), applied verbatim. Reviewer commentary that follows a value in the note ("Keep 調理の仕方.", "Verify Master V000155 identity.") is not text and is left out; a test rejects REVIEW values that still contain such commentary.
  - **CONFIRM (27), on `docs/reviews/owner-sheets/V200-CONFIRM-SHEET-001.csv`:** 6 identity changes (headwords よかったら, なんと, ご存じ, あまりに, したがって with the kanji spelling kept as "also written"; second reading まいげつ for 毎月), 9 level changes the owner asked to consider (牛, 週末, 髪, 晩 → N5; 昼食, 家賃, 何でも, 右手, 絵本 → N4), 9 wordings Claude completed from an instruction ("Add 缺陷", "use 十部 if ten copies"), 1 romaji question and 2 check waivers. They apply only after the owner ACCEPTs them. Simulated with every item accepted, the entries still pass all checks (levels would be N3 713, N4 27, N5 10).
  - **Romaji question:** the owner asked for man'in (満員). Master writes ん before a vowel without an apostrophe (15 of 16 words, e.g. genin, tenin), and four other new words follow it, so this is a convention question on the confirmation sheet rather than a silent one-word change.
  - **Check waivers:** the owner's polite example 間違いありません does not contain the headword 間違いない, and the owner's Chinese example for 愛称 quotes the nickname ケンちゃん in katakana. Each is applied with the named check waived for that entry only, after confirmation.
  - **Guidance (245):** notes on what to teach or distinguish ("Teach ～に同意する", "Distinguish 橋 and 箸") are recorded in the effective entries for v2.10 (OD-7); they do not change v2.00 text.
  - **Master identity checks the notes asked for:** every Master ID named (川, 供える, 以後, 別れる, 見方, 行動, 指揮, 白, 死亡, 効果, 知る, 下, 感想, 注射, 委員, 秋, 再開, 登場, 付ける, 感覚, 例, 箸, 橋, 講座, 対象, 以来, 章, 慎重, 埋める うずめる) is a different word from the new entry.
- **Effective entries:** `web/data/v200-effective-entries.js`: 750 accepted, 206 revised by notes, 0 blocked.
- **Usage sheets 001–005:** 204 ACCEPT, each with a note. 35 notes give replacement Chinese and English text, applied verbatim (`web/data/v200-usage-note-revisions.js`, TEXT_REVISED); a trailing sentence addressed to the drafter ("Avoid …") is left out. Every Japanese term in the new English text appears in the Chinese text. The other 169 confirm the draft (NO_CHANGE with the note summarised). **Usage sheet 006 (41 rows) came back with no decisions**, so those notes stay pending.
- **Shared code (AC-F20-007-02):** the v1.90 effective-entry and confirmation-sheet logic moved to `web/data/effective-entries-pipeline.js`; `v190-effective-entries.js` and `v190-confirm-sheets.js` are thin configurations, and their output is hash-identical (pinned in `tests/v200-owner-review.test.js`). `scripts/entry-review-sheets.js` gained `confirm-export` and `confirm-import`.
- **Tests:** `tests/v200-owner-review.test.js` (registered; 373 files); `tests/v200-drafts-review.test.js` now checks the returned sheets against the recorded decisions.

## v2.00 — V200-CONFIRM-SHEET-001 returned (2026-12-05)

- All 27 changes ACCEPTed and imported with `node scripts/v200-review-sheets.js confirm-import`. The owner's notes confirm each change as written and ask for nothing further.
- Now in effect: headwords よかったら, なんと, ご存じ, あまりに and したがって (kanji spellings as "also written"); second reading まいげつ for 毎月; 満員 romaji man'in; nine level changes; nine completed wordings; and the two entry-specific check exemptions (愛称: TRANSLATION_INVALID; 間違いない: EXAMPLE_MISSING_WORD and EXAMPLE_READING_MISSING).
- **Romaji:** the owner accepted man'in "for 満員 only"; any Master-wide harmonisation of ん before a vowel is a separate decision. The test checks that the apostrophe appears on 満員 alone.
- **Result:** 750 effective entries, 0 blocked, nothing awaiting confirmation. Levels: N3 713, N4 27, N5 10.
- **Still open:** usage sheet 006 (41 rows) came back blank.

## v2.00 — V200-USAGE-SHEET-006 returned; all usage notes ratified (2026-12-05)

- 41 ACCEPT, each with a note: 13 give replacement Chinese and English text (TEXT_REVISED, applied verbatim), 28 confirm the draft (NO_CHANGE). Two replacements end with "Retain the proposed link; verify V000676 / V001140 against Master before import"; that sentence is an instruction, not learner text, and is left out. Verified: V000676 is 送る (おくる, send), linked from 贈る (UN000335); V001140 is 用意 (ようい, preparation), linked from 容易 (UN000352).
- All Japanese terms in the new English text appear in the Chinese text.
- **Result:** all 245 v2.00 usage notes ratified (48 with owner text), 0 pending, 0 stale. With the vocabulary sheets and the confirmation sheet, all v2.00 owner review is complete.

## v2.00 — F20-006 app checks on a rehearsed promotion; usage notes in the app (2026-12-05)

- **Promotion package (F20-004, not written):** the v1.90 promotion gates moved to `web/data/promotion-pipeline.js`; `v190-promotion.js` is a thin configuration with hash-identical output (pinned). `web/data/v200-promotion.js` builds the v2.00 package: 750/750 ready (owner ACCEPT, no pending confirmation, no blocking check, no Master duplicate), V003001–V003750 and S003001–S003750 in selection order, levels N3 713, N4 27, N5 10, tags `v200`, `expansion007`, `source006`. Nothing is written into Master; that needs owner authorization.
- **Rehearsal (`tests/v200-app-rehearsal.test.js`):** an in-memory Master of 3,750 words (current 3,000 plus the package):
  - AC-F20-006-01: the N3 (provisional) filter gains exactly 713 words; the 37 basic-gap words appear under their N5/N4 filters; level chips render the provisional labels for new words.
  - AC-F20-006-03: all 74 new verbs and adjectives (V1 17, V2 10, A-i 3, A-na 44) generate their conjugation forms, each with surface and reading.
  - AC-F20-006-04: usage notes reach the word page and Help search (below).
- **Gap found and fixed (F20-005 display):** the app read usage notes only from the v1.80 browser file, so the 245 ratified v2.00 notes would never have appeared. The shared usage-note pipeline now renders a browser file, `web/data/v200-usage-notes-browser.js`, that merges into the `JapaneseUsageNotes` global after the v1.80 file; `web/index.html` loads it before `app.js`. The word page and Help search now see 353 notes (for example, searching 送る finds the 贈る contrast note, and the 送る page lists it). `scripts/v200-usage-notes.js browser` regenerates the file, and every import rewrites it. The v2.00 notes are all on words already in Master, so they display now, independent of promotion.
- **Not yet checked (need the promoted corpus):** AC-F20-006-02 (progress, goals and planned sessions counting the new words; N5/N4 results unchanged) and AC-F20-006-05 (browser tests at 3,750 words). These run after promotion, which needs a v2.00 promote script modelled on `scripts/v190-promote.js`.
- **Tests:** 374 registered files; full suite passes locally in 2 min 33 s.

## v2.00 — F20-004 promotion of 750 words; F20-006 completed on the promoted corpus (2026-12-05)

- **Authorization:** after the rehearsal, the owner replied "Please go ahead" to "Add the 750 words to Master".
- **Promotion:** `scripts/v200-promote.js` (layout and gates as `scripts/v190-promote.js`; refuses without `--authorized` or `--rehearse DIR`, and refuses unless all 750 pass the gates) wrote `web/data/n3-batch007-v200.js` (batch N3-BATCH-007-V200, V003001–V003750) and `web/data/n3-batch007-v200-examples.js` (S003001–S003750 with primary links), wired them into `web/data/master-vocabulary.js` after the v1.90 batch and into `web/index.html` (scripts and example arrays). Corpus `JE-MASTER-VOCABULARY-N3-3750`; developmentExpansion v2.00.0 (750, target 3,750); previousExpansion v1.90.0. All 3,750 IDs and japanese|kana keys are unique. Levels: N3 713, N4 27, N5 10.
- **Tests updated for 3,750 words:** `tests/helpers/current-corpus.js` (promotedV200, count 3,750); `tests/master-vocabulary.test.js` (expansion counts); `tests/v190-n3-level-app.test.js` (N3 filter 1,715 = 79 + 923 + 713); `tests/v180-grammar-patterns.test.js` excludes v2.00 example files, as it already excluded v1.90 ones, because its claim is about the v1.80 corpus.
- **AC-F20-006-02:** `tests/v200-learning-integration.test.js`: mastery and goals count 3,750 words; for the same history, every pre-v2.00 word's mastery item is identical and the N5/N4 summary for existing words is unchanged; N5/N4 totals grow only by the 37 owner-confirmed basic words; adaptive plans schedule weak new words alongside weak N5 words; planned sessions build over the full corpus.
- **AC-F20-006-05:** the browser tests in the suite pass on the 3,750-word corpus. GitHub CI run 47496302933 on the promotion commit `56de9bf` passed every stage, including the real-browser stages "Verify provisional practice with real browser HTML parsing" and "Verify provisional practice with native keyboard input".
- **Local verifier:** at `56de9bf` (run in a clean temporary worktree, because the main checkout has untracked owner files), stages 1–3 passed (browser corpus generation, generated/source equality, complete test suite); the first required Chrome stage failed because headless Chromium on this WSL machine never completes a page, even a one-line test page and with GPU, single-process and old-headless flags. The same stage fails identically on `main` (`1c36902`, before any v2.00 change), so it is an environment problem, not a v2.00 regression. The Chrome stages are covered by CI above; a full local verifier pass needs a working local Chrome (`CHROME_BIN`).

## v2.00 — R20-002 documentation alignment (2026-12-05)

- `README.md`: status shows v1.90.0 as the latest release and v2.00 as in development (750 words promoted on the branch; version, merge, tag and release await owner approval). The old "Current release and development status" section (v1.50/v1.60) is renamed "Historical status: v1.50–v1.60" so it is not read as current.
- `docs/roadmap.md`: the old v1.50 status section is marked historical; the v2.00 section is marked in development; R20-002, F20-003, F20-005 and F20-007 are checked; the F20-002 line gives the levels before and after the owner's confirmations.
- `docs/requirements/v2.00-requirements.md`: traceability shows R20-002 and F20-001 to F20-007 implemented.
- `PROJECT_MEMORY.md`: header and "Current state" lead with v2.00 in development and the remaining owner approvals.
- `docs/releases/v2.00.0.md`: **draft** release notes (AC-R20-002-02), marked not released. They give the promoted count, levels, usage-note count, owner decisions and verification so far, including that the local Chrome stages are still owed for AC-R20-004-02.
- Correction: the registered suite has 375 test commands (an earlier summary to the owner said 376).

## v2.00 — local verifier passes all 15 stages (2026-12-05)

- Cause of the earlier local Chrome failure: full Playwright Chromium (builds 1228 and 1234) never completes a page on this WSL machine, even with GPU, single-process or old-headless flags, outside the sandbox too. Playwright's **Chromium headless shell** (`~/.cache/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-linux64/chrome-headless-shell`) works: the DOM test takes 9 s, the keyboard test 49 s, and the study UI test under 1 s.
- `CHROME_BIN=<headless shell> node scripts/v170-verify-local.js`, run in a clean temporary worktree of `b7eb302` (the main checkout has untracked owner files): **all 15 stages pass**, "PASS: local verification at b7eb302834b2e0e4828335df73109390f4f61ce5". The temporary worktree and branch were removed afterwards.
- AC-R20-004-02 is met for this commit; it is rerun on the release candidate after the version change.

## v2.00 — R20-003 version identity 2.00.0 (2026-12-05)

- Owner approval: "Yes" to "Should I set the version to 2.00.0?"
- `package.json` version `2.00.0`; the three browser labels in `web/index.html` (title, header, footer) read `v2.00.0`.
- `tests/v200-version-identity.test.js` replaces `tests/v190-version-identity.test.js` in `npm test`; the v1.90 test is listed as retired in `docs/development/retired-tests.md` (it pins 1.90.0 and now fails by design).
- Note: "2.00.0" follows the approved requirement and the project's version naming. npm accepts it for this private, unpublished package (`npm test` runs normally); strict semver would normalise it to 2.0.0.

## v2.00.0 released (2026-12-05)

Under the owner's authorizations ("Please go ahead" for the promotion, "Yes" to the version change, and "Merge into main, tag and release v2.00.0"):

- Release candidate `d36a91fea6941cfd44df805fcdae1fb971da1bda`: full `npm test` (375 commands) passed; the 15-stage local verifier passed (with the Chromium headless shell as `CHROME_BIN`, in a clean temporary worktree); GitHub CI run 47500597282 passed.
- PR #88 was marked ready and merged with a merge commit as `930af676323802d1e974c6bb96433be0c19f6302` (parents `1c36902`, `d36a91f`; `--match-head-commit` on the verified commit). The merged tree is identical to the verified commit (`a157dc7`).
- Annotated tag `v2.00.0` on `930af67`; GitHub release "Japanese Engine v2.00.0 — second N3 expansion (3,750 words)" published, with the text of `docs/releases/v2.00.0.md`.
- This record (`docs/v2.00.0-release-record`): the release notes are marked published, and README, roadmap, requirements and `PROJECT_MEMORY.md` describe v2.00.0 as released. Merging it needs owner approval.

## Owner working agreements carried into `main` (2026-12-05)

- The "Owner working agreements" section of `PROJECT_MEMORY.md` existed only on the unmerged branch `feature/v2.00-requirements` (draft PR #85, commit `17d9646`). It is copied verbatim into `main`'s `PROJECT_MEMORY.md`, before "Current state", at the owner's request.
- The rest of that branch is superseded: its v2.00 requirements draft became the approved `docs/requirements/v2.00-requirements.md` (PR #87), and its pause-point note is obsolete. PR #85 is closed and the branch deleted.
- Following the agreement's housekeeping rule, the `*:Zone.Identifier` files in `docs/reviews/owner-sheets/` were deleted. **Correction:** 26 of them had been committed by mistake in the version-change commit `d36a91f` (`git add … docs …` staged the whole directory, bypassing the exclude pattern used in earlier commits), so they are part of the v2.00.0 release. Each contains only `[ZoneTransfer] ZoneId=3` (no URLs or other data). They are removed from the repository here, and `.gitignore` now ignores `*:Zone.Identifier`. The published v2.00.0 tag is left unchanged.

## v2.10 — R21-001 requirements draft (2026-12-07)

At the owner's request ("draft v2.10 requirements covering all three"), Claude (Opus 5.5) drafted `docs/requirements/v2.10-requirements.md` on `feature/v2.10-requirements`, modelled on the v2.00 document. Status: **DRAFT, awaiting owner approval**; nothing is implemented.

- **Scope:** N3 grammar (F21-001 inventory and owner selection, F21-002 engine, F21-003 explanations, grammar examples and Help topics, F21-004 Practice), usage notes from the 245 v2.00 teaching notes (F21-005), and a selection-yield study (F21-006). The draft recommends no new Master words in v2.10 (OD-4).
- **Baseline measured on `25cd75e`:** Master 3,750 (JLPT N5 648, N4 1,466, N3 1,636); 36 grammar patterns, none N3, 12 explained; 353 usage notes; 375 registered test commands. Commonly taught N3 constructions are rare in the 3,750 Core Examples (～ために 31, most others 0–8), so the draft proposes new grammar example sentences (`SG` IDs) rather than relying on Core Examples. Of the 14,160 unjudged Source006 candidates, 1,912 are band 49 (news1/ichi1 without a newspaper rank) from position 13,453.
- **Open owner decisions:** OD-1 to OD-8, each with a recommendation (12 patterns, owner-selected from a ranked inventory, "N3 (provisional)", about 10 owner sheets in total).
- **Approved 2026-12-07:** the owner replied "accept all recommendations". The document is marked APPROVED, section 9 records the resolutions, and R21-001 is approved. Implementing the approved scope may proceed; merging this document (PR #91), version change, tag and release still need explicit owner approval.

## v2.10 — F21-007 tooling, F21-005 usage notes, F21-001 grammar inventory (2026-12-07)

Work is on `feature/v2.10-n3-grammar` (from the approved requirements branch).

- **F21-007 (AC-01):** `scripts/v170-verify-local.js` accepts `feature/v2.10-*` branches.
- **F21-005:** `web/data/v210-usage-notes.js` configures the shared `usage-note-pipeline.js` for v2.10 (`V210`), mapping the 245 v2.00 teaching notes (`v200-effective-entries.js` `prepare().guidance`) to their Master words through `v200-promotion.js`, bound to Master V000001–V003750. `web/data/v210-usage-note-drafts.js` (AI, claude-opus-5-5) holds 235 drafts, UN000354–UN000588: PATTERN 152, CONTRAST 72, COMPOUND 6, REGISTER 5. Ten notes are recorded in `NOT_DRAFTED` with reasons: 殺す and 襲う ask only for forms the Conjugation Engine already generates; 王国, 砂漠, 運命, 産地, 古典, 大工 and 国旗 accept the entry and give no further guidance; 塔's same-reading Master word is the verb 問う, so there is no contrast to draft. Owner notes forbidding a する form are kept (最新, 睡眠, 問い). Twenty partner words are not in Master and stay text only; among them are basic words that Master lacks (目, 米, 中国, 泊まる, 匂い), which is evidence for F21-006.
- **Owner sheets:** `docs/reviews/owner-sheets/V210-USAGE-SHEET-001`–`006` (5 × 40 + 35 rows). Import with `node scripts/v210-usage-notes.js import <csv> --date YYYY-MM-DD`. The browser file `web/data/v210-usage-notes-browser.js` (no notes yet) loads after the v2.00 file in `web/index.html`.
- **F21-001:** `web/data/v210-grammar-inventory.js` lists 32 AI-proposed candidates (no outside list cited), each with English and Chinese meanings, the controlled forms a generator would use or the reason it is detection-only (for example ～てある needs transitivity, which Master does not record), and evidence counted by text search: Core Examples, the 353 ratified usage notes and the 245 teaching notes. Overlaps with GP000020, GP000027 and GP000029 are excluded. Ranked by evidence: ～ために 24, passive with に 24, ～ことがある 14, ～てしまう 12, ～によって 10, ～てある 8, ～間に 7, ～ておく 6 … The search patterns were tightened after spot checks (生まれました and 含まれます are not passives; 間に合う and 時間に are not ～間に).
- **Selection sheet:** `web/data/v210-grammar-selection.js` and `scripts/v210-grammar-selection.js`; `docs/reviews/owner-sheets/V210-GRAMMAR-SELECTION-SHEET-001.csv` (32 rows) is open. Decisions are SELECT, NOT NOW or REVISE (with a note); ambiguous answers (including ACCEPT) and stale rows are refused. Claude's recommendation column (12 SELECT: the 12 best-evidenced, with ようになる in place of 使役Vて＋ください so that ようにする and ようになる are taught together) is shown but is not a decision. SELECT rows get GP IDs from GP000037 in rank order.
- **Tests:** `tests/v210-usage-notes.test.js` and `tests/v210-grammar-selection.test.js` (registered; 377 commands). Full `npm test` passes in 2 min 56 s.

## v2.10 — F21-006 selection-yield study (2026-12-07)

- **Data:** `web/data/v210-selection-study.js` compares three orderings of the 14,106 unjudged Source006 candidates that are not in Master (positions 6,110 onward; 54 now-Master words excluded): A, the current newspaper rank; B, band 49 first (news1/ichi1 without a newspaper rank); C, ichi1 candidates in rank order. Claude (Opus 5.5) judged the first 300 of each (897 distinct candidates) with the v1.90/v2.00 codes. Source006's records hash is checked, and the v1.90 and v2.00 selections are unchanged.
- **Result:** A selects 16 (5.3%, all N3; mostly above-N3 and journalese skips); B 249 (83.0%: N5 5, N4 39, N3 205, mostly everyday loanwords); C 166 (55.3%: N5 2, N4 7, N3 157). 素晴らしい and 下さる are Master words written in kana (V000889, V000769) and are coded M; every other same-reading pick was checked and is a different word.
- **Findings:** the newspaper ranking is exhausted; Master lacks everyday loanwords (it has 99 katakana headwords) and some basic kanji words whose newspaper rank is low (目, 泊まる, 匂い); 15 band-49 skips are loanwords with old kanji headwords (型録 for カタログ), which a kana-headword rule for "usually kana" entries would recover.
- **Report:** `docs/development/v210-selection-yield-study.md` recommends, for the next vocabulary release (owner decision), an ichi1-first ordering that includes band 49 and a kana-headword rule; no new source snapshot. Nothing from the study is learner-facing.
- **Tests:** `tests/v210-selection-study.test.js` (registered; 378 commands).

## v2.10 — owner sheets returned: usage notes and grammar selection imported (2026-12-07)

- **Housekeeping:** the owner's `*:Zone.Identifier` files in `docs/reviews/owner-sheets/` were deleted (not committed).
- **Usage sheets 001–006:** all 235 rows ACCEPT, each with a note; imported with `scripts/v210-usage-notes.js import`. Dispositions in `web/data/v210-usage-note-revisions.js`:
  - 23 TEXT_REVISED with the owner's replacement Chinese and English text, applied verbatim. Sentences addressed to the drafter ("Prefer this precise crossing example…", "Prefer 商品を値下げする…", "Compare nouns with nouns…", "Keep distinct readings…") and the "Retain source identity check…" line are left out. Every Japanese term in the new English appears in the Chinese, except that the owner's 何より text writes 何よりも in English and 何より（も） in Chinese (same meaning; kept verbatim).
  - 9 notes ask for a change without giving the wording (流行: add はやる; 真実: do not imply the truth is always hidden; 点検: 檢查／檢點 rather than 檢修; 役者: film and TV too; 幼稚園: add 幼兒園; 休憩 and 間隔: 10分 rather than 十分; 品質: services too; 青春: need not be nostalgic). Claude completed the wording; under the working agreement these go on `docs/reviews/owner-sheets/V210-USAGE-CONFIRM-SHEET-001.csv` (9 rows; `web/data/v210-usage-confirm.js`, `scripts/v210-usage-confirm.js`) and stay hidden from learners until confirmed. The shared usage-note pipeline gained an optional `held()` hook for this (default none, so v1.80/v2.00 output is unchanged).
  - 203 NO_CHANGE, the note summarised. Notes phrased as optional ("上達した is also common", "Japanese apricot or ume also useful") leave the text as it is.
  - Result: 226 v2.10 usage notes are learner-facing (word pages and Help search; 579 in all), 9 wait for confirmation.
- **Grammar selection sheet 001:** every row was answered ACCEPT, with a note that names the decision ("Owner: Accept SELECT…" / "Owner: Accept NOT NOW…"), always matching Claude's recommendation. The importer now resolves ACCEPT to the recommendation only when the note names that same decision, and refuses it otherwise; the stored decision is the resolved one, with `ownerAnswer: "ACCEPT"`. Result: 12 SELECT, 20 NOT NOW (kept as deferred candidates, not rejected). GP IDs in rank order: GP000037 ～ために, GP000038 Nに＋受身, GP000039 ～ことがある, GP000040 ～てしまう, GP000041 ～によって／による (detection-only), GP000042 ～てある (detection-only), GP000043 ～間（に） (detection-only), GP000044 ～ておく, GP000045 ～ようにする, GP000046 ～ことになる, GP000047 ～そうだ (appearance), GP000048 ～ようになる.
- **Binding grammar notes for F21-002/003:** corrected pattern forms and meanings (によって: by means of / depending on / due to / by (agent), 藉由～／依～而異／由於～／由～（動作者）; 間（に）: Vている／Vる／Nの＋間／間に, 在～期間持續……／在～期間內發生……; ておく zh 事先～／先～好／讓～維持原狀; てしまう zh ～完了／徹底～了／不小心或遺憾地～了（依語境）; ことになる zh 決定將～／結果就會～; そうだ: Vます語幹／い形容詞のいを除いた形／な形容詞語幹＋そうだ（様態）, with よさそう, なさそう and negatives as separate rules; ようになる: Vる／Vない（可能形を含む）＋ようになる). Generation limits: passive and ようにする must not be generated for semantically incompatible verbs; てある, によって and 間（に） stay detection-only; そうだ needs adjective stems as well as CF002.

## v2.10 — F21-002: N3 (provisional) patterns in the registry and Grammar Engine; verb-limits sheet (2026-12-07)

- **Registry:** `web/grammar-patterns.js` appends GP000037–GP000048 in the owner's rank order, `jlpt:'N3'`, `curriculumLevel:'N3-provisional'`, each with `generation` (generative | detection-only). Forms and meanings follow the binding notes on V210-GRAMMAR-SELECTION-SHEET-001 (によって, 間（に）, てしまう, ておく, ことになる, そうだ, ようになる). GP000001–036 are unchanged; five N4 tests that pinned the registry at exactly 36 now check the N5/N4 prefix (36, contiguous, ending at GP000036).
- **Grammar Engine:** `V210_IDS` (9 generative) and `V210_DETECTION_ONLY` (GP000041 によって, GP000042 てある, GP000043 間（に）, which refuse generation). Every input comes from controlled output: CF001 dictionary, CF003 ない, CF009 て, CF010 potential, CF011 passive, CF002 ます-stem, and the adjective engine's adverbial form for the そうだ stems (高そう, 静かそう; いい／よい → よさそう, so かっこいい → かっこよさそう). Options: `polite`, plus `variant` (`negative` for ことがある, ようにする, ことになる, ようになる; `potential` for ようになる). そうだ is not generated for かわいい (かわいそう is a different word) or colour adjectives; this goes to the owner on the grammar review sheet. `applyAll` adds v2.10 patterns only with `includeV210`, so Practice is unchanged until F21-004.
- **Verb limits (owner decision 2026-12-07: reviewed exclusion list):** Master has no volitionality field. Following the owner's notes (ために: a goal the person controls; ようにする: deliberate effort or habit; passive: no incompatible argument structures, 雨に降られた allowed), Claude drafted `web/data/v210-verb-limits.js`: 145 of 660 verbs (NONVOL 116, HONORIFIC 13, RELATIONAL 15), each with ALLOW/EXCLUDE for ために, ようにする, ないようにする and the passive. Examples: 分かる, 見える, 聞こえる, 間に合う, できる allow 〜ようにする ("make it so that"); 疲れる, 太る, 落ちる … allow only the negative; 降る and 倒れる allow the adverse passive. Unlisted verbs are allowed. **Until every row is ACCEPTed on `docs/reviews/owner-sheets/V210-VERB-LIMITS-SHEET-001.csv` (145 rows), GP000037, GP000038 and GP000045 are not generated for any verb.** Script: `scripts/v210-verb-limits.js status | sheet | import`.
- **Tests:** `tests/v210-grammar-engine.test.js` (registry vs owner selection, generation spot checks, closed-until-confirmed gating, limit rows honoured, sheet currency, synthetic import).
- **Remaining in F21-002:** sentence detection rules for the 12 patterns in `web/sentence-engine.js` (needed for AC-F21-003-03).

## v2.10 — confirmation sheet and verb-limits sheet returned (2026-12-07)

- `*:Zone.Identifier` files deleted.
- **V210-USAGE-CONFIRM-SHEET-001:** all 9 ACCEPT. The 真実 note gave exact wording for the 事実 half ("實際存在或發生的事實" / "something that actually exists or happened"). It is applied verbatim through `AMENDMENTS` in `web/data/v210-usage-note-revisions.js`, layered on the confirmed text, so the recorded confirmation snapshots stay valid. The other notes confirm the drafts. **All 235 v2.10 usage notes are now learner-facing (588 usage notes in all).**
- **V210-VERB-LIMITS-SHEET-001:** all 145 ACCEPT. 76 rows are "Accept with correction", each setting one or more flags to ALLOW under the condition "ALLOW is for context-validated examples/templates only; if unsupported, retain EXCLUDE for automatic generation". These are recorded as a third value, **CONTEXT**, in `OWNER_CONTEXT` (`web/data/v210-verb-limits.js`), layered on the reviewed draft. CONTEXT means usable in owner-reviewed example sentences and never generated automatically; the Grammar Engine generates only on ALLOW. The test checks `OWNER_CONTEXT` against the flags named in the stored notes. Other notes confirm the limits as conservative register or generation controls, not grammatical prohibitions (honorific and humble verbs; 失う: 命が失われる is normal, but fixed Nに agent templates are awkward). Effective table: 35 ALLOW, 102 CONTEXT, 443 EXCLUDE flags across the 145 listed verbs. Unlisted verbs are allowed. ために, ようにする and the passive are now open in the engine (`options.limits = effective()`); Practice wiring is F21-004.

## v2.10 — F21-002 complete: detection rules for GP000037–048 (2026-12-07)

- **Detection** (`web/sentence-engine.js`, `V210_RULES`): one rule per pattern, kept apart from the N5/N4 rules and used only with `detectGrammarPatterns(j,{includeV210:true})`. So GP000001–036 results cannot change, and N3 detections reach learners only once wired in after owner review (F21-003/004). AC-F21-002-05: a hash of GP000001–036 detection over all 3,750 Core Examples, taken before the rules were added (`31006bff…`), is pinned. The 12 existing generators stay pinned by `tests/v180-grammar-patterns.test.js`.
- **Boundaries:**
  - ために: excludes cause readings (ている／いる／ある／できる＋ために, cause nouns such as 雨の／事故の).
  - Passive:
    - Matches a passive after any に phrase. This is mostly the agent, but also time or place (三時に変更された); the owner reviews the linked Core Examples on the grammar sheets.
    - ら＋れ is passive only in past／て forms, since the non-past and negative are usually the potential (耐えられます, 出られません).
    - Excludes 生まれる, 含まれる, 恵まれる, もたれる and standalone ばれる.
  - ことがある: excludes Vた (experience).
  - によって: excludes によると／によれば.
  - てある: excludes copula である.
  - 間（に）: excludes 間に合う, この間, いつの間にか and AとBの間.
  - そうだ: stems only, so plain form＋そうだ (hearsay), ごちそう and かわいそう are excluded. Stems ending in い (買いそう) are not matched, since 高いそうだ is hearsay.
- **Core Examples detected** (every hit read by hand): ために 24, passive 32, ことがある 14, てしまう 12, によって 5, てある 4, 間（に） 6, ておく 6, ようにする 5, ことになる 5, そうだ 4, ようになる 3 (120 detections).
- **AC-F21-002-03:** every applicable Master word generates each generative pattern, in every variant, with a kana reading. The only refusals are owner-confirmed verb limits, the そうだ adjective exclusions, and potentials the Conjugation Engine marks not applicable (ある, 関する …) or restricted (5 verbs, refused for ようになる to stay conservative).
- **Labels:** the passive and ようになる English labels are restored to the selection-sheet text exactly. The てしまう and 間（に） English labels were reworded by Claude from the owner's notes and go on the first grammar review sheet for confirmation.
- Tests: `tests/v210-grammar-detection.test.js`.

## v2.10 — F21-003 drafts: explanations, SG examples, grammar sheets 001–002 (2026-12-07)

- **Drafts** (`web/data/v210-grammar-drafts.js`, AI-drafted by Claude, claude-opus-5-5):
  - One bilingual explanation per pattern. It becomes Help topic HT000072–HT000083 and the pattern's Rule Explanation, and covers formation, meaning and the confusions named in the owner's selection notes.
  - Three example sentences per pattern, SG000001–SG000036 (Japanese, spaced kana line, English, Traditional Chinese).
  - Two detected Core Examples linked per Help topic.
  - Every example word is in Master. Examples were reworded around basic words Master lacks (日本, 前, 中, なる, 日曜日, メモ, ビール, スマホ; cf. the selection-yield study). Ambiguous headwords are linked explicitly (開ける V000125, バス V000471, 空 V000164, 子供 V000111).
- **Checks** (all pass):
  - Each example is detected as its own pattern and no other N3 pattern.
  - Each kana line passes the v1.90 kana-run check.
  - Each linked Core Example is detected as the pattern.
  - Every Japanese form in an English explanation also appears in the Chinese.
  - ために and passive examples use only verbs the confirmed limits ALLOW.
  - Detection-only patterns say so in their explanation.
- **Review** (`web/data/v210-grammar-review.js`, `scripts/v210-grammar-review.js`):
  - 51 items: 12 explanations, 36 examples, 2 LABEL rows (the てしまう and 間（に） English labels Claude reworded from the owner's notes) and 1 GENERATION row (そうだ not generated for かわいい or colour adjectives).
  - Sheets: `V210-GRAMMAR-SHEET-001` (GP000037–042, 25 rows) and `-002` (GP000043–048, 26 rows).
  - Decisions are ACCEPT, REVISE or REJECT. REVISE and REJECT need a note. An ACCEPT with a note becomes learner-facing only once it has a disposition in `web/data/v210-grammar-revisions.js`.
- **Help wiring:** `web/data/v210-grammar-browser.js` is generated with accepted content only. It loads before `help-topics.js`, which appends its topics. It is empty now, so Help still has 71 topics. `tests/help-ui.test.js` now pins `help-topics.js?v=2101` and the load order.
- Tests: `tests/v210-grammar-review.test.js`.

## v2.10 — grammar sheets 001–002 returned: 51 ACCEPT, 16 owner corrections applied (2026-12-08)

- **Imported** `V210-GRAMMAR-SHEET-001` (25) and `-002` (26) with `--date 2026-12-08`: all 51 ACCEPT, every row with a note. 16 notes are "Accept with correction"; the other 35 confirm the draft.
- **Dispositions** (`web/data/v210-grammar-revisions.js`, all 51; generated from the drafts by exact-substring replacement, each phrase checked to occur once):
  - 16 TEXT_REVISED, applied with the owner's wording:
    - 9 explanations: HT000072, HT000073, HT000074, HT000077, HT000078, HT000080, HT000081, HT000082, HT000083.
    - 5 examples: SG000012 (会議に遅れる instead of バスに遅れる; word links refreshed to 寝坊 V001008, 会議 V000706, 遅れる V000677), SG000014 (zh 損害), SG000017 (お茶は冷蔵庫で冷やしてあります), SG000025, SG000035 (translations).
    - The GP000043 English label.
    - The GP000047 そうだ generation reason. The exclusion list is unchanged: かわいい and six colour adjectives, now described as conservative generation exclusions, not grammatical prohibitions.
  - 35 NO_CHANGE.
  - **Claude's wording, for the owner to check:** two notes gave the English only, and Claude wrote the Chinese. HT000081: ことにする 著重做出決定這個動作，並不表示決定者不同. HT000083: the ようになる／ようにする contrast, reusing the owner's HT000080 Chinese 著重有意識的努力或安排. HT000078's examples are kept inside the owner's new English sentences, as the note asked.
- **Labels:** `LABELS` in `v210-grammar-drafts.js` now stores the `proposed` text that went on the sheet, so its review snapshot stays fixed. The registry (`web/grammar-patterns.js`) carries the effective label: GP000043 labelEn is now the owner's text. The test checks that registry = accepted effective label.
- **Browser data:** revised examples carry `words`; `browserData` uses them for `vocabularyIds`.
- **Learner-facing:** 51/51 items. Help now has 83 topics: 71 + HT000072–HT000083 (N3, AI-drafted, owner-reviewed). Cache-bust: `grammar-patterns.js?v=2102`, `v210-grammar-browser.js?v=2102`.
- **Tests:**
  - `tests/v210-grammar-review.test.js` now checks the owner-revised content with the same checks as the drafts:
    - kana line;
    - detected as its own pattern only;
    - word links are Master entries whose stems appear in the sentence;
    - every English Japanese form also appears in the Chinese;
    - the detection-only wording.
  - The Help count and contiguity pins moved from 71 to 83 (`help-topics`, `source005-lexical-help`, `source005-semantic-help`).
  - Full `npm test` passes.
- **Next:** F21-004 (Practice and Planned Sessions for the N3 patterns).

## v2.10 — F21-004: N3 grammar in Practice and Planned Sessions (2026-12-08)

- **Verb limits in the page:** `scripts/v210-verb-limits.js browser` writes `web/data/v210-verb-limits-browser.js`, the owner-confirmed effective table (`import` now also rewrites it). It loads after `grammar-engine.js` and before Rule Explanation and Planned Session. The Grammar Engine still refuses ために, ようにする and the passive when no limits are passed.
- **Variants:** `JapaneseGrammarEngine.V210_VARIANTS` lists the practised variants of each pattern:
  - ことがある, ようにする, ことになる: dictionary form, negative.
  - ようになる: potential first, then dictionary form, negative.
  - The other patterns have one form.
- **AC-F21-004-01, manual Practice:**
  - The pattern menu offers 21 patterns: the earlier 12 plus the 9 generative N3 ones. The detection-only three are not offered.
  - An N3 exercise draws the next word the pattern applies to under the limits: verbs, plus い/な-adjectives for ～そうだ. The variant rotates with the question number.
  - The prompt names the input form when a pattern has several (辭書形 / ない形 / 可能形).
  - `createGrammarRecall` takes an optional `options` argument and records `grammarVariant`. Earlier patterns build identical exercises.
  - Rule Explanation (`web/rule-explanation.js`) regenerates the answer with the same limits and variant. It cites the pattern's owner-accepted Help topic (HT000072+), or reports unavailable if the answer or variant does not match.
- **AC-F21-004-02, Planned Sessions:**
  - The Session start panel has a checkbox "包含 N3 文法（暫定）/ Include N3 grammar (provisional)". It is off by default and remembered under `japanese-engine-n3-grammar-v1`.
  - With the option on (`create(..., {n3Grammar:true})`), verb items rotate across the original six plus every N3 pattern the word takes, and adjective items across the v1.80 five plus ～そうだ. Noun items are unchanged.
  - Unseen N3 patterns win the unseen tie-break, so an N3 learner meets them first.
  - Each N3 item stores a `grammarVariant`. The variant rotates with practice and allocation counts and skips variants the word does not take.
  - The session saves `n3Grammar: true`. Restore keeps or validates the saved pattern and variant, falling back per word class.
  - **With the option off, sessions are byte-identical to v2.00:**
    - checked against the previous `planned-session.js` on 300 random plans and histories, some with N3 attempts, and on restore;
    - the fingerprint `f10622a9…` is pinned.
- **AC-F21-004-03:** Progress records an N3 answer as a `grammar-recall` attempt with its pattern ID and input form. Earlier attempts and engines are unchanged.
- **AC-F21-004-04:**
  - Detection-only patterns are never generated.
  - `analyze()` now reports N3 detections, all 12 patterns, in a separate `n3GrammarPatternIds`. The word page lists them with the example's other patterns.
  - `grammarPatternIds` and traceability stay N5/N4, so sentence learning evidence is unchanged.
- **Cache-bust:** grammar-engine, practice-engine, rule-explanation, planned-session, sentence-engine `?v=2102`; `app.js?v=2103`. The new app code sits inside `practiceExercise`, `renderPractice`, `makeSessionExercise` and `renderSession`, because tests extract those functions.
- **Tests:**
  - New `tests/v210-practice-sessions.test.js`:
    - 9,028 word/variant exercises, each answer equal to the engine output and explained by the right Help topic;
    - the limits hold;
    - the default-session fingerprint;
    - N3 session allocation and restore;
    - progress;
    - detection-only behaviour;
    - in-page checks of Practice (all 9 patterns answered and recorded) and of an N3 session.
  - Full `npm test` passes in 3 min 21 s.
- **Design choice (Claude):** the N3 option is a learner opt-in on the session start, per AC-F21-004-02's "N3 filter or goal". The owner can ask for a different trigger, such as an N3 vocabulary filter or goal.
- **Next:** R21-002 documentation alignment, then the owner's approval for version 2.10.0 (R21-003) and the release steps (R21-004).

## v2.10 — grammar confirmation sheet, OD-5 usage-note link, R21-002 documentation (2026-12-08)

- **Correction to the sheets 001–002 entry above:**
  - The owner working agreement in `PROJECT_MEMORY.md` says wording Claude completes or interprets from a note goes on a confirmation sheet first. Three explanations were made learner-facing without one:
    - HT000078: the owner's English restructured around the kept examples;
    - HT000081: the ことにする contrast in both languages, and the Chinese;
    - HT000083: the Chinese contrast, and the English sentence about gradual change fitted into the text.
  - They are now held:
    - `web/data/v210-grammar-confirm.js` lists them, with `CONFIRM` in `v210-grammar-revisions.js` describing exactly what Claude wrote.
    - `accepted()` leaves out held items, and `status()` reports `awaitingConfirmation`.
    - `scripts/v210-grammar-confirm.js sheet | import` handles the sheet, with the same import rules as the usage confirmation sheet: ACCEPT or REVISE with a reply; ambiguous answers and stale rows are refused.
  - Exported `docs/reviews/owner-sheets/V210-GRAMMAR-CONFIRM-SHEET-001.csv` (3 rows). Until it returns:
    - 48/51 items are learner-facing and Help has 80 topics.
    - The Rule Explanation for ことになる (GP000046) and ようになる (GP000048) reports "unavailable". Their exercises still work.
    - HT000078 (間（に）, detection-only) is not in Help.
  - The Help tests now derive the v2.10 count from the generated browser file and require HT000001–071 contiguous, with v2.10 topics in order within HT000072–083. The F21-004 test allows held topics.
- **AC-F21-005-05 (OD-5), previously not implemented:**
  - The six teaching notes that name a grammar construction are ～てある (倉庫), ～てもらう (修理), ～と共に (共に), 二度と～ない (二度), 徐々に～なる (徐々に) and 延期になる (延期). Only ～てある was selected.
  - 倉庫's usage note UN000494 now carries `grammarRefs: ['GP000042']`. The word page shows the HT000077 Help button beside the note, using the delegated `data-help-id` handler.
  - The shared pipeline writes `grammarRefs` only when present, so the v1.80 and v2.00 browser files are byte-identical.
  - The other five stay usage notes only.
- **R21-002:**
  - README status: v2.10 in development, draft PR #92.
  - Roadmap: new v2.10 section.
  - Requirements status table: F21-001/002/005/007 implemented; F21-003 notes the confirmation sheet; R21-002 implemented.
  - Draft `docs/releases/v2.10.0.md`: patterns, usage-note counts, the study's result, owner decisions, and verification still to come.
- Cache-bust: `v210-usage-notes-browser.js?v=2102`, `app.js?v=2104`. Full `npm test` passes.
- **Next:**
  - the owner returns `V210-GRAMMAR-CONFIRM-SHEET-001`;
  - then version 2.10.0 (R21-003, owner approval);
  - release acceptance (R21-004);
  - merge, tag and release, each with owner approval.

## v2.10 — grammar confirmation sheet returned (2026-12-08)

- `V210-GRAMMAR-CONFIRM-SHEET-001`: HT000078, HT000081 and HT000083 all ACCEPT. The notes confirm the proposed text without changes. Imported with `node scripts/v210-grammar-confirm.js import … --date 2026-12-08`, which rewrote `web/data/v210-grammar-browser.js` (`?v=2103`).
- All 51 grammar items are learner-facing, and Help has 83 topics (HT000072–HT000083 live). The ことになる and ようになる Rule Explanations are available again.
- All v2.10 owner review is complete: usage sheets 001–006, the usage confirmation sheet, the grammar selection sheet, the verb-limits sheet, grammar sheets 001–002 and the grammar confirmation sheet.
- Next: the owner's approval for version 2.10.0 (R21-003), then release acceptance (R21-004) and merge, tag and release, each with owner approval.

## v2.10 — R21-003 version identity 2.10.0 (2026-12-08)

- Owner approval: "Yes" to "Shall I set the version to 2.10.0 on the feature/v2.10-n3-grammar branch?"
- `package.json` version is `2.10.0`. The three browser labels in `web/index.html` (title, header, footer) read `v2.10.0`.
- `tests/v210-version-identity.test.js` replaces `tests/v200-version-identity.test.js` in `npm test`. The v2.00 test is listed as retired in `docs/development/retired-tests.md`; it pins 2.00.0, so it now fails by design.
- Next: R21-004 release acceptance (npm test, the 15-stage local verifier, GitHub CI on PR #92). Merge, tag and release each need the owner's approval.

## v2.10 — R21-004 release acceptance on 7cced7f (2026-12-08)

- **`npm test`:** passes.
- **Local verifier:** `CHROME_BIN=<Playwright chromium headless shell 1234> node scripts/v170-verify-local.js` passes all 15 stages.
  - Output: "PASS: local verification at 7cced7fefe7978eb7c2bd20f7898e744ee8b97ed".
  - Node v24.16.0, 304 s, results in `/tmp/v170-local-verification-j0tLSZ/`.
  - The verifier refuses a detached HEAD, so it ran on a temporary branch `feature/v2.10-verify-7cced7f` in a clean worktree; both were removed afterwards.
- **GitHub CI:** "Full regression (Node 22)" run 48016934103 on PR #92 head `7cced7f` passed.
- **Release notes:** the verification section is filled in. This record is a documentation-only commit after `7cced7f`; CI reruns on it.
- **Next:** the owner's approval to merge PR #92 into `main`, tag `v2.10.0` and publish the GitHub Release.

## v2.10 — release record (2026-12-09)

- **Owner approval:** "Yes, approve all three" to merging PR #92 into `main`, tagging the merge commit `v2.10.0` and publishing the GitHub Release.
- **Merge:** PR #92 merged into `main` as `a8fd4154de799890a90a1db412b6fb6e681a655f` (merge commit; parents `25cd75e` and `05580f6`). Its tree `b329bff` is identical to `05580f6`, which differs from the verified `7cced7f` only in documentation; CI run 48018195516 passed on `05580f6`.
- **Tag:** annotated `v2.10.0` on `a8fd415`.
- **GitHub Release:** "Japanese Engine v2.10.0 — N3 grammar and usage notes", marked latest, body from `docs/releases/v2.10.0.md`.
- **Records:** release notes marked published; README, roadmap, v2.10 requirements and `PROJECT_MEMORY.md` describe v2.10.0 as the latest release. All v2.10 authorizations are used up.

## v2.20 — R22-001 requirements draft (2026-12-09)

- Owner choice: "Yes, draft v2.20 requirements with A + C": vocabulary expansion by the v2.10 study method (A) and explanations for the 24 N5/N4 grammar patterns that have none (C). More N3 grammar (B) is proposed for v2.30; the guidance on v2.10 sheets (D) stays recorded for later.
- Draft: `docs/requirements/v2.20-requirements.md` (F22-001 to F22-007, R22-001 to R22-004, open decisions OD-1 to OD-9 with recommendations). Branch `feature/v2.20-requirements`.
- Baseline figures measured on `ea41212`: Core Example occurrences of the 24 patterns (9 have fewer than 3); 2,684 Source006 pairs carry JMdict `uk`; 99 katakana headwords in Master; 382 registered test commands.
- Next: the owner's decisions on OD-1 to OD-9. Implementation starts only after approval.

## v2.20 — R22-001 requirements approved (2026-12-09)

- Owner approval: "accept all recommendations" (OD-1 to OD-9). Document status APPROVED.
- Implementing the approved scope is authorized. Promotion into Master, merges, version change, tag and release each need explicit owner approval.
- Next: work branch `feature/v2.20-everyday-vocabulary`; R22-002 documentation alignment and F22-007 tooling, then F22-005/006 (grammar sheet first, OD-7).

## v2.20 — R22-002 documentation alignment, F22-007 verifier branch rule (2026-12-09)

- Work branch `feature/v2.20-everyday-vocabulary` (from the approved requirements branch).
- `scripts/v170-verify-local.js` accepts `feature/v2.20-*` branches.
- README, roadmap (new v2.20 section) and `PROJECT_MEMORY.md` describe v2.10.0 as released and v2.20 as current; draft release notes `docs/releases/v2.20.0.md`.
- Next: F22-005 grammar drafts for the 24 N5/N4 patterns and the grammar sheet (OD-7: grammar first).

## v2.20 — F22-005 grammar drafts and V220-GRAMMAR-SHEET-001; shared grammar review code (2026-12-09)

- **Drafts** (`web/data/v220-grammar-drafts.js`, AI-drafted by Claude Opus 5.5): 24 bilingual explanations (HT000084–HT000107) for GP000007–013, 015–020, 022, 023 and 026–034. Each pattern has three examples (OD-6): 55 owner-ratified Core Examples that the existing rule detects, and 17 new grammar examples (SG000037–SG000053) for the 9 patterns with fewer than three.
- **Core Example choice:** made by hand among the rule's matches. Some matches are false and were left out, without changing the rules (AC-F22-005-03): だらし無い and 見当たらない (～たら), 落として (～として), もう一度 and もう少し (もう～ました), あまりに (あまり～ません). The そんなに～ない rule finds only a sentence-final ない or ありません (not ～くないです), so SG000045 uses the plain form. These rule gaps are recorded for a later release.
- **Earlier topics:** 7 of the 24 patterns already had a short Help topic (HT000017, 018, 019, 028, 032). They stay unchanged as overviews (RG-02); the requirements carry a correction note, and each of the seven sheet rows names its earlier topic.
- **Checks:** every new example is detected as its pattern, its kana line matches, all its words are in Master; every Japanese term in the English text is in the Chinese text.
- **Shared code (F22-007, AC-F22-007-02):** the v2.10 review logic moved to `web/data/grammar-review-pipeline.js` and `scripts/grammar-review-cli.js`; `web/data/v210-grammar-review.js` and `scripts/v210-grammar-review.js` are now thin configurations. The v2.10 items, snapshots, accepted items, browser data and browser file are unchanged (`tests/grammar-review-pipeline.test.js`, hashes taken before the move).
- **Owner sheet:** `docs/reviews/owner-sheets/V220-GRAMMAR-SHEET-001.csv`, 41 rows (24 explanations, each listing its Core Examples, and 17 examples). Import: `node scripts/v220-grammar-review.js import <csv> --date YYYY-MM-DD`.
- **Tests:** `tests/v220-grammar-review.test.js` and `tests/grammar-review-pipeline.test.js` added to `npm test`.
- Next: F22-006 generators for the 10 generative patterns (independent of the sheet), then F22-001 candidate ordering.

## v2.20 — V220-GRAMMAR-SHEET-001 returned; confirmation sheet; v2.20 topics in Help (2026-12-09)

- **Returned:** the owner filled `V220-GRAMMAR-SHEET-001` in the repository (over the exported copy). All 41 rows ACCEPT, every row with a note. Imported with `node scripts/v220-grammar-review.js import … --date 2026-12-09`.
- **Dispositions** (`web/data/v220-grammar-revisions.js`): 19 TEXT_REVISED with the owner's wording (HT000084, 086, 087, 089, 091, 093, 094, 095, 097, 098, 100, 101, 102, 104, 106, 107; SG000041, 051, 052), 22 NO_CHANGE. SG000052 now reads もう少しで会議に遅れるところでした (会議 V000706, as the owner asked). HT000102: ～ added to the owner's two Chinese quotes so they match the English (formatting only).
- **Registry:** the HT000107 note renames GP000034 to もう少しで／あと少しで～ところ (`web/grammar-patterns.js`); the pinned expectation in `tests/n4-source005-remaining-coverage-consolidation.test.js` is updated with a comment. This is a ratified correction (RG-02).
- **Confirmation:** 6 explanations where Claude wrote wording from an instruction (HT000084, 089, 091, 097, 098, 101) stay hidden until confirmed on `V220-GRAMMAR-CONFIRM-SHEET-001` (`web/data/v220-grammar-confirm.js`; import `node scripts/v220-grammar-confirm.js import <csv> --date YYYY-MM-DD`).
- **Shared code:** the v2.10 confirmation module and script moved to `web/data/grammar-confirm-pipeline.js` and `scripts/grammar-confirm-cli.js`; v2.10 confirmation output hash-pinned in `tests/grammar-review-pipeline.test.js`.
- **Help:** `web/help-topics.js` appends the accepted v2.20 topics after the v2.10 ones (`web/data/v220-grammar-browser.js`, loaded in `web/index.html`). 35 of 41 items learner-facing: 18 topics and 17 examples; Help has 101 topics.
- Next: the owner's confirmation sheet; F22-006 generators; F22-001 candidate ordering.

## v2.20 — V220-GRAMMAR-CONFIRM-SHEET-001 returned; F22-005 complete (2026-12-09)

- **Returned:** the owner filled the sheet in the repository. All 6 rows ACCEPT (HT000084, 089, 091, 097, 098, 101). Imported with `node scripts/v220-grammar-confirm.js import … --date 2026-12-09`.
- **HT000089:** the reply is "Accept with correction", adding counter guidance in both languages ("When specifying a quantity, use a counter appropriate to the item (e.g. りんごを一つ, 水を一杯)." / 「使用數量詞時，應依物品選用合適的助數詞（例如りんごを一つ、水を一杯）。」) after the quantity sentence. It is applied as written through `AFTER_CONFIRM` in `web/data/v220-grammar-revisions.js`, over the confirmed wording, so the confirmation stays bound to what the owner confirmed. The shared review pipeline gained an optional `afterConfirm` setting (v2.10 output unchanged).
- **Result:** all 41 items learner-facing: 24 Help topics (HT000084–HT000107; Help has 107 topics) and 17 grammar examples. Owner review for F22-005 is complete.
- Next: F22-006 generators and Practice for the 10 generative patterns; F22-001 candidate ordering.

## v2.20 — F22-006 generators, Practice and Planned Sessions for 10 N5/N4 patterns; V220-GRAMMAR-SHEET-002 (2026-12-09)

- **Generators** (`web/grammar-engine.js` `applyV220`, `V220_IDS`, `V220_VARIANTS`): GP000011 CF005+後で; GP000015 CF001/CF003+つもりです; GP000016 CF009+みます (plain みる on `polite:false`); GP000017 CF009+くれる (くれます on `polite:true`); GP000022 CF016, or AF012 for い-adjectives; GP000023 CF005/AF005+ら; GP000026 CF009+から; GP000029 CF001/CF003+ことにする; GP000030 masu stem+始める; GP000031 CF009/adjective te-form+も. Only controlled forms are used; every output has a reading. 8,052 word/variant items over Master.
- **Applicability:** つもり, ～てみる and ～ことにする use the owner-confirmed ～ようにする limits (`youNiSuru`, `youNiSuruNegative` for the negative variants). Stative verbs are skipped for Vた後で, ～てくれる, ～てから and ～始める; honorific/humble verbs for ～てくれる; な-adjectives for ～ば; nouns for all ten.
- **Generation decisions for the owner:** five GENERATION rows on `docs/reviews/owner-sheets/V220-GRAMMAR-SHEET-002.csv` (volitional limits, answer forms, keigo skip, adjectives, stative skip). The shared pipeline's `sheetOf` now also receives the item (v2.10 unchanged); v2.20 routes GENERATION rows to sheet 2.
- **Practice / Rule Explanations / sessions:** manual Practice offers the ten patterns (31 grammar choices); `practice-engine.js` labels the variants; `rule-explanation.js` cites the v2.20 topic (HT000084+) first and any earlier overview after; `planned-session.js` adds the patterns the word takes to the default rotation (OD-5), with variants, and restores them. `restore` now drops a rebuilt item's variant field before merging, so items without variants restore exactly.
- **Unchanged (hash, equal at the v2.10.0 tag):** the 21 earlier generators and v2.10 variants, CF/AF outputs for every Master word, detection over the 3,750 Core Examples (`tests/v220-practice-sessions.test.js`).
- **Changed on purpose (OD-5):** the default Planned Session fingerprint (now d15b3a66…, was f10622a9…) and rotation expectations in `tests/v160-session-grammar-{selection,coverage,weakness}.test.js`, `tests/v160-grammar-weakness-integration.test.js` and `tests/v180-grammar-patterns.test.js`. Weakness scenarios keep their meaning by giving the v2.20 patterns practised history; the unseen-first case is asserted separately.
- **Cache versions:** grammar-engine, practice-engine, rule-explanation, planned-session and app scripts at `?v=2201`.
- Next: owner sheet V220-GRAMMAR-SHEET-002; F22-001 candidate ordering.

## v2.20 — V220-GRAMMAR-SHEET-002 returned; generation corrections; V220-GRAMMAR-CONFIRM-SHEET-002 (2026-12-09)

- **Returned:** the owner filled the sheet in the repository. All 5 rows ACCEPT, each "with correction" (owner notes are binding). Imported with `node scripts/v220-grammar-review.js import … --date 2026-12-09`.
- **GP000015-volitionalLimits:** the ～ようにする limits are only a first filter (～ようにする can mean arranging a result: 分かるようにする). `applyV220` now also excludes non-controllable verbs (`V220_NONCONTROL`, 63 verbs including 分かる, できる, いる, 見える, 間に合う) and harmful acts (`V220_HARMFUL`, Claude's addition) from つもり, ことにする and ～てみる, plus `V220_TRIAL_SKIP` (退院する, 諦める, 遠慮する, 別れる) from ～てみる. Negative variants need both `youNiSuru` and `youNiSuruNegative` ALLOW. No context whitelists are added (no validated templates).
- **GP000016-answerForms:** the ～てくれる prompt names its target form (普通形（～てくれる） / plain form (～てくれる); polite when asked). Accepted answers stay the generated form and its reading.
- **GP000017-keigoSkip, GP000022-adjectives:** generation unchanged; the rationale is rewritten from the notes (conservative exclusion / practice-scope choice, not a grammatical prohibition).
- **GP000030-stativeSkip:** exclusions are now per pattern (`STATIVE_SKIP_BY_PATTERN`, same verbs for the four patterns); the rationale no longer calls 分かる incompatible and cites the owner's natural examples.
- **Result:** 7,647 word/variant items (was 8,052); つもり 449 (+449 negative), ～てみます 445, ことにする 449 (+449 negative).
- **Confirmation:** the five revised texts (`web/data/v220-grammar-revisions.js`, TEXT_REVISED + CONFIRM) are on `docs/reviews/owner-sheets/V220-GRAMMAR-CONFIRM-SHEET-002.csv`. `grammar-confirm-pipeline.js` now accepts GENERATION rows (English `text`); v2.10 confirmation output is still hash-equal.
- Next: V220-GRAMMAR-CONFIRM-SHEET-002; F22-001 candidate ordering.

## v2.20 — F22-001 candidate ordering; OD-2 amended (2026-12-09)

- **Module:** `web/data/v220-candidates.js` (schema `V220-CANDIDATES-1`) over the frozen v1.90 ranking (`v190-n3-candidates.js`); Source006 hash checked (AC-F22-001-01).
- **Pool (AC-F22-001-02):** 14,160 ranked candidates from position 6,110. No Master headword, alternate spelling or same-entry spelling remained (v2.00 had already removed them). Excluded: 55 Master words written in kana — 51 by JMdict's `uk` marker (下さる → くださる, 綺麗 → きれい …) and 4 checked by hand without it (素晴らしい, 真面目, 褒める, 濡れる; `SAME_WORD_IN_KANA`, AI judgement); 3 v1.70 words the owner replaced by note (稿 → 初稿, 幸 → 幸運, 侯 → 侯爵). No v1.70/v1.90/v2.00 REJECT or DEFER fell in the range. A kana match without `uk` is a homophone (射る / いる): 7 stay in the pool, flagged `sameKanaMaster` for F22-002.
- **Order (AC-F22-001-03):** all 1,885 band-49 candidates are also ichi1 and rank after the 2,406 ranked ichi1 words. At the study's rates (55% / 83%) literal OD-2 (a) would fill 750 words before band 49. Owner decision (2026-12-09): interleave two ranked ichi1, then one band-49 candidate. 9,811 candidates without ichi1 are not used.
- **Study judgements (AC-F22-001-04):** 598 candidates carry their v2.10 study code as an AI draft (read from the study module's source, which stays unchanged); 577 candidates are `uk`.
- **Tests:** `tests/v220-candidates.test.js` added to `npm test`; v1.90/v2.00 selection and v2.10 study tests unchanged (AC-F22-001-05).
- Next: F22-002 selection and complete-entry drafts in this order.

## v2.20 — F22-001 fix; F22-002 selection and first 240 drafts; V220-REVIEW-SHEET-001–006; V220-GRAMMAR-CONFIRM-SHEET-002 returned (2026-12-10)

- **F22-001 fix:** Master writes some katakana readings in hiragana (ナイフ / ないふ), so the pair check missed ナイフ (V000311) and パン (V000142). `v220-candidates.js` compares readings as hiragana; pool 4,289 (band 49: 1,883); same-kana flags 10 (デモ, バレル, 暮らす added; homophones). Test updated.
- **Selection** (`web/data/v220-selection.js`, AI judgements by Claude Opus 5.5): candidates 1–1,400 judged with the v1.90 codes; 750 selected (last selected candidate 1,191), 110 overflow. Levels 665 N3 / 72 N4 gap / 13 N5 gap; 410 ranked ichi1, 340 band 49. Master really lacks basic words such as 毎晩, ラジオ, レストラン, 欲しい, 目 (now N5/N4 gap picks). Study codes reused for 598, 21 changed (17 X resolved by the headword rule, 4 verb-derived nouns). Master screen: masu-stem nouns of Master verbs are C, variants of Master words M (柔らか, ごちそうさま = ごちそうさまでした V000099).
- **Headwords (OD-3):** 22 kana headwords, kanji kept as alternate spelling (カタログ ← 型録, バケツ ← 馬穴, ドル ← 弗 …); 4 `uk` words keep kanji with a reason (目, 始め, 欲しい, 雪崩: Source006 merges `uk` across senses); 2 replace a Source006 spelling (霓 → 虹, ＯＵＴ → アウト), matched to Source006 by entry ID and reading.
- **Drafts** (`web/data/v220-drafts.js`, `v220-entry-drafts.js`): 240 of 750, none blocked by the shared v1.90 checks (run with `foldKana`, so same-reading Master words are found across hiragana/katakana). Romaji handles small katakana as Master does (ファ → fa, ティ → ti, ウェ → we); equal to v2.00's function for all v2.00 drafts. Noted, not changed: Master V001054 ファックス has romaji `fuぁkkusu` (an existing data error, for a later ratified correction).
- **Shared code:** `entry-review-pipeline.js` takes optional `extraColumns` (draft columns, covered by the snapshot); `v190-draft-checks.js` takes optional `foldKana`. Without them, v1.90 and v2.00 columns and snapshots are unchanged (test compares with the issued sheets).
- **Sheets:** `V220-REVIEW-SHEET-001` to `006` (240 rows) in `docs/reviews/owner-sheets/`, with `alternate_spelling`, `headword_note` and `level_reason`. Import: `node scripts/v220-review-sheets.js import <csv> --date YYYY-MM-DD`.
- **Grammar confirmation:** `V220-GRAMMAR-CONFIRM-SHEET-002` returned: 5 ACCEPT; imported with `--date 2026-12-10`. GP000015 and GP000016 are "accept with correction": the owner's wording is applied through `AFTER_CONFIRM` (exclusion list renamed "default context-free exclusions"; contextually controllable or adoptable action; joint ALLOW gate is a stricter v2.20 filter, not grammar; harmful acts are content policy; trial exclusions are template scope; accepted answers are implementation scope, validated orthographic variants may be added later, no homophone matching). Generation unchanged. The engine comment and error text use the owner's label. All owner grammar review for v2.20 is complete.
- **Tests:** `tests/v220-selection-drafts.test.js` added to `npm test`; full `npm test` passes.
- Next: drafts 241–750 and sheets 007–019; import returned review sheets.

## v2.20 — V220-REVIEW-SHEET-001–006 returned; owner-note overlay; V220-CONFIRM-SHEET-001 (2026-12-10)

- **Returned:** the owner filled sheets 001–006 in the repository: 240 ACCEPT, every row with a note. Imported with `node scripts/v220-review-sheets.js import … --date 2026-12-10`.
- **Overlay** (`web/data/v220-owner-note-revisions.js`, shared `effective-entries-pipeline.js`): 54 rows revised with the owner's wording as given (meanings, examples, three new Japanese examples: 目的地 with 10分, 山脈 雪に覆われた, 実況, 上半身, 始め, ただ). Five rare ateji spellings (型録, 只, 略, 混凝土, 護謨) are removed from learner display (`alt: null`; the shared pipeline gained `alt` and `altSearch` fields, unused by v1.90/v2.00). `web/data/v220-effective-entries.js`: 240 accepted, 2 blocked until confirmation (通す and ただ: the owner's Chinese meanings quote 目を通す and ただで).
- **Confirmation:** `docs/reviews/owner-sheets/V220-CONFIRM-SHEET-001.csv`, 6 rows (2 check waivers; 5 rare spellings kept as search-only spellings so AC-F22-004-08 search still works, Claude's proposal). Import: `node scripts/v220-review-sheets.js confirm-import <csv> --date YYYY-MM-DD`.
- **Guidance** (teach/distinguish notes: アイロン, イヤリング, 鉢, ただ, 半月, 写る, 始め, 不快) recorded for a later release (OD-8).
- **Tests:** `tests/v220-owner-review.test.js` added to `npm test`.
- **Drafts 241–360** and sheets `V220-REVIEW-SHEET-007`–`009` issued (none blocked), drafted against the owner's correction patterns from sheets 001–006. Rare ateji of later loanwords (Ｇパン, 弗, 馬穴, 頁, 釦, 燐寸, 米) are search-only from the start (`ATEJI_HIDDEN` in `v220-selection.js`, following the owner's notes on 型録, 混凝土, 護謨); the headword note on the sheet says so.
- Next: drafts 361–750 (sheets 010–019); V220-CONFIRM-SHEET-001 and sheets 007–009 with the owner.

### 2026-12-10 — V220-CONFIRM-SHEET-001 and V220-REVIEW-SHEET-007–009 imported; drafts 361–480

- `V220-CONFIRM-SHEET-001`: owner ACCEPT on all 6 rows.
  - 通す and ただ pass by their entry-specific TRANSLATION_INVALID waiver only; nothing is relaxed globally.
  - 型録, 只, 略, 混凝土 and 護謨 are search-only spellings.
- Sheets 007–009: 120 ACCEPT.
  - 27 owner notes applied verbatim in `v220-owner-note-revisions.js` (81 in total).
  - Teach/distinguish notes are recorded as guidance (年月 ねんげつ, くり/栗, さらに/更に, homophones of 建つ, 上京 and 銭湯).
- `V220-CONFIRM-SHEET-002` has 3 rows. They are headword notes worded by Claude from the owner's notes:
  - ジーパン: Ｇパン is a conventional spelling, not ateji.
  - 歳暮: mentions the common お歳暮.
  - 欲しい: it is an い-adjective; Vてほしい is written in kana.
  - The effective pipeline gained a `note` field (headwordNote). These rows apply only once accepted.
- 頁's generated note no longer calls it ateji.
- Drafts 361–480 written and sheets `V220-REVIEW-SHEET-010`–`012` issued (none blocked). The lessons from 007–009 are recorded in project memory.
- Next: drafts 481–750 (sheets 013–019).

### 2026-12-10 — V220-CONFIRM-SHEET-002 and V220-REVIEW-SHEET-010–012 imported; drafts 481–600

- `V220-CONFIRM-SHEET-002`: owner ACCEPT on all 3 rows.
  - 欲しい was accepted with a correction. The owner's wording overrides Claude's through the new `CONFIRM_REPLY` in `v220-owner-note-revisions.js`, applied by `effective-entries-pipeline.js` after a confirmed CONFIRM row.
- Sheets 010–012: 120 ACCEPT.
  - 35 owner notes applied verbatim (116 in total), including the corrected headword note for ドル.
  - Homophone and reading notes (見当, デモ, 粘土, 茶道 ちゃどう, 日向 ひゅうが) are recorded as guidance.
- 粗末: the owner's zh gloss quotes 粗末にする, so the entry is blocked until `V220-CONFIRM-SHEET-003` (1 row, an entry-specific TRANSLATION_INVALID waiver) is accepted.
- Drafts 481–600 written and sheets `V220-REVIEW-SHEET-013`–`015` issued (none blocked).
- Next: drafts 601–750 (sheets 016–019).

### 2026-12-10 — V220-CONFIRM-SHEET-003 and V220-REVIEW-SHEET-013–015 imported; drafts 601–750 (all 750 drafted)

- `V220-CONFIRM-SHEET-003`: owner ACCEPT. 粗末 passes by its entry-specific TRANSLATION_INVALID waiver only.
  - No confirmations are outstanding, and none of the 600 reviewed entries is blocked.
- Sheets 013–015: 120 ACCEPT.
  - 27 owner notes applied verbatim (143 in total).
  - Homophone, spelling and register notes are recorded as guidance (縁起, ハラハラ/はらはら, 減る, 尻/お尻, 刃, 雪崩, 炒める).
- Drafts 601–750 written. All 750 v2.20 entries are drafted, and sheets `V220-REVIEW-SHEET-016`–`019` are issued (019 has 30 rows; none blocked).
  - 申し訳's zh gloss was reworded so it no longer quotes kana.
- Next: import sheets 016–019. After that, v2.20 vocabulary review is complete. Promotion (F22-004), version identity and release each need explicit owner authorization.

### 2026-12-10 — V220-REVIEW-SHEET-016–019 imported; vocabulary review complete

- Sheets 016–019: 150 ACCEPT.
  - 36 owner notes applied verbatim, including the corrected headword note for メートル (米). That makes 179 of the 750 entries revised by note.
  - Notes on spelling and homophones are recorded as guidance (18 in total): 鳩, つばめ, 坊さん/お坊さん, 陽気, マフラー, マンション.
- All 750 v2.20 entries have an owner ACCEPT (V220-REVIEW-SHEET-001–019).
- One entry is blocked: 小指. The owner's zh gloss quotes 足の小指, so it waits on `V220-CONFIRM-SHEET-004` (1 row, an entry-specific TRANSLATION_INVALID waiver).
- Next:
  - Import V220-CONFIRM-SHEET-004.
  - Promotion (F22-004: V003751–V004500, S003751–S004500) needs explicit owner authorization. So do the version identity, merge, tag and release.
- `V220-CONFIRM-SHEET-004` imported 2026-12-10 (owner ACCEPT). 小指 passes by its entry-specific TRANSLATION_INVALID waiver only.
  - All 750 entries are now accepted and effective: 0 blocked, 0 pending, 0 awaiting confirmation.
  - Promotion (F22-004) awaits explicit owner authorization.

## v2.20 — F22-004 promotion of 750 words (2026-12-10)

Owner authorization, 2026-12-10: "Yes", in reply to promoting the 750 accepted words as V003751–V004500 on the feature branch.

- **Package:** `web/data/v220-promotion.js` configures the shared `promotion-pipeline.js` (schema V220-PROMOTION-1).
  - Gates: owner ACCEPT on a V220-REVIEW-SHEET, no pending confirmation, no blocking check, no duplicate of Master V000001–V003750. 750/750 ready.
  - Tags: `v220`, `expansion008`, `source006`.
  - The pipeline gained an optional `extraEntry` hook, so v1.90/v2.00 output is unchanged. It maps:
    - alternateSpelling → `alsoWritten` (10 words, shown);
    - searchSpelling → `searchSpellings` (12 words, search only);
    - the owner-reviewed headword note → `spellingNote`.
- **Promotion:** `scripts/v220-promote.js` uses the layout and gates of `scripts/v200-promote.js`. It refuses without `--authorized` or `--rehearse DIR`.
  - It wrote `web/data/n3-batch008-v220.js` (N3-BATCH-008-V220) and `web/data/n3-batch008-v220-examples.js`, and wired them into `master-vocabulary.js` and `web/index.html`.
  - Corpus `JE-MASTER-VOCABULARY-N3-4500`; developmentExpansion v2.20.0 (750, target 4,500); previousExpansion v2.00.0.
  - Levels: N3 665, N4 72, N5 13.
  - The run was rehearsed first on a copy, where every registered test file passed.
- **App:**
  - Vocabulary search reads `searchSpellings` (AC-F22-004-08: 型録 finds カタログ); the word page does not show them.
  - The alternate-spelling label names the release from the entry's tag. v2.20 words show "v2.20 provisional"; before this change every alternate was labelled "v1.70 provisional", which was also wrong for the 6 v1.90/v2.00 words with an alternate.
- **Baseline binding (AC-F22-004-05):** the frozen v2.10 results stay as recorded, so these read Master V000001–V003750 / Core Examples S000001–S003750 instead of the live corpus:
  - `v210-grammar-inventory.js`, `v210-verb-limits.js`, `v210-selection-study.js`, `v210-grammar-drafts.js`;
  - `grammar-review-pipeline.js` `coreSentences()` (default last ID S003750, so reviewed v2.10/v2.20 grammar items cannot change);
  - the v2.10/v2.20 hash pins in `v210-practice-sessions`, `v210-grammar-detection`, `v220-practice-sessions` and `v200-learning-integration`.
  - No separate baseline file was needed.
- **Tests:**
  - `tests/helpers/current-corpus.js` has `promotedV220` (4,500).
  - `master-vocabulary` previousExpansion is 750; the `v190-n3-level-app` N3 filter is 2,380.
  - New `tests/v220-promotion.test.js` covers:
    - the package gates, IDs, levels and spellings;
    - batch and examples files byte-identical to the builder output;
    - corpus invariants and index wiring;
    - conjugation and v2.20 grammar items for the new words (520 items);
    - progress, goals, plans and sessions at 4,500 with earlier words unchanged.
  - Full `npm test` passes.
- **Still owed:**
  - The real-browser CI stages on the pushed commit.
  - Version 2.20.0, merge, tag and release, each needing explicit owner approval.

## v2.20 — R22-003 version identity 2.20.0 (2026-12-10)

- Owner approval: "Go ahead" to "Should I change the version to 2.20.0 on the feature branch?"
- `package.json` version is `2.20.0`. The three browser labels in `web/index.html` (title, header, footer) read `v2.20.0`.
- `tests/v220-version-identity.test.js` replaces `tests/v210-version-identity.test.js` in `npm test`. The v2.10 test is listed as retired in `docs/development/retired-tests.md`; it pins 2.10.0, so it now fails by design.

## v2.20 — R22-004 release acceptance on 2673b8e (2026-12-10)

- **`npm test`:** passes.
- **Local verifier:** `CHROME_BIN=<Playwright chromium headless shell 1234> node scripts/v170-verify-local.js` passes all 15 stages ("PASS: local verification at 2673b8e97fed62d7d5aee4eb12e25aa5a9465e79").
  - It ran in a clean worktree on the temporary branch `feature/v2.20-verify-2673b8e`; both were removed afterwards.
- **GitHub CI:** "Japanese Engine CI" run 48518454099 on PR #95 head `2673b8e` passed.
- **Release notes:** the grammar and verification sections of `docs/releases/v2.20.0.md` are filled in. This record is a documentation-only commit after `2673b8e`; CI reruns on it.
- **Next:** the owner's approval to:
  - take PR #95 out of draft and merge it into `main`;
  - tag `v2.20.0`;
  - publish the GitHub Release.

## v2.20 — release record (2026-12-10)

- **Owner approval:** "Yes" to merging PR #95 into `main`, tagging the merge commit `v2.20.0` and publishing the GitHub Release.
- **Merge:** PR #95 was taken out of draft and merged into `main` as `de8174980a7ee5acdcb9e386f25c19dea2e76fc5`.
  - It is a merge commit with parents `ea41212` and `0c03ea9`.
  - Its tree `89730e8` is identical to `0c03ea9`, which differs from the verified `2673b8e` only in documentation; CI run 48519650464 passed on `0c03ea9`.
- **Tag:** annotated `v2.20.0` on `de81749`.
- **GitHub Release:** "Japanese Engine v2.20.0 — everyday vocabulary and N5/N4 grammar explanations", marked latest, body from `docs/releases/v2.20.0.md`.
- **Records:** release notes marked released. README, roadmap, v2.20 requirements and `PROJECT_MEMORY.md` describe v2.20.0 as the latest release. All v2.20 authorizations are used up.

## v2.30 — R23-001 requirements draft (2026-12-11)

- Owner request: "Draft v2.30 requirements".
- Draft: `docs/requirements/v2.30-requirements.md` on branch `feature/v2.30-requirements`. It contains F23-001 to F23-006, R23-001 to R23-004 and open decisions OD-1 to OD-8 with Claude's recommendations.
- Proposed theme: the 20 N3 patterns the owner deferred on `V210-GRAMMAR-SELECTION-SHEET-001` (GP000049 onward), and usage notes drafted from the teaching notes recorded on v2.10 and v2.20 sheets. The ファックス romaji correction (V001054, the only Master romaji containing kana) is included. No vocabulary expansion is proposed (OD-1).
- Baseline figures measured on `c09d216`:
  - Core Example occurrences of the 20 patterns over S000001–S004500: 7 patterns have 3 or more, 6 have none.
  - Recorded guidance: 18 v2.20 vocabulary notes by the guidance pattern, plus about 39 notes in other wording that need classification.
  - Vocabulary still available: 110 overflow picks and about 2,889 unjudged candidates.
  - 389 registered test commands.
- Estimated owner workload: about 6–7 sheets.
- Next: the owner's decisions on OD-1 to OD-8. Implementation starts only after approval.

## v2.30 — R23-001 requirements approved; R23-002 documentation; F23-006 verifier (2026-12-11)

- Owner approval: "Accept all your recommendations" (OD-1 to OD-8). Document status APPROVED. Implementing the approved scope is authorized. Any merge, the version change, tag and release each need explicit owner approval.
- R23-002: README, roadmap (new v2.30 section) and `PROJECT_MEMORY.md` describe v2.20.0 as released and v2.30 as current. Draft release notes `docs/releases/v2.30.0.md`.
- F23-006 AC-01: `scripts/v170-verify-local.js` accepts `feature/v2.30-*` branches.
- Work branch `feature/v2.30-n3-grammar-and-notes`, from the requirements branch.

## v2.30 — F23-001: GP000049–GP000068 in the registry, with detection rules (2026-12-11)

- **Registry:** `web/grammar-patterns.js` appends the 20 candidates the owner marked NOT NOW ("retain candidate") on `V210-GRAMMAR-SELECTION-SHEET-001`.
  - They are in inventory rank order as GP000049–GP000068, `jlpt:'N3'`, `curriculumLevel:'N3-provisional'`.
  - All are `generation:'detection-only'` until the owner's generation decisions (F23-003).
  - Forms follow the owner's binding notes:
    - ようだ／みたいだ attachment;
    - hearsay そうだ after Nだ／A-naだ;
    - ずに with せずに／来ずに;
    - ～ば～ほど with 高ければ高いほど and 静かなら静かなほど;
    - the expanded うちに attachments;
    - はずだ as an expectation, not an obligation (理應～／按理說應該～);
    - らしい distinguished from the suffix 男らしい;
    - に対して and のに対して;
    - ところだ kept separate from GP000034.
  - Labels Claude completed from the notes, for example 托～的福 and "(often an interruption)", go on the first v2.30 grammar sheet for the owner.
- **Detection:** `web/sentence-engine.js` has `V230_RULES`, used only with `detectGrammarPatterns(j,{includeV230:true})`.
  - `analyze()` does not use them yet, so nothing reaches learners before owner review.
  - Each rule records its limits. Excluded near misses:
    - lexical せる verbs (見せて, 知らせて);
    - この／そのような, Vてみたい, and the たい form of む-verbs (飲みたい, 進みたい);
    - appearance そう, かわいそう, and particle＋いそう;
    - おかげさま;
    - はずかしい and はずれる;
    - あたらしい and かわいらしい;
    - そのうち and うち meaning home;
    - てばかり;
    - GP000034 and ところで;
    - せんせい.
  - Known limits: N＋らしい inference is not detected, because it cannot be told apart from the suffix; an unlisted む-verb in kanji before みたい can be misread.
- **Over S000001–S004500:** 12 patterns have Core Example hits, 29 in total. Precision was checked by hand on every hit: two false hits (進みたい, 飲みたい) were found and excluded.
- **Tests:** new `tests/v230-grammar-detection.test.js` covers:
  - the registry against the owner's deferred list;
  - the owner-corrected forms;
  - GP000001–048 registry and detection hashes unchanged (detection over 4,500 Core Examples, pinned before the change);
  - 87 positive and near-miss cases;
  - the pinned Core Example hit counts.

  `tests/grammar-patterns.test.js` now expects 68 patterns; `tests/v210-grammar-engine.test.js` checks GP000037–048 only. Full `npm test` passes.
- **Next:** F23-002 drafts (explanations, Help topics HT000108 onward, examples SG000054 onward) and F23-003 generators with the generation sheet.

## v2.30 — F23-002 drafts: explanations, examples, grammar sheets 001–002 (2026-12-11)

- **Drafts** (`web/data/v230-grammar-drafts.js`, AI-drafted by Claude): one explanation per pattern for GP000049–068. Each becomes Help topic HT000108–HT000127 and the pattern's Rule Explanation.
  - English and Traditional Chinese are aligned: every Japanese form quoted in the English is also in the Chinese (test).
  - Each gives the formation from the owner-corrected registry entry.
  - The contrasts the requirements name are taught: ようだ／らしい／hearsay そうだ, appearance vs hearsay そうだ, おかげで／せいで, ～たばかり／～たところだ, にとって／に対して, and はずだ vs obligation.
- **Examples (OD-4):** three per pattern.
  - 20 Core Examples (S000001–S004500) that the v2.30 rule detects are linked first.
  - S000936 例えば京都のような is a ような of exemplification, so it is not used as a ようだ example.
  - 38 new sentences, SG000054–SG000091, fill the rest. Each is detected as its pattern, has a matching kana line and links its words to Master.
  - Where a first-choice word is not in Master (日曜日, レストラン, 寿司, 東京, 鳴る …), the sentence was rewritten with Master words rather than listing an outside word. Function words (なる, する, ところ, 最中, ころ) are not linked, as in v2.10/v2.20.
- **Rule fix found while drafting:** the v2.30 ようだ, はずだ, うちに, ところだ and せいで rules accepted only る before the pattern, so 届くはずです and 行くところです were missed. The rules now accept any dictionary-form ending, and positive tests were added.
  - This fixes a bug in the new rules; it is not a change to fit one example.
  - Core Example hits are unchanged (29), and GP000001–048 detection is hash-unchanged.
- **Review:** `web/data/v230-grammar-review.js` and `v230-grammar-confirm.js` use the shared pipelines.
  - The pipeline gains an optional `coreLast` setting (v2.30: S004500). The default stays S003750, so v2.10 and v2.20 items and their snapshots do not change.
  - `scripts/v230-grammar-review.js` provides status, sheet, import and browser.
  - `web/data/v230-grammar-browser.js` (accepted content only; empty now) loads before `help-topics.js`, which appends v2.30 topics after v2.20's.
  - Help-count tests now include the v2.30 topics.
- **Sheets issued:** `docs/reviews/owner-sheets/V230-GRAMMAR-SHEET-001.csv` (GP000049–060: 12 explanations, 15 examples) and `-002.csv` (GP000061–068: 8 explanations, 23 examples). Generation decisions (F23-003) will go on sheet 003.
- **Tests:** new `tests/v230-grammar-review.test.js`; `npm test` passes.

## v2.30 — F23-003: generators for five patterns; generation sheet 003 (2026-12-11)

- **Engine** (`web/grammar-engine.js`, `applyV230`, OD-3 b): `V230_IDS` = GP000049 使役Vてください, GP000052 ～ずに, GP000061 ～たばかり, GP000063 ～てほしい (variant `negative`: ～ないでほしい) and GP000064 ～ところだ (variants: default Vる, `progressive` Vている, `completed` Vた).
  - Every output is a controlled CF form plus a fixed tail: CF012, CF003, CF005, CF009 and CF001.
    - ずに: する → せずに; 来る → 来ずに (from こない).
    - Default answers are polite, as in the examples; `polite:false` gives the plain form.
  - These five are now `generative` in the registry. ～はずだ and ～ば～ほど stay detection-only (OD-3 note).
  - `applyAll` adds them only with `includeV230`.
- **Safeguards.** These are default context-free exclusions, put to the owner on V230-GRAMMAR-SHEET-003; they are not grammatical prohibitions.
  - 使役Vてください and ～ところだ use the owner's ようにする verb limits, then the v2.20 NONCONTROL list, then the harmful-act list.
  - The 36 v2.20 verbs (V003751+) have had no verb-limit review, so these two patterns do not generate them. This gap also applies to v2.20's volitional generators, which treat unreviewed verbs as allowed; it is put to the owner on the same sheet.
  - Honorific and humble verbs are not generated for 使役Vてください or ～てほしい.
  - Causatives ending in 合わせる (付き合わせる, 話し合わせる) are homographs of lexical verbs, so they are not generated.
  - ～たばかり skips the v2.20 stative list.
  - ～ているところだ skips 37 change-of-state and movement verbs, whose ～ている is resultative (着いている, 行っている).
  - ～ずに skips only ある (あらずに is archaic).
  - Results over 696 verbs: 447 / 695 / 677 / 675 (×2) / 449, 430, 449.
- **Tests:** new `tests/v230-grammar-engine.test.js` covers:
  - spot checks;
  - closed-until-limits behaviour;
  - every Master verb either generates the pattern with a kana reading, in a form the v2.30 rule detects in a frame, or is refused by a named safeguard;
  - pinned counts;
  - the 31 earlier generators and their variants hash-unchanged over 4,500 words × polite/plain (hash taken before v2.30);
  - the `includeV230` gating.
- **Sheet issued:** `V230-GRAMMAR-SHEET-003.csv` (7 generation decisions).
- **Not yet done (AC-F23-003-04/05):** Practice and the N3 session option. They will be wired once the owner accepts sheet 003, so that only owner-accepted rules reach learners. `npm test` passes.

## v2.30 — F23-005: V001054 romaji correction sheet (2026-12-11)

- **Cause:** the N4 batch 003 records build romaji from kana at load time (`roma()` in `web/data/n4-batch003.js`), and it does not handle the small katakana ァ: ファックス → `fuぁkkusu`. No other Master romaji contains kana.
- **Mechanism (AC-F23-005-03):** a recorded, reproducible change. The generator itself is not patched, because that could silently change other records.
  - The v1.80 corrections registry (`web/data/v180-master-corrections.js`) accepts a new field, `romaji`: the from-value must contain kana and the to-value must be lowercase ASCII. It also accepts `V230-CORRECTION-SHEET-nnn`.
  - `scripts/v180-master-corrections.js apply` writes ratified romaji corrections into the generated overlay `v190-zh-tw-corrections.js` as `romajiById`. The key is written only when one exists, so the file is unchanged today. `n4-batch003.js` reads that overlay.
  - Latent bug fixed in the same script: a v1.90 IDENTITY confirmation without a Master ID (V190-REVIEW-SHEET-016#40) would have written an `"undefined"` identity entry on the next `apply`. Such rows are now skipped, and the regenerated overlay is byte-identical to the committed one.
- **Sheet:** `scripts/v230-romaji-correction.js export 1` wrote `V230-CORRECTION-SHEET-001.csv`, one row: V001054 romaji `fuぁkkusu` → `fakkusu`.
- **Test:** new `tests/v230-master-correction.test.js`:
  - no Master romaji contains kana except V001054 while the correction is pending;
  - headword, kana and meanings are unchanged;
  - the synthetic ACCEPT round trip works;
  - kana to-values are refused;
  - the overlay key and its gating are checked.

  `npm test` passes.

## v2.30 — F23-004: usage notes from the re-scanned teaching notes (2026-12-11)

- **Scan (OD-6, AC-F23-004-01):** `web/data/v230-teaching-notes.js` classifies all 1,261 owner notes, using explicit rules on top of Claude's hand selection.
  - Sources: v2.10 usage, usage-confirmation, grammar, grammar-confirmation and verb-limit sheets; v2.20 vocabulary, confirmation, grammar and grammar-confirmation sheets.
  - Classes:

    | Class | Notes |
    |---|---|
    | TEACHING | 52 |
    | CONFIRMS_DRAFT | 464 |
    | APPLIED_CORRECTION | 210 |
    | SPELLING_DECISION | 26 |
    | APPLIED_REVISION | 365 (grammar, usage and confirmation items, applied through their revision tables) |
    | GENERATION_DECISION | 144 (verb limits) |

  - The broader keyword scan (it now also matches "Distinguish", "separate" and "vs") flags 98 further vocabulary notes that Claude judged to be corrections or spelling decisions. They go on `V230-TEACHING-SCAN-SHEET-001`, where blank means the owner agrees and DRAFT asks for a usage note (`web/data/v230-teaching-scan-review.js`).
  - Teaching notes found outside the v2.20 guidance pattern include 建つ／立つ, お坊さん, 解答／回答, 学期／楽器, 欲しがる／欲しい, 目を通す (also the owner's V220-CONFIRM-SHEET-001#1 note, "isolate the quoted phrase in a usage note"), and 痩せるために (V210-VERB-LIMITS-SHEET-001#34, "teach this as a grammatical observation only").
- **Drafts (AC-02/03):** `web/data/v230-usage-note-drafts.js` has 51 notes, UN000589–UN000639, one per Master word, covering the 52 teaching notes. 通す covers two notes.
  - Types: 38 CONTRAST, 4 REGISTER, 6 PATTERN, 3 COMPOUND.
  - Every Japanese form quoted in the English is also in the Chinese (test).
  - The 痩せる note carries `grammarRefs: ['GP000037']`.
  - 13 partner words outside Master stay text only and are listed, for example ピアス, 伯父 and 滅菌.
- **Review (AC-04/05):**
  - `web/data/v230-usage-notes.js` uses the shared `usage-note-pipeline.js` (version V230, bound to Master ≤V004500).
  - `scripts/v230-usage-notes.js` provides status, sheet, import, browser, scan-sheet and scan-import.
  - `web/data/v230-usage-notes-browser.js` (accepted notes only; empty now) loads after v2.10's and merges into `JapaneseUsageNotes`.
  - A test shows a synthetic ACCEPT adds the notes while UN000001–UN000588 stay byte-identical.
  - Sheets: `V230-USAGE-SHEET-001` (26 rows), `-002` (25 rows).
- **Tests:** new `tests/v230-usage-notes.test.js`; `npm test` passes.

## v2.30 — Owner decision on two usage-note additions (2026-12-11)

- Claude asked whether two drafts should keep a point that goes beyond the owner's own note:
  - UN000604 答案: Chinese 答案 means the correct answer, which in Japanese is 正解 or 答え.
  - UN000631 ブラウス: 着る for upper-body clothes; はく for skirts, trousers and shoes.
- The owner replied "I accept it." Both points stay in the drafts.
- This settles what the drafts say. The notes still become learner-facing only after an ACCEPT on V230-USAGE-SHEET-001 or -002.

## v2.30 — V230-USAGE-SHEET-001/002 imported (2026-12-11)

- **Decisions:** all 51 drafts ACCEPT, each with a note (`web/data/v230-owner-usage-decisions.json`).
- **Dispositions** (`web/data/v230-usage-note-revisions.js`):
  - 15 notes are "Accept with correction" with replacement Chinese and English, applied verbatim: UN000591, 595, 597, 598, 604, 606, 608, 609, 615, 616, 620, 626, 630, 631 and 638.
  - Each English replacement ends with a sentence addressed to the drafter ("Avoid an absolute prohibition…", "Include uncles by marriage…"). As in v2.10, that sentence is left out of the learner text; the summary column keeps it.
  - The other 36 notes confirm the draft.
- **Owner corrections to Claude's two added points:**
  - UN000604: Chinese 答案 does not necessarily mean a correct answer.
  - UN000631: 着る also covers full-body clothing.
- **Guidance recorded for a later release (OD-8):** UN000616 "Include both common senses in the source vocabulary" asks for V004167 デモ's Master meaning to include the product or software demonstration sense. It is not applied in v2.30. The usage note already teaches both senses.
- **Result:** 51 usage notes (UN000589–UN000639) are learner-facing on the word page and in Help search. `web/data/v230-usage-notes-browser.js` has been regenerated. UN000001–UN000588 are unchanged.
- **Still open:** V230-GRAMMAR-SHEET-001–003, V230-CORRECTION-SHEET-001 and V230-TEACHING-SCAN-SHEET-001. The repository and Downloads hold only the blank exports.
- **Tests:** `npm test` passes.

## v2.30 — first-batch owner sheets imported (2026-12-11)

- **V230-CORRECTION-SHEET-001:** ACCEPT. V001054 ファックス romaji is now `fakkusu`; no other Master field changed. The corrections registry now holds 196 entries, including 1 romaji.
- **V230-GRAMMAR-SHEET-001/002:** 58 ACCEPT, every row with a note. Dispositions are in `web/data/v230-grammar-revisions.js`.
  - SG000085 and SG000090 use the owner's English verbatim.
  - Eleven explanation notes asked for changes without giving full wording: HT000108, 110, 111, 116, 118, 119, 120, 121, 122, 124 and 125. Claude completed the Chinese and English wording, and the notes' Japanese examples are included. These go on V230-GRAMMAR-CONFIRM-SHEET-001 and stay hidden until confirmed. New CLI: `scripts/v230-grammar-confirm.js`.
  - The other notes confirm the draft. Learner-facing now: 54 items, 9 Help topics.
- **V230-GRAMMAR-SHEET-003:** all 7 generation decisions ACCEPT. The owner keeps them as conservative defaults, not grammatical bans (～ところだ with non-volitional events and ～ているところ for 出発する and similar verbs are possible in context).
  - The ～ずに note matches the generator: する→せずに, and 来る→来ずに（こずに） by rule.
  - Reported counts were re-verified against the engine: 447 / 695 / 677 / 675 / 675 / 449 / 430 / 449.
- **Owner instruction on GP000049-deliberateLimits:**
  - `v210Limit` no longer treats a verb outside the v2.10 review as allowed. Verbs V003751+ need a v2.30 review row. Until then they are not generated for ために, Nに＋受身, ようにする, つもり, てみる, ことにする, 使役Vてください or ところだ.
  - The targeted review is `web/data/v230-verb-limits.js`: 36 rows, the v2.10 columns plus `deliberate`. It comes with the store, `scripts/v230-verb-limits.js`, a browser file carrying `limits: null` until acceptance, and V230-VERB-LIMITS-SHEET-001.
  - An ACCEPT with a note holds a row until its disposition is recorded.
  - The earlier-generator hash was re-pinned (27827198… → b94ebf86…). Checked against the previous engine: replacing only the 648 affected results (v2.20 verbs × those six patterns) reproduces the new hash.
  - `tests/v220-promotion.test.js` now checks that 悩む is excluded from てみる and that 悩んでから is still generated.
- **V230-TEACHING-SCAN-SHEET-001:** 98 ACCEPT. The importer accepts ACCEPT as agreement. The owner made three binding reclassifications (`OWNER_RECLASSIFIED` in `v230-teaching-notes.js`):
  - くり → SPELLING_DECISION.
  - パーセント → CONFIRMS_DRAFT.
  - 欲しい → TEACHING. This is drafted as UN000640 (V004093, grammarRefs GP000063) on V230-USAGE-SHEET-003.
  - The scan list keeps the exported classes, so the sheet's snapshots still match.
  - Notes on ただ and 歳暮 need no change: the entries already avoid an absolute rule and keep お歳暮.
- **Tests:** `tests/v230-verb-limits.test.js` is new; help-topics, grammar-review, usage-notes, master-corrections and engine tests are updated. `npm test` passes.

## v2.30 — confirmation, usage-003 and verb-limit sheets imported (2026-12-11)

- **V230-GRAMMAR-CONFIRM-SHEET-001:** 11 ACCEPT.
  - Eight replies confirm the wording.
  - HT000122: the owner gave exact phrasing (主語常用「が」 / "its subject is often marked with が"), applied verbatim through `AFTER_CONFIRM`.
  - HT000110, HT000111 and HT000119: the replies asked for clarifications that Claude worded. Their `REVISIONS` rows changed, so they are held again and listed on V230-GRAMMAR-CONFIRM-SHEET-002 (3 rows):
    - HT000110: だ appears only in the affirmative non-past (雨だったそうです, 元気ではないそうです).
    - HT000111: する is the only exception under the standard modern rule; あらずに is literary.
    - HT000119: past and negative plain forms + のに対して.
  - Learner-facing now: 62 items, 17 Help topics.
- **V230-USAGE-SHEET-003:** UN000640 欲しい, ACCEPT with clarification.
  - Claude added that Vてほしい also wishes for an event or state (早く春になってほしい); the link to GP000063 is already in grammarRefs.
  - Because Claude wrote the wording, it waits on V230-USAGE-CONFIRM-SHEET-001. The tooling is new: `web/data/v230-usage-confirm.js`, `scripts/v230-usage-confirm.js` and its store, adapted from v2.10. `v230-usage-notes.js` now passes `held`.
- **V230-VERB-LIMITS-SHEET-001:** 36 ACCEPT, every row with a note; all notes are recorded in `NOTE_DISPOSITIONS`.
  - 31 notes confirm the row as drafted. Their prompt guidance is already met: the 受身 prompt names the passive, which keeps 乗り越えられる, 助けられる and similar forms apart from the potential.
  - Five owner corrections ("ALLOW only with context-validated templates; otherwise EXCLUDE for context-free generation") become CONTEXT through `OWNER_CONTEXT`, as in v2.10:
    - 深まる, 燃える and 膨らむ: ようにする and ないようにする.
    - 吸い込む: the passive.
    - 間に合わせる: 使役Vてください, through the new `causativeRequest` key checked by GP000049 for v2.20 verbs.
- **App wiring:** `scripts/v230-verb-limits.js browser` writes the merged table (v2.10 rows plus v2.30 rows, 181 verbs) as `JapaneseVerbLimits`. `index.html` loads it after the v2.10 file, and `planned-session.js`, `rule-explanation.js` and `app.js` prefer it. Reviewed v2.20 verbs return to the limited pools by their flags.
- **Tests:** `npm test` passes.

## v2.30 — second confirmation sheets imported (2026-12-11)

- **V230-GRAMMAR-CONFIRM-SHEET-002:** 3 ACCEPT with no further changes. HT000110 (hearsay そうだ forms), HT000111 (する as the only ずに exception; 来ずに follows the rule) and HT000119 (のに対して clause forms) now use the confirmed wording. The owner asked to keep the existing ある exclusion from ずに generation; it is unchanged.
- **V230-USAGE-CONFIRM-SHEET-001:** UN000640 欲しい ACCEPT; the grammarRefs link to GP000063 is kept.
- **Status:** all 65 v2.30 grammar items (20 Help topics, HT000108–127) and all 52 v2.30 usage notes (UN000589–640) are learner-facing. No owner sheets are open.
- **Tests:** v230 grammar-review and usage-notes tests updated (confirmed wording checked); the full suite passes.

## v2.30 — F23-003 wiring: Practice, Rule Explanations and the N3 session option (2026-12-11)

- **Planned Sessions** (`planned-session.js`): the N3 pool is now the v2.10 and v2.30 generative N3 patterns (`V230_IDS` joins `V210_IDS`, `V230_VARIANTS` joins the variant lookup). They are offered only when the learner turns on **Include N3 grammar**. Default sessions are unchanged: the v2.20 fingerprint d15b3a66… still holds.
- **Practice** (`app.js`, `practice-engine.js`): manual Practice offers 36 grammar patterns (was 31). Prompts for GP000061, GP000063 and GP000064 name the target shape and the polite form (for example "negative, polite (～ないでほしいです)", "in the middle of, polite (Vているところです)"), because the answers end in です.
- **Rule Explanations** (`rule-explanation.js`): a v2.30 branch checks the answer against the engine output under the merged verb limits and cites the pattern's v2.30 Help topic (HT000108, 111, 120, 122 or 123).
- `index.html` cache keys bumped to `v=2300` for the changed scripts.
- **Tests:** `tests/v230-practice-sessions.test.js` is new and is in `npm test`. It covers 4,580 word/variant items, all explained; the limits and exclusions; the prompts; N3-on/off sessions and restore; and the page itself. The v2.10 Practice option count is now 36. The full suite passes, and so do the non-`npm test` tests that load these files (their results are unchanged).
- **Docs:** requirements status for F23-002 to F23-005 brought up to date; draft release notes `docs/releases/v2.30.0.md` filled in, apart from Verification.

## v2.30 — version 2.30.0 and release acceptance (2026-12-11)

- Owner approved the version change ("Yes"). `package.json` and the three browser labels in `index.html` now read 2.30.0. `tests/v220-version-identity.test.js` was retired in favour of `tests/v230-version-identity.test.js` (`docs/development/retired-tests.md`).
- Release acceptance on `ab1528e`: full suite, local verifier (all stages) and CI run 48748230779 pass.
- Draft release notes: Verification section filled in.
- Next: merge PR #98, then tag `v2.30.0` and publish the GitHub Release. Each needs explicit owner approval.

## v2.30 — release record (2026-12-11)

- **Owner approvals:** "Yes" to the version change, "Yes" to merging PR #98, and "Yes" to the tag and GitHub Release.
- **Merge:** PR #98 was taken out of draft and merged into `main` as `d2367f9ced301e157020324d3f45e8c68e1394e9`, a merge commit. Its branch head `14c3f54` differs from the verified `ab1528e` only in documentation. CI passed on `14c3f54` (run 48749266018) and on `main` after the merge (run 48750031396).
- **Tag:** annotated `v2.30.0` on `d2367f9`.
- **GitHub Release:** "Japanese Engine v2.30.0 — N3 grammar completion and teaching notes", marked latest, body from `docs/releases/v2.30.0.md`.
- **Records:** release notes are marked released. README, roadmap, the v2.30 requirements and `PROJECT_MEMORY.md` now describe v2.30.0 as the latest release. All v2.30 authorizations are used up.

## v2.40 — R24-001 requirements draft (2026-12-11)

- Owner request: "start the v2.40 requirements draft". Branch `feature/v2.40-requirements` from `main` @ `50dd9df`.
- Draft `docs/requirements/v2.40-requirements.md`. Proposed theme: the next vocabulary expansion, 750 words (V004501–V005250), continuing v2.20's candidate order (the 110 overflow picks, then candidate 1,401 onward) with v2.20's headword and level policies. Also proposed: a targeted verb-limits sheet for the new verbs, and the recorded デモ (V004167) meaning rewording. No new grammar or usage notes.
- Baseline facts measured from the repository: 2,889 unjudged candidates (ichi1 1,472, band 49 1,417); v2.20 selected 63% of candidates 1–1,191 and 53% of 1,192–1,400; 396 registered test commands; V004167 already reads "demonstration (protest); demo" / 「示威遊行；（產品）展示」.
- Open owner decisions OD-1 to OD-8. Nothing is authorized until the owner approves the requirements.

## v2.40 — R24-001 requirements approved (2026-12-11)

- Owner approval: "Accept all your recommendations" (OD-1 to OD-8). Document status APPROVED.
- Approved scope: 750 words (V004501–V005250) in the v2.20 candidate order (110 overflow picks, then candidate 1,401 onward), v2.20 headword and level policies, a targeted verb-limits sheet for the new verbs, the デモ (V004167) meaning rewording on a correction sheet; no new grammar or usage notes; owner guidance on v2.40 sheets recorded for a later release; no Master-wide "usually kana" review.
- Implementing the approved scope is authorized. Promotion into Master, merges, the version change, tag and release each need explicit owner approval.
- Next: work branch `feature/v2.40-everyday-vocabulary` from the requirements branch; R24-002 documentation alignment and F24-007 tooling, then F24-001 continuation and F24-002 drafts.

## v2.40 — R24-002 documentation; F24-007 verifier (2026-12-11)

- Work branch `feature/v2.40-everyday-vocabulary`, from the requirements branch.
- R24-002: README, roadmap (new v2.40 section) and `PROJECT_MEMORY.md` describe v2.30.0 as released and v2.40 as current. Draft release notes `docs/releases/v2.40.0.md`.
- F24-007 AC-01: `scripts/v170-verify-local.js` accepts `feature/v2.40-*` branches.
- No test reads these documents; code changes are limited to the verifier's branch rule.
- Next: F24-001 candidate continuation (overflow picks, then candidate 1,401 onward) and F24-002 drafts; F24-006 デモ correction sheet alongside.

## v2.40 — F24-001 candidate continuation and selection (2026-12-11)

- `web/data/v240-selection.js` (schema V240-SELECTION-1) reads the v2.20 order (`v220-candidates.js`, Source006 hash unchanged) and the v2.20 selection, which are not modified.
- **Carried:** the 110 v2.20 overflow picks come first, in order. Re-screened against the live Master V000001–V004500 (headword, alternate and search spellings): none is in Master. The search-only rule now also covers three carried alternates (拉麺, 檸檬, 成る程); Ｙシャツ stays shown (the owner's v2.20 note on Ｇパン).
- **Judged:** Claude (Opus 5.5) judged candidates 1,401–2,880 with the v2.20 codes, screened against the live Master. Selected 750 in all (last pick: candidate 2,690); overflow 85. Levels N3 698, N4 31, N5 21; origins ichi1 445, band 49 305. Skipped 755 (H 615, J 47, D 35, X 23, C 17, M 16, P 1, N 1).
  - The live Master lacks many basic words (並ぶ, 見せる, ビール, さようなら, これから, どれ, なる), so N5/N4 gap picks are more frequent than the study rate suggested.
  - M: 風, 角, 額, 間, 下手, 札, 市 (same spelling in Master); 兄さん, 姉さん, 父さん, 金 (かね), ごめん, 葉っぱ (plain forms of Master words); スーパーマーケット (Master スーパー); 怪我 and 喧嘩 (Master けがする, けんかする).
  - X: the particle より; the suffixes らしい (GP000057), ～にくい, ～めく, ～向け, 者, 弱 and others; なぜならば (variant of the pick なぜなら); レクリェーション (nonstandard spelling); 男らしい (the GP000057 near miss, gendered).
  - X, recorded for a later release: 連れて行く (v5k-s), 連れてくる and やってくる (vk), なさる (v5aru) and 恋する (vs-i). The shared draft checks block irregular classes the engine does not handle explicitly, and the engine gives 連れて行いた and なさります. New conjugation handling is out of v2.40's scope.
- **Headwords (OD-3):** 106 kana headwords and 9 kanji kept by judgement (面倒くさい, 継ぐ, 挟む, 巡る, 袖, 炭酸, 鯛, 解く, 蛙, 撒く, each with a reason). Rare, ateji or misleading kanji spellings are search-only, each with a reason (お凸, 此れから, 何方 …).
- `web/data/v240-drafts.js`, `web/data/v240-entry-drafts.js` (empty), `web/data/v240-review-sheets.js` and `scripts/v240-review-sheets.js` reuse the v2.20 romaji, the shared v1.90 draft checks (against Master V000001–V004500) and the shared entry-review pipeline.
- **Tests:** `tests/v240-selection-drafts.test.js` is new and is in `npm test`. The v2.20 selection test is unchanged and passes.
- Next: F24-002 drafts in batches of 40, then V240-REVIEW-SHEET-001 onward.

## v2.40 — F24-002 complete-entry drafts; V240-REVIEW-SHEET-001 to 019 (2026-12-11)

- **Selection changes after F24-001:** 夏バテ is recoded X (its mixed-script headword fails EXAMPLE_READING_MISSING in the shared checks; recorded for a later release). The last pick is now candidate 2,691 and the overflow 84. 軈て (やがて) is made search-only before its sheet was issued. Selection hash e48adbb3.
- **Drafts:** `web/data/v240-entry-drafts.js` holds 750 rows, drafted by Claude (Opus 5.5) in 19 batches in selection order, following the recorded drafting style. Every draft passes the shared v1.90 checks against Master V000001–V004500: 0 blocked. Information flags: BASIC_LEVEL_GAP 52, SAME_KANA_MASTER 31, SAME_KANA_NEW 4 (shown on the sheets).
  - One draft (音読み) first failed TRANSLATION_INVALID because its Chinese example quoted katakana; it now writes the reading in romaji, as 訓読み does.
- **Sheets:** V240-REVIEW-SHEET-001 to 018 (40 rows each) and 019 (30 rows) are issued in `docs/reviews/owner-sheets/`; the test checks that every issued sheet still matches its snapshot. No owner decisions yet.
- Next: F24-006 デモ correction sheet and F24-005 verb-limits sheet; when sheets return, imports and confirmation sheets (F24-003).

## v2.40 — F24-006: V004167 デモ meaning correction sheet (2026-12-11)

- **Sheet:** `scripts/v240-demo-correction.js export 1` wrote `V240-CORRECTION-SHEET-001.csv`, in the generic correction layout. It has two rows, one per meaning, each citing the owner's UN000616 note and OD-5 (a):
  - en: "demonstration (protest); demo" → "demonstration (protest); demo (of a product or software)";
  - zh-TW: 「示威遊行；（產品）展示」 → 「示威遊行；（產品、軟體的）示範展示」.
- **Registry (`web/data/v180-master-corrections.js`):**
  - New fields `meaningEnReword` and `meaningZhTWReword` reword an existing meaning. Both values must be non-empty, with no kana and no placeholder.
  - Accepts `V240-CORRECTION-SHEET-nnn`.
  - Import now allows one row per record *and field*, and checks that the current meaning is unchanged since export.
  - The v1.90 `meaningZhTW` field (placeholder replacement) is unchanged.
- **Mechanism (AC-F24-006-02):** `scripts/v220-promote.js batchFile` applies ratified rewords to the generated v2.20 batch through `corrections.expected()`, which refuses a correction whose from-value no longer matches. The promotion package keeps the meanings as ratified at v2.20.
  - `scripts/v180-master-corrections.js apply` regenerates `n3-batch008-v220.js` when a reword exists. The batch is not hand-edited.
  - With no decision recorded, the batch file is byte-identical.
- **Tests:**
  - New `tests/v240-master-correction.test.js`:
    - only the meanings change, and only after ACCEPT;
    - the sheet matches Master;
    - a synthetic ACCEPT round-trips through import and the registry;
    - kana, placeholder and empty rewords are refused;
    - UN000616 is unchanged and names the same two senses (AC-F24-006-03).
  - `tests/v220-promotion.test.js` compares the batch with the package plus ratified corrections.
  - `tests/v180-master-corrections.test.js` counts the デモ rewords once they are accepted.
- **Rehearsal:** in a scratch worktree, an ACCEPT of both rows followed by `apply` changed only V004167's two meanings in `n3-batch008-v220.js` (the overlay file was byte-identical), and the full `npm test` passed. The working tree's `npm test` passes as well.

## v2.40 — F24-003: review sheets 001–019 imported; V240-CONFIRM-SHEET-001 (2026-12-11)

- **Returned:** the owner filled V240-REVIEW-SHEET-001 to 019 in place (750 rows, all ACCEPT, every row with a note). The `Zone.Identifier` files were deleted. `scripts/v240-review-sheets.js import` recorded the decisions (review date 2026-12-11) in `web/data/v240-owner-review-decisions.json`. V240-CORRECTION-SHEET-001 (デモ) did not come back and is still open.
- **Notes (`web/data/v240-owner-note-revisions.js`, same rules as v2.20):** 117 notes say "Accept with correction"; the other 633 only confirm the draft (level, spelling, distinct headword).
  - **REVIEW, applied verbatim:** 101 entries (meanings, examples, three `pos: EXP`, headword notes for だらけ, ご苦労様 and 元旦). A meaning's closing 。 is dropped. Reviewer commentary after a value is not text.
  - **CONFIRM, V240-CONFIRM-SHEET-001 (18 rows):**
    - CHECK: 7 entries quote kana in a translation on purpose (つい, 形容詞, 手洗い, 手数, 音読み, 動詞, 訓読み) and need an entry-specific TRANSLATION_INVALID waiver.
    - DISPLAY: 畏まりました and 何故なら become search-only; ソファ is added as search-only; 名字 and ウイスキー are added as shown alternates; にも関わらず stays shown.
    - NOTE: headword notes for 解く, ほどく, ほどける and 蛙, worded by Claude from the notes.
    - WORDING: ごめんください, the closing 。 of the Chinese example.
  - **No change, because the note's condition does not hold:**
    - どんな stays Prenoun ("use Q if Prenoun is not supported");
    - 安静 (the owner's wording equals the draft);
    - 凹む (the kana へこむ already finds the word in search);
    - かもしれない and かっこ (the alternate is already shown);
    - 頬 ("do not add").
  - **GUIDANCE:** 七夕, 手洗い, 寒波 and 手数 are recorded for a later release; their wording changes are applied.
- **Effective entries (`web/data/v240-effective-entries.js`, `web/data/v240-confirm-sheets.js`):** 750 accepted, 101 revised. 7 are blocked until their waivers are confirmed. A simulated all-ACCEPT confirmation gives 0 blocked and 0 pending; the simulated store was removed afterwards.
- **Tooling:** `scripts/v240-review-sheets.js` gains `confirm-export` and `confirm-import`, and its status shows the effective counts.
- **Tests:** new `tests/v240-owner-review.test.js` passes both before and after a simulated confirmation.

## v2.40 — V240-CONFIRM-SHEET-001 and V240-CORRECTION-SHEET-001 imported (2026-12-12)

- **Returned:** both sheets were filled in place (`Zone.Identifier` files deleted).
  - V240-CONFIRM-SHEET-001: 18 ACCEPT.
  - V240-CORRECTION-SHEET-001: 2 ACCEPT.
  - Both imported with review date 2026-12-12.
- **Narrow waivers (binding notes on rows 3, 6, 7, 10, 11, 15 and 17, "limit the exception to this exact entry/field and wording"):**
  - The shared `effective-entries-pipeline.js` gains `waiveScope`. A scoped waiver removes the flag only while every translation that contains kana is a confirmed field with exactly the confirmed wording, and no translation is empty or a placeholder. Otherwise the flag stays.
  - All seven v2.40 waivers are scoped. The v2.20 waivers (unscoped) behave as before, and `tests/v220-owner-review.test.js` passes.
- **ウイスキー (row 8):** the note asks that the alternate be displayed as its own spelling and reading, not with the primary mora sequence, and search-only if the schema cannot represent that.
  - The word page lists `alsoWritten` spellings as written, and search reads the spelling itself. A katakana alternate therefore shows its own reading (ウイスキー). The entry keeps kana ウィスキー and romaji wisukii.
  - It stays a shown alternate. The test asserts these values.
- **The other notes** confirm the proposed changes and need no further change: にも関わらず stays shown, 畏まりました and 何故なら are search-only, 名字 is shown, ソファ is search-only, plus the 解く / ほどく / ほどける / 蛙 notes and the ごめんください punctuation.
- **Effective entries:** 750 accepted, 101 revised by note, 0 blocked, 0 awaiting confirmation; 7 entries pass by scoped waivers.
- **F24-006 applied:** `scripts/v180-master-corrections.js apply` regenerated `web/data/n3-batch008-v220.js`.
  - The only change is V004167 デモ: "demonstration (protest); demo (of a product or software)" / 「示威遊行；（產品、軟體的）示範展示」.
  - The overlay and the v1.70 batches are unchanged.
  - `tests/v240-master-correction.test.js` reports the meanings as reworded.
- No owner sheets are open. Next: F24-005 verb-limits sheet; F24-004 promotion needs the owner's authorization.

## v2.40 — F24-005: V240-VERB-LIMITS-SHEET-001 (2026-12-12)

- **Module `web/data/v240-verb-limits.js`:** v2.30's code, columns, groups and flags (`v230-verb-limits.js`), for the 128 v2.40 verbs.
  - The verbs are not in Master yet, so they come from the effective entries with the IDs promotion assigns (V004500 + order). After promotion, the module checks those IDs against Master.
  - Claude's rows: VOLITIONAL 77, NONVOL 44, HARMFUL 6 (怒鳴る, 飛び降りる, 傷つける, 見捨てる, 犯す, ごまかす), HONORIFIC 1 (存じる).
  - Often-accidental verbs (倒す, 漏らす, 突っ込む, 崩す, 逃がす) are drilled only with ないようにする and, where natural, the passive.
  - Ichidan passives that look the same as the potential form are EXCLUDE unless the passive is very natural (与える, 求める, 話しかける, 見せる).
  - 犯す's passive is EXCLUDE because of its sexual-violence sense.
  - NOTE_DISPOSITIONS and OWNER_CONTEXT are empty until the sheet returns.
- **Sheet:** `scripts/v240-verb-limits.js sheet` wrote V240-VERB-LIMITS-SHEET-001.csv (128 rows), in V230-VERB-LIMITS-SHEET-001's column layout.
- **Engine (AC-F24-005-02):** no change. The Grammar Engine already refuses verbs after V003750 that have no row, for ために, Nに＋受身, ようにする, つもり, てみる, ことにする, 使役Vてください and ところだ.
- **Browser table (AC-F24-005-03):** `scripts/v230-verb-limits.js browser` merges the v2.40 rows only once every row is confirmed, and adds `v240Confirmed` only then. Until then `v230-verb-limits-browser.js` is byte-identical, and the test checks that the v2.10 and v2.30 rows keep their hash.
- **Check:** with a synthetic all-ACCEPT import, every ALLOW flag generates without error for all eight patterns.
- **Tests:** new `tests/v240-verb-limits.test.js` covers:
  - the rows, sheet and snapshots;
  - the refusal while the sheet is open;
  - the unchanged v2.10/v2.30 hash;
  - the synthetic accepted table;
  - a note holding a row until its disposition is recorded.

## v2.40 — F24-005: V240-VERB-LIMITS-SHEET-001 imported (2026-12-12)

- **Returned:** filled in place (the `Zone.Identifier` file was deleted). 128 ACCEPT, every row with a note. Imported with review date 2026-12-12 into `web/data/v240-owner-verb-limit-decisions.json`.
- **Notes (AC-F24-005-04, disposed as in v2.30):**
  - **91 confirm the row as drafted.** Many add prompt guidance: benign, sense-appropriate contexts; neutral reporting for the harm-sensitive verbs; explicit passive cues; 診てもらう / 占ってもらう / 泊めてもらう as the idiomatic forms. Others say an EXCLUDE is a drill default, not a grammatical ban. Recorded; no change.
  - **37 "Accept with correction".** 36 allow a pool "only" with a context-validated (sense-specific) template and keep EXCLUDE otherwise. No such template exists, so those fields are CONTEXT (`OWNER_CONTEXT`; owner-reviewed examples only, not generated), as v2.30 did:
    - 21 passives;
    - ために / ようにする / deliberate for 倒す, 突っ込む, 崩す, 逃がす and 生む;
    - ようにする for くっつく, 整う, 盛り上がる, 解ける and 混じる;
    - つながる and なる (also ないようにする);
    - こだわる (ようにする and deliberate).
  - **生む:** the note also corrects Claude's reason. 生まれる is both the regular passive-shaped form of 生む and an established verb; the reason now says so.
  - **閉じこもる:** keeps NONVOL and its flags. Like こだわる, its note allows VOLITIONAL only for a separately specified intentional sense, which the table cannot hold.
- **Browser table:** `scripts/v240-verb-limits.js import` regenerates `web/data/v230-verb-limits-browser.js`, which now includes the 128 v2.40 rows and `v240Confirmed: true`.
  - Fix in the same step: `scripts/v230-verb-limits.js browser` reads the v2.40 decision store fresh. The cached module still held the pre-import store, so the first regeneration left the table unchanged.
  - The v2.10 and v2.30 rows are unchanged: hash checked in `tests/v240-verb-limits.test.js`. `tests/v230-verb-limits.test.js` now compares only rows before V004501.
  - The v2.40 verbs are not in Master yet. They are generated once promoted (F24-004).
- **Tests:** `npm test` passes.
- No owner sheets are open. Next: F24-004 promotion, which needs the owner's explicit authorization.

## v2.40 — F24-004: 750 words promoted into Master (2026-12-12)

- **Authorization:** the owner authorized the promotion on 2026-12-12 ("Yes", in reply to the question naming V004501–V005250 on the feature branch).
- **Package:** `web/data/v240-promotion.js` uses the shared `promotion-pipeline.js`, as v2.20 did:
  - gates: owner ACCEPT, no pending confirmation, no blocking check, no duplicate of Master V000001–V004500;
  - result: 750/750 ready; N3 698, N4 31, N5 21;
  - entries keep `alsoWritten` (60), `searchSpellings` (49) and `spellingNote`.
- **Script:** `scripts/v240-promote.js`, modeled on `scripts/v220-promote.js`. It refuses to write into the repository without `--authorized`.
  - It writes `web/data/n3-batch009-v240.js` and `n3-batch009-v240-examples.js`.
  - It wires them into `master-vocabulary.js` (corpus `JE-MASTER-VOCABULARY-N3-5250`; `developmentExpansion` v2.40.0, `previousExpansion` v2.20.0) and `index.html`.
- **Rehearsal first:** the promotion ran in a scratch `git worktree` and the full `npm test` passed there before the real run. The worktree was then removed.
- **Baseline binding (AC-F24-004-04):** frozen v2.20/v2.30 results read Master up to V004500:
  - `v230-grammar-engine` (verb counts and hash) and `v230-verb-limits` (the 36 v2.20 verbs);
  - `v220-promotion` (the v2.20 slice, N3 count, and `previousExpansion` after v2.40);
  - `v180-grammar-patterns` excludes the v2.20/v2.40 example files from its v1.80 selection count.
  - `tests/helpers/current-corpus.js` has `promotedV240` (5,250); `v190-n3-level-app` N3 filter is 3,078.
- **New test:** `tests/v240-promotion.test.js` covers:
  - the package before and after promotion, and that both batch files are reproducible;
  - corpus identity, and the owner wording (音読み, 香る, ウィスキー/ウイスキー);
  - that every new verb has its owner limits row and the table drives the engine;
  - conjugation and grammar generation for the new words, and progress, goals, plans and sessions;
  - **AC-F24-004-07:** a default Planned Session fingerprint over all 5,250 words (dc3c3a09…), with no N3 pattern by default and v2.40 words present. The v2.10/v2.20 pin in `v210-practice-sessions` stays on V000001–V003750.
- **Tests:** `npm test` passes.
- Next: R24-003 (version 2.40.0) and R24-004 (release acceptance), each needing owner approval.

## v2.40 — R24-003: version identity 2.40.0 (2026-12-12)

- Owner approval of the version change: 2026-12-12 ("Yes").
- `package.json` reads 2.40.0, and so do the browser title, header and footer in `web/index.html`.
- `tests/v230-version-identity.test.js` was renamed to `tests/v240-version-identity.test.js` and now pins 2.40.0. The retirement is recorded in `docs/development/retired-tests.md`.
- Same pattern as v2.30 (ab1528e). `npm test` passes.
- Next: R24-004 release acceptance.

## v2.40 — R24-004: release acceptance (2026-12-12)

- Release acceptance on `a5daf43` (version 2.40.0), which is also the pushed branch head:
  - AC-01: full `npm test` (401 commands) passes.
  - AC-02: `CHROME_BIN=<Playwright chromium headless shell 1234> node scripts/v170-verify-local.js` passes all 15 stages ("PASS: local verification at a5daf43649485389dffa7996ff591475ea2dbe5d"). It ran in a clean worktree on a temporary branch `feature/v2.40-verify-a5daf43`; both were removed afterwards.
  - AC-03: GitHub CI run 48833280535 passes on `a5daf43`.
  - AC-04: release notes `docs/releases/v2.40.0.md` give the counts and owner decisions; the Verification section is now filled in.
- Requirements, roadmap and `PROJECT_MEMORY.md` updated. The commits after `a5daf43` change documentation only.
- Next: merge PR #101, then tag `v2.40.0` and publish the GitHub Release. Each needs explicit owner approval.

## v2.40 — release record (2026-12-12)

- **Owner approvals:** "Yes" to the promotion, "Yes" to the version change, "Yes" to merging PR #101 once CI passed, and "Yes, please." to the tag and GitHub Release.
- **Merge:** PR #101 was taken out of draft and merged into `main` as `94de426131703a113008cd89e8cf620c87453c9a`, a merge commit. Its branch head `c7b95e0` differs from the verified `a5daf43` only in documentation. CI passed on `c7b95e0` (run 48901873831) and on `main` after the merge (run 48902780885).
- **Tag:** annotated `v2.40.0` on `94de426`.
- **GitHub Release:** "Japanese Engine v2.40.0 — everyday vocabulary continuation", marked latest, body from `docs/releases/v2.40.0.md`.
- **Records:** release notes are marked released. README, roadmap, the v2.40 requirements (R24-004, F24-007) and `PROJECT_MEMORY.md` (header fields brought up from v2.20) now describe v2.40.0 as the latest release. All v2.40 authorizations are used up.

## v2.50 — R25-001 requirements draft (2026-12-12)

- Owner request: "Go ahead" (to the proposal to start a v2.50 requirements draft). Branch `feature/v2.50-requirements` from `main` @ `2e9f653`.
- Draft `docs/requirements/v2.50-requirements.md`: F25-001 to F25-007, R25-001 to R25-004 and open decisions OD-1 to OD-9, each with Claude's recommendation. Proposed theme: conjugation correctness and depth, with a lighter vocabulary batch.
- **Finding while drafting:** the conjugation engine treats いらっしゃる (V000644), おっしゃる (V000685) and くださる (V000769) as ordinary godan verbs. CF002/004/006/008 read いらっしゃります, いらっしゃりません …, and CF015 reads いらっしゃれ, おっしゃれ, くだされ, all marked applicable. Other forms and the `politeStem` used by the Grammar Engine (おっしゃりながら) are right. The draft proposes a closed-list fix confirmed on a sheet (F25-001, OD-2); nothing is changed yet.
- Other facts in the draft: the pool left after v2.40 is 84 overflow picks plus 1,409 unjudged candidates (ichi1 486, band 49 923; v2.40's rate was 43%). 18 of the 32 N3 patterns are detection-only. The engine has no class for 行く or くる compounds, which is why v2.40 skipped 連れて行く, 連れてくる and やってくる.
- No code or test changes.

## v2.50 — R25-001 requirements approved (2026-12-12)

- The owner approved every recommendation, OD-1 to OD-9 ("I approve all of them."): 500 words; fix the honorific forms; engine support for the 5 recorded verbs, which are then offered first; a generation sheet for 4 N3 patterns; usage notes for the 4 guidance notes; v2.20 headword and level policies; later guidance recorded; no Master-wide kana review; other honorific forms listed as questions on the conjugation sheet.

## v2.50 — R25-002 documentation; F25-007 verifier (2026-12-12)

- Work branch `feature/v2.50-conjugation-depth`, from the requirements branch.
- R25-002: README and roadmap (new v2.50 section) describe v2.40.0 as released and v2.50 as current. Draft release notes `docs/releases/v2.50.0.md`.
- F25-007 AC-01: `scripts/v170-verify-local.js` accepts `feature/v2.50-*` branches; `tests/v170-local-verification-runner.test.js` passes.
- Next: F25-001/F25-002 engine work and the conjugation sheet; F25-004 usage sheet alongside.

## v2.50 — F25-001 and F25-002: engine work; V250-CONJUGATION-SHEET-001 (2026-12-12)

- **Engine (`web/conjugation-engine.js`):**
  - F25-001: a closed list `HONORIFIC_ARU` (いらっしゃる, おっしゃる, くださる, なさる and their kanji spellings 仰る, 下さる, 為さる; V1 only; reading surfaces carry the flag) uses `masuStem` (…い) for the ます forms and …い for the imperative. `politeStem` is unchanged (…り). New export `isHonorificAru`.
  - F25-002: `isKuru` also matches ～て来る／～てくる (V3 only reaches it), and `kuru()` keeps the prefix. A new `isIku` matches ～て行く／～ていく for the て／た forms.
- **Grammar Engine:** `masuStem` and `masuStemReading` turn the final い back into り for honorific verbs, so ～たい／～ながら outputs are unchanged (いらっしゃりたい).
- **Output check:** a before/after snapshot of every CF form and every generator result, with all variants, politeness settings and limits, over all 824 Master verbs. Only these changed:
  - 15 CF forms: CF002/004/006/008/015 of V000644, V000685 and V000769;
  - 12 grammar results: the polite ので (GP000024) and が (GP000035) of the same verbs, with and without limits.
- **Re-pinned hashes:**
  - `v180-adjective-conjugation` (CF over V000001–V002000): 7d814b48 → 64b4ff89;
  - `v230-grammar-engine` (31 earlier generators): b94ebf86 → 5aec537a;
  - `v220-practice-sessions`: earlier generators 4cec610c → 857ff3bb, CF/AF 607e99c0 → acf7d8c2.
  - Each was verified: the old engine reproduces the old hash, and with the three verbs left out the old and new engines give the same hash (recorded in each test's comment).
- **New test `tests/v250-conjugation.test.js`:**
  - the corrected forms and readings;
  - the unchanged forms, `politeStem`, and たい／ので／が;
  - that the class list is closed;
  - a CF hash over the other 821 Master verbs, the same on both engines (4589015e…);
  - full paradigms for 連れて行く, 連れてくる (and 連れて来る), やってくる, なさる and 恋する.
- `index.html` cache keys for both engines bumped to `v=2500`. The 9 unregistered tests that load these engines give the same results as before.
- **Sheet:** `web/data/v250-conjugation-review.js`, `scripts/v250-conjugation-sheet.js` (status | sheet | import) and an empty store `v250-owner-conjugation-decisions.json`. V250-CONJUGATION-SHEET-001 has 34 rows:
  - A (4): the corrected forms of いらっしゃる, おっしゃる, くださる and なさる;
  - B (4): full paradigms of 連れて行く, 連れてくる, やってくる and 恋する;
  - C (26, OD-9): Claude's proposed restricted / not-applicable states, with ja / zh-TW / en notes, for the potential, passive, causative, causative-passive, volitional, prohibition and (おっしゃい) imperative of the four honorific verbs, and 恋する's potential (恋せられる → restricted).
  - Decisions are ACCEPT or REVISE (REVISE needs a note). Rows are snapshot-checked, and notes hold a row until disposed. Accepted C rows are applied to `conjugation-applicability.js` in a later, tested step. `tests/v250-conjugation-review.test.js` is new.
- The corrected forms are on the branch only. RG-01 keeps them from release until the sheet is accepted.
- **Seen, not changed** (pre-existing, outside v2.50's scope):
  - the `ある` overrides in `conjugation-applicability.js` use the Japanese note as the zh-TW note;
  - `index.html` has a stray `?v=1801` text node after the adjective-applicability script tag.
- **Tests:** all 403 registered tests pass (each run separately).

## v2.50 — F25-004: usage notes drafted; V250-USAGE-SHEET-001 (2026-12-12)

- `web/data/v250-usage-note-drafts.js`: 4 bilingual drafts (AI, claude-opus-5-5), one per v2.40 guidance note (`v240-effective-entries.js` `prepare().guidance`):
  - UN000641 七夕 (PATTERN): 短冊 and 笹, and the August date in some regions such as Sendai, as the owner's note asks;
  - UN000642 手洗い (CONTRAST, linked to お手洗い V000375 and トイレ V000504);
  - UN000643 寒波 (CONTRAST with 寒流, which is not a Master word and is listed as unresolved). It also points out that Taiwanese 寒流來襲 is 寒波 in Japanese;
  - UN000644 手数 (PATTERN, linked to 手数料 V003042): てすう in お手数, てかず for moves, per the note "do not teach all senses with only one reading".
- `web/data/v250-usage-notes.js` uses the shared `usage-note-pipeline.js` (version V250, IDs from UN000641, bound to Master V000001–V005250). `scripts/v250-usage-notes.js` (status | sheet | import | browser) is the v2.30 script without the teaching-scan commands. The store is empty.
- `web/data/v250-usage-notes-browser.js` (no notes until accepted) loads after the v2.30 file in `index.html`.
- **Sheet:** V250-USAGE-SHEET-001 (4 rows).
- **Test:** new `tests/v250-usage-notes.test.js` covers:
  - coverage, IDs, the AI label, en/zh term alignment and partners;
  - that nothing is learner-facing before ACCEPT;
  - that the sheet matches the drafts and the browser file is reproducible;
  - with a synthetic ACCEPT, 644 notes with UN000001–UN000640 unchanged.
- **Flagged for the owner (not changed):** V005017 手数 reads en "trouble; effort; number of moves/steps (てすう／てかず …)" but zh-TW only 「麻煩；費事」. The v2.40 note gave English only, so the two languages no longer match. It could be corrected on a V250 correction sheet if the owner wants.
- All 404 registered tests pass.

## v2.50 — V250-CONJUGATION-SHEET-001 and V250-USAGE-SHEET-001 imported (2026-12-12)

- **Returned:** both sheets were filled in place, and the `Zone.Identifier` files were deleted. Review date 2026-12-12.
- **Conjugation sheet:** 34 ACCEPT, every row with a note. All are disposed in `NOTE_DISPOSITIONS` (`web/data/v250-conjugation-review.js`):
  - **CONFIRMED (18):** rows 1–7, the remaining notes on the honorific forms, and the guidance below.
  - **TEXT_REVISED (14):** the owner's replacement ja / zh-TW / en notes for いらっしゃる CF010/011/014, おっしゃる CF010/011/014/015, くださる CF014 and なさる CF011/014. They are applied verbatim. Closing English sentences addressed to the drafter, and reference links, are left out, as in v2.30. おっしゃる CF011 keeps "Distinguish this from actual passive use", because the Japanese and Chinese replacements say the same.
  - **FORM_CORRECTED (2, rows 8 and 34):** 恋する's potential is 恋できる（こいできる）, applicable, with the owner's note. 恋する is an ordinary サ変 verb on the native noun 恋, so the engine now lists it in `NATIVE_NOUN_SURU` and leaves it out of the one-kanji サ変 rule. Other one-kanji verbs are unchanged (決せられる). A FORM_CORRECTED row counts as confirmed only while the engine shows exactly the corrected output.
- **Applied:** `scripts/v250-conjugation-sheet.js apply` writes the confirmed section C states into a generated `V250 OWNER OVERRIDES` block in `web/conjugation-applicability.js`. That is 26 forms over 5 verbs, with real zh-TW notes and source `owner-v250`. The ある overrides are unchanged.
- **Effect:**
  - The 3 Master verbs' CF010–CF017 applicability and notes change.
  - GP000048's potential variant (～られるようになる) is now refused for the 3 verbs, because their potential is restricted or not applicable. That is 6 results.
  - A full old/new diff of every CF and generator result over all Master verbs shows nothing else changed.
  - Re-pinned: `v180-adjective-conjugation` (64b4ff89 → 332a03cb), `v230-grammar-engine` (5aec537a → 0c3edce5), and `v220-practice-sessions` (857ff3bb → 0fdf5ddd and acf7d8c2 → e44f54b1). With the 3 verbs left out, the hashes still equal the v2.40 engine's.
- **Guidance recorded for later (no change now):**
  - Morphological ～たい／～ながら forms of honorific verbs do not by themselves license arbitrary exercises. Today, GP000003 たい and similar patterns still generate for them, apart from the 3 patterns in `KEIGO_SKIP`.
  - Distinguish ください (a request) and ～なさい (directive force) from blunt imperative practice.
  - Distinguish the potential and passive こられる of the くる compounds with contextual examples.
  - 連れて行かされる and 恋せよ are noted as valid variants; they are not added.
  - なさる: prefer おできになる for ability.
- **Usage sheet:** 4 ACCEPT. UN000641 (七夕) and UN000644 (手数) take the owner's replacement text (`REVISIONS`, TEXT_REVISED, closing drafter sentences and links left out). UN000642 and UN000643 are NO_CHANGE. All 4 are learner-facing (`v250-usage-notes-browser.js` regenerated).
- **Still flagged:** V005017 手数 Master zh-TW 「麻煩；費事」 does not cover the English third sense. The owner has not decided.
- **Tests:** `tests/v250-conjugation.test.js` (恋できる, the OD-9 states and notes) and `tests/v250-conjugation-review.test.js` (store, dispositions, applied block) were updated. All 404 registered tests pass, and the 9 unregistered engine tests give the same results as before.

## v2.50 — F25-005: candidate continuation; the pool is exhausted at 490 (2026-12-12)

- `web/data/v250-selection.js` (schema V250-SELECTION-1): the 5 verbs v2.40 recorded as X (連れて行く, 連れてくる, やってくる, なさる, 恋する; OD-3 (a), now handled by F25-002), then the 84 v2.40 overflow picks re-screened against Master V000001–V005250 (none had entered Master), then candidates 2,881–4,289 judged by Claude (Opus 5.5) with the v2.20 codes. Same structure and headword rules as v2.40 (OD-6): uk picks take the kana headword with the kanji shown, 10 picks keep kanji (KANJI_KEPT, e.g. 蜘蛛／雲, 海苔／糊, 剥く／向く, 点く／着く), and 66 rare or ateji spellings are search-only. 落し物 takes the standard spelling 落とし物 (v2.20 HEADWORD rule, as 霓 → 虹), with 落し物 kept for search.
- Result: 401 fresh picks (H 887, M 45, X 49, N 8, J 7, C 6, D 4, P 2), 490 words in all (N3 436, N4 48, N5 6). The pool has no candidates left, so the selection is 10 short of OD-1's 500. AC-F25-005-06: the shortfall is reported instead of lowering the bar. There is no overflow list.
- Screen notes recorded in the module:
  - M (already in Master) covers 辞める (Master 止める "stop; quit"), the short greetings ありがとう, お休み, お早う and お帰り (Master has the full forms), and お医者さん.
  - X (skipped):
    - words a grammar pattern teaches: 最中 (GP000068), 度 たび (GP000067), 所為 (GP000066);
    - 違いない, affixes, and variants of other picks;
    - 豚カツ, because its reading mixes hiragana and katakana;
    - 損する and 得する, one-kanji する verbs whose potential needs the same review as 恋する (recorded for later).
- `web/data/v190-draft-checks.js`: `IRREGULAR_HANDLED` now lists 連れて行く (v5k-s), 連れてくる／やってくる (vk), the four honorific v5aru verbs and 恋する (vs-i), so their drafts are not blocked; other verbs in those classes are still flagged.
- `tests/v250-selection.test.js` (registered after v250-usage-notes): order, Master screen, contiguous judgements, skip counts, shortfall, headword rules, a hash of the selection, and the draft-check classes. Full suite: 405 commands, all pass.
- Next: complete-entry drafts and V250-REVIEW-SHEET-001 onward (about 13 sheets of 40 rows).

## v2.50 — F25-005: 490 complete-entry drafts; V250-REVIEW-SHEET-001–013 issued (2026-12-12)

- `web/data/v250-entry-drafts.js`: 490 complete entries written by Claude (Opus 5.5) in 13 batches. Each has POS, English and Traditional Chinese meanings, and an example sentence with a spaced kana line and English and Traditional Chinese translations. The new verb classes take the F25-002 POS: 連れて行く and なさる V1, 連れてくる, やってくる and 恋する V3. `web/data/v250-drafts.js` (V250-DRAFTS-1) runs the shared v1.90 checks against Master V000001–V005250: 0 blocked; information flags BASIC_LEVEL_GAP 54, SAME_KANA_MASTER 39 and SAME_KANA_NEW 4 (亡くなる／なくなる and 吐く／掃く share readings). During drafting, the check caught kana in two translations (しまう zh-TW, 除く English); both were reworded.
- Owner style rules applied:
  - English pronouns appear only where the Japanese names a gendered relative (姉, 兄, 姪, 娘, 弟, 母親), and 彼／彼女 are not used.
  - 大晦日 is "New Year's Eve (December 31)" / 「跨年夜；12月31日」, not 除夕, which in Taiwan means the lunar New Year's Eve.
  - 持てる is "popular (romantically)", with no assumption about anyone's gender.
- Sheet wiring, the same shared pipelines as v2.40:
  - `web/data/v250-review-sheets.js`, `v250-owner-note-revisions.js` (empty until a sheet returns), `v250-confirm-sheets.js` and `v250-effective-entries.js`;
  - `scripts/v250-review-sheets.js` with `export N | import FILE --date D | status | confirm-export N | confirm-import FILE --date D`.
- Issued `docs/reviews/owner-sheets/V250-REVIEW-SHEET-001.csv` to `-013.csv`: 12 sheets of 40 rows and 1 of 10. The overwrite guard refused a second export of sheet 001, and every issued sheet still matches its snapshots.
- `tests/v250-drafts.test.js` (registered after v250-selection) checks:
  - completeness and order; 0 blocked; the flag counts;
  - romaji, the Master screen and として;
  - AI labelling; the POS of the 5 recorded verbs; 84 carried picks;
  - 13 sheets, matched to their files; no accepted entries yet.
  Full suite: 406 commands, all pass.
- Next: the owner reviews the 13 sheets. Then come imports, owner-note dispositions and confirmation sheets. Promotion to `n3-batch010-v250.js` needs the owner's explicit authorization.

## v2.50 — F25-003: generation proposals; V250-GRAMMAR-SHEET-001 issued (2026-12-12)

- `web/data/v250-grammar-drafts.js` holds 5 GENERATION rows by Claude (Opus 5.5) on the shared grammar pipeline (`v250-grammar-review.js`, `v250-grammar-revisions.js`, `v250-owner-grammar-decisions.json`, `scripts/v250-grammar-review.js`), in the V230-GRAMMAR-SHEET-003 column layout. On each row, ACCEPT adopts the proposal, REVISE changes it with a note, and REJECT keeps the pattern detection-only (AC-F25-003-01: GENERATE / LIMIT / KEEP-DETECTION-ONLY).
- Proposals (counts over the 824 Master verbs V000001–V005250; every one has had its verb-limit review):
  - たびに: GENERATE Vるたびに from CF001 for 803 verbs. Not generated: statives, 死ぬ／生まれる, harmful acts. The ようにする verb limits are not applied, because the pattern also takes non-deliberate events.
  - 最中に: GENERATE Vている最中に from CF009 for 708 verbs. Not generated: the 37 v2.30 change-of-state verbs, the v2.20 non-controllable verbs, statives, honorific and humble verbs, harmful acts.
  - うちに: LIMIT to Vているうちに, with the 最中に filter (708 verbs). Vないうちに and the adjective and noun uses stay detection-only.
  - ば～ほど: LIMIT to 30 listed verbs, VばVるほど from CF016 + CF001, where a する verb repeats only する (勉強すればするほど). A filter on Master data alone left 523 verbs, including unnatural items such as 開ければ開けるほど.
  - Scope row: Practice, Rule Explanations and the N3 option only; answers are connecting fragments; verbs promoted in v2.50 wait for the F25-006 verb-limit review.
- No generator is implemented yet; the engine is unchanged.
- `tests/v250-grammar-generation.test.js` (registered after v250-drafts) recomputes every count and quoted example from Master, the engine's default lists and CF output. It also checks that none of the four patterns is generated yet. Full suite: 407 commands, all pass.

## v2.50 — F25-005 review sheets imported; F25-003 generators implemented (2026-12-12)

- The owner returned V250-REVIEW-SHEET-001–013 and V250-GRAMMAR-SHEET-001 filled in place. The 14 `*:Zone.Identifier` files that came with them were deleted, not committed.
- Review sheets, imported with review date 2026-12-12: 490 ACCEPT, every row with a note. Dispositions are in `web/data/v250-owner-note-revisions.js`:
  - REVIEW, 47 entries: wording the owner gave, applied as given. Examples: 失恋, いい加減, 煮える and 夕立 meanings; new examples for 仕方がない, 揃える, 味噌汁 and 漏れる.
  - CONFIRM, 18 rows on `docs/reviews/owner-sheets/V250-CONFIRM-SHEET-001.csv`, each taking effect only after an owner ACCEPT:
    - kana headwords もてる, ためる and におう, with their kanji as alternate spellings (Claude wrote the headword notes);
    - POS changes: 一人一人 N, すべて ADV, あちこち ADV. The schema holds one POS, so Claude chose the one the example uses;
    - headword notes for 撒く, 蜘蛛, 海苔, 蟻, いとこ, しみる and いろんな; reading-specific search-only notes for ほくろ (黒子) and ごみ (塵);
    - りんご: 林檎 made search-only;
    - rewordings: 番地 (not a Taiwanese door number) and 弱虫 (teasing or insulting);
    - 仕方がない: a waiver of the two example checks for the owner's polite example 仕方がありません. The checks do not recognise the polite form, and the entry stays blocked until the waiver is confirmed.
  - GUIDANCE, 7 notes, recorded for later: いい加減, 持てる, しみる, ちょうだい, 抱っこ, ただいま and だって. `GUIDANCE_PATTERN` leaves out "teaching" and lowercase "distinguish". The first appears in every level note ("provisional teaching level"); the second appears only in notes explaining a kanji headword.
  - 425 notes only confirm the draft. 大声 needs no change either, because the owner's wording equals the draft.
- A simulated all-ACCEPT confirmation gives 0 blocked entries.
- Grammar sheet: 5 ACCEPT with notes. `web/data/v250-grammar-revisions.js` gives each note NO_CHANGE (the proposal is adopted as written) and records its explanation guidance in `GUIDANCE`. The browser file `web/data/v250-grammar-browser.js` was written on import.
- `web/grammar-engine.js` `V250_IDS` adds four generators, which consume controlled CF output:
  - GP000067: CF001 + たびに;
  - GP000068: CF009 + いる最中に (reading さいちゅう);
  - GP000058: CF009 + いるうちに;
  - GP000062: CF016 + CF001 + ほど for the closed 30-verb list (`V250_BA_HODO`), where a する verb repeats only する.
  - Filters are the ones on the sheet: 803 / 708 / 708 / 30 verbs. Verbs after V005250 are refused until they have a verb-limit row (F25-006). `applyAll` adds them only with `includeV250`.
  - `grammar-patterns.js` marks the four patterns generative; their noun, ない and adjective shapes stay detection-only, and detection is unchanged.
- Wiring:
  - Practice: `practice-engine.js` prompts name the generated shape (Vるたびに …).
  - `app.js`: manual Practice and the session exercise builder.
  - `planned-session.js`: the N3 option only.
  - `rule-explanation.js`: the v2.30 path, with Help topics HT000117, HT000121, HT000126 and HT000127.
  - `index.html` cache versions bumped to 2501 for the six changed scripts.
- Tests:
  - new: `tests/v250-grammar-engine.test.js`, covering output, safeguards, every Practice item and its explanation, the N3 option on and off, restore, unchanged detection and the page;
  - updated: `v250-grammar-generation.test.js` (the engine sets equal the sheet filters), `v250-drafts.test.js` (import counts), and the generative sets and Practice option counts in `v230-grammar-engine`, `v230-grammar-detection`, `v210-practice-sessions` and `v230-practice-sessions`.
  - The default-session fingerprint and earlier generator hashes are unchanged. Full suite: 408 commands, all pass.
- Next: the owner reviews V250-CONFIRM-SHEET-001, then comes promotion (needs explicit authorization) and the F25-006 verb-limits sheet for the new verbs.

## v2.50 — V250-CONFIRM-SHEET-001 imported (2026-12-12)

- The owner returned V250-CONFIRM-SHEET-001 filled in place: 18 ACCEPT, each note confirming the proposed wording (a stray `:Zone.Identifier` file was deleted). Imported with `confirm-import`, review date 2026-12-12.
- Result: 490 effective entries, 0 blocked, none awaiting confirmation. もてる, ためる and におう are kana headwords; 一人一人 N, すべて and あちこち ADV; 林檎 search-only.
- Row 17 note ("narrowly scoped … do not broaden the exception"): `effective-entries-pipeline.js` gains `waiveExact`. With it, a waiver holds only while every confirmed field still equals its confirmed value. 仕方がない uses it, so its two example-check waivers drop if the example changes, and every other check still runs. No earlier release uses the option.
- `tests/v250-drafts.test.js` checks the confirmed changes, 0 blocked, and that a changed example brings the flags back. Full suite: 408 commands, all pass.
- Next: promotion to `n3-batch010-v250.js` (V005251 onward), which needs the owner's explicit authorization. Then the F25-006 verb-limits sheet for the new verbs.

## v2.50 — F25-005 promotion: 490 words into Master, V005251–V005740 (2026-12-12)

- Owner authorization 2026-12-12: "I authorize the promotion."
- `web/data/v250-promotion.js` is the shared promotion pipeline: 490 of 490 ready, no blockers, duplicates checked against Master V000001–V005250. Levels: N3 436, N4 48, N5 6. Two-spelling alternates (ためる, におう) are flattened into `alsoWritten`.
- `scripts/v250-promote.js` (from v2.40) writes `web/data/n3-batch010-v250.js` and `-examples.js` and wires them into `master-vocabulary.js` (corpus `JE-MASTER-VOCABULARY-N3-5740`, development expansion v2.50.0 V005251–V005740) and `index.html`.
- Rehearsed first in a scratch worktree, where the full suite ran green after the test updates. Then run with `--authorized`.
- Tests:
  - `tests/helpers/current-corpus.js` knows the v2.50 batch.
  - Pins that read the live corpus are bound to V005250 or extended (AC-F25-005-05): `v240-promotion` (its default fingerprint keeps V000001–V005250), `v220-promotion`, `v250-conjugation`, `master-vocabulary`, `v180-grammar-patterns`, `v190-n3-level-app` and `browser-current-corpus` (the last page now has 40 cards).
  - `v250-conjugation` also checks the promoted なさる, the 行く／くる compounds and 恋できる.
  - `conjugation-sino-single-suru` exempts 恋する, the owner-confirmed 恋できる.
- New `tests/v250-promotion.test.js`:
  - the package, the batch files reproducible from the builder, and the page wiring;
  - forms for every new word;
  - the 177 new verbs have no limit rows and are refused by the limit-bound patterns and the v2.50 generators (AC-F25-006-02);
  - progress, goals, plans and sessions;
  - the new default Planned Session fingerprint over 5,740 words: `92f5991c…87de`.
  Full suite: 409 commands, all pass.
- Next: F25-006, V250-VERB-LIMITS-SHEET-001 for the 177 new verbs.

## v2.50 — F25-006: V250-VERB-LIMITS-SHEET-001 issued (2026-12-12)

- `web/data/v250-verb-limits.js` (from v2.40) holds one row for each of the 177 new verbs (Master V005251–V005740), checked against the v2.50 effective entries. Rows are by Claude (Opus 5.5).
- Columns: the v2.40 ones, plus one for each v2.50 generator under the verb-limit rule (AC-F25-006-01):
  - `tabi_ni` (Vるたびに);
  - `saichuu_ni` (Vている最中に);
  - `uchi_ni` (Vているうちに).
  ば～ほど is a closed list of 30 verbs and takes no new verb, so it has no column.
- Groups: VOLITIONAL 102, NONVOL 71, HONORIFIC 2 (なさる, 承る), HARMFUL 2 (からかう, 騙す).
- ALLOW counts: ために 81, ようにする 89, ないようにする 51, passive 74, deliberate 99, たびに 102, 最中に 33, ているうちに 25.
- The flags are conservative defaults for context-free drills. For example, 暮らしているうちに is allowed but 暮らしている最中に is not, and 亡くなる is never generated with たびに.
- `web/grammar-engine.js`: for a verb after V005250, the v2.50 generators now need an accepted row whose column (`tabiNi`, `saichuuNi`, `uchiNi`) is ALLOW. Earlier verbs are unchanged.
- `scripts/v230-verb-limits.js browser` merges the v2.50 rows once the sheet is accepted (`v250Confirmed`). Until then the browser file is unchanged (AC-F25-006-03).
- `scripts/v250-verb-limits.js`: `status | sheet | import FILE --date D`.
- Issued `docs/reviews/owner-sheets/V250-VERB-LIMITS-SHEET-001.csv` (177 rows).
- Tests:
  - new: `tests/v250-verb-limits.test.js`, covering the rows, the sheet snapshots, refusal while the sheet is open, unchanged earlier rows, and a synthetic all-ACCEPT table that the engine follows column by column (たびに 102, 最中に 33, ているうちに 25, ば～ほど 0);
  - updated: `v250-promotion` now checks the no-rows state only while the sheet is open.
  Full suite: 410 commands, all pass.
- Next: owner review of V250-VERB-LIMITS-SHEET-001, then import and note dispositions.

## v2.50 — V250-VERB-LIMITS-SHEET-001 imported; F25-006 done (2026-12-12)

- The owner returned the sheet filled in place: 177 ACCEPT, each with a note. A stray `:Zone.Identifier` file was deleted. Imported with review date 2026-12-12.
- Dispositions, in `web/data/v250-verb-limits.js`:
  - 157 notes confirm the row. Many add prompt guidance, or say that an EXCLUDE is a drill default rather than a grammar rule.
  - Conditional notes ("keep EXCLUDE if the generator cannot ensure such a sense") are decided by the fact that the generators make context-free fragments. So 割り込む deliberate becomes EXCLUDE, and 燃やす, 吐く and ぶつける keep their drafted flags.
  - The 20 "Accept with correction" notes are applied as written through `OWNER_REVISIONS`, 18 entries in all (including 割り込む). Examples: tabi_ni ALLOW for 取り扱う, 受け付ける, 微笑む and なくなる, and EXCLUDE for からかう; uchi_ni ALLOW for 12 verbs. Two exceptions:
    - 見守る saichuu_ni stays EXCLUDE, by the note's own condition;
    - 取り扱う keeps its ongoing patterns EXCLUDE.
  - `OWNER_GROUP`: 慣れる becomes NONVOL and 怠ける VOLITIONAL, with their flags unchanged. The reason text for 受け付ける is corrected.
  - The confirmed snapshots stay on the sheet's values, as in v2.30 and v2.40.
  - The v2.40 `OWNER_CONTEXT` entries copied with the template were removed. They were inert, since no v2.50 verb matched them.
- `scripts/v230-verb-limits.js browser` (run by the import) merged the 177 rows into `web/data/v230-verb-limits-browser.js` (`v250Confirmed: true`). Earlier rows are unchanged (hash).
- Generators now cover: たびに 908 verbs (803 + 105), 最中に 741 (708 + 33), ているうちに 745 (708 + 37), ば～ほど 30. The default Planned Session fingerprint over 5,740 words is unchanged.
- Tests:
  - `v250-verb-limits`: the accepted state, every revision, and the app table driving the engine;
  - `v250-grammar-engine`: counts with the v2.50 verbs, and an unused ID (V005999) for the no-row check;
  - `v250-promotion`: every new verb has its row;
  - `v240-verb-limits`: compares only V004501–V005250.
  Full suite: 410 commands, all pass.
- Next: R25-003 version identity 2.50.0 and R25-004 release acceptance (owner approval each), and the PR #103 merge.

## v2.50 — R25-003: version identity 2.50.0 (2026-12-12)

- Owner approval of the version change: 2026-12-12 ("Approve.").
- `package.json` reads 2.50.0, and so do the browser title, header and footer in `web/index.html` (AC-R25-003-01).
- `tests/v240-version-identity.test.js` was renamed to `tests/v250-version-identity.test.js` and now pins 2.50.0. The retirement is recorded in `docs/development/retired-tests.md` (AC-R25-003-02).
- Same pattern as v2.40 (a5daf43). Full suite: 410 commands, all pass.
- Next: R25-004 release acceptance.

## v2.50 — R25-004: release acceptance (2026-12-12)

- Release acceptance on `bd5f07b` (version 2.50.0), the pushed branch head at the time:
  - AC-01: full `npm test` (410 commands) passes.
  - AC-02: `CHROME_BIN=<Playwright chromium headless shell 1234> node scripts/v170-verify-local.js` passes all 15 stages ("PASS: local verification at bd5f07b7a46e82507106b6b928a630d5c33cf2e4"). It ran in a clean worktree on a temporary branch, `feature/v2.50-verify-rc`, because the main checkout has the owner's untracked `runapp.sh`. Both the worktree and the branch were removed afterwards.
  - AC-03: GitHub CI run 48935766116 passes on `bd5f07b`.
  - AC-04: the release notes `docs/releases/v2.50.0.md` give the counts, corrections and owner decisions. Their Verification and Owner decisions sections are now filled in.
- F25-007 is also done: the verifier accepts the branch, CI passes on the PR, and the shared pipelines keep earlier outputs pinned.
- The commits after `bd5f07b` change documentation only.
- Next: merge PR #103 and PR #104 (out of draft), then tag `v2.50.0` and publish the GitHub Release. Each needs explicit owner approval.

## v2.50 — release record (2026-12-12)

- **Owner approvals:**
  - "I approve all of them." for the requirements (OD-1 to OD-9);
  - "I authorize the promotion.";
  - "Approve." for the version change;
  - "Yes" for merging PR #103 and PR #104, the tag and the GitHub Release.
- **Merges:**
  - PR #103 (requirements; head `38af6a4`, CI 48907367057) was taken out of draft and merged into `main` as `eb7203f634029630649fdb3cd0a3d0fb919fcbee`. Its commits were already in the v2.50 branch.
  - PR #104 was taken out of draft and merged as `6dae907a0131fe8618223380bee5faa75ac668ba`, a merge commit. Its head `bf22806` differs from the verified `bd5f07b` only in documentation, and CI passed on it (run 48937406921).
- **Tag:** annotated `v2.50.0` on `6dae907`.
- **GitHub Release:** "Japanese Engine v2.50.0 — conjugation correctness and depth", marked latest. The body comes from `docs/releases/v2.50.0.md`, without the draft status line.
- **Records:**
  - The release notes are marked released.
  - README, roadmap, the v2.50 requirements (R25-004) and `PROJECT_MEMORY.md` now describe v2.50.0 as the latest release.
  - All v2.50 authorizations are used up.
  - The v2.20 candidate pool is exhausted, so a further vocabulary batch needs a new source and new requirements.

## v2.60 — R26-001 requirements draft (2026-12-12)

- Owner request: "Draft the v2.60 requirements". Branch `feature/v2.60-requirements` from `main` @ `ab9060d`.
- Draft `docs/requirements/v2.60-requirements.md`: F26-001 to F26-007, R26-001 to R26-004, and open decisions OD-1 to OD-8, each with Claude's recommendation.
- Proposed theme: correctness and consolidation, with no new vocabulary. The facts behind it, measured on `ab9060d`:
  - **Honorific and humble verbs:** the default N5/N4 patterns drill them like ordinary verbs, giving いらっしゃりたいです, 致してください and いただいてください. なさる and 承る are missing from `KEIGO_SKIP`, so なさってくれる is generated.
  - **Vocabulary:** the v2.20 pool is fully judged. Source006's unused group has 9,821 ranked words without ichi1, mostly newspaper vocabulary, with an unmeasured N3 yield.
  - **Headwords:** 111 of the 4,693 kanji headwords have a Source006 record marked "usually kana". The count is noisy, since the mark is per sense.
  - **Recorded:** 16 v2.50 guidance notes (7 vocabulary, 4 grammar explanation, 5 conjugation); the 手数 zh-TW sense gap; 損する, 得する, 夏バテ and 豚カツ.
- Nothing is implemented. The draft needs the owner's decisions.

## v2.60 — R26-001 approved; R26-002 documentation; F26-007 verifier (2026-12-12)

- Owner approval: "I approve all of them." (OD-1 to OD-8). The requirements document is marked APPROVED on `feature/v2.60-requirements` (PR #106, kept open as #103 was for v2.50). Work branch `feature/v2.60-correctness` from it.
- R26-002: README, roadmap and `PROJECT_MEMORY.md` describe v2.50.0 as released and v2.60 as in development. The draft release notes are `docs/releases/v2.60.0.md`.
- F26-007: `scripts/v170-verify-local.js` accepts `feature/v2.60-*` branches.
- Next: V260-KEIGO-SHEET-001 (F26-001), then the usage sheet (F26-003) and the Help sheet (F26-004).

## v2.60 — F26-001 honorific and humble verbs: なさる/承る join KEIGO_SKIP; V260-KEIGO-SHEET-001 issued (2026-12-12)

- **AC-F26-001-02 (approved in the requirements):** なさる and 承る join `KEIGO_SKIP` in `web/grammar-engine.js`. ～てくれる, 使役Vてください, ～てほしい and the ongoing-action check for ～ているうちに and ～ている最中に no longer take them. Before, なさってくれる, 承ってくれる, なさってほしいです and 承ってほしいです were generated. Cache version 2601. `tests/v220-practice-sessions.test.js` checks the two later words against the full Master; no pinned hash moved.
- **Sheet:** `web/data/v260-keigo.js` and `scripts/v260-keigo.js` (`status | sheet | import FILE --date D`). The store is `web/data/v260-owner-keigo-decisions.json`. `docs/reviews/owner-sheets/V260-KEIGO-SHEET-001.csv` has 56 rows:
  - 52 class rules, for 26 patterns × {HONORIFIC 6 verbs, HUMBLE 9 verbs}. Rows are built from the live engine, so they cover every pattern any of the 15 verbs takes today.
  - 4 exceptions: くださってください, くださらないでください and おいでになってください are EXCLUDE; 召し上がり始める is KEEP.
  - Claude's proposals: honorific EXCLUDE for ～たい, ～てもいいです, ～てはいけません, ～なければなりません, ～始める, ～てしまう, ～ておく and ～ようになる. Humble EXCLUDE for ～てください, ～てもいいです, ～てはいけません, ～ないでください, ～始める, ～てしまう, ～そうだ and ～ようになる.
  - EXCLUDE means "not a default context-free drill", not "ungrammatical".
- `effective()` is null until every row is decided. ACCEPT with a note, or REVISE, holds a row until `NOTE_DISPOSITIONS` records the outcome. After the import, the accepted table goes into the Grammar Engine as a listed constant, and the new default fingerprint is pinned (AC-F26-001-03/04).
- **Tests:** `tests/v260-keigo.test.js`.

## v2.60 — F26-003 usage sheet and F26-004 Help sheet issued (2026-12-12)

- **F26-003** (`web/data/v260-usage-note-drafts.js`, `web/data/v260-usage-notes.js`, `scripts/v260-usage-notes.js`):
  - **Sources:** 13 guidance notes. 7 come from the v2.50 vocabulary sheets. 6 are conjugation-sheet dispositions whose summary records "Guidance".
  - **Drafts:** 11 AI drafts, UN000645–UN000655: いい加減, もてる, しみる, ちょうだい, 抱っこ, ただいま, だって, くださる, なさる (two notes), 連れてくる and やってくる.
  - **Not drafted:** いらっしゃる's note on which exercises honorific forms license. It goes to F26-001.
  - **Matching:** guidance headwords may match a Master alternate spelling (持てる → もてる).
  - **Partners:** 持つ and ください link. 頂戴する, 抱擁 and ハグ are listed as unresolved.
  - **Sheet:** V260-USAGE-SHEET-001 (11 rows). `web/data/v260-usage-notes-browser.js` is empty until accepted and loads after the v2.50 notes.
- **F26-004** (`web/data/v260-help-revisions.js`, `scripts/v260-help-revisions.js`):
  - **Drafts:** revised zh-TW and English summaries for HT000117, HT000121, HT000126 and HT000127. Each keeps the reviewed v2.30 text and adds the owner's point:
    - HT000117: Vているうちに (a change during an activity) vs Vないうちに (before a change);
    - HT000121: the second clause must express a corresponding change;
    - every topic: practice exclusions are safeguards, not grammar rules.
  - **Sheet:** V260-HELP-SHEET-001 (4 rows, before and after text in both languages; ACCEPT, REVISE or REJECT). The store is `web/data/v260-owner-help-decisions.json`.
  - **Browser:** `web/data/v260-help-browser.js` carries accepted revisions only, and `web/help-topics.js` replaces the matching summaries (cache 2601). IDs, titles, examples and links are unchanged.
- **Tests:** `tests/v260-usage-notes.test.js` and `tests/v260-help-revisions.test.js`. In both, a synthetic ACCEPT leaves every other note or topic unchanged. 413 commands pass.

## v2.60 — V260-KEIGO, -USAGE and -HELP sheets returned and applied (2026-12-12)

- **Returned:** all three sheets were filled in the repository, every row ACCEPT with a note. The `:Zone.Identifier` files were deleted. Imported with `--date 2026-12-12`.
- **Import:** the first usage import wrote its store and then stopped, because no dispositions existed yet. After the dispositions were written, the browser file was regenerated with `node scripts/v260-usage-notes.js browser`.
- **F26-001, V260-KEIGO-SHEET-001 (56 ACCEPT):**
  - Every note confirms the proposal and stresses that EXCLUDE is a drill safeguard, not a grammatical prohibition.
  - `NOTE_DISPOSITIONS` binds each row's proposal (`S1_PROPOSALS`), and a disposition that contradicts an ACCEPT throws.
  - Rows 37/38 clarify that ～てしまう does not clash in register; the stored reasons are corrected and the proposals are unchanged.
  - Row 43 asks for the regular stem before honorific そうだ (いらっしゃりそう); the engine already gives that, and the test checks it.
  - **Engine:** `KEIGO_DRILL_EXCLUDE` in `web/grammar-engine.js` lists 122 verb × pattern exclusions. It equals `v260-keigo.js effective()`, which the test checks. `apply()` refuses those pairs as default drills, and `applyAll()` skips them. `ignoreKeigoDrill:true` bypasses the table: `v260-keigo.js` uses it to build its rows from the earlier outputs, and so do the baseline tests that pin pre-v2.60 outputs (v180-grammar-patterns, v210-grammar-engine, v210-grammar-detection, v220-practice-sessions, v230-grammar-engine, v250-conjugation). No pinned hash was re-pinned.
  - **Pinned:** the 15 verbs' new default outputs (`88bf08b4…`). Every other verb's output is checked to be identical with and without the table.
  - **Progress:** it keeps attempts on items that are no longer offered (AC-F26-001-05). Practice, Planned Sessions and Rule Explanations already catch a refused combination and move to the next word.
  - **Guidance recorded for later:** いらしてください or お越しください are often more idiomatic invitations; teach 伺ってもよろしいですか separately; prefer おできになる for ability; use 先生がいらっしゃいます for simple presence.
- **F26-003, V260-USAGE-SHEET-001 (11 ACCEPT):**
  - **Applied with the owner's wording:** UN000646 (持てる is a valid spelling of the popularity sense), UN000648 ("generally best avoided"; ～ていただけますか), UN000649 (new final sentence: pets, playful use between adults) and UN000652 (in-group recipient; ～てくださる).
  - **Written by Claude to the owner's note:** UN000651 ("two common uses", owner wording; んだもん is "casual, often justifying or childlike", Claude's wording) and UN000653 (the imperative なさい vs V連用形＋なさい; お～ください or ～ていただけますか for superiors).
  - **NO_CHANGE:** UN000645, 647, 650, 654 and 655.
  - All 11 are learner-facing.
- **F26-004, V260-HELP-SHEET-001 (4 ACCEPT):**
  - **HT000117:** adds the time-window overlap of Vているうちに (日本に住んでいるうちに京都へ行きたい).
  - **HT000121:** adds the owner's sentence on する compounds (練習すればするほど).
  - **HT000126:** "the relationship recurs; the result need not be identical" (会うたびに印象が変わる) replaces "the same every time".
  - **HT000127:** as drafted.
- **Tests:** the three v2.60 tests check the accepted state. 413 commands pass.

## v2.60 — F26-002 headword screen; V260-HEADWORD-SHEET-001 to 003 issued (2026-12-13)

- **Screen (AC-F26-002-01),** in `web/data/v260-headwords.js` `screen()`:
  - Every Master headword containing kanji (4,693) is matched to its Source006 record, by pair and otherwise by surface. 34 have no match.
  - **111** match a record whose entry carries JMdict's "uk" mark. The snapshot keeps `misc` per entry, not per sense, so Claude checked each mark against the Master meaning. 見る (～てみる), 犬, 所 (～ところ) and 桜 (サクラ "shill") are KEEP because the mark belongs to another sense.
  - **23** of the 111 already carry an owner-ratified `spellingNote` from their v2.20–v2.50 review (目, 始め, 蛙, 海苔, 点く …). Those decisions stand, and the words are not put on a sheet again.
  - **Judgement:** Claude screened the other kanji headwords by part of speech and added 3 words with no mark: だらし無い and とんでも無い (KANA-SEARCH) and 頷く (KANA-FIRST). Most words usually written in kana that Master has (たくさん, みかん, ねずみ …) already have kana headwords.
  - **Result:** 91 candidates. Claude proposes KEEP for 67, KANA-FIRST for 19 and KANA-SEARCH for 5 (執拗い, 如何にも, 颯と, だらし無い, とんでも無い).
  - **KANA-FIRST (19):** 葉書, 幾ら, 幾つ, 色々, 可愛い, お巡りさん, 側 (そば), 煙草, 詰まらない, 煩い, 止める (やめる), お絞り, お袋, 溢れる, 怠い, 易い (suffix), 家 (うち), 御 (ご), 頷く.
- **Sheets (AC-F26-002-02):** `docs/reviews/owner-sheets/V260-HEADWORD-SHEET-001` to `003` (31 + 31 + 29 rows). Each row shows the Master meaning in both languages, the Source006 evidence, Claude's proposal, what the learner would see (`shown_as`) and the reason.
  - **Owner decision:** ACCEPT (take Claude's proposal), or KEEP, KANA-FIRST or KANA-SEARCH to choose differently.
  - **Holding rule:** a decision with a note holds the row until `NOTE_DISPOSITIONS` records the outcome. `effective()` is null until every row is decided.
  - **Script:** `node scripts/v260-headwords.js status | issue | sheet | import FILE --date D`. The store is `web/data/v260-owner-headword-decisions.json`.
- **Not yet applied:** nothing is learner-facing. After the sheets return, the accepted changes become a ratified display field (OD-4 a). Master `japanese`, IDs, readings, meanings and links stay unchanged, and search keeps the old headword (AC-F26-002-03/04).
- **Found, outside F26-002:** V001600 is headed 安神, the wrong kanji. Its learner-facing gloss reads "source gloss: peace of mind (kanji and reading require verification)", and it duplicates V000622 安心. It came from v1.70 (V170-OWNER-SHEET-011#16). It needs an owner decision, for example a correction row with the F26-005 手数 sheet.
- **Tests:** `tests/v260-headwords.test.js` (registered).

## v2.60 — V260-HEADWORD-SHEET-001 to 003 returned and applied (2026-12-13)

- **Returned:** all 91 rows ACCEPT, every one with a note. The `:Zone.Identifier` files were deleted. Imported with `--date 2026-12-13`. No note chooses a display other than Claude's proposal, so the result is KEEP 67, KANA-FIRST 19 and KANA-SEARCH 5. `NOTE_DISPOSITIONS` records each row, and `guidance()` keeps the 91 notes verbatim for later usage notes and Help.
- **Display (OD-4 a):** `web/data/v260-headword-display-browser.js` is generated by `node scripts/v260-headwords.js browser`, and `web/app.js` reads it (cache 2601).
  - KANA-FIRST shows the kana in the list and on the word page, with "其他寫法 / Also written" giving the kanji. KANA-SEARCH shows the kana only.
  - Search still matches `v.japanese`, so the old headword always finds the word (AC-F26-002-04).
  - Master records are unchanged, so engine lists keyed by headword still match (AC-F26-002-03/05).
  - Practice prompts keep the Master headword. Vocabulary recall already accepts the kana. The word page's 基本形 line follows the display, so a search-only kanji is not shown (app.js cache 2602).
- **御 (V001730):** the note asks for a prefix part of speech "if available, otherwise keep the storage category … and display it as prefix". The POS list has no prefix, so the stored POS stays N and the chip shows 接頭語 / prefix (`posDisplay`).
- **Meaning corrections:** 12 notes give replacement meanings: 置く, 付ける, お巡りさん, 渡る, 受ける, 怠い, 易しい, 詣る, 何とか, 共に, 豆, plus 御's prefix label. A 13th, on お絞り ("not exclusively a restaurant item"), gives no wording; Claude wrote "often provided at restaurants" / 「擦手巾（餐廳常提供）」.
  - The corrections are 16 field changes on 12 records, in `web/data/v260-master-corrections.js`. Each cites its sheet row and applies only over the recorded from-value. The precedent is v1.80 交代: an explicit owner note on another sheet authorizes a correction.
  - **Applied as an overlay in `web/app.js`,** not in the batch records. A first attempt that changed the records in `master-vocabulary.js` broke 115 of 414 commands: the immutable released-prefix checks (V000001–V001000) and the v1.70 AI-assessment snapshots. Released records therefore stay as released, as with the headword display.
- **Guidance recorded, not applied:** examples for 詣る such as お墓に参る (the Core Example is unchanged); the separate senses of ～てみる, ～ていく, ～てくる, ～ておく and ～すぎる; わかる, かまう and なんとか also count as valid spellings. These go to later usage notes.
- **Tests:** `tests/v260-headwords.test.js` checks the decided state, the overlay file, the 16 corrections over the unchanged records, and the script order in `index.html`. All 414 commands pass, and the 15-stage local verifier passed on `f101918`.
- **Browser check** (headless Chrome over DevTools): searching 煙草 shows たばこ with 其他寫法: 煙草; 執拗い shows しつこい with no kanji; V001730 shows ご with prefix / 接頭語; 豆 shows 豆子；豆類.

## v2.60 — F26-005 engine and check work; review, conjugation and correction sheets issued (2026-12-13)

- **Owner request:** "Go ahead with F26-005, including the 安神 correction".
- **AC-F26-005-02, engine:** 損する (JMdict vs-i) and 得する (vs-s) are one-kanji Sino-Japanese する verbs that behave as noun + する (損をする, 得をする). `web/conjugation-engine.js` lists them in a new closed list, `NOUN_SURU_SINO`, kept out of the one-kanji rule.
  - **Potential:** 損できる／得できる instead of 損せられる／得せられる. 決する keeps 決せられる.
  - **No existing output moves:** a hash of `generate()` (forms and applicability) over all 1,001 Master verbs is the same with the HEAD engine and the new one (55e86b5d…), so nothing was re-pinned.
  - **Cache keys:** `conjugation-engine.js` 2600. `conjugation-applicability.js` 2600: it now has an empty generated `V260 OWNER OVERRIDES` block, read after the V250 block.
- **AC-F26-005-03, checks:** `v190-draft-checks.js` has a `mixedScript` option, off by default. With it, the Source006 pair check and the reading-in-kana-line check compare readings as hiragana.
  - 夏バテ (reading なつばて, example kana line なつバテ) and the kana headword とんかつ (JMdict reading とんカツ) then pass.
  - `IRREGULAR_HANDLED` adds 損する (vs-i) and 得する (vs-s). Without these, the 4 drafts are flagged EXAMPLE_READING_MISSING, SOURCE_PAIR_MISSING and IRREGULAR_VERB_UNHANDLED.
  - The check results of v1.90, v2.00, v2.20, v2.40 and v2.50 (drafts and effective entries) hash the same before and after.
- **AC-F26-005-04, the 4 words,** built on the shared pipelines: `v260-selection.js`, `v260-entry-drafts.js` and `v260-drafts.js` (AI-drafted, 0 blocked), `v260-review-sheets.js`, `v260-owner-note-revisions.js` (empty), `v260-effective-entries.js`, `v260-confirm-sheets.js` and `v260-promotion.js` (V005741–V005744; package only). Script: `scripts/v260-review-sheets.js`.
  - 夏バテ N (なつばて).
  - **とんかつ N:** JMdict marks 豚カツ "usually kana", so by the v2.20 OD-3 policy the headword is kana. Claude proposes とんかつ, the usual menu spelling, with 豚カツ and トンカツ as alternates, instead of JMdict's mixed reading とんカツ.
  - 損する V3 and 得する V3.
  - All are proposed N3 (provisional).
- **Sheets issued:**
  - **V260-REVIEW-SHEET-001 (4 rows):** the complete entries.
  - **V260-CONJUGATION-SHEET-001 (11 rows):** the two paradigms (section B) and 9 proposed limits with ja / zh-TW / en notes (section C), built by `web/data/v260-conjugation-review.js` and `scripts/v260-conjugation-sheet.js`, which follow the v2.50 code.
    - restricted: 損できる, 得できる, 得させられる, 損しよう, 損しろ, 得しろ, 得するな;
    - not applicable: 損される, 得される;
    - 損させる, 得させる, 損させられる, 得しよう and 損するな stay applicable.
  - **V260-CORRECTION-SHEET-001 (2 rows):** `web/data/v260-corrections.js` and `scripts/v260-corrections.js`.
    - **Row 1, V005017 手数:** zh-TW 麻煩；費事 → 麻煩；費事；（將棋、圍棋等的）步數, matching the English.
    - **Row 2, V001600 安神 (withdraw):** the headword is not a word; the meaning still reads "kanji and reading require verification"; the example 「安神」の読み方を確認します。 is a placeholder whose kana says あんじん; and V000622 安心 covers the word.
    - **Withdrawal** means: hidden from the list, search, practice and sessions; the record, ID, S001600 and any history are kept.
    - **Alternative:** correcting it in place would make Master's only headword-and-reading duplicate. REVISE lets the owner choose that instead.
- **Applied after the sheets return:**
  - an accepted correction joins `v260-master-corrections.js` (an app-level overlay; released records stay frozen);
  - a withdrawal goes into the display overlay;
  - confirmed conjugation limits go into the V260 block;
  - promotion needs the owner's authorization;
  - verb-limit rows for 損する and 得する follow promotion.
- **Tests:** `tests/v260-recorded-words.test.js` (registered). `tests/v250-selection.test.js` asserted that 損する is still flagged as an unhandled class; it now uses 愛する (vs-s), which is still unhandled. All 415 commands pass.

## v2.60 — F26-005 sheets returned and applied (2026-12-13)

- **Owner:** "The sheets are done." Imported with `--date 2026-12-13`; every row ACCEPT, every row with a note. No `Zone.Identifier` files committed.
- **V260-CORRECTION-SHEET-001 (2):**
  - **Row 1, 手数:** as proposed; joins `v260-master-corrections.js` (ref V260-CORRECTION-SHEET-001#1). V005017 in Master is unchanged.
  - **Row 2, 安神:** withdrawal as proposed, with the rationale corrected by the owner. 安神（あんしん） is a rare, attested alternate spelling of 安心 and a Kampo / Chinese-medicine term, so the evidence's claim "not a Japanese word" is withdrawn in `NOTE_DISPOSITIONS`. The entry goes because of its placeholder example, mismatched kana and unverified gloss.
  - **How the withdrawal works:** `v260-headwords.js` `effective()` marks it `withdrawn` in the display file, and `web/app.js` leaves withdrawn records out of `vocab`. Every list, search, practice, session and example lookup reads `vocab`, so S001600 disappears with it. Master, S001600 and stored practice history are untouched. No specialist entry is added.
- **V260-REVIEW-SHEET-001 (4):** `v260-owner-note-revisions.js` REVIEW applies the owner's wording.
  - 夏バテ: example en and zh-TW; 夏ばて kept as an alternate spelling ("retain … as a valid alternate").
  - 得する: zh-TW 獲利；得到好處；買得划算.
  - とんかつ and 損する: as drafted.
  - Guidance for later: teach 損をする and 得をする.
  - The effective entries pass the checks. The promotion package is 4/4 ready (V005741–V005744, S005741–S005744).
- **V260-CONJUGATION-SHEET-001 (11):**
  - Paradigms confirmed, with the guidance not to drill every form without context.
  - The owner also says not to call 得さない an established older variant without evidence: that wording was only in the row reason (not learner-facing) and is recorded as withdrawn.
  - 得する CF010 takes the owner's ja / zh-TW / en notes. The other 8 limits are as proposed.
  - `node scripts/v260-conjugation-sheet.js apply` wrote 9 states (2 verbs) into the V260 block. They take effect once the verbs are in Master.
- **Promotion:** `scripts/v260-promote.js`, ported from v2.50, wires `n3-batch011-v260.js` and its examples (corpus N3-5744). A `--rehearse` on a copy promoted all 4. In that copy, `evaluate()` gave the sheet's states with source `owner-v260`, including the owner note on 得できる. Not run on this repository: owner authorization pending.
- **Tests:**
  - `v260-recorded-words.test.js` now checks the decided state.
  - `v260-headwords.test.js` counts 25 display entries (V001600 withdrawn) and limits its meaning-correction checks to the headword-sheet rows.
- **Corpus helper:** `tests/helpers/current-corpus.js` gains `withdrawn` and `learnable` (Master count minus owner-withdrawn records). `browser-current-corpus.test.js` checks what the app renders against `learnable` (5,739: list count, last page, Mastery new/due, workload, coverage and status lines) and the Master data against `count` (5,740).
- **Browser check (CDP, headless):** `vocab` has 5,739 entries with no V001600. Searching 安神 or V001600 finds nothing, あんしん finds only V000622 安心, and 手数 shows the new zh-TW with the てかず guidance.
- **Cache keys:** app.js 2603, v260-headword-display-browser.js 2601.

## v2.60 — F26-005 promotion: V005741–V005744 (2026-12-13)

- **Owner authorization:** asked "Do you authorize promoting 夏バテ, とんかつ, 損する and 得する into the Master vocabulary as V005741–V005744?"; the owner answered "Yes". Recorded in the header of `scripts/v260-promote.js`.
- **Run:** `node scripts/v260-promote.js --authorized` wrote `web/data/n3-batch011-v260.js` and `n3-batch011-v260-examples.js`, and wired both into `master-vocabulary.js` and `index.html`. The result matches the rehearsal on a copy.
  - Corpus `JE-MASTER-VOCABULARY-N3-5744`, developmentExpansion v2.60.0 (V005741–V005744, 4); previousExpansion v2.50.0.
  - Master batch = the gated package. Core Examples S005741–S005744. No headword-and-reading duplicate.
- **Verbs:** 損する and 得する now take the V260 owner limits (4 and 5 states, source `owner-v260`), with 損できる／得できる restricted.
- **Test pins:**
  - `current-corpus.js` adds `promotedV260` (count 5,744; learnable 5,743).
  - `v250-promotion.test.js` is bound to V000001–V005740 and reads the v2.50 metadata as previousExpansion. `v240-promotion.test.js` skips its v2.40 metadata check after v2.60. `v220-promotion`, `v190-n3-level-app` (+4 N3) and `master-vocabulary` (development 4, previous 490) follow the new counts.
  - `conjugation-sino-single-suru.test.js` lists 損する and 得する as ～できる exceptions.
  - `v260-headwords.js` `screen()` is bound to V000001–V005740, the corpus the headword sheets reviewed; とんかつ's headword was decided on its own review sheet.
  - `v260-recorded-words.test.js` checks the promoted state.
- **Next:** a verb-limit sheet for 損する/得する (AC-F26-005-05); then F26-006.

## v2.60 — F26-005 verb-limit sheet for 損する and 得する (2026-12-13)

- **Modules:** `web/data/v260-verb-limits.js` and `scripts/v260-verb-limits.js` (status | sheet | import), ported from v2.50 (same columns, groups and snapshot); store `v260-owner-verb-limit-decisions.json`.
- **Issued V260-VERB-LIMITS-SHEET-001 (2 rows, proposed by Claude):**
  - **損する, NONVOL:** ないようにする and たびに ALLOW; everything else EXCLUDE.
  - **得する, NONVOL:** ために (得するために is common) and たびに ALLOW; everything else EXCLUDE.
  - **Both:** passive EXCLUDE (in line with CF011 being not applicable).
- **Merge:** `scripts/v230-verb-limits.js browser` merges the v2.60 rows once they are accepted (`v260Confirmed`). Until then `v230-verb-limits-browser.js` is byte-identical, and the Grammar Engine refuses both verbs for every limited pattern: it requires a row for verbs after V003750.
- **Observation for the owner:** the unlimited base patterns still generate both verbs, as they do for every verb (e.g. 損してください, 損したいです). The verb-limit sheet does not cover them.

## v2.60 — F26-005 verb-limit sheet returned and applied; F26-005 complete (2026-12-13)

- **Owner:** "The sheet is done." V260-VERB-LIMITS-SHEET-001: both rows ACCEPT, with notes that confirm NONVOL and all eight flags as drafted. Recorded in `NOTE_DISPOSITIONS` with the owner's clarifications:
  - intentional loss and 得するつもりで買った can be grammatical;
  - the passive exclusion covers only the ordinary direct-passive drill;
  - 損しないうちに is a distinct expression, not covered by the exclusion;
  - prefer 得するように工夫する or 得するために工夫する;
  - "These flags regulate pedagogy, not grammaticality."
- **Applied:** `scripts/v230-verb-limits.js browser` merged the two rows (`v260Confirmed:true`); cache key `v230-verb-limits-browser.js?v=2600`. The Grammar Engine now generates 得するために, 損するたびに and 得するたびに, and still refuses every excluded pattern.
- **Test pins:** `v250-verb-limits.test.js` compares only V005251–V005740. `v250-grammar-engine.test.js` counts たびに +2.
- **F26-005 is complete:** AC-F26-005-01 to 04. Next: F26-006, the source study.

## v2.60 — F26-006 vocabulary source study (2026-12-14)

- **Population:** `v220-candidates.js` now keeps the ranked candidates without ichi1 (position 6,110 on, after the v2.20 exclusions) in rank order as `unused`. That is 9,811 words. The requirements' 9,821 is the count before the exclusions: 7 kana-written Master words (良く, 直ぐに, 如何 …) and 3 v1.70 decisions. The change is additive: `candidates` and `counts` are unchanged, and the v2.20, v2.40 and v2.50 selection tests pass.
- **Sample and judgements:** every 10th word, starting with the first (982). Claude (claude-opus-5-5) judged them with the v2.20 codes, AI-drafted, and screened for M against the live Master V000001–V005744 (私 あたし, 訊く, お酢, お年寄り, お久しぶり, 愛す, お名前, お話, お家). Data: `web/data/v260-source-study.js`, which refuses to build if the sample moves, and `docs/studies/v260-vocabulary-source-study-judgements.csv`.
- **Result:** 101 select (S3 96, S4 4, S5 1) = 10.3% (Wilson 95% 8.5%–12.3%), about 1,009 words in the group (838–1,211). H 560, J 137, X 66, C 52, P 31, D 18, M 9, N 8. By mark: spec1 19.3%, gai1 11.6%, news2 10.8%, spec2 7.6%, news1 5.8%. Subsets: spec1 ∪ gai1 14.1% (about 694 of 4,940); news only 6.4%.
- **Report:** `docs/studies/v260-vocabulary-source-study.md`. It gives the yields, what they mean (about 4,900 judgements per 500 words, compared with about 1,750 at the v2.50 rate), and alternative sources: Source006 spec1 ∪ gai1 with a rule pre-screen; a fresh JMdict capture; and an N3 list from the Source004 publisher and a corpus frequency list, both named as questions for the owner because their licences are not in the repository. No word was selected, drafted or promoted.
- **Test:** `tests/v260-source-study.test.js` is registered in `npm test`.
- **F26-006 is complete:** AC-F26-006-01 to 04. Next: R26-003 version identity 2.60.0 (needs owner approval), then R26-004.

## v2.60 — R26-003: version identity 2.60.0 (2026-12-14)

- Owner approval of the version change: 2026-12-14 ("Yes.").
- `package.json` reads 2.60.0, and so do the browser title, header and footer in `web/index.html` (AC-R26-003-01).
- `tests/v250-version-identity.test.js` was renamed to `tests/v260-version-identity.test.js` and now pins 2.60.0. The retirement is recorded in `docs/development/retired-tests.md` (AC-R26-003-02).
- Same pattern as v2.50 (bd5f07b).
- Next: R26-004 release acceptance.

## v2.60 — R26-004: release acceptance (2026-12-14)

- Release acceptance on `040a142` (version 2.60.0), the pushed branch head:
  - AC-01: full `npm test` (416 commands) passes.
  - AC-02: `CHROME_BIN=<Playwright chromium headless shell 1234> node scripts/v170-verify-local.js` passes all 15 stages ("PASS: local verification at 040a14284058cdedb67962a7fdd9425aca98ffdc"). It ran in the main checkout, which was clean.
  - AC-03: GitHub CI run 49194768579 passes on `040a142`.
  - AC-04: the release notes `docs/releases/v2.60.0.md` are complete. The keigo, usage-note and Help sections and the Verification and Owner decisions sections are now filled in.
- F26-007 is done. The verifier accepts the branch and CI passes on the PR. The "Run complete test suite" step took 6 min 17 s on CI, at the edge of AC-F26-007-03's "about 6 minutes"; this is recorded, not optimised.
- The commits after `040a142` change documentation only.
- Next: merge PR #106 and PR #107 (out of draft), then tag `v2.60.0` and publish the GitHub Release. Each needs explicit owner approval.

## v2.60 — release record (2026-12-14)

- **Owner approvals:**
  - "I approve all of them." for the requirements (OD-1 to OD-8, 2026-12-12);
  - "Yes" for the promotion of V005741–V005744 (2026-12-13);
  - "Yes." for the version change (2026-12-14);
  - "Approve." for merging PR #106 and PR #107, the tag and the GitHub Release (2026-12-14).
- **Merges:**
  - PR #106 (requirements; head `fc64583`, CI 48940252212) was taken out of draft and merged into `main` as `f962fe880531f9a24468e90222881bfc5074b8eb`. Its commits were already in the v2.60 branch.
  - PR #107 was taken out of draft and merged as `6f345df194d56beb6073d5772a3844c20f01ac47`, a merge commit. Its head `cfae236` differs from the verified `040a142` only in documentation, and CI passed on it (run 49195788658).
- **Tag:** annotated `v2.60.0` on `6f345df`.
- **GitHub Release:** "Japanese Engine v2.60.0 — correctness and consolidation", marked latest. The body comes from `docs/releases/v2.60.0.md`, without the status line.
- **Records:**
  - The release notes are marked released.
  - README, roadmap, the v2.60 requirements (R26-004) and `PROJECT_MEMORY.md` now describe v2.60.0 as the latest release.
  - All v2.60 authorizations are used up.
  - A further vocabulary batch needs new requirements. The F26-006 study recommends Source006 spec1 ∪ gai1 with a rule pre-screen.

## v2.70 — R27-001 requirements draft (2026-12-14)

- Owner request: "continue" after the v2.60.0 release record. Branch `feature/v2.70-requirements` from `main` @ `7b0129a`.
- Draft `docs/requirements/v2.70-requirements.md`: F27-001 to F27-006, R27-001 to R27-004, and open decisions OD-1 to OD-7, each with Claude's recommendation.
- Proposed theme: verb drill correctness, plus a small everyday-vocabulary batch. The facts behind it, measured on `7b0129a`:
  - **Base patterns:** the 6 base patterns take every verb. The 246 verbs that owner sheets classify as NONVOL give 1,476 base outputs, for example 晴れてください, ありたいです and あっています. This follows the owner's v2.60 observation on 損してください.
  - **Verb classes:** 1,003 Master verbs; owner classes VOLITIONAL 201, NONVOL 246, HONORIFIC 17, RELATIONAL 15, HARMFUL 9; 515 unclassified (V000001–V003748; Claude estimates 80–150 non-volitional).
  - **Vocabulary:** Source006 spec1 ∪ gai1 has 4,940 unused words, with an estimated 694 selectable (F26-006).
  - **Guidance:** keigo points, 損をする／得をする, and the 91 headword notes recorded in v2.60.
  - **Suite:** 416 commands; 6 min 17 s on CI.
- Nothing is implemented. The draft needs the owner's decisions.

## v2.70 — R27-001 approved; R27-002 documentation; F27-005 verifier (2026-12-14)

- Owner approval: "Approve." (OD-1 to OD-7, every recommendation). The requirements document is marked APPROVED on `feature/v2.70-requirements` (PR #109, kept open as #106 was for v2.60). Work branch `feature/v2.70-verb-correctness` from it.
- R27-002: README, roadmap and `PROJECT_MEMORY.md` describe v2.60.0 as released and v2.70 as in development. The draft release notes are `docs/releases/v2.70.0.md`.
- F27-005: `scripts/v170-verify-local.js` accepts `feature/v2.70-*` branches.
- Next: the F27-002 screen and the F27-001 sheet (rules for the classes already ratified first).

## v2.70 — F27-001 base-pattern classes: V270-BASE-SHEET-001 issued (2026-12-14)

- **Problem (measured):** the 6 base patterns (GP000001–006) take every verb. The 246 owner-NONVOL verbs give 1,476 base outputs (晴れてください, ありたいです, 要っています), and the HARMFUL verbs give 騙してください.
- **Module:** `web/data/v270-base-patterns.js` and `scripts/v270-base-patterns.js` (`status | sheet | import FILE --date D`). Store `web/data/v270-owner-base-decisions.json`. Classes come from the owner's verb-limit rows (v2.10–v2.60): NONVOL 246, RELATIONAL 15, HARMFUL 9.
- **Sheet V270-BASE-SHEET-001 (56 rows):**
  - **18 class rules** (3 classes × 6 patterns), with Claude's proposals: EXCLUDE everything except ～ている (KEEP) for NONVOL and RELATIONAL; for HARMFUL, ～ている and ～てはいけません KEEP (騙してはいけません is the useful sentence).
  - **38 exceptions:** for example 分かってください, 気づいてください, 痩せたいです, 受かりたいです, 恋したいです, 間違ってもいいです, 見落としてはいけません, なければなりません (ある), 役に立ちたいです and 規則に反してはいけません KEEP; あっています, 要っています, 関しています and 対しています EXCLUDE.
  - EXCLUDE means "not a default context-free drill", not "ungrammatical".
- **Design:** a rule row's snapshot covers class, pattern and proposal, not the verb list. So a verb that F27-002 later accepts into a class takes the accepted rule, and the F27-002 sheet shows that effect per verb. `effective(store, extra)` is null until every row is decided. The engine table is added after the import.
- **Test:** `tests/v270-base-patterns.test.js` (registered). A synthetic all-ACCEPT import checks the table (晴れる, 分かる, ある, 騙す, 役に立つ, and 忘れる as a later NONVOL verb).

## v2.70 — F27-002 verb classification: V270-CLASS-SHEET-001 and 002 issued (2026-12-14)

- **Screen** (`web/data/v270-verb-classes.js`, AI-drafted by claude-opus-5-5): all 515 Master verbs that no verb-limit sheet classified. Result: VOLITIONAL 444, NONVOL 47, HARMFUL 16, RELATIONAL 8. That is 71 sheet rows, a little under the 80–150 estimate.
  - Volitionality is judged for the drills. A verb whose six base forms are all natural is VOLITIONAL even if the event is not deliberate (忘れる, 止まる, 感じる, 落ち着く).
  - Duplicate headwords are keyed by ID: 開く (あく, V000509) and 開ける (ひらける, V001415) are NONVOL; ひらく and あける are VOLITIONAL.
  - The volitional list is not on sheets. Query it with `node scripts/v270-verb-classes.js summary` (AC-F27-002-02).
- **Sheets:** V270-CLASS-SHEET-001 (40 rows) and -002 (31). Columns: proposed class, keep patterns (base patterns kept for that verb against the class rule, for example 知りたいです, 死んではいけません, 負けてもいいです), the base drills removed and kept under the proposed V270-BASE rules, and the reason.
- **Application:** `effective()` returns the accepted rows as Master ID → {group, keep}. `v270-base-patterns.js effective(store, extra)` applies them with the accepted class rules, and a verb's keep list overrides its rule. Accepted rows apply even while other rows are open.
- **Tooling:** `scripts/v270-verb-classes.js status | summary | sheets | import`. `v270-base-patterns.js` accepts {group, keep} in `extra`.
- **Test:** `tests/v270-verb-classes.test.js` (registered).

## v2.70 — F27-004 usage notes: V270-USAGE-SHEET-001 issued (2026-12-14)

- **Pool (100 notes):** the 91 V260-HEADWORD-SHEET notes, 6 V260-KEIGO-SHEET-001 notes that name something to teach (#1, 3, 8, 19, 45, 55), and the 損する／得する notes (V260-REVIEW-SHEET-001 #3, #4; V260-CONJUGATION-SHEET-001 #3).
- **Drafts (16, UN000656–UN000671; AI, claude-opus-5-5):**
  - keigo: いらっしゃる (いらしてください／お越しください; 先生がいらっしゃいます), 伺う (伺ってもよろしいですか), できる (おできになる);
  - 損する (損をする, 得をする, 損する可能性がある);
  - from the headword notes: 見る ～てみる, 行く ～ていく, 来る ～てくる, 置く ～ておく, 過ぎる ～すぎる, 易い ～やすい, 止める やめる／とめる／辞める, 付ける つける／点ける, 釣り／お釣り, 恐れ ～おそれがある, 開く ひらく／あく, and 致す いたします.
- **Not drafted (80, each with a reason):** headword notes that confirm a display or a gloss already applied in v2.60, the お袋 and 何 notes (already UN000002 and UN000187), お巡りさん (meaning already corrected), and keigo #19 (forms already preserved).
- **Partners:** 止める【とめる】, 開く【あく】, お釣り, おいでになる, 拝見する, なさる and 得する link. 辞める is not a Master word and is listed as unresolved.
- **Files:** `web/data/v270-usage-note-drafts.js`, `v270-usage-notes.js`, `v270-owner-usage-decisions.json`, `v270-usage-notes-browser.js` (empty until accepted, loaded after the v2.60 notes, cache 2700); `scripts/v270-usage-notes.js`. Sheet `docs/reviews/owner-sheets/V270-USAGE-SHEET-001.csv` (16 rows).
- **Test:** `tests/v270-usage-notes.test.js` (registered). A synthetic ACCEPT merges 16 notes, and UN000001–UN000655 stay unchanged.

## v2.70 — F27-003 candidates, pre-screen and AI selection of 250 words (2026-12-14)

- **Candidates** (`web/data/v270-candidates.js`): the spec1 ∪ gai1 words in the unused Source006 group, 4,940 words in rank order.
  - Excluded as Master words (19, each listed with its Master ID): same spelling 17, same JMdict entry 1, kana form of a uk word 1.
  - **Rule pre-screen (OD-4 a; 128 removals, listed with their rule, AC-F27-003-02):**
    - NUMERAL 52 (一冊, 何人, 数年);
    - FUNCTION 25: kana-only words whose every part of speech is a particle, auxiliary, copula or suffix (のに, かしら, です). Conjunctions such as ので and だけど stay;
    - FRAGMENT 15: single kana (が, ね, は);
    - COMPOUND 36: a Master word + 後／中／書／者／的／料 (卒業後, 世界中, 科学的).
    - 的, 料 and the single-kana rule were added the same day to match the AC. None of the 19 rows they removed was at or before candidate 2,259, so the selection and the issued sheets are unchanged.
  - **Remaining:** 4,793 candidates; 479 of them carry an F26-006 sample code as draft evidence.
- **Selection** (`web/data/v270-selection.js`, AI, claude-opus-5-5; OD-3 a). Candidates 1–2,259 were judged in order with the v2.20 codes, stopping at the 250th pick.
  - Picks by level: N3 235, N4 12, N5 3 (日本, 変える, はい).
  - Skips: H 1,757, P 131, X 79, C 26, J 5, M 4 (チョコ is a clipped form of チョコレート), D 4, N 3; バーゲンセール is C (Master バーゲン + セール), so judging ran to candidate 2,259 (バーチャル).
  - Unlisted candidates default to H. No pick contradicts an F26-006 sample code.
  - **Headwords:** 13 uk picks take kana headwords. Ten uncommon or ateji kanji spellings are search-only (沈菜, 御田, これ等 …); 親父, 海老 and 狸 stay as alternate spellings.
- **Drafts** (`web/data/v270-entry-drafts.js`, `v270-drafts.js`; AI, claude-opus-5-5, AC-F27-003-03): 250 complete entries (POS, English and Traditional Chinese meanings, an example sentence with kana, English and Chinese).
  - Written against the owner's drafting rules from earlier sheets: Taiwan terms (洗髮精, 雲霄飛車, 大學T, 藥妝店), register marked (おやじ, おい), Japanese-specific senses (クレーム = complaint, トレーナー = sweatshirt, スタンプ ≠ postage stamp), digits for times and amounts.
  - The shared v1.90 checks run against Master V000001–V005744 with kana folding and mixed-script readings (生ビール, セーラー服). Result: 0 blocked; INFO only (15 basic-level gaps; 8 same-kana Master words, such as 鮭／酒 and カツ／勝つ).
- **Sheets:** V270-REVIEW-SHEET-001 to 007 (40 rows each; 007 has 10), issued through `scripts/v270-review-sheets.js` (shared runner). Decisions go to `web/data/v270-owner-review-decisions.json`.
- **Test:** `tests/v270-selection.test.js` (registered). It also checks that each issued sheet matches a fresh build.
- **Next:** import the owner's returns; effective entries and confirm sheets; verb limits and classes for the 2 new verbs (持ち上げる, 変える) and お世話になる; promotion from V005745, which needs owner authorization.

## v2.70 — F27-006 detection-only patterns study (2026-12-14)

- **Report:** `docs/studies/v270-detection-only-patterns-study.md` (AI, claude-opus-5-5; evidence only, OD-7 (b)). For each of the 14 patterns it gives the attachment, the input class, a draft frame, the data available today and the data missing.
- **Findings:**
  - Five noun patterns (041, 053, 054, 059, 060) need noun classes and a fixed set of predicates.
  - てある (042) mostly has its data already: Source006 marks 562 of 901 matched Master verbs transitive. It still needs a result-state flag and a verb–object pair.
  - The clause patterns (050, 051, 056, 057, 065) need tags on whole sentences, not noun classes.
- **Measurement:**
  - Master has 3,824 nouns; 340 carry a topic tag.
  - Keyword estimates suggest 800–1,000 nouns would carry at least one class.
- **Proposal:** a ratified side table keyed by Master ID, shaped like the v2.60 headword display; Master is unchanged. Closed lists per pattern (about 200 rows) would make 6 of the 14 patterns generative.
- Nothing is added to the engine, Master or any sheet.

## v2.70 — F27-005 suite time: disk cache for shared prepare() results (2026-12-14)

- **Measurement:** each of the 420 registered commands was timed on its own: 302 s locally, all passing. Node startup is about 20 ms, so merging commands would save little. Merging is also blocked by acceptance tests that pin exact `node tests/X.test.js` commands.
  - The repeated work is `v170-effective-entries.prepare()` (1.6 s, of which 0.9 s is the v1.70 editorial packet).
  - Up to 57 tests can reach it through the require graph, including every v2.20–v2.70 test that builds the v2.20 candidate pool.
- **Change (AC-F27-005-03, "cache module loads between them"):** `web/data/prepare-disk-cache.js` stores an argument-free, plain-JSON `prepare()` result on disk, deeply frozen when read.
  - **Key:** the SHA-256 of the module's static require graph (relative `.js`/`.json` requires and `path.join(__dirname, …)` reads, recursively; 181 files for the effective entries). Any change to an input gives a new key.
  - **Location:** `JE_PREPARE_CACHE_DIR`, or `<tmpdir>/japanese-engine-prepare-cache` by default. `JE_PREPARE_CACHE=off` disables it.
  - **Applied to:** the default `v170-effective-entries.prepare()` and `v170-ai-editorial-packet.prepare()`.
  - **Sandboxed loads:** a test that loads either file in a sandbox with injected dependencies (no `__filename`) always computes, so the failure-mode tests still see their mocks.
- **Result:** the 57 affected tests, alternating cache off and on, took 159 → 115 s and 155 → 127 s locally.
  - Outputs are unchanged: a cached value is the JSON of the fresh one.
  - No test command was removed or merged, so `retired-tests.md` is unchanged.
- **Test:** `tests/v270-prepare-cache.test.js` (registered).
  - In an empty directory it computes both results fresh, then checks that a second process reads an identical, frozen copy.
  - It checks that a change two requires deep changes the key, and that an unrelated file does not.

## v2.70 — F27-001 engine table prepared, empty until accepted (2026-12-14)

- **Engine:** `web/grammar-engine.js` gains `BASE_CLASS_EXCLUDE` (AC-F27-001-02) and an `ignoreBaseClass` option (AC-F27-001-03), as the keigo table and `ignoreKeigoDrill` did.
  - The table is keyed by Master ID (開く あく／ひらく differ) and lists base patterns GP000001–006 that are not a default drill for that verb.
  - A refused call throws with `baseClassDrill: true`. Practice and sessions already skip refused combinations.
  - The table is empty, so every output is unchanged.
- **Guard:** `tests/v270-base-patterns.test.js` now requires the engine table to equal `v270-base-patterns.effective(store, v270-verb-classes.effective())`. That is the empty table while any V270-BASE-SHEET row is open.
- **After the owner's returns:** fill the table, pin the new default fingerprint, and add the Help text (AC-F27-001-04/05). The Help text waits so that learners never read about a drill exclusion that is not yet live.

## v2.70 — F27-003 review-to-promotion chain prepared (2026-12-14)

- **Modules** (ported from v2.50/v2.60, shared pipelines, AC-F27-003-04/AC-F27-005-02):
  - `web/data/v270-owner-note-revisions.js` (empty until the returns);
  - `v270-confirm-sheets.js` (V270-CONFIRM-SHEET-NNN, store `v270-owner-confirm-decisions.json`);
  - `v270-effective-entries.js`;
  - `v270-promotion.js` (V005745–V005994, S005745–S005994, tags `v270`, `expansion012`; v2.60 used batch and expansion 011);
  - `scripts/v270-promote.js`: writes `n3-batch012-v270*.js` and wires them in after batch 011, with corpus `JE-MASTER-VOCABULARY-N3-5994`. Like earlier releases it refuses to run without `--authorized`, and refuses again unless all 250 entries are ready.
  - `scripts/v270-review-sheets.js` now also runs confirm-export and confirm-import and reports the effective counts.
- **Test:** `tests/v270-promotion.test.js` (registered).
  - **Live:** 0 of 250 accepted; the package is not ready; promotion is refused.
  - **Synthetic:** the issued sheets, filled with ACCEPT in memory and imported with the real importer, give 250 ready records V005745–V005994 (N3 235, N4 12, N5 3). えび keeps 海老 as an alternate spelling; キムチ keeps 沈菜 for search only.
  - **Wiring:** rehearsed on a temporary copy only.
- Nothing was promoted; promotion still needs the owner's authorization.

## v2.70 — owner sheets imported; binding notes applied (2026-12-14)

The owner returned all 11 V270 sheets ("The sheets are done."): every row is ACCEPT, and every row has a note. The notes are binding (owner-notes rule): owner wording is applied as given, and changes Claude had to word go on a confirmation sheet.

- **F27-004 usage notes:** V270-USAGE-SHEET-001 imported, 16 ACCEPT. `REVISIONS` records each note: 14 NO_CHANGE; 釣り (UN000668) and 開く (UN000670) are TEXT_REVISED in the owner's wording. 16 notes are live in `v270-usage-notes-browser.js`.
- **F27-002 classes:** V270-CLASS-SHEET-001/002 imported, 71 ACCEPT.
  - `NOTE_DISPOSITIONS` keep every class. Two owner corrections add GP000003 KEEP: 滑る (スキーで滑りたいです) and なくす (無駄をなくしたいです).
  - AC-F27-002-03: `scripts/v230-verb-limits.js browser` writes the accepted classes as a separate `v270Classes` block. The `limits` flags are byte-identical.
- **F27-001 base patterns:**
  - V270-BASE-SHEET-001 imported, 56 ACCEPT. Every note accepts its proposal and says EXCLUDE is a default drill filter, not a grammar ban. `NOTE_DISPOSITIONS` records the 56 proposals as issued.
  - **Engine:** `BASE_CLASS_EXCLUDE` is filled from `effective()`: 341 verbs, 1,631 verb–pattern pairs. `applyAll` now skips refused base drills (`baseClassDrill`), as it does keigo drills; before this fix it threw.
  - **Fingerprints (AC-F27-001-03/04):** verbs outside the table are byte-identical with and without the table. The 341 verbs' new default outputs are pinned (`b1c0cbdd…`). Six older baseline tests read the pre-v2.70 outputs through `ignoreBaseClass:true` beside `ignoreKeigoDrill:true`. No earlier hash was re-pinned.
  - **V270-BASE-SHEET-002 (18 rows, issued):** the further exceptions the notes suggest (こだわる/見逃す ～てください, 育つ/儲かる/接する/達する ～たい, こぼす/失う ～てはいけません, 達する ～なければなりません, …), each with Claude's KEEP or EXCLUDE proposal. They are `ADDITIONS` rows: an open row leaves the sheet-001 default; an accepted row applies.
  - **AC-F27-001-05 (Help):** `web/data/v270-help-revisions.js` drafts a drill note for HT000010–HT000015, worded from the owner's notes. The note says practice leaves some verbs out and that this does not mean the forms are ungrammatical. It is issued on V270-HELP-SHEET-001 (6 rows) and is hidden until accepted.
    - `help-topics.js` loads `v270-help-browser.js`, which is empty for now.
    - `help-topics.js` exposes `preRevision`, so drafts check against the text before revision.
    - Test: `tests/v270-help-revisions.test.js` (registered).
- **F27-003 vocabulary:**
  - V270-REVIEW-SHEET-001 to 007 imported: 250 ACCEPT.
  - 168 notes confirm the draft; most others are clarifications with no change.
  - `REVIEW` applies the owner's wording to 26 words. Where a note offers two wordings, the one it prefers is used, otherwise the first.
  - ジャージー takes ジャージ as an alternate and keeps its example: the note changes the example "only if the app supports an alternate-form example".
  - `CONFIRM` holds 14 changes Claude worded:
    - 6 search-only spellings (総菜, ウィンドウ, クラスメイト, お疲れさま, ウエイトレス, スパゲッティ);
    - 8 meanings (はい, カステラ, スナック, スポンジ, ゼミ, ソーセージ, デメリット, ネガティブ).
  - These are issued on V270-CONFIRM-SHEET-001. Promotion stays blocked (`CONFIRMATION_PENDING:14`) and needs authorization afterwards.
  - `tests/v270-promotion.test.js` now checks the returned decisions, and simulates the confirmation sheet accepted (250 ready records V005745–V005994).
- **Suite:** all 423 commands pass.
- **Disclosures:**
  - **Owner sheets swept into an earlier commit.** Commit `9c28a9a` (the 的／料 pre-screen fix, made with `git commit -am`) also swept in the owner's 11 filled V270 sheet CSVs before they were imported. They are pushed; history is not rewritten. The sheets imported now are those same files.
  - **A reported check that did not exist.** Earlier I reported that `tests/v270-selection.test.js` checked the drafts against the issued review sheets. The insert had matched nothing, so the check did not exist until `fad1093`.

## v2.70 — F27-005 CI suite time confirmed (2026-12-15)

- The CI workflow runs on pull requests to `main`, so it was started by hand (`workflow_dispatch`) on `feature/v2.70-verb-correctness` at `80f5887`.
- **Run 49457981650 passed.** The "Run complete test suite" step took 5 min 04 s; the whole job took 6 min 24 s. AC-F27-005-03 (suite under 6 minutes on CI) is met, with about 56 s to spare.
- **Comparison:** the v2.60.0 release CI (run 49218724291 on `6f345df`) ran the suite in 3 min 31 s. Run locally, the seven v2.70 test commands take about 25 s together (`v270-base-patterns` 12.8 s, `v270-verb-classes` 4.5 s, `v270-prepare-cache` 3.9 s, the rest under 2 s each). The rest of the increase was not broken down; the likely causes are the six baseline tests that now also compute `ignoreBaseClass` outputs, and runner variance.
- No test command was merged or removed.
- **Still open:** V270-CONFIRM-SHEET-001 (14 rows), V270-BASE-SHEET-002 (18) and V270-HELP-SHEET-001 (6) are unfilled.

## v2.70 — confirmation, base-pattern and Help sheets imported (2026-12-15)

The owner returned the three follow-up sheets ("The sheets are done."): 38 rows, every one ACCEPT with a note.

- **V270-CONFIRM-SHEET-001 (14 ACCEPT, F27-003):** every note agrees with the change as worded. Optional remarks (a gender-neutral 店員／スタッフ entry "can be introduced separately"; 義大利直麵 "may be used") change nothing.
  - **Verified:** a kana search for そうざい finds 惣菜. The list search in `web/app.js` matches `kana` as well as `searchSpellings`.
  - **Package ready:** the effective entries have 0 awaiting confirmation, and the promotion package is ready: 250/250, no blockers, V005745–V005994 (N3 235, N4 12, N5 3).
  - **Not promoted.** Promotion needs the owner's explicit authorization.
  - **Test:** `tests/v270-promotion.test.js` now checks the live package, not a simulation. The live records must equal the simulated all-ACCEPT build, apart from source labels and the `spellingNote` the live module adds. The confirmed wording must be applied (ネガティブ, デメリット, 総菜). Promotion must still refuse without `--authorized`.
- **V270-BASE-SHEET-002 (18 ACCEPT, F27-001):** every note accepts the proposal as issued.
  - **Rows:** `ADDITION_DISPOSITIONS` records the 18 rows (10 KEEP, 8 EXCLUDE). A disposition that contradicts an ACCEPT now throws, as on sheet 001.
  - **Reasons corrected:** row 3 corrects the 転がる rationale (it means roll or tumble; "lie down" is ここで横になってください). Rows 4, 6, 7, 8, 10, 14 and 17 say the EXCLUDE forms are grammatical in context. Those eight reasons are reworded from the notes. A reason is not part of a row's snapshot.
  - **Engine:** `BASE_CLASS_EXCLUDE` still covers 341 verbs, now with 1,621 pairs (was 1,631). Compared with the HEAD engine over the whole Master, exactly 10 results change, each from refused to generated: こだわる／見逃す／接する ～てください, 育つ／儲かる／接する／達する ～たい, こぼす／失う ～てはいけません, 達する ～なければなりません.
  - **Fingerprint:** the pin for the 341 verbs' default outputs is now `c24eb764…` (was `b1c0cbdd…`). Verbs outside the table are still byte-identical with and without the table.
- **V270-HELP-SHEET-001 (6 ACCEPT, AC-F27-001-05):**
  - **Rows 2–6 (HT000011–HT000015):** the notes give exact replacement text, applied as given through `OWNER_REPLACEMENTS`. Each find string must occur exactly once in the draft. These five revisions are live through `v270-help-browser.js`.
  - **HT000014 correction:** harm verbs are kept for ～てはいけません (HARMFUL × GP000005 is KEEP), so my draft wrongly listed them as excluded.
  - **Terminology:** 非自主動詞／involuntary becomes 非意志動詞／non-volitional throughout.
  - **Row 1 (HT000010):** the owner's term replacement is applied. The note also asks to make clear that the filter covers only some verbs or senses and that per-verb KEEP exceptions such as こだわる exist. こだわる ～てください is now drilled, so I wrote that closing sentence myself. The redraft is on **V270-HELP-SHEET-002** (1 row), and HT000010 keeps its earlier live text until it is accepted.
  - **Test:** `tests/v270-help-revisions.test.js` checks the live state: which topics are accepted and that each replacement is present.
- **Suite:** `npm test` passes, 5 min 19 s locally.
- **Next:** V270-HELP-SHEET-002, then the owner's authorization for promotion (batch 012). The verb-limit rows for 持ち上げる, 変える and お世話になる follow promotion, then the version, merges, tag and release, each needing explicit approval.

## v2.70 — F27-003 promotion: V005745–V005994 (2026-12-15)

- **Owner authorization:** asked "Do you authorize adding the 250 v2.70 words (V005745–V005994) to the Master vocabulary, taking it from 5,744 to 5,994 words?"; the owner answered "Yes". Recorded in the header of `scripts/v270-promote.js`.
- **Run:** I first rehearsed on a copy (`--rehearse`), then ran `node scripts/v270-promote.js --authorized`. It wrote `web/data/n3-batch012-v270.js` and `n3-batch012-v270-examples.js` and wired both into `master-vocabulary.js` and `index.html`. All four files match the rehearsal byte for byte.
  - Corpus `JE-MASTER-VOCABULARY-N3-5994`, developmentExpansion v2.70.0 (V005745–V005994, 250); previousExpansion v2.60.0.
  - Levels: N3 235, N4 12, N5 3. Core Examples S005745–S005994. No headword-and-reading duplicate.
- **Verbs:** three new verbs (持ち上げる, 変える, お世話になる). They conjugate, and the base patterns take them like any unclassified verb. The limited patterns refuse them until their verb-limit rows are accepted, as with v2.50 and v2.60.
- **Test pins:**
  - `current-corpus.js` adds `promotedV270` (count 5,994; learnable 5,993, with V001600 still withdrawn).
  - **Bound to the corpus they reviewed:** `v270-verb-classes.js` `unclassified()` → V000001–V005744 (the F27-002 screen), `v260-source-study` Master check → V000001–V005744 (話し方 is now in Master), and `v260-recorded-words` → V000001–V005744. The last also reads the v2.60 metadata as previousExpansion.
  - `v250-promotion` skips its v2.50 metadata check after v2.70.
  - **Counts:** `master-vocabulary` (development 250, previous 4), `v190-n3-level-app` (+235 N3) and `v220-promotion` (`C.count`) follow the new counts.
  - `v180-grammar-patterns` also leaves out the v2.60 and v2.70 example files from its v1.80 selection count.
  - `v270-promotion.test.js` checks the promoted state:
    - the batch and its examples equal the package and are reproducible;
    - the confirmed wording is applied;
    - every new verb and adjective conjugates;
    - mastery, goals, plans and sessions count 5,994 words, with earlier mastery unchanged;
    - the default Planned Sessions fingerprint over 5,994 words is pinned (`8374fb33…`; the same 300 plans as v2.50, whose pin stays on V000001–V005740).
- **Suite:** `npm test` passes (6 min 59 s locally, the first run after the Master change, which rebuilds the shared disk cache).
- **Next:** the verb-limit sheet for the 3 new verbs; V270-HELP-SHEET-002.

## v2.70 — verb-limit sheet for the 3 promoted verbs (2026-12-15)

- **Modules:** `web/data/v270-verb-limits.js` and `scripts/v270-verb-limits.js` (status | sheet | import), ported from v2.60 with the same columns, groups and snapshot. Store `v270-owner-verb-limit-decisions.json`.
- **Issued V270-VERB-LIMITS-SHEET-001 (3 rows, proposed by Claude):**
  - **持ち上げる (V005759) and 変える (V005767):** VOLITIONAL, all eight flags ALLOW.
  - **お世話になる (V005788):** NONVOL. ないようにする, たびに and ているうちに ALLOW; ために, ようにする, passive, deliberate and 最中に EXCLUDE.
  - The お世話になる reason says what NONVOL does to the base drills. It also asks whether ～たい should be kept (この会社でお世話になりたいです).
  - 変える was not in Master before; the existing entry is 替える (V004671).
- **Gating:**
  - `scripts/v230-verb-limits.js browser` merges the rows only once all are accepted (`v270Confirmed`); until then `v230-verb-limits-browser.js` is byte-identical.
  - `v270-base-patterns.js` `classes()` reads the v2.70 groups only once the sheet is accepted (an accepted `OWNER_GROUP` wins), so the base-pattern table stays at 341 verbs.
  - The limited patterns refuse the three verbs until then.
- **Test:** `tests/v270-verb-limits.test.js` (registered) checks the rows against Master, the issued sheet's snapshots and the gating. It also checks a synthetic all-ACCEPT import, the import guards, and that an ACCEPT with a note holds the row.
- **CI:** run 49474118791 on `211a5ff` (after promotion) passed, with the suite step at 5 min 52 s, 8 s under the AC-F27-005-03 limit. It was 5 min 04 s before promotion.
- **Suite time fix (same day):** `v270-base-patterns.js` `classes()` reads the v2.70 verb-limit module, and that module's `rows()` rebuilt the v2.70 effective entries, with draft checks against the whole Master, on every call. A CPU profile showed the cost in `v190-draft-checks.js`.
  - `masterVerbs()` is now computed once per process.
  - `effective()` returns `null` before building rows when the sheet has no decision.
  - `v270-base-patterns.test.js`: 15.3 s with the memo alone, 13.7 s with both fixes (12.8 s before promotion). No assertion changed.
  - **CI after the fix:** run 49477575369 on `3f82dd0` passed, with the suite step at 4 min 25 s, down from 5 min 52 s. AC-F27-005-03 is met with a wide margin again.

## v2.70 — V270-HELP-SHEET-002 and V270-VERB-LIMITS-SHEET-001 imported; all v2.70 owner sheets closed (2026-12-15)

- **V270-HELP-SHEET-002 (HT000010, ACCEPT with a note):**
  - The owner accepts the redraft, including the こだわる exception sentence. The note replaces the duplicated wording 「例如非意志動詞（例如晴れる，…）」 with 「例如部分非意志動詞（如晴れる，…）」; the English text is accepted. Applied as given through `OWNER_REPLACEMENTS`.
  - All six base-pattern Help topics (HT000010–015) are now live (AC-F27-001-05). Cache key `v270-help-browser.js?v=2701`; the file had changed since `?v=2700` was set.
  - **Observation for the owner (no change made):** HT000012, 013 and 015 still read 例如非意志動詞（例如…）. That is the owner's own sheet-001 replacement text; the smoothing on sheet 002 named only HT000010.
- **V270-VERB-LIMITS-SHEET-001 (3 ACCEPT with notes):**
  - The notes confirm the group and all eight flags for each verb. `NOTE_DISPOSITIONS` records them.
  - **お世話になる:**
    - **Reason:** reworded per the owner's correction. It is a context-free teaching filter, not a claim of impossibility, and お世話になることにする／つもり are natural.
    - **Base-drill ～たい:** the owner adds an explicit KEEP (`BASE_KEEP`, applied in `v270-base-patterns.js` `effective()` once the sheet is accepted).
  - **Merged:** `scripts/v230-verb-limits.js browser` (`v270Confirmed`; cache key `v230-verb-limits-browser.js?v=2700`).
  - **Generated counts:** the v2.50 generators gain +3 ているうちに, +3 たびに and +2 最中に.
  - **Base table:** お世話になる (NONVOL) joins `BASE_CLASS_EXCLUDE` with ～てください, ～てもいいです, ～てはいけません and ～なければなりません. That makes 342 verbs and 1,625 pairs. It keeps お世話になっています and お世話になりたいです.
  - **Engine change:** compared with the HEAD engine over the whole Master, only those four お世話になる base drills change. The pin is now `87b66f0c…`. The default-session pin over 5,994 words (`8374fb33…`) is unchanged.
- **Tests:**
  - `v270-verb-limits`, `v270-help-revisions`, `v270-base-patterns` and `v270-promotion` now check the accepted state.
  - `v250-grammar-engine` counts the v2.70 rows.
  - `v260-recorded-words` accepts a later verb-limits cache key.
- **Suite:** `npm test` passes.
- **State:** no owner sheet is open. F27-001 to F27-006 are implemented. Next: R27-003 version identity (2.70.0) and R27-004 release acceptance. The version, merges, tag and release each need explicit owner approval.

## v2.70 — R27-003 version identity 2.70.0 (2026-12-15)

- **Owner approval:** asked "Do you approve changing the package version to 2.70.0?"; the owner answered "Yes".
- **Changed:** `package.json` reads 2.70.0, and the three browser labels in `web/index.html` (title, header, footer) read v2.70.0.
- **Test:** `tests/v270-version-identity.test.js` replaces `tests/v260-version-identity.test.js`, which is listed in `retired-tests.md`.

## v2.70 — R27-004 release acceptance (2026-12-15)

- **Release candidate:** `5139381` (version 2.70.0).
- **`npm test`:** 424 commands, all pass.
- **Local verifier:** `CHROME_BIN=<Playwright chromium headless shell 1234> node scripts/v170-verify-local.js` passes all 15 stages ("PASS: local verification at 51393817bade6860815f5801e6f006c9baced783"). It ran in the clean main checkout.
- **GitHub CI:** run 49490172464 passes on `5139381`, with the suite step at 3 min 17 s.
- **Release notes:** `docs/releases/v2.70.0.md` is complete, apart from the release status line.
- **Next:** merge requirements PR #109, then the work branch (a release PR, to be opened from `feature/v2.70-verb-correctness`); tag `v2.70.0`; GitHub Release. Each needs explicit owner approval.

## v2.70.0 released (2026-12-15)

- **Owner approval:** "Yes" to merging PR #109, opening and merging the release PR, tagging `v2.70.0` and publishing the GitHub Release.
- **Requirements PR #109:** marked ready and merged into `main` as `7dbeb62`.
- **Release PR #110** (`feature/v2.70-verb-correctness`, head `8dec823`, which differs from the verified `5139381` only in documentation): PR CI run 49491312985 passed. Merged into `main` as `e3902e48a199d37816961959d20364bd49983dfc`.
- **Tag:** annotated tag `v2.70.0` on `e3902e4`.
- **GitHub Release:** "Japanese Engine v2.70.0 — verb drill correctness and everyday vocabulary", published from `docs/releases/v2.70.0.md` and marked latest.
- **This record:** branch `docs/v2.70.0-release-record`. Merging it needs owner approval.

## v2.80 — requirements draft (2026-12-15)

- **Owner:** "Approve", clarified by question as "Both". (1) The HT000012/013/015 wording change to 「例如部分非意志動詞（如X）」 is approved and carried into v2.80 as F28-001. (2) Claude drafts the v2.80 requirements.
- **Draft:** `docs/requirements/v2.80-requirements.md` on branch `feature/v2.80-requirements`, baseline main @ `0c6c5e1`.
- **Theme:** the first N3 noun-pattern generators (GP000041, 053, 054, 059, 060 from an owner-ratified noun-class side table, and GP000042 てある from a result-state flag), the last spec1 ∪ gai1 vocabulary batch, and usage notes from the v2.70 owner notes.
- **Owner decisions:** OD-1 to OD-7, with Claude's recommendations. The draft needs owner approval.
- **Approved 2026-12-15:** the owner answered "Approve" to "Do you approve the v2.80 requirements with my recommendations for OD-1 to OD-7?". Every recommendation is accepted, including OD-5 (b), 150 words.

## v2.80 — R28-002 documentation, verifier and F28-001 (2026-12-15)

- **Work branch:** `feature/v2.80-noun-patterns`, created from `feature/v2.80-requirements` (requirements approved 2026-12-15).
- **R28-002:** README and roadmap describe v2.70.0 as released and v2.80 as in development. Draft release notes: `docs/releases/v2.80.0.md`.
- **F28-007:** `scripts/v170-verify-local.js` accepts `feature/v2.80-*`.
- **F28-001** (owner decision 2026-12-15, "Both"):
  - `v270-help-revisions.js` gains `LATER_DECISIONS`, applied after the sheet dispositions, so the sheet records stay as imported. HT000012, 013 and 015 now read 「例如部分非意志動詞（如晴れる／壊れる）」; English unchanged.
  - A later decision applies only where its phrase occurs (a simulated draft-only import has none). `tests/v280-help-wording.test.js` (registered) requires all three live topics to change.
  - `v270-help-revisions.test.js` accepts a sheet replacement that a recorded later decision rewrote.
  - Overlay cache key `v270-help-browser.js?v=2801`.

## v2.80 — F28-002/003/004 side tables and owner sheets issued (2026-12-15)

- **Shared sheet code:** `web/data/v280-sheet-table.js` gives each side table the same columns, snapshot, ACCEPT/REVISE/REJECT import, binding notes (held until a disposition) and `effective()` (null until every row is decided).
- **F28-004 frames** (`web/data/v280-frames.js`, OD-7 (a)): 11 fixed frames, issued on V280-GRAMMAR-SHEET-001.
  - **Frames:** Nによって違います／Nによります; Nが Vてあります; Nによると、明日は雨が降るそうです (weather) and …駅の近くに新しい店ができるそうです (events); Nにとって大切です／難しいです; Nと共に過ごしました (companion) and Nと共に変わります (change); Nに対して丁寧です／優しいです.
  - Each frame has kana, English and Traditional Chinese glosses, the pattern's existing Help topic and two samples.
- **F28-002 noun classes** (`web/data/v280-noun-classes.js`, OD-2 (a)): 138 rows. VARIES_BY 32, INFO_SOURCE 18, VIEWPOINT 32, COMPANION 22, CHANGE 10, TARGET 24.
  - Each row is a Master noun (私 is PRON) with the frames it takes. Weather-only sources take only the weather frame; events-only sources take only the events frame.
  - 丁寧 is not offered toward animals, family or friends.
  - CHANGE has 10 rows, not 20, because only these read naturally in 「Nと共に変わります」.
  - Issued on V280-NOUN-CLASS-SHEET-001 to 004 (35, 35, 35, 33 rows).
- **F28-003 てある** (`web/data/v280-tearu.js`, OD-4 (a)): 38 transitive verbs, each with an object noun and the sample Nが Vてあります. Issued on V280-TEARU-SHEET-001.
  - 29 objects come from the verb's Core Example. The module checks that the object appears there.
  - 9 objects are proposed, with the reason. Examples: かける (the example is 電話をかける, so 絵がかけてあります) and 洗う (手を洗う, so お皿が洗ってあります).
  - Verbs screened VOLITIONAL in v2.70 are included; accepting the row is the owner's decision for that verb.
- **Script:** `scripts/v280-sheets.js` (status | issue | import FILE --date).
- **Test:** `tests/v280-sheets.test.js` (registered) checks the rows against Master and the frames, the issued sheets' snapshots, and the import rules through the real importer. Nothing reaches the engine yet, and Master is unchanged.
- **Suite:** `npm test` passes.

## v2.80 — V280 table sheets imported; renderings confirmation sheets issued (2026-12-15)

- **Sheets imported** (`node scripts/v280-sheets.js import FILE --date 2026-12-15`): V280-GRAMMAR-SHEET-001, V280-TEARU-SHEET-001 and V280-NOUN-CLASS-SHEET-001 to 004. All 222 rows were ACCEPT, each with a binding note.
- **Every note read and given a disposition** keyed to its row, through `inSheetOrder` in `v280-sheet-table.js`.
  - **Frames:** six owner corrections (F042-1, F053-1/2, F059-1, F060-1/2). F042-1 English is Claude's: "{N} {have} been {V} (on purpose)." It claims no permanence. The Japanese of all frames is unchanged.
  - **Noun classes:** 親 and 両親 TARGET take F060-2 only. 目上 uses the slot alias 目上の人. The other 135 rows are unchanged.
  - **てある:** 付ける shows つけて and is a spelling variant of つける (not drilled twice; both Master IDs kept). Context where the owner gave the fuller sentence: 机の上に, 壁に, ボトルに, 庭に, 白く, 靴の, ひもで, クリップで.
- **Renderings:** the notes require {N} to be a contextual noun phrase, never the dictionary gloss. `web/data/v280-renderings.js` holds Claude's English and Traditional Chinese phrases for the 176 accepted rows, with the full rendered sentences. Examples: 私→me, 母→my mother, 恋人→my partner, 先輩→my senpai.
  - Issued on V280-CONFIRM-SHEET-001 and 002 (88 rows each).
  - The drills generate only after these are accepted.
- **Test:** `tests/v280-sheets.test.js` now covers the accepted branch. `npm test` passes.

## v2.80 — confirmation sheets imported; F28-004 generators (2026-12-15/16)

- **Confirmation sheets:** V280-CONFIRM-SHEET-001/002 imported, 176 ACCEPT with notes.
  - 18 corrections applied in the owner's wording (`FIX` in `web/data/v280-renderings.js`):
    - **Chinese overrides:** 置く, 飾る, 入れる, 干す and 残す; 日 → 日期; 相手 → 與對方相處時…;
    - **English:** 自分 → me personally (我自己); 先輩/後輩 → senior/junior classmates or colleagues; 目上の人 → people senior to them (長輩或地位較高的人); idiomatic English for the Nと共に変わります rows (with age, over time, as the years go by, as one grows, over the years).
  - The other notes confirm the rows. "On purpose" and （有人特意這麼做） are teaching glosses.
- **Browser bundle:** `web/data/v280-noun-patterns-browser.js` (`node scripts/v280-sheets.js browser`) holds the accepted frames, noun classes, てある rows and renderings. It records accepted:false until all four tables are accepted. A test checks that it is reproducible.
- **Grammar Engine** (`applyV280`; `V280_IDS`, `V280_VARIANTS` (frame IDs), `V280_HELP`):
  - generates GP000041, 042, 053, 054, 059 and 060;
  - refuses words without an accepted row and frames the noun does not take;
  - builds てある on controlled CF009; an accepted spelling change must keep CF009's reading; 付ける is refused as a spelling variant of つける;
  - leaves `applyAll` (default outputs) unchanged.
  - `grammar-patterns.js`: the six patterns are now `generation:'generative'`. The GP000001–048 registry pin is kept: the test maps the two changed fields back.
- **Practice:**
  - The prompt names the frame with its accepted translation, for example 目上の人に対して丁寧です（They are polite toward people senior to them.）. The answer accepts the reading.
  - Rule Explanations use HT000076, 077, 112, 113, 118 and 119.
  - The N3 session option adds the patterns, including for noun items. Default sessions are unchanged.
- **Help:** HT000076 and HT000077 still say "not generated for practice". Claude's replacement sentences are on V280-HELP-SHEET-001 (4 rows, `web/data/v280-help.js`, overlay `web/data/v280-help-browser.js`, empty until accepted).
- **Tests:**
  - new `tests/v280-generators.test.js`: all 221 noun drills and 37 てある drills, refusals, prompts, Rule Explanations, N3 sessions, the page;
  - count or set updates for the six newly generative patterns in seven v2.10–v2.50 tests (no hash re-pinned);
  - `help-ui` accepts a bumped cache key.
- **Cache keys:** grammar-patterns, grammar-engine, practice-engine, rule-explanation, planned-session, app and help-topics are bumped to 2800.
- **Suite:** `npm test` passes (427 commands).

## v2.80 — V280-HELP-SHEET-001 imported (2026-12-16)

- **Decisions:** all 4 rows ACCEPT with notes. Row 1 (HT000076 English) is kept as drafted. Rows 2–4 use the owner's wording:
  - HT000076 Chinese adds 要看～ for the Nによります frame;
  - HT000077 English and Chinese explain that the paired noun is the affected noun, marked by が, and that other valid uses are recognised in sentences but not generated.
- **Help text:** `web/data/v280-help-browser.js` now carries the accepted revisions, so HT000076/077 no longer say "not generated for practice".
- **Tests:** the v2.10 review test treats its drafts as a frozen record. The live text is checked by `tests/v280-generators.test.js`.
- **Suite:** `npm test` passes.

## v2.80 — F28-007 suite time (2026-12-16)

- **Problem:** CI's "Run complete test suite" took 6 min 10 s on decf0bb, over the 6-minute target. The serial suite takes about 316 s locally.
- **Parallel runner:** `scripts/run-tests.js` (`npm run test:ci`) runs every registered command from `package.json` `scripts.test` in its own process with N workers (`JE_TEST_JOBS`, default CPUs up to 8). It prints the full output of any failure.
  - `npm test` stays serial and unchanged. The CI step switch to `npm run test:ci` waits for a token with the workflow scope (patch held locally); CI still runs `npm test`.
  - Coverage is unchanged and no command is removed. Tests write only to mkdtemp directories, and the prepare() disk cache writes atomically.
  - Local runs: 113 s with 8 jobs; 130 s and 136 s with 4 jobs (all pass, tree clean). `tests/v280-test-runner.test.js` pins the runner to the registry and CI.
- **Slow tests fixed** (same results, less work):
  - `v240`/`v250`/`v260-verb-limits.js` `masterVerbs()` memoized per process, as v2.70 does: `v270-base-patterns` 10.6 → 3.4 s;
  - `v170-ai-proposal-recheck` refusal cases reuse the frozen full-entry reports: 14.7 → 2.4 s;
  - the `v260-keigo` all-Master hash skips stack capture for the expected throws: 9.1 → 3.2 s;
  - `grammar-patterns.js` `getById` uses a Map.
- **Not kept:** a one-pass canonical stringifier for the editorial packet gave identical output but was slower, so it was reverted.

## v2.80 — F28-006 usage notes drafted; V280-USAGE-SHEET-001 issued (2026-12-16)

- **Pool** (`web/data/v280-usage-notes.js`, reproducible): every owner note on the v2.70 review, class, base-pattern, verb-limit and confirmation sheets that contrasts or distinguishes (a cue word) and names another Japanese word or form than the row's headword. That gives 106 notes. The v2.70 Help and usage sheets are left out, since those notes concern text already published.
- **Drafted:** 32 pool notes, into 25 usage notes, UN000672–UN000696 (`web/data/v280-usage-note-drafts.js`, Claude Opus 5.5, 2026-12-16):
  - 変える／変わる (and 帰る etc.); 儲かる／儲ける; 転がる (not 横になる); 開く（あく）／開ける; 要る (not 要っている; 居る); ある (あります, not 合っています);
  - ～てもいい for accepting an outcome (on いい, GP000004); お世話になる; 持ち上げる (flatter; 持ち上げられる); 滑る; なくす／無くす; よる／寄る (GP000041);
  - 見逃す; こだわる; ぶつかる; 鮭 (さけ／しゃけ; 酒); おやじ; だけど／しかし; 安物; スナック; トレーナー; シュークリーム; ハンバーグ; ドラッグストア; ネガティブ／ネガ.
  - Each cites its source notes, links its Master word and partners, and carries grammarRefs where a pattern exists.
- **Not drafted, with recorded reasons:** 74 notes (GLOSS, SPELLING, HOMOPHONE, DRILL, COVERED). Covered by existing notes: UN000670, UN000053, UN000230, UN000562, UN000646, UN000319.
- **Issued:** V280-USAGE-SHEET-001 (25 rows). `web/data/v280-usage-notes-browser.js` is empty until the sheet is accepted, and loads after v2.70's.
- **Tests:** `tests/v280-usage-notes.test.js`. The suite passes (429 commands, parallel runner, 89 s).

## v2.80 — F28-005 selection and drafts; V280-REVIEW-SHEET-001–004 issued (2026-12-16)

- **Candidates** (`web/data/v280-selection.js`): the 2,534 spec1 ∪ gai1 candidates after the last v2.70 judged position (2,259), in v2.70 rank order. They were re-screened against Master V000001–V005994 (0 removed); no earlier owner decision names any pick.
- **Judgement:** Claude (Opus 5.5) judged them in order with the v2.20 codes until 150 were selected, at candidate 3,453.
  - 1,194 candidates judged: 150 selected (149 N3, plus ヨーロッパ N4), 966 H, 78 P. The other 1,340 stay unjudged; there is no shortfall.
  - Country names stay P, as in Master. ヨーロッパ is selected beside Master's アジア and アフリカ, with the ateji 欧羅巴 kept for search only (OD-6).
  - All picks are loanwords, mostly katakana (food, clothing, home, technology, leisure).
- **Drafts:** `web/data/v280-entry-drafts.js` holds 150 complete entries written with the owner's v2.20–v2.70 drafting corrections applied. `v280-drafts.js` runs the shared checks: 0 blocked; one informational BASIC_LEVEL_GAP (ヨーロッパ).
- **Pipeline:** `v280-review-sheets.js`, `v280-owner-note-revisions.js` (empty), `v280-effective-entries.js`, `v280-confirm-sheets.js` and `scripts/v280-review-sheets.js` reuse the shared code unchanged.
- **Issued:** V280-REVIEW-SHEET-001–004 (40/40/40/30 rows).
- **AC-04:** no verb was selected (the する-nouns are drafted as nouns), so no verb-limit rows are needed.
- **Tests:** `tests/v280-selection.test.js`. The suite passes (430 commands, 95 s).
- **Still to come:** promotion from V005995 onward, which needs the owner's authorization; the AC-05 fingerprint re-pin comes with promotion.

## v2.80 — V280 review and usage sheets imported; two confirmation sheets issued (2026-12-16)

- **V280-REVIEW-SHEET-001–004** (150 vocabulary entries): all ACCEPT, every row with a note.
  - 30 "Accept with correction" notes are applied as given (`web/data/v280-owner-note-revisions.js` REVIEW). Examples: ピーマン, ピラフ, ファイル, フリー, フローリング, ボス, マーガリン, メロン, ライバル.
  - Three changes need confirmation (CONFIRM), on **V280-VOCAB-CONFIRM-SHEET-001**:
    - バレンタインデー: worded as a traditional tendency;
    - ホームステイ: 住在寄宿家庭 as the primary zh gloss;
    - パック: the reading ひとパック suggested in place of the note's いちパック.
  - The confirmation sheet is named V280-VOCAB-CONFIRM-SHEET because V280-CONFIRM-SHEET-001/002 are the F28-004 renderings sheets, which `scripts/v280-sheets.js` numbers by counting files.
  - Effective entries: 150 accepted, 30 revised, 0 blocked. Two guidance notes (ピアス, ポーズ) are recorded for later.
- **V280-USAGE-SHEET-001** (25 usage notes): all ACCEPT with notes (`web/data/v280-usage-note-revisions.js`).
  - Owner text is applied verbatim for 開く, ぶつかる and だけど, plus the exact substitutions for 滑る and ネガティブ. The other 16 notes confirm the drafts.
  - Four notes have Claude-completed wording: 変える, 儲かる, 要る, 持ち上げる. They stay hidden (`v280-usage-confirm.js`, the v2.30 mechanism) until **V280-USAGE-CONFIRM-SHEET-001** is accepted.
  - 21 notes are now learner-facing in `web/data/v280-usage-notes-browser.js`.
- **Tests:** updated for the accepted state. The suite passes (430 commands).

## v2.80 — confirmation sheets accepted (2026-12-16)

- **V280-VOCAB-CONFIRM-SHEET-001:** 3 ACCEPT (バレンタインデー, ホームステイ, パック reading ひとパック). Store: `web/data/v280-owner-confirm-decisions.json`. Effective entries: 150 accepted, 30 revised, 0 blocked, 0 awaiting confirmation.
- **V280-USAGE-CONFIRM-SHEET-001:** 4 ACCEPT (UN000672 変える, 673 儲かる, 676 要る, 680 持ち上げる). The owner noted that the blank zh column for UN000680 means the draft zh stays unchanged, which is what the revision does. All 25 notes are learner-facing; the browser bundle is regenerated.
- **Tests:** `v280-selection` and `v280-usage-notes` gained confirmed-state branches.
- No V280 owner sheet is open. Next: promotion of the 150 words from V005995 onward (needs authorization).

## v2.80 — 150 words promoted into Master (2026-12-16)

- **Authorization:** asked "Do you want me to add the 150 new words to the vocabulary list as entries V005995 to V006144?", the owner answered "Yes, promote the 150 words" (2026-12-16).
- **Package:** `web/data/v280-promotion.js` (the shared `promotion-pipeline.js`; duplicates checked against V000001–V005994): 150/150 ready, 0 blockers; levels N3 149, N4 1 (ヨーロッパ, `N4-gap-provisional`, 欧羅巴 kept for search only). POS: 138 N, 10 A-na, 2 ADV; no verbs, so no verb-limit sheet.
- **Promotion:** `scripts/v280-promote.js --authorized` (rehearsed on a copy first) wrote `web/data/n3-batch013-v280.js` and `n3-batch013-v280-examples.js` and wired them into `master-vocabulary.js` and `web/index.html`. Master is 6,144 words (`JE-MASTER-VOCABULARY-N3-6144`); developmentExpansion v2.80.0 V005995–V006144, previousExpansion v2.70.0.
- **AC-05:** `tests/v280-promotion.test.js` checks the batch against the package, owner corrections and confirmed wording in Master, progress/goals/plans/sessions over 6,144 words, and pins the default Planned Sessions fingerprint over 6,144 words (`db96b832…`). The v2.70 pin over V000001–V005994 is unchanged.
- **Tests bound or re-counted:** `tests/helpers/current-corpus.js` (`promotedV280`, 6,144), `master-vocabulary`, `v190-n3-level-app` (+149 N3), `v260-recorded-words`, `v270-promotion` (bound to V005994), `v280-sheets` (Master size from the corpus helper).

## v2.80 — R28-003 version identity 2.80.0 (2026-12-16)

- **Owner approval:** asked "Do you want me to change the app's version to 2.80.0 on the feature branch?"; the owner answered "Yes".
- **Changed:** `package.json` reads 2.80.0, and the three browser labels in `web/index.html` (title, header, footer) read v2.80.0.
- **Test:** `tests/v280-version-identity.test.js` replaces `tests/v270-version-identity.test.js`, which is listed in `retired-tests.md`.

## v2.80 — R28-004 release acceptance (2026-12-16)

- **Owner approval:** "Yes, go ahead" to writing the release acceptance and notes and opening the release PR (no merge).
- **Release candidate:** `75d74599` (version 2.80.0).
- **`npm test`** (serial): 431 commands, all pass, 250 s locally. **`npm run test:ci`:** 431/431.
- **Local verifier:** `CHROME_BIN=<Playwright chromium headless shell 1234> node scripts/v170-verify-local.js` passes all 15 stages ("PASS: local verification at e7c52856f8ec6a5f8577a66c41642795fd6c6122"), in the clean checkout; `e7c5285` differs from `75d74599` only in the release notes.
- **GitHub CI:** run 49765731501 passes on `9061093` (release PR #113, docs-only difference from `75d74599`); the serial suite step took 3 min 13 s, so AC-F28-007-03 is met on this run. An earlier run on `decf0bb` took 6 min 10 s for the same step, so the switch to `npm run test:ci` (needs a token with the `workflow` scope) stays a recommended follow-up.
- **Release notes:** `docs/releases/v2.80.0.md` complete, apart from the release status line.
- **Next:** the release PR from `feature/v2.80-noun-patterns`; merges (requirements PR #112 and the release PR), tag `v2.80.0` and the GitHub Release each need explicit owner approval.

## v2.80.0 released (2026-12-16)

- **Owner approval:** "Yes" to merging PR #112 and then PR #113, and "Yes" to tagging `v2.80.0` and publishing the GitHub Release once main CI passed.
- **Requirements PR #112:** marked ready and merged into `main` as `269071e`.
- **Release PR #113** (`feature/v2.80-noun-patterns`, head `95ec1b0`, which differs from the verified `75d74599` only in documentation): PR CI runs 49765731501 and 49766659959 (after #112's merge; suite step 5 min 25 s) passed. Merged into `main` as `75a59d6bda0e0dde7bbfa144b5d90012b6560072`; main CI run 49768097305 passed on it.
- **Tag:** annotated tag `v2.80.0` on `75a59d6`.
- **GitHub Release:** "Japanese Engine v2.80.0 — N3 noun-pattern drills and everyday vocabulary", published from `docs/releases/v2.80.0.md` and marked latest.
- **Follow-up:** switch CI to `npm run test:ci` once a token has the `workflow` scope.
- **This record:** branch `docs/v2.80.0-release-record`. Merging it needs owner approval.

## v2.90 — requirements draft (2026-12-17)

- **Owner:** "Draft the v2.90 requirements".
- **Draft:** `docs/requirements/v2.90-requirements.md` on branch `feature/v2.90-requirements`, baseline main @ `615220b`.
- **Theme:** the remaining noun-based N3 drills (the Nの forms of GP000043 間に, 055 おかげで and 066 せいで, from PERIOD and CAUSE noun classes; hearsay そうだ GP000051 inside the accepted Nによると frames), the rest of the spec1 ∪ gai1 candidates (1,340 after rank 3,453), usage notes from the v2.80 owner notes (about 100 qualify by the F28-006 screen), a report-only note on the next vocabulary source, and the CI switch to `npm run test:ci`.
- **Owner decisions:** OD-1 to OD-7, with Claude's recommendations. The draft needs owner approval.
- **Approved 2026-12-17:** the owner answered "Yes" to "Do you approve the v2.90 requirements with my recommendations for OD-1 to OD-7?". Every recommendation is accepted, including OD-5 (a), all 1,340 remaining candidates.

## v2.90 — R29-002 documentation and verifier (2026-12-17)

- **Work branch:** `feature/v2.90-noun-forms`, created from `feature/v2.90-requirements` (requirements approved 2026-12-17).
- **R29-002:** README and roadmap describe v2.80.0 as released and v2.90 as in development; `PROJECT_MEMORY.md` records the v2.90 status. Draft release notes: `docs/releases/v2.90.0.md`.
- **F29-007:** `scripts/v170-verify-local.js` accepts `feature/v2.90-*` (the pattern now takes any `v2.N0`).

## v2.90 — F29-001/002/003 side tables and owner sheets issued (2026-12-17)

- **Shared code:** the v2.80 `v280-sheet-table.js` is reused unchanged (same columns, snapshots, ACCEPT/REVISE/REJECT import, binding notes, `effective()` null until every row is decided).
- **Frames** (`web/data/v290-frames.js`, OD-1 (a), OD-4 (a)): 10 frames on V290-GRAMMAR-SHEET-001.
  - GP000043: Nの間に、本を三冊読みました (間に, within the period) and Nの間、ずっと忙しかったです (間, throughout).
  - GP000055: Nのおかげで、元気になりました (health) and …試験に合格しました (study).
  - GP000066: Nのせいで、電車が遅れました (travel) and …よく眠れませんでした (sleep).
  - GP000051 hearsay: four reported clauses after a verb, an i-adjective, a verb and a noun + だ (…工事中だそうです). Each follows an accepted v2.80 Nによると frame (weather F053-1 or events F053-2), so the accepted INFO_SOURCE nouns are reused with no new noun rows.
  - English and Chinese follow the owner's v2.80 corrections: complete English sentences, {N} as a contextual phrase (renderings later), no 好像.
- **Noun classes** (`web/data/v290-noun-classes.js`, OD-2 (a)): 85 rows, PERIOD 27, FAVOURABLE_CAUSE 27, UNFAVOURABLE_CAUSE 31. Each row lists the frames it reads naturally in (入院 takes 間に only; 合宿, 研修, 実習 take 間 only). Points in time are excluded. する-verbs and na-adjectives (勉強, 運動, 心配) are not Master nouns and are not used. Issued on V290-NOUN-CLASS-SHEET-001 to 003 (30, 30, 25 rows).
- **Help** (`web/data/v290-help.js`, AC-F29-002-05): HT000078 is the only target topic that says "not generated for practice". The replacement sentences, in the owner's HT000076/077 wording style, are on V290-HELP-SHEET-001 (2 rows).
- **Script:** `scripts/v290-sheets.js` (status | issue | import FILE --date); `issue` does not reissue a table that has an open sheet.
- **Test:** `tests/v290-sheets.test.js` (registered) checks the rows against Master and the frames, the hearsay samples against the accepted v2.80 INFO_SOURCE rows, the issued sheets' snapshots and the import rules. Nothing reaches the engine yet, and Master is unchanged.

## v2.90 — V290 table sheets imported; renderings confirmation sheet issued (2026-12-17)

- **Imported** (`node scripts/v290-sheets.js import FILE --date 2026-12-17`): V290-GRAMMAR-SHEET-001 (10), V290-NOUN-CLASS-SHEET-001 to 003 (85) and V290-HELP-SHEET-001 (2). All 97 rows ACCEPT, each with a note; every note has a disposition.
  - **Frames:** F043-2 English "I was busy throughout {N}."; F055-1 "Thanks to {N}, I felt better." / 多虧了{N}，我好多了。 (owner wording). Japanese and kana accepted as drafted.
  - **Noun classes:** 栄養 takes the slot alias 十分な栄養 (adequate nutrition, 充足的營養). The other 84 rows are unchanged; the notes say that an omitted frame is a default-drill choice, not a grammatical ban, and give rendering guidance.
  - **Help:** both HT000078 sentences use the owner's wording (the 間 and 間に clause forms, including Vる where appropriate, are outside automatic generation). They go live with the generators, so Help does not describe drills that do not exist yet.
- **Renderings:** `web/data/v290-renderings.js` holds Claude's English and Traditional Chinese phrases for the 85 accepted rows, written to the notes (my doctor, the review I did, my hospital stay, jet lag, 補習班, 護理師, 前輩). Where the 期間 frame reads stiffly in Chinese (seasons, 夜, 午後, 旅) or a noun needs a frame-specific sense (雷: thunderstorm for the delay, thunder for sleep), the row carries full sentences. Issued on V290-CONFIRM-SHEET-001 (85 rows). GP000051 reuses the accepted v2.80 INFO_SOURCE phrases and has no rows.
- **Test:** `tests/v290-sheets.test.js` covers the accepted branch and the confirmation sheet.

## v2.90 — F29-005 usage notes drafted; V290-USAGE-SHEET-001 issued (2026-12-17)

- **Pool** (`web/data/v290-usage-notes.js`, the F28-006 screen): 83 owner notes on the v2.80 vocabulary review and confirmation, noun-class, てある, frame and renderings sheets that contrast or distinguish and name another Japanese word. The Help and usage sheets are left out.
- **Drafts** (`web/data/v290-usage-note-drafts.js`, Claude, 2026-12-17): 24 notes, UN000697–UN000720, citing 26 pool notes:
  - loanword sense traps from the v2.80 words: ピーマン／パプリカ, ピアス／イヤリング, フリー (fixed expressions; 無料, 暇), フローリング／畳, プリン, ヘルシー (not "light"), ベビーシッター, ホームステイ (the stay, not the family), ボウリング／ボーリング, ボス／上司, ポーズ (pose／pause), マジック (magic／marker), マッシュルーム／きのこ, マニキュア, ミキサー (blender), メロン, ライブ, ライン;
  - 新聞 (newspaper) vs ニュース, a trap for Chinese speakers;
  - てある contrasts: 閉める (閉まっています vs 閉めてあります), 消す, 干す (still airing, not necessarily dry);
  - 友人 vs 友達 (register), 目上 (age, seniority or rank).
  - ピアス and ポーズ were recorded for a later release in v2.80 (AC-F29-005-01).
- **Not drafted:** 57 notes, each with a reason: GLOSS, SPELLING, DRILL (a default-drill choice, not a grammar rule), RENDERING, HELP (explained in the pattern's Help topic) or COVERED (UN000675, UN000557).
- **Sheet:** V290-USAGE-SHEET-001 (24 rows). `scripts/v290-usage-notes.js` (status | sheet | import | browser). The bundle `web/data/v290-usage-notes-browser.js` is empty until accepted and loads after the v2.80 bundle.
- **Test:** `tests/v290-usage-notes.test.js` (registered). Suite: 433 commands pass.

## v2.90 — F29-004 selection: all 1,340 remaining spec1 ∪ gai1 candidates judged (2026-12-17)

- `web/data/v290-selection.js`: the 1,340 candidates after v2.80's last judged position (3,453), re-screened against Master V000001–V006144. None was removed, and no earlier owner decision names a pick.
- Claude judged every candidate with the v2.20 codes (OD-5 a: no cap).
- **Result: 272 selected, a 20.3% yield:**
  - 249 N3, 17 N4 gap, 6 N5 gap;
  - the N5 gaps: 女の人, 男の人, はじめまして, 行ってきます, いってらっしゃい, よろしくお願いします;
  - 51 picks take the kana headword. Seven rare or misleading kanji spellings are search-only, such as 貴方 for あんた and 宛 for ずつ.
- **Not selected:** H 574, C 186, X 163, P 78, J 31, M 17, N 10, D 9.
- **v2.70 precedent applied:** language names, -家 and cuisine compounds are C; place names are P; generated grammar phrases are X.
- **Yield is above the requirements' estimate** of 120–170. The spec1 rows after the katakana block are multi-word everyday expressions and greetings, which yield more than the gai1 rows did.
- **Test:** `tests/v290-selection.test.js` (registered). Suite: 434 commands pass.
- **Next:** entry drafts and review sheets (shared pipelines). The batch size goes to the owner first, because 272 is well above the estimate OD-5 was decided on.

## v2.90 — V290-CONFIRM-SHEET-001 and V290-USAGE-SHEET-001 imported (owner 2026-12-17)

- **Renderings** (V290-CONFIRM-SHEET-001): all 85 ACCEPT with notes. Five corrections, applied in the owner's wording (`web/data/v290-renderings.js` FIX):
  - 正月: zh without the redundant 期間;
  - ホームステイ: 住在寄宿家庭;
  - 霧: 起霧, not 濃霧;
  - 故障: 故障, not 車輛故障;
  - 雷: lightning for the train frame, thunder for the sleep frame.

  The other notes confirm their rows as contextual renderings. Row 54's reading みな for 皆 was already the rendered reading. All four v2.90 side tables are now accepted. Next: the GP000043/055/066/051 generators.
- **Usage notes** (V290-USAGE-SHEET-001): all 24 ACCEPT. Eight replacement texts are applied verbatim (`web/data/v290-usage-note-revisions.js`): UN000698, 699, 705, 708, 710, 714, 718 and 720. No wording was completed by Claude, so nothing is held for confirmation. UN000697–UN000720 are live; the usage-note total is 720.
- **Tests:** `v290-sheets` and `v290-usage-notes` pin the imported state. Suite: 434 commands pass.

## v2.90 — F29-004 drafts: 268 entries; V290-REVIEW-SHEET-001–007 issued (2026-12-17)

- **Batch size:** the owner said "Continue drafting", so all qualifying words are drafted (OD-5 a, no cap).
- **Selection trimmed to 268.** Four picks duplicated existing Master words and are now coded M:
  - あっという間 (あっという間に);
  - 仕方ない (仕方がない);
  - お互いに (互いに);
  - お手数 (手数).

  The yield is 20.0%. Initialism readings drop JMdict's ・ (ＢＧＭ ビージーエム, ＡＴＭ エーティーエム).
- **Drafts:** `web/data/v290-entry-drafts.js` (Claude, 2026-12-17), with the owner's v2.20–v2.80 drafting corrections applied. Shared modules: `v290-drafts.js`, `v290-review-sheets.js`, `v290-effective-entries.js`, `v290-confirm-sheets.js`, `v290-owner-note-revisions.js` and `scripts/v290-review-sheets.js`.
- **Checks:** 0 blocked. Informational flags only:
  - SAME_KANA_MASTER 4: かき／柿, いつか／五日, 付く／着く・点く, かむ／噛む;
  - BASIC_LEVEL_GAP 23.

  Glosses no longer quote Japanese (the check forbids kana in translations).
- **Engine fix:** `web/conjugation-engine.js` `isIku` now also covers うまくいく. It previously generated うまくいいた／うまくいいて. ついていく, うまくいく, 持ってくる and ついてくる are added to the handled irregular verbs in `v190-draft-checks.js`.
- **Verbs:** 24 new verbs. Verb-limit rows follow promotion, keyed by Master ID as in v2.70. Until then the Grammar Engine generates none of them.
- **Sheets:** V290-REVIEW-SHEET-001–007 (40 × 6 + 28).
- **Tests:** `tests/v290-selection.test.js` pins the drafts, sheets and irregular forms. Suite: 434 commands pass.

## v2.90 — V290-REVIEW-SHEET-001–007 imported (owner 2026-12-17); V290-VOCAB-CONFIRM-SHEET-001 issued

- **Review sheets:** all 268 ACCEPT, every row with a note.
- **Applied as given** (`web/data/v290-owner-note-revisions.js` REVIEW): 54 rows of corrections that give new field values.
  - Examples: コインランドリー in the ランドリー example; neutral examples for 機内, うつ病, ストーカー, ノンアルコール and 様子を見る; ご覧になりましたか.
  - Taiwan terms: 百日圓商店, 客運 and 家長觀課.
- **On V290-VOCAB-CONFIRM-SHEET-001** (38 rows, applied only once confirmed):
  - 25 "recognition-only" kanji spellings moved to search-only (因みに, 牡蠣, 吃驚, 鯖 and others);
  - headword changes: イルカ (reading changed), なじむ, はがれる, BGM, ATM, and 並べ替える (reading ならべかえる, source-pair check waived for that exact entry);
  - あんた loses the 貴方 search spelling;
  - 会社員 moves to N5;
  - など and ずつ become EXP. The project has no particle or suffix tag, so the owner can REVISE;
  - the owner's glosses for リュックサック, レトルト and ございます quote Japanese, so the translation check is waived for that exact wording.
- **Other notes:** clarifications that need no change. 21 teaching points are recorded as guidance for later usage notes.
- **Trial run:** an in-memory trial with all 38 changes accepted leaves no entry blocked.
- **Shared pipeline:** `effective-entries-pipeline.js` FIELD gains `kana`, so a confirmed reading change can apply. This is additive; earlier batches don't use it.
- **Fix:** the confirmation module now names its sheets V290-VOCAB-CONFIRM-SHEET, because V290-CONFIRM-SHEET already holds the renderings sheet. The export guard against overwriting an issued sheet caught the clash.
- **Suite:** 434 commands pass.

## v2.90 — V290-VOCAB-CONFIRM-SHEET-001 imported (owner 2026-12-17); all 268 entries final

- **Confirmation sheet:** all 38 ACCEPT. The notes confirm each change as proposed. The effective entries now carry:
  - the search-only spellings;
  - イルカ, なじむ, はがれる, BGM, ATM and 並べ替える (source-pair exception recorded for that exact record);
  - 会社員 at N5;
  - など and ずつ as EXP;
  - the three waived glosses.
- **Result:** 268 accepted, 0 blocked, nothing pending.
- **Owner recommendation for a future schema update:** dedicated particle (PART) and suffix (SUF) POS tags with bilingual labels. EXP is an interim mapping, not the true POS.
- **Next:** promotion of V006145–V006412, which needs owner authorization. Verb-limit rows for the 24 verbs follow it.

## v2.90 — F29-002/003 generators: GP000043, GP000051, GP000055, GP000066 (accepted sheets 2026-12-17)

- **Bundles:** `scripts/v290-sheets.js browser` writes two files.
  - `web/data/v290-noun-patterns-browser.js` holds the accepted V290 frames, the PERIOD and CAUSE noun-class rows, and their accepted renderings.
  - Hearsay (GP000051) takes the accepted v2.80 INFO_SOURCE rows. A noun that takes F053-1 gets F051-1/F051-2; one that takes F053-2 gets F051-3/F051-4. Each sentence is the accepted frame filled with the noun's accepted v2.80 phrase.
  - `web/data/v290-help-browser.js` holds the accepted HT000078 revision. It goes live with the generators it describes.
- **Grammar Engine:** `V290_IDS`, `V290_VARIANTS` and `V290_HELP` reuse the v2.80 frame mechanism (`applyV280` with the v2.90 tables). A noun without an accepted row is refused, as is a frame the noun does not take. The four patterns are marked `generation:'generative'` in `grammar-patterns.js`; their clause forms stay detection-only.
- **Where they appear:** Practice (manual and N3 session items), Rule Explanations (HT000078, 110, 114, 125) and the N3 Planned Session option. Default sessions and applyAll are unchanged; the existing fingerprints pass as they are.
- **Coverage:** 167 noun drills (GP000043 48, GP000051 50, GP000055 33, GP000066 36).
- **Tests:** `tests/v290-generators.test.js` is new. These tests had pinned the detection-only state and now follow `V290_IDS`, as they already did for `V280_IDS`: v210-grammar-engine, v210-grammar-review (the frozen v2.10 GP000043 draft keeps its old sentence), v210-practice-sessions, v230-grammar-engine, v230-grammar-detection, v230-practice-sessions, v250-grammar-engine, v280-generators and v290-sheets.
- **Suite:** 435 commands pass.

## v2.90 — F29-006 vocabulary source options note

- `docs/studies/v290-vocabulary-source-options.md`: report only, AI-drafted; nothing is selected or captured.
- **spec1 ∪ gai1 is used up:** v2.70–v2.90 judged all 4,793 candidates and selected 668 (13.9%, against the v2.60 forecast of 14.1%).
- **Remaining Source006 rows:** 1,621 spec2 rows, estimated 7.6% yield (about 124 words), and 3,241 news1-only rows, estimated 5.8% (about 189 words).
- **Other options:**
  - a fresh JMdict capture: same licence, but unlikely to raise the yield;
  - an N3 list: no licence evidence in the repository;
  - a corpus frequency list: nothing in the repository.
- For each option the note records what the owner would need to provide.

## v2.90 — 268 words promoted into Master (2026-12-17)

- **Authorization:** asked "Do you authorize promoting the 268 accepted v2.90 words into the Master Vocabulary as V006145–V006412?", the owner answered "Yes" (2026-12-17). Recorded in the header of `scripts/v290-promote.js`.
- **Package:** `web/data/v290-promotion.js` uses the shared `promotion-pipeline.js` and checks duplicates against V000001–V006144.
  - 268/268 ready, 0 blockers.
  - Levels: N3 245, N4 16, N5 7 (会社員 at N5, as confirmed).
  - POS: 181 N, 24 verbs (12 V1, 10 V2, 2 V3), 19 ADV, 13 Expression, 8 EXP, 7 CONJ, 7 A-na, 5 A-i, 2 Prenoun, 2 PRON.
- **Promotion:**
  - **Rehearsal:** rehearsed on a copy first. The real run of `scripts/v290-promote.js --authorized` matches it byte for byte.
  - **Files:** it wrote `web/data/n3-batch014-v290.js` and `n3-batch014-v290-examples.js` and wired them into `master-vocabulary.js` and `web/index.html`.
  - **Corpus:** Master is 6,412 words (`JE-MASTER-VOCABULARY-N3-6412`). developmentExpansion is v2.90.0 (V006145–V006412, 268); previousExpansion is v2.80.0.
- **Source-pair exception (並べ替える, V006395):** kept on its confirmation row, as for the v2.40/v2.50 waivers.
  - The row is `waive SOURCE_PAIR_MISSING`, `waiveExact`, and the test checks it is the only one.
  - The record keeps its provenance: `sourceRef Source006:2394230` and `reviewRef V290-REVIEW-SHEET-007#11`.
  - Master has no field for check exceptions, and none was added.
- **New test:** `tests/v290-promotion.test.js` checks:
  - that the batch equals the package and is reproducible;
  - that the 54 owner corrections and 38 confirmed changes are in Master;
  - that the 24 verbs and 12 adjectives conjugate (うまくいく, ついていく, 持ってくる and ついてくる keep 行く／来る forms);
  - that progress, goals, plans and sessions work over 6,412 words, with earlier mastery unchanged.
  - It also pins the default Planned Sessions fingerprint over 6,412 words (`d5de8849…`); no N3 pattern appears by default.
- **Tests bound or re-counted:**
  - `tests/helpers/current-corpus.js` gains `promotedV290` (6,412).
  - `master-vocabulary` and `v190-n3-level-app` (+245 N3) follow the new counts.
  - `v270-promotion` and `v280-promotion` are bound to their own corpora; the v2.80 pin stays on V000001–V006144.
  - `v250-conjugation` adds 持ってくる, ついていく and ついてくる to the closed compound 来る／行く list.
- **Verbs:** the limited patterns refuse the 24 new verbs until their verb-limit rows are accepted; the base patterns take them like any unclassified verb. The verb-limit sheet follows.
- **Suite:** 436 commands pass.

## v2.90 — verb-limit sheet for the 24 promoted verbs (2026-12-17)

- **Modules:** `web/data/v290-verb-limits.js` and `scripts/v290-verb-limits.js` (status | sheet | import). They are ported from v2.70 with the same columns, groups, flags and snapshot. The store is `v290-owner-verb-limit-decisions.json`, created on import.
- **Issued V290-VERB-LIMITS-SHEET-001 (24 rows, proposed by Claude).** Groups: VOLITIONAL 14, NONVOL 8, HARMFUL 1, HONORIFIC 1.
  - **NONVOL:** うまくいく, 手に入る, なじむ, 年をとる, はがれる, 付く, 気がつく and 目が覚める. Each excludes ために, ようにする and trial, as the group defaults do.
  - **HARMFUL:** 閉じ込める (ないようにする and the passive allowed).
  - **HONORIFIC:** ご覧になる, all eight flags excluded, as for なさる.
  - **Resultative ～ている:** 持ってくる, 手に入れる, ついていく, 身につける, ついてくる and 顔を出す exclude 最中に and ているうちに, because their ～ている forms are resultative.
  - **思いやる and ついてくる:** VOLITIONAL with most flags excluded; each reason explains why.
- **ご覧になる base drills:** today the base patterns produce ご覧になりたいです, ご覧にならなければなりません and others.
  - The row proposes keeping ～てください and ～ています and excluding the other eight, as V260-KEIGO-SHEET-001 does for いらっしゃる (`KEIGO_DRILL_PROPOSAL`).
  - It becomes an engine exclusion only after the row is accepted.
- **Gating:**
  - `scripts/v230-verb-limits.js browser` merges the rows only once all are accepted (`v290Confirmed`). Until then `v230-verb-limits-browser.js` is byte-identical.
  - `v270-base-patterns.js` `classes()` reads the v2.90 groups only once the sheet is accepted.
  - The limited patterns refuse the 24 verbs until then.
- **Test:** `tests/v290-verb-limits.test.js` checks:
  - the rows against Master, the issued sheet's snapshots and the gating;
  - a synthetic all-ACCEPT import, built in memory only;
  - the import guards, and that an ACCEPT with a note holds the row.
- **Suite:** 437 commands pass.

## v2.90 — V290-VERB-LIMITS-SHEET-001 imported (owner 2026-12-17); rows merged

- **Sheet:** all 24 ACCEPT, every row with a note. Every group was kept as drafted. `NOTE_DISPOSITIONS` in `web/data/v290-verb-limits.js` records each note.
- **Notes that confirm the row** (context and example advice only): 考え直す, 持ってくる, 年をとる, 閉じ込める, 立ち上げる, 貼り付ける, 追いかける, 身につける, 顔を出す and 並べ替える.
- **Conditional ALLOWs → `CONTEXT`.** The notes say "ALLOW … if context cannot be guaranteed, retain EXCLUDE for automatic drills". As in V210/V230/V240 `OWNER_CONTEXT`, CONTEXT means owner-reviewed examples only; the engine generates only ALLOW. The flags:
  - うまくいく, 手に入る, はがれる, 付く: ようにする;
  - 手に入れる: passive;
  - なじむ: ために, ようにする;
  - ついていく: 最中に, ているうちに;
  - 気がつく, ついてくる, 目が覚める: ようにする, ないようにする;
  - 思いやる: ために, trial;
  - 様子を見る: 最中に.
- **Unconditional corrections:** 様子を見る trial → ALLOW (もう少し様子を見てみる); かむ passive → EXCLUDE.
- **かむ (V006305) is 鼻をかむ, not 噛む (V000731).** The owner caught my wrong reason, which described chewing and biting.
  - The reason is replaced.
  - Every drill needs explicit 鼻を, which the generators cannot supply. So its ALLOW flags (and 使役Vてください) are CONTEXT, and its base drills GP000001–006 are excluded (`BASE_EXCLUDE` → `v270-base-patterns.js effective()` → engine `BASE_CLASS_EXCLUDE`). It has no automatic drill now. 噛む is untouched.
- **ご覧になる:** the proposed keigo base-drill limits are accepted and added to the engine's `KEIGO_DRILL_EXCLUDE`, as for いらっしゃる. Only ご覧になってください and ご覧になっています remain. Recorded guidance for a later usage note: teach ご覧ください alongside ご覧になってください.
- **Merged:**
  - `scripts/v230-verb-limits.js browser` sets `v290Confirmed`; the cache key is `v230-verb-limits-browser.js?v=2900`.
  - The v2.50 generators gain +19 たびに, +5 最中に and +7 ているうちに.
  - The base table gains the accepted NONVOL rules for 8 verbs and the HARMFUL rule for 閉じ込める, plus かむ. That makes 352 verbs and 1,675 pairs.
  - The 342 earlier verbs keep the pin `87b66f0c…`; the 352-verb table is pinned at `b05a80c6…`.
  - The default-session pin over 6,412 words (`d5de8849…`) is unchanged.
- **Tests:**
  - `v290-verb-limits` checks the accepted state.
  - `v270-base-patterns`, `v260-keigo`, `v250-grammar-engine` and `v270-verb-limits` follow the v2.90 rows.
- **Suite:** 437 commands pass.
- **State:** no owner sheet is open. Next: R29-002 documentation, then R29-003 version 2.90.0 (needs approval).

## v2.90 — R29-003 version identity 2.90.0 (2026-12-17)

- **Owner approval:** asked "Do you approve changing the app's version to 2.90.0 on the feature branch?"; the owner answered "Yes".
- **Changed:** `package.json` reads 2.90.0, and the three browser labels in `web/index.html` (title, header, footer) read v2.90.0.
- **Test:** `tests/v290-version-identity.test.js` replaces `tests/v280-version-identity.test.js`, which is listed in `retired-tests.md`.
- **Suite:** 437 commands pass.

## v2.90 — R29-004 release acceptance (2026-12-17)

- **Owner approval:** "Yes" to writing the release acceptance and notes and opening the release PR (no merge).
- **Release candidate:** `df15ade` (version 2.90.0).
- **`npm test` (serial):** 437 commands, all pass, 5 min 11 s locally. **`npm run test:ci`:** 437/437.
- **Local verifier:** `CHROME_BIN=<Playwright chromium headless shell 1234> node scripts/v170-verify-local.js` passes all 15 stages ("PASS: local verification at df15ade4dcca9ea18864017c0c57b94bfc52ace5").
- **Release PR:** #116 (`feature/v2.90-noun-forms` → `main`).
- **GitHub CI:** run 50010150232 did not start. GitHub annotated it "The job was not started because recent account payments have failed or your spending limit needs to be increased". This is an account billing issue, not a test result. Re-run once it is resolved.
- **Open:** AC-F29-007-02 (CI on `npm run test:ci`) needs the `workflow` scope; AC-F29-007-03 (CI suite under 6 minutes) cannot be measured until CI runs.
- **Release notes:** `docs/releases/v2.90.0.md` complete, apart from the release status line and the CI result.
- **Next:** merges (requirements PR #115 and release PR #116), tag `v2.90.0` and the GitHub Release each need explicit owner approval.

## v2.90 — repository made public; CI passes (2026-12-17)

- **Cause of the refused CI runs:** the private repository on GitHub Free had used its 2,000 Actions minutes for December (311 runs). With a $0 spending limit, GitHub refuses jobs, and its message mentions failed payments. Nothing was charged.
- **Owner decision:** make the repository public (option 3).
- **Pre-publication scan of the full history:**
  - No tokens, keys or credential files were found.
  - The owner accepted that the personal email in about 600 commits and the Source004 JLPT Sensei list (no reuse terms recorded) are visible in history.
- **Added:** `NOTICE.md` with the EDRDG JMdict attribution (CC BY-SA 4.0) and Source004's provenance, at `5efd39e`.
- **Visibility:** changed to public with `gh repo edit --visibility public` after the owner's "Yes".
- **CI:** run 50013109155 on `5efd39e` passes. The serial suite step took 3 min 20 s, so AC-F29-007-03 is met. AC-F29-007-02 (CI on `npm run test:ci`) is still open, since it needs the `workflow` scope.

## v2.90.0 released (2026-12-17)

- **Owner approvals (all 2026-12-17):**
  - "Yes" to merging requirements PR #115 and then release PR #116;
  - "Yes" to the annotated tag `v2.90.0` on `d8940f9` and the GitHub Release.
- **Merges:**
  - #115 was marked ready and merged as `12391f5`. Its CI was re-run first; the earlier run had been refused for billing.
  - #116 was merged as `d8940f9`, after PR CI 50013930564 passed on `273c5b7`. `main` equals the tested release branch.
- **Main CI:** run 50015201096 on `d8940f9` passes.
- **Tag and Release:**
  - Annotated tag `v2.90.0` (tag object `718eaf5`) on `d8940f9`.
  - GitHub Release "Japanese Engine v2.90.0 — N3 noun-form drills, hearsay and the last spec1 ∪ gai1 words", from `docs/releases/v2.90.0.md` with the released status line.
- **This record:** README, roadmap, `PROJECT_MEMORY.md` and the release notes' status line describe v2.90.0 as released. It goes in a documentation-only PR, whose merge needs the owner's approval.
- **Carries over:** AC-F29-007-02, CI on `npm run test:ci` (needs a token with the `workflow` scope).

## v3.00 — requirements draft (2026-12-18)

- **Owner:** "Draft the v3.00 requirements".
- **Draft:** `docs/requirements/v3.00-requirements.md` on branch `feature/v3.00-requirements`, baseline main @ `6954a7a`.
- **Theme:** every grammar pattern can be drilled.
  - Owner-ratified context items (about 100, 20–30 per pattern) for the last four detection-only N3 patterns: GP000050 ようだ, 056 はずだ, 057 らしい and 065 わけではない. The clause is built by the conjugation, adjective or noun-copula engine.
  - About 120 words from the 1,621 spec2 rows of Source006.
  - Usage notes from the v2.90 owner notes (59 by the F28-006 screen, plus 21 recorded points and the ご覧ください guidance).
  - Help contrasts for the four topics.
  - The CI switch to `npm run test:ci`, carried over.
- **Measurement behind OD-2:** detection over all 6,412 Core Examples finds GP000050 6 (some similes), 056 1, 057 0 and 065 1. That is too few to drill from tagged existing sentences.
- **Owner decisions:** OD-1 to OD-7, with Claude's recommendations. The draft needs owner approval.
- **Approved 2026-12-18:** the owner answered "Yes": every recommendation, OD-1 to OD-7.

## v3.00 — R30-002 documentation alignment; verifier accepts feature/v3.00-* (2026-12-18)

- **Work branch:** `feature/v3.00-clause-patterns`, from the approved requirements branch (`0eb4021`).
- **Documentation:** README, roadmap and `PROJECT_MEMORY.md` describe v2.90.0 as released and v3.00 as in development. Draft release notes are in `docs/releases/v3.00.0.md`.
- **F30-007:** `scripts/v170-verify-local.js` accepts `feature/v3.00-*` (AC-F30-007-01). GitHub CI already runs on every PR into `main`, so the workflow needs no change. The `test:ci` switch still needs the `workflow` scope.
- **Check:** `npm run test:ci` passes, 437/437 in 98 s.

## v3.00 — context items, Help contrast and usage notes; six owner sheets issued (2026-12-18)

- **F30-001, context items** (`web/data/v300-context-items.js`): 100 items, 25 per pattern, for GP000050 ようだ, 056 はずだ, 057 らしい and 065 わけではない.
  - **What an item holds:** a context sentence (in Japanese, Traditional Chinese and English), the words before the clause, a Master word and a plain form. The forms are non-past, past, negative, past negative and ている.
  - **How the clause is built:** it comes from the engine that owns the form: the Conjugation Engine (CF001/005/003/007, or CF009 + いる), the Adjective Engine, or the Noun-copula Engine for past and negative nouns. No form is hand-written.
  - **Attachment:** a noun takes の before ようだ and はずだ, nothing before らしい, and という before わけではない (the usual form per HT000124). A na-adjective takes な, except before らしい, where it uses the stem. ようだ items also accept みたいです.
  - **Coverage:** all five forms and all six parts of speech (V1, V2, V3, A-i, A-na, N) are used.
  - **Drafting rules applied:** durations in digits; no そうです inside a らしい context; 祖父／祖母 kept side-neutral in the Chinese.
  - **Words avoided:** 詰まらない (Master's spelling is the rarely-written kanji) and 辞める (not in Master).
- **F30-006, Help** (`web/data/v300-help.js`):
  - None of HT000109/115/116/124 says the pattern is "not generated".
  - Three topics already state their contrast: the simile use (天使のようです), the 男らしい suffix, and 行かない vs 行かないわけではない.
  - HT000115 gets one appended sentence per language contrasting はずだ with わけだ, worded as a tendency. わけだ is explained, not drilled.
- **F30-005, usage notes** (`web/data/v300-usage-notes.js`, `v300-usage-note-drafts.js`, `scripts/v300-usage-notes.js`):
  - **Pool:** 131 notes, by the F28-006 screen over the V290 review, vocabulary-confirmation, noun-class, frame, renderings and verb-limit stores, plus the 21 review notes matching the v2.90 GUIDANCE pattern.
  - **Drafted:** 35 notes, UN000721–UN000755, citing 46 pool notes. The other 85 have recorded reasons: gloss, spelling, part of speech, conjugation, drill, rendering or Help.
  - **Yield:** above the 15–25 estimate, because the GUIDANCE notes and the verb-limit sheet added teaching points. Examples: ご覧ください, かむ vs 噛む, 顔を出す.
  - **Coverage check:** no existing note covered any drafted word.
- **Sheets issued** (`scripts/v300-sheets.js issue`, `scripts/v300-usage-notes.js sheet`):
  - V300-CONTEXT-SHEET-001 to 004 (25 rows each, one per pattern);
  - V300-HELP-SHEET-001 (2 rows);
  - V300-USAGE-SHEET-001 (35 rows).

  The Help and usage drafts were regenerated once before issue, so that the sheets carry the final snapshots.
- **Test:** `tests/v300-sheets.test.js` (registered).
  - It rebuilds every clause independently from the engines, and pins the attachment rules, the pool counts and the sheet snapshots.
  - It also checks that nothing is live: the Grammar Engine, Help and `index.html` are untouched, and the four patterns stay detection-only.
- **Check:** `npm run test:ci` passes, 438/438.

## v3.00 — first six sheets imported (owner 2026-12-18)

- **Owner:** "The sheets are done." The filled CSVs were saved over the repo copies, not in Downloads.
  - Decisions: 137 rows, all ACCEPT, every row with a binding note.
  - Imported with `scripts/v300-sheets.js import` and `scripts/v300-usage-notes.js import`, dated 2026-12-18.
- **Context items** (`web/data/v300-context-items.js` CHANGED, DISPOSITIONS): 25 owner corrections, applied as given. Most strengthen the evidence in the context sentence (C050-14 from a distance, C056-16 a known job plan, C057-22 a 「本日休業」 sign).
  - C056-11 moves from fever to prices (値段はもう下がったはずです), to avoid a medical claim.
  - C065-17 becomes 朝に強い.
  - Both are rebuilt from the same Master word and form.
  - C065-20 keeps its answer. GP000065 drills will show the owner's pattern line (PROMPT_PATTERN, N＋という＋わけではない); the registry text is unchanged.
  - Notes on C050-01, C057-01/04/12/20 ask that a prompt name the target pattern, since other inference forms can fit. This is carried by the F30-002 generator.
  - All 100 items are effective.
- **AC-F30-002-02:** the context sheets carried each item's full renderings, and every rendering change is the owner's own wording. No Claude-completed rendering remains, so no V300-CONFIRM-SHEET is needed.
- **Help:** both HT000115 rows use the owner's wording verbatim ("typical uses, not a strict before-versus-after-confirmation rule").
- **Usage** (`web/data/v300-usage-note-revisions.js`):
  - 10 owner replacement texts applied verbatim: UN000730, 732, 735, 736, 741, 744, 745, 749 and 754 in both languages; UN000755 in Chinese only.
  - 22 notes confirm the draft.
  - 3 clarifications needed Claude-completed wording: UN000725 いつか (past use), UN000734 宅急便 (Yamato Transport's service) and UN000747 ご覧になる (the respected person's action). They are held by `v300-usage-confirm.js` and issued on V300-USAGE-CONFIRM-SHEET-001 (3 rows).
  - Result: 32 notes accepted.
- **Not live yet:** the generators, Help and usage notes are not wired into the page. That comes with F30-002/003.
- **Test:** `tests/v300-sheets.test.js` now pins the imported state.

## v3.00 — F30-002/003/006: clause-pattern generators wired (2026-12-18)

- **Bundles:** `scripts/v300-sheets.js browser` writes `web/data/v300-clause-patterns-browser.js` (the 100 accepted items, with endings, noun particles, Help topics and the owner's GP000065 pattern line) and `web/data/v300-help-browser.js` (the accepted HT000115 rows). `scripts/v300-usage-notes.js browser` writes `web/data/v300-usage-notes-browser.js` (32 notes; the 3 held notes are left out).
- **Grammar Engine** (`web/grammar-engine.js`, `V300_IDS`, `V300_VARIANTS`, `V300_HELP`, `applyV300`):
  - The variant is the item ID. A word with no accepted item is refused.
  - The clause is rebuilt from controlled output only: CF001/003/005/007, CF009 + いる for ている, Adjective Engine forms, or the noun with its particle (の for ようだ／はずだ, none for らしい, という for わけではない). The full sentence must equal the accepted one, or the drill is refused.
  - The result carries the context, the shape hint (前文～ようです), both translations, the pattern line for GP000065 and, for ようだ, the みたいです alternative.
  - The items are not part of `applyAll`, the default outputs.
- **Practice** (`web/practice-engine.js`): a context item's prompt shows the situation, the shape and the meaning, and names the target pattern, as the owner notes asked. みたいです and its reading are accepted for GP000050.
- **Wiring:** Rule Explanations (the pattern's Help topic HT000109/115/116/124), Planned Sessions (N3 option only), app.js (manual Practice choices and session exercises), help-topics.js (the HT000115 revision) and index.html (three bundles after their v2.90 counterparts; the existing cache keys are kept, as in v2.90).
- **Registry:** `generation` for GP000050/056/057/065 changes from detection-only to generative. No pattern is marked detection-only now.
  - Note for AC-F30-002-05: 14 early N5/N4 patterns (GP000007–010, 012, 013, 018–020, 027, 028, 032–034) never had a `generation` field or a generator. They are recognised in sentences only. `tests/v300-generators.test.js` lists them so the gap stays visible. All N3 patterns have a generator.
- **Tests:**
  - New `tests/v300-generators.test.js` (registered). Every item regenerates its accepted sentence and readings; it checks the refusals, prompts in both locales, the みたいです alternative, Rule Explanations, the live HT000115 text, N3-only allocation and session restore, and on the page: manual Practice for all four, recorded answers, session exercises, and 752 usage notes with the 3 held absent.
  - Updated for four more generative patterns: v210/v230/v250 practice-session and engine tests, v230 detection, v280/v290 generators. `tests/v300-sheets.test.js` now expects the patterns generative and the HT000115 text live, and checks that the page reads only the generated bundles.
- **Check:** `npm run test:ci` passes, 439/439.

## v3.00 — V300-USAGE-CONFIRM-SHEET-001 imported (owner 2026-12-18)

- **Owner:** "The sheet is done." All 3 rows ACCEPT, imported with `scripts/v300-usage-confirm.js import` (dated 2026-12-18), which also rewrote `web/data/v300-usage-notes-browser.js`.
  - UN000725 いつか (future and indefinite past uses) and UN000747 ご覧になる (the respected person's action; ご覧ください as the usual request): accepted as proposed. The owner's note on ご覧になる asks to keep the register safeguards for generated drills; the v2.90 KEIGO_DRILL_EXCLUDE row for ご覧になる is unchanged.
  - UN000734 宅急便: accepted with a correction to the Chinese, applied verbatim (it avoids the categorical 才適合: 「在正式用語中，「宅急便」宜用於特指大和運輸的服務」). The English is kept as confirmed.
- **New mechanism (first ACCEPT with a correction on a confirmation sheet):** `CONFIRMED_PROPOSAL` in `web/data/v300-usage-note-revisions.js` keeps the wording the owner confirmed on the sheet. `v300-usage-confirm.js` takes the snapshot from it, so the recorded ACCEPT still matches, while the live text is the owner's correction. Owner wording needs no further confirmation.
- **Result:** no note held. All 35 usage notes UN000721–UN000755 are live (755 on the page). F30-005 is done.
- **Tests:** `tests/v300-sheets.test.js` and `tests/v300-generators.test.js` updated. `npm run test:ci` passes, 439/439.

## v3.00 — F30-004: spec2 vocabulary judged, drafted and issued (2026-12-18)

- **Candidates** (`web/data/v300-selection.js`): the 1,621 unused Source006 rows that carry spec2 but neither spec1 nor gai1 (the v2.90 study's count), in Source006 order. Re-screened against Master V000001–V006412 (spelling, same JMdict entry, kana-written word), which removes 2 (憎い V000455, 幼子 V001778) and leaves 1,619. No earlier owner decision store names any pick as a headword.
- **Judgement:** Claude (Opus 5.5) judged all 1,619 in order with the v2.20 codes (OD-5 a, no cap).
  - **Selected:** 145 (9.0%), against the F29-006 estimate of about 124 (95% range 71–209). Levels: N3 143, N4 1 (自己紹介), N5 1 (何歳).
  - **Skipped:** H 1,401, X 29, C 24, D 9, P 4, J 4, N 2, M 1 (お葬式 = 葬式).
  - School-grammar terms were judged like other words: 主語, 母音 and 部首 are selected.
  - All 12 rows the v2.60 study coded as selectable are selected.
  - 7 picks marked "usually kana" take their kana headword (OD-3/OD-6): たけのこ, ゆする, とかす, しろくま, かといって, いっそのこと, そうしたら. Only 然うしたら is kept as a search-only spelling.
- **Drafts** (`web/data/v300-entry-drafts.js`, `v300-drafts.js`): 145 complete entries, AI-drafted with the owner's drafting rules (Taiwan terms; "usually" rather than absolute claims; durations and counts in digits; register marked; kinship words that do not assume a side; hearsay kept apart from appearance).
  - Shared v1.90 checks: 0 blocked. Six first drafts had kana inside a translation; they were reworded before issue.
  - Informational flags shown on the sheets: SAME_KANA_MASTER 7 (線香/専攻, 糖分/当分, 厳禁/現金, 街灯/該当, 澄ます/済ます, ホット/ほっと, とかす/溶かす); BASIC_LEVEL_GAP 2.
- **Review sheets** (`web/data/v300-review-sheets.js`, `scripts/v300-review-sheets.js`, the shared v2.20–v2.90 pipeline): V300-REVIEW-SHEET-001 to 004 (40/40/40/25 rows) issued. Owner notes, the confirmation sheets (V300-VOCAB-CONFIRM-SHEET-NNN) and effective entries use the same code as v2.90; their stores are empty.
- **Not yet:**
  - Promotion from V006413 (needs owner authorization).
  - Verb-limit rows for the 20 new verbs (after promotion, keyed by Master ID, as in v2.70–v2.90).
- **Test:** `tests/v300-selection.test.js` (registered). `npm run test:ci` passes, 440/440.

## v3.00 — V300-REVIEW-SHEET-001 to 004 imported (owner 2026-12-18)

- **Owner:** "The sheets are done." All 145 rows are ACCEPT, each with a binding note. Imported with `scripts/v300-review-sheets.js import` (dated 2026-12-18).
- **REVIEW** (`web/data/v300-owner-note-revisions.js`): 33 entries take the owner's replacement wording as given. Only the "; " or ". " that separates a value from the rest of the note is dropped. Notable changes:
  - 手荷物 and 追加料金: examples tied to a specific flight or weight limit, rather than a universal rule.
  - 錠剤 and 不健康: neutral examples with no dosing instruction or health claim.
  - 横幅: 120センチ is read ひゃくにじゅうセンチ.
  - 氷点下: 零下, not the ambiguous 零度以下.
  - 母方: 我外公, since 母方の祖父 names the side.
  - 昼飯: "traditionally masculine-sounding, but not restricted to men".
  - 裏道: no longer equated with 捷徑.
  - 後々: "far ahead" removed.
- **CONFIRM:** V300-VOCAB-CONFIRM-SHEET-001 issued (6 rows):
  - three check waivers for owner wording that quotes Japanese inside a translation (見慣れる, 澄ます, キャラ);
  - 龍巻 as search-only (the note says "recognition/search only");
  - 釣銭 and メモリカード proposed as search-only spellings (the notes say "if supported" and "if search support is desired").

  An in-memory simulation (no decision store written) confirmed that all six apply with 0 blocked. None of the three spellings is a Master spelling.
- **No change** where the notes confirm or clarify the draft:
  - the 7 same-kana pairs stay separate entries, as the owner notes say identical reading is not identity;
  - the kana headwords keep their kanji as the displayed alternate (たけのこ／筍, ゆする／揺する, とかす／梳かす, しろくま／白熊, かといって, いっそのこと);
  - そうしたら keeps 然うしたら search-only;
  - 何歳 stays N5 and 自己紹介 N4.
- **For later:**
  - **GUIDANCE (11 notes, for usage notes):** 逃す/逃がす, 吹き飛ぶ/吹き飛ばす, 焦がす/焦げる, 昼飯 versus 昼ご飯/昼食, 星占い versus 占星術, ホット and とかす versus their homophones, among others.
  - **色とりどり:** a drill safeguard after promotion. The owner asks that attributive drills not force な (色とりどりの花 is the common form).
  - **自体:** the owner notes that its suffix-like use after a noun should be documented.
- **Check:** `npm run test:ci` passes, 440/440.

## v3.00 — V300-VOCAB-CONFIRM-SHEET-001 imported (owner 2026-12-18)

- **Owner:** "The sheet is done." All 6 rows ACCEPT, imported with `scripts/v300-review-sheets.js confirm-import` (dated 2026-12-18).
  - **Spellings:** 龍巻, 釣銭 and メモリカード are search-only spellings; the display spellings are unchanged.
  - **Waivers:** the three waivers (見慣れる, 澄ます, キャラ) apply. The owner restricted each to "the exact record/field/text … not a general waiver", so those rows carry `waiveExact` as well as `waiveScope` (v2.50 precedent). `tests/v300-selection.test.js` checks that a waiver stops holding once its wording changes.
- **Result:** 145 effective entries, 0 blocked, none pending. They are ready for promotion from V006413, which needs owner authorization.
- **Check:** `npm run test:ci` passes, 440/440.

## v3.00 — F30-004 promotion: V006413–V006557 (owner authorization 2026-12-18)

- **Owner:** asked "Do you authorize adding the 145 accepted words to Master as V006413–V006557?", the owner answered "Yes".
- **Package:** `web/data/v300-promotion.js` (shared promotion pipeline; gates all pass, 145/145 ready).
- **Promotion:** `scripts/v300-promote.js` was rehearsed on a scratch copy, then run once with `--authorized`. It wrote `web/data/n3-batch015-v300.js` and `n3-batch015-v300-examples.js` and wired them into `master-vocabulary.js` and `index.html`.
- **Master:** 6,557 records (corpus `JE-MASTER-VOCABULARY-N3-6557`). The development expansion is v3.00.0 (V006413–V006557, 145); the previous expansion is v2.90.0. Existing IDs are untouched.
- **Tests:**
  - `tests/helpers/current-corpus.js` knows batch 015.
  - Pins bound to the v2.90 corpus are kept for V000001–V006412 and guarded by `promotedV300`: `master-vocabulary`, `v190-n3-level-app` (+143 N3), `v280-promotion` and `v290-promotion`.
  - New `tests/v300-promotion.test.js` (registered) checks:
    - the batch is reproducible from the package;
    - the owner corrections and confirmed spellings reach Master (龍巻, 釣銭, メモリカード; 然うしたら search-only);
    - 何歳 is N5 and 自己紹介 N4;
    - the 20 verbs conjugate;
    - earlier words' mastery is unchanged.
  - The default Planned Session fingerprint is re-pinned over 6,557 words. The v2.90 pin over 6,412 is kept, and no N3 pattern, including the v3.00 clause patterns, appears by default.
- **Check:** `npm run test:ci` passes, 441/441.
- **Next:**
  - verb-limit rows for the 20 new verbs, which stay out of generated patterns until their rows are accepted;
  - the 色とりどり attributive safeguard.

## v3.00 — F30-004 verb limits for the 20 new verbs; 色とりどり safeguard (2026-12-18)

- **Verb limits** (AC-F30-004-04): `web/data/v300-verb-limits.js` and `scripts/v300-verb-limits.js` follow v2.90.
  - 20 rows keyed by Master ID: 14 VOLITIONAL, 6 NONVOL.
  - Claude drafted the flags as conservative drill defaults, not prohibitions. 澄ます (needs 耳を) and とかす (needs 髪を; its kana matches 溶かす V004750) have every flag excluded.
  - V300-VERB-LIMITS-SHEET-001 issued, 20 rows.
  - Until every row is accepted:
    - the limited patterns (ために, ようにする, passive, てみる, たびに, 最中に, ているうちに …) refuse the 20 verbs;
    - `v230-verb-limits-browser.js` is unchanged;
    - the groups do not reach the base-pattern table.
  - The wiring is in `scripts/v230-verb-limits.js` (`v300Confirmed`) and in `v270-base-patterns.js`: classes, BASE_KEEP and BASE_EXCLUDE.
- **色とりどり** (owner note, V300-REVIEW-SHEET 2026-12-18: drills must not force な):
  - `adjective-applicability.js` NO_ATTRIBUTIVE now includes 色とりどり. AF009 is restricted, with the note "Before a noun, 色とりどりの is the usual form."
  - The Grammar Engine's `NO_NA_TOKI` refuses ～とき (GP000025) for it.
  - `planned-session.js` no longer allocates GP000025 to it.
  - なので and になる stay. The earlier の-preferring words (最高, 夢中 …) keep their v1.80 behaviour, so no earlier pin moves.
  - `tests/v180-grammar-patterns.test.js` allows only this refusal.
- **Tests:** new `tests/v300-verb-limits.test.js` (registered). The synthetic ACCEPTs are built in memory only.
- **Check:** `npm run test:ci` passes, 442/442. The v3.00 default-session pin is unchanged.

## v3.00 — import V300-VERB-LIMITS-SHEET-001 (owner 2026-12-18)

- **Owner:** "The sheet is done." All 20 rows are ACCEPT with notes. Every group is as drafted, and no note changes a flag unconditionally.
- **Dispositions** (`web/data/v300-verb-limits.js`, as in v2.90):
  - Notes that confirm the row: 見慣れる, 見分ける, 積み重ねる, 逃す, 聞き取る, 澄ます, 生き残る, 焦がす, とかす.
  - Conditional ALLOWs ("only with … context; otherwise retain EXCLUDE for automatic drills") become CONTEXT, which is never generated. This applies to 抱き合う, 走り回る, 読み返す, 吹き飛ぶ, 挟まる, 吐き出す, 詰め込む, 上回る, 助け合う, 送り返す and ゆする.
  - The generators supply no reciprocal participants, so 抱き合う's drafted たびに／最中に and 助け合う's drafted ようにする are CONTEXT, as their notes require.
  - Reason corrections use the owner's words: 抱き合う, 読み返す and 聞き取る. Reasons are not part of the row snapshot.
- **Merged:**
  - `v230-verb-limits-browser.js` gains `v300Confirmed`; the cache key is now `?v=3000`.
  - The engine's `BASE_CLASS_EXCLUDE` gains the NONVOL rule for 見慣れる, 逃す, 吹き飛ぶ, 挟まる, 上回る and 焦がす (GP000001/3/4/5/6).
- **Tests:**
  - `v270-base-patterns`: 358 verbs, 1,705 pairs. The 352-verb pin is kept and the new table is pinned.
  - `v250-grammar-engine`: たびに, 最中に and ているうちに each +4.
  - `v270-` and `v290-verb-limits` accept the new cache key.
  - `v300-verb-limits` has a live section.
- **Check:** `npm run test:ci` passes, 442/442. The default-session pins are unchanged.
- **Guidance kept for later curated drills:** 耳を澄ます, 髪をとかす, deliberate 焦がす (cooking), and the owner's sample sentences in the notes.

## v3.00 — R30-003 version identity 3.00.0 (owner approval 2026-12-18)

- **Owner:** asked "Do you approve changing the version to 3.00.0?", the owner answered "Yes".
- **Version:** `package.json` and the three page labels (title, header and footer) read 3.00.0.
- **Tests:** `tests/v290-version-identity.test.js` was renamed to `tests/v300-version-identity.test.js` and the old one is listed in `docs/development/retired-tests.md`.
- **Roadmap:** F30-004 is ticked done.
- **Check:** `npm run test:ci` passes.
- **Still needed, each with its own approval:** R30-004 release acceptance, the merges (PR #118 and the release PR), the tag and the GitHub Release.
- **Still open:** F30-006 Help contrasts (HT000109/116/124) and F30-007 CI on `test:ci`.

## v3.00 — F30-006 closed (check, 2026-12-18)

- **Status:** V300-HELP-SHEET-001 was accepted 2026-12-18 and the HT000115 contrast is live. The roadmap box had stayed open, so it is ticked now.
- **Re-check:** HT000109, HT000116 and HT000124 were checked against the 100 accepted drill items (AC-F30-006-01/02).
  - None says the pattern is not generated, or describes only detection.
  - The noun items read as inferences in their contexts: 留守のようです, 風邪らしい, 休みらしい, 病気というわけではない. They do not read as the 男らしい suffix, which HT000116 already sets apart.
  - The simile use (HT000109) and 行かない／行かないわけではない (HT000124) are already stated.
  - No new Help row is needed, and no Help ID changed (AC-F30-006-03).
- **Still open, an owner decision:** whether 澄ます (V006511) and とかす (V006540) lose base drills GP000001–006, as かむ did.

## v3.00 — 澄ます／とかす base drills excluded (owner decision 2026-12-18)

- **Owner:** asked whether 澄ます and とかす keep base drills they cannot give an object (耳を／髪を; とかす reads the same as 溶かす), the owner chose "Exclude both".
- **Change:**
  - `v300-verb-limits.js` BASE_EXCLUDE and the engine's `BASE_CLASS_EXCLUDE` now hold GP000001–006 for V006511 and V006540, as かむ V006305 in v2.90.
  - Morphology still forms both verbs.
- **Tests:**
  - `v270-base-patterns`: 360 verbs, 1,717 pairs. The earlier pins are kept and the table is re-pinned.
  - `v300-verb-limits` checks the exclusion.
- **Check:** `npm run test:ci` passes, 442/442. The default-session pins are unchanged.

## v3.00 — R30-004 release acceptance (2026-12-18)

- **Owner approval:** "Approve" to R30-004 release acceptance and opening the release PR (no merge).
- **Release candidate:** `3f888a7` (version 3.00.0).
- **`npm test` (serial):** 442 commands, all pass, 5 min 11 s locally. **`npm run test:ci`:** 442/442.
- **Local verifier:** `CHROME_BIN=<Playwright chromium headless shell 1234> node scripts/v170-verify-local.js` passes all 15 stages ("PASS: local verification at 3f888a74cbf659ea0ca7f14c948be8eb203c0b45").
- **Release notes:** `docs/releases/v3.00.0.md` is complete. Its overview states the limit: no pattern is detection-only and every N3 pattern has a generator, but 14 early N5/N4 patterns have none.
- **Open:** AC-F30-007 (CI on `npm run test:ci`) needs the `workflow` scope.
- **Next:** the merges (release PR and requirements PR #118), tag `v3.00.0` and the GitHub Release each need explicit owner approval.
- **CI (added after the PR opened):** release PR #119 opened. CI run 50257311645 passes on `1911a46`; the serial suite step took 4 min 51 s. AC-R30-004-03 is met.

## v3.00 — v3.00.0 released (2026-12-18)

- **Owner approvals, 2026-12-18:**
  - "Yes" to merging release PR #119;
  - "Approve" to the annotated tag and the GitHub Release.
- **Merge:** `319074c` (PR #119 → `main`; requirements PR #118 shows as merged, because its commits are included). CI run 50259589449 on `main` passes.
- **Tag:** annotated `v3.00.0` on `319074c`.
- **GitHub Release:** "Japanese Engine v3.00.0 — every N3 pattern drillable: clause-pattern drills and 145 spec2 words", from `docs/releases/v3.00.0.md` with the status set to Released.
- **Docs:** README, roadmap, PROJECT_MEMORY and the release notes now describe v3.00.0 as released. This branch (`docs/v3.00.0-release-record`) needs owner approval to merge.
- **Open:** CI on `npm run test:ci` (F30-007) needs the `workflow` scope. Fourteen early N5/N4 patterns have no generator.

## v3.10 — requirements draft (2026-12-21)

- **Owner:** "continue the implementation", after v3.00.0 was released and published on GitHub Pages.
- **Draft:** `docs/requirements/v3.10-requirements.md` on branch `feature/v3.10-requirements`, baseline main @ `5e4c16f`.
- **Theme:** every grammar pattern has a generator. The 14 early N5/N4 patterns without one are split by method:
  - engine-built under an owner rule table: GP000007, 008, 009, 018, 019, 028;
  - owner noun lists: GP000012, 020, 027;
  - context items as in v3.00: GP000010, 013, 032, 033, 034.
- **Other scope:**
  - about 190 words from the 3,241 news1-only rows of Source006, which uses it up;
  - usage notes from the 311 v3.00 owner notes;
  - Help contrasts;
  - the CI switch, carried over;
  - the Pages site updated at release, with owner approval.
- **Measurements behind the draft:**
  - Detection over all 6,557 Core Examples finds the 14 patterns 1–26 times each, five of them only once.
  - None of the 17 Help topics for these patterns says that a pattern is only recognised.
- **Default sessions:** these are N5/N4 patterns, so OD-3 decides whether they join the default rotation (the v2.20 OD-5 precedent).
- **Owner decisions:** OD-1 to OD-7 with Claude's recommendations. The draft needs owner approval.
- **Approved 2026-12-21:** the owner answered "Yes": every recommendation, OD-1 to OD-7.

## v3.10 — R31-002 documentation alignment; verifier accepts feature/v3.10-* (2026-12-21)

- **Branch:** work branch `feature/v3.10-generators`, from the approved requirements branch (PR #121).
- **Verifier:** `scripts/v170-verify-local.js` accepts `feature/v3.10-*` (AC-F31-008-01).
- **Docs:** README, roadmap and `PROJECT_MEMORY.md` describe v3.00.0 as released and v3.10 as in development. Draft release notes are in `docs/releases/v3.10.0.md`.

## v3.10 — delivery step 2: rule, noun, context and Help sheets issued (2026-12-21)

- **Modules (drafted by Claude, nothing live):**
  - `web/data/v310-rules.js` (F31-001): 40 rows. One level row says the six N5/N4 patterns use N5 and N4 words only. The other 39 rows are pattern × word group (VOLITIONAL, NONVOL, RELATIONAL, HARMFUL, HONORIFIC, i-adjective, な-adjective, noun) → ALLOW or EXCLUDE, with exceptions and a reason. Each row shows 5 real outputs from the engines.
  - Checking those samples found and fixed:
    - the doubled だ in な-adjective + と思う (静かだだと思います);
    - an exception (覚える) that was not in its group;
    - unnatural items, removed by exceptions: もう知りました, もう死にました, まだ知っていません, なかなか知らない, 知ると思います.
  - Once refused, N3 words would have produced bare drills that need an object (あまり務めません, もう見送りました). That is why the level row exists.
  - `web/data/v310-noun-lists.js` (F31-002): one frame per pattern, each noun checked against Master:
    - GP000012 すみません、～をください: 30 nouns;
    - GP000020 ～について話しましょう: 30 nouns;
    - GP000027 ～として働いています: 27 nouns. Few jobs are N5/N4, so N3 job names are added.
    - 薬 is left out, as a health item.
  - `web/data/v310-context-items.js` (F31-003): 20 items per pattern, built like v3.00's: head + words before + engine-built clause + link + words after.
    - Links: けれども, どうして～んですか, からといって, のか and もう少しで～ところでした. な-adjectives and nouns take the だ／な form.
    - からといって items end in とは限りません or わけではありません, so they make no absolute claim.
    - もう少しで items use the dictionary form, as HT000107 says.
  - `web/data/v310-help.js` (F31-007): all 17 topics were checked. Only three lack the contrast their drill relies on, so three sentences are appended:
    - HT000018: もう + negative, まだ + affirmative;
    - HT000084: あまり／そんなに／なかなか;
    - HT000095: なかなか vs あまり／そんなに.
- **Tooling:** `scripts/v310-sheets.js` (status | issue | import).
- **Sheets issued:** V310-RULE-SHEET-001 (40 rows), V310-NOUN-SHEET-001 (87), V310-CONTEXT-SHEET-001 to 005 (20 each) and V310-HELP-SHEET-001 (6).
- **Tests:** `tests/v310-sheets.test.js` rebuilds every output from the engines and covers the refusals. It also checks that the issued sheets carry live snapshots, and it simulates imports without touching the stores. `npm run test:ci`: 443/443.
- **Next:** the owner returns the sheets. Then the F31-006 usage sheet, and the F31-005 news1 selection.

## v3.10 — first sheets imported; V310-CONFIRM-SHEET-001 issued (2026-12-21)

- **Owner:** "The sheets are done." All 233 rows on the 8 sheets came back ACCEPT, each with a note. They are imported into `web/data/v310-owner-{rule,noun,context,help}-decisions.json`.
- **Dispositions (binding notes; owner wording applied verbatim):**
  - **Rules:** 4 corrections.
    - #10 and #15: できる is allowed only in its "ready" sense. Master V000593 gives only the ability sense, so it stays excepted and a curated pair is drafted, per the note's fallback.
    - #26: なかなか drops verbs that read as "rarely"; 見る is applied now.
    - #27: the owner's 13-verb exception list.
  - **Rules, wider notes:** the other notes say exclusions are generator policy, not grammar bans. The level row applies only to the six bare drills. Noun + だと思います stays core.
  - **Nouns:** 9 corrections, including ボランティアとして活動しています.
  - **Context items:** 25 revised (24 corrections plus a reason revision for C027). Each changed sentence is rebuilt from the engines and checked against the owner's sentence_ja and sentence_kana.
  - **Prompt targets:** the drill names its target (`PROMPT_TARGET`).
  - **Help:** 5 owner rewrites; row 1 accepted as drafted.
- **V310-CONFIRM-SHEET-001 (5 rows, `web/data/v310-confirm.js`):**
  - the curated できる pair: 晩ご飯はもうできました／まだできていません, from CF006 and CF009 + いません;
  - 16 further なかなか rarity verbs;
  - the GP000013 and GP000034 prompt lines.
- **Tests:** `tests/v310-sheets.test.js` checks the effective tables. `npm run test:ci`: 443/443.

## v3.10 — V310-CONFIRM-SHEET-001 imported (2026-12-21)

- **Owner:** "The sheet is done." All 5 rows ACCEPT:
  - #1: English corrected to "Dinner is ready now.";
  - #3: all 16 なかなか rarity verbs approved, for GP000019 only. Per the note, 買う is also left out of the bare pool, which cannot make an expected purchase clear;
  - #4: the owner's wording for the GP000013 instruction;
  - #2 and #5: accepted as drafted.
- **Code:**
  - `v310-rules.generatorRules()` merges the confirmed exceptions into GP000019:VOLITIONAL.
  - `v310-confirm.accepted()` gives the curated できる pair and the two prompt lines.
- **Fix:** `scripts/v310-sheets.js` chose the table by searching the whole sheet text, so the confirmation sheet, whose source column names V310-RULE-SHEET-001, was refused as a rule sheet. It now uses the first row's sheet_id (`tableFor`, tested). The refused attempt wrote nothing.
- **Tests:** `npm run test:ci`: 443/443. No V310 sheet is open.
- **Next:**
  - generator wiring (F31-001 to 003) and default sessions (F31-004);
  - the F31-006 usage sheet;
  - the F31-005 news1 selection.

## v3.10 — generators live: F31-001/002/003/004/007 (2026-12-21)

- **Data:** `node scripts/v310-sheets.js browser` writes two files from the accepted sheets:
  - `web/data/v310-generators-browser.js` holds:
    - for each rule-based pattern, the Master IDs the accepted rule table allows (computed from `generatorRules()`, so the browser needs no verb-class tables);
    - the curated できる pair;
    - the 87 noun items and the 100 context items;
    - the links, prompt lines and the GP000013 instruction.
  - `web/data/v310-help-browser.js` holds the HT000018, HT000084 and HT000095 contrasts.
- **Grammar Engine:** `applyV310`.
  - Every sentence is rebuilt from Conjugation or Adjective Engine output and must equal the accepted sentence, or the drill is refused.
  - Exports: `V310_IDS`, `V310_VARIANTS` and `V310_HELP`.
  - All 68 registry patterns now have a generator. The registry entries are unchanged, so the pinned GP000001–048 hash stays valid.
- **Reading fix:** a ～と思います reading kept the kanji (しずかだと思います). Fixed in the engine and in `v310-rules.js`. The rule-sheet snapshot does not include readings, so the accepted decisions are unaffected.
- **Practice and Rule Explanations:** both handle the v3.10 patterns, with frame and context hints and the owner's GP000013 instruction.
- **Help:** the three contrasts are live. `v310-help.js` now reads the text from before the revision (`preRevision`).
- **Planned Sessions (OD-3 a):** the 14 patterns join the default rotation.
  - The new default pin is `72295ab3…`.
  - The earlier pins (v2.20, v2.40, v2.50, v2.70, v2.80, v2.90, v3.00) are kept: with `{withoutV310:true}` they reproduce unchanged, which shows that nothing else in sessions changed.
  - Selection prefers unpractised patterns, so v3.10 patterns appear as earlier ones gain attempts. In fresh random sessions the lowest IDs come first, as with v2.20.
- **Page:** `index.html` loads both data files, with cache keys `?v=3100` on the changed scripts.
- **Tests:**
  - new `tests/v310-generators.test.js`: a full sweep of every allowed word and every item, plus refusals, prompts, Rule Explanations, Help, the pin, and the data file being current;
  - updated tests: practice-engine, v160, v180, v210/v220/v230 sessions, v250/v280/v290 counts (54 → 68), and the promotion pins (`withoutV310`).
  - `npm run test:ci`: 444/444.
- **Browser check (headless Chrome, real page):**
  - all 14 patterns load, and Practice offers 68 patterns;
  - the GP000013 instruction and the noun and context hints render;
  - the HT000095 contrast is live.
  - The check found that prompts did not name the answer form: GP000028 asks for ～と思います, and そんなに／なかなか ask for plain ～ない. The engine-built drills now name the form, as GP000017 does. The local verifier passed at `30c26f1`.

## v3.10 — F31-006 usage-note sheet issued (2026-12-21)

- **Pool:** the F28-006 screen run over the v3.00 owner notes, as v3.00 did over v2.90. Sources: the review, vocabulary-confirmation, context-item and verb-limit sheets. The Help and usage sheets are left out, because their notes are about text that was already published. 76 notes pass.
  - **36 notes are drafted, in 25 notes UN000756–UN000780** (`web/data/v310-usage-note-drafts.js`). They include the points the requirement names: 自体 used as a suffix, 逃す／逃がす, 焦がす／焦げる, and the verb-limit cautions (とかす needs 髪を, 澄ます needs 耳を, ゆする is not 強請る, 聞き取れる vs 聞き取られる, 見分けられる often potential). Also: 釣り銭／お釣り／小銭, the 昼飯 register, 朝に強い, and the 昨夜 readings.
  - **40 notes carry a recorded reason** (GLOSS, SPELLING, CONTEXT, DRILL, or HELP when HT000116 or HT000124 already explains the point).
- **Drafts:**
  - They quote the entries' accepted example sentences where those show the point.
  - Every partner word they list links to exactly one Master entry. A partner that is not in Master (吹き飛ばす, 玄米, 靴職人) is named in the text only.
  - No draft is for a word that already has a usage note.
- **Sheet:** V310-USAGE-SHEET-001 (25 rows) is issued (`scripts/v310-usage-notes.js`, same actions as v3.00). Until the owner ACCEPTs, the browser file `web/data/v310-usage-notes-browser.js` is empty; it is loaded after the v3.00 file.
- **Tests:** new `tests/v310-usage-notes.test.js`. The all-ACCEPT return is simulated in memory only; nothing is written to the decision store. `npm run test:ci`: 445/445.

## v3.10 — V310-USAGE-SHEET-001 returned; V310-USAGE-CONFIRM-SHEET-001 issued (2026-12-21)

- **Returned:** all 25 rows ACCEPT, each with a note. Dispositions are recorded in `web/data/v310-usage-note-revisions.js`.
  - 11 corrections give replacement text, applied verbatim. The test checks that each text appears word for word in the owner's note.
  - 13 notes confirm the draft.
  - 24 notes are live in `v310-usage-notes-browser.js`.
- **UN000780 (昨夜)** is a clarification: さくや is also used in formal speech, and ゆうべ should be recognized as an alternate reading without merging entries.
  - Claude completed the wording, so the note is held until the owner accepts it on V310-USAGE-CONFIRM-SHEET-001 (`scripts/v310-usage-confirm.js`, cloned from v3.00).
  - The same row proposes a search-only reading, ゆうべ, for V004465. It would change a v2.20 Master record, so it is not applied before the owner accepts it.
- **Import incident:** the first import attempt wrote the 25 owner decisions to the store, then stopped because the dispositions were missing. The store was checked against the sheet (every row, decision, note and date matches), kept, and the browser file was rendered afterwards.
- **Tests:** `tests/v300-generators.test.js` now counts the page's usage notes as 755 plus the live v3.10 notes. `npm run test:ci`: 445/445.

## v3.10 — V310-USAGE-CONFIRM-SHEET-001 returned; F31-006 closed (2026-12-21)

- **UN000780 (昨夜): ACCEPT.** The owner accepted the wording as proposed and approved ゆうべ as a search-only reading for V004465. Their conditions: keep 昨夜 and さくや, no merge, and no change to the display reading or drill answers. All 25 notes UN000756–UN000780 are live.
- **How the search reading is applied:** V004465 is a promoted v2.20 record, so the reading goes in a new overlay, `web/data/v310-search-readings.js` (global `JapaneseV310SearchReadings`), which the vocabulary search in `app.js` reads. The Master record and the pinned batch are unchanged.
- **Check:** in the real page (headless Chrome), searching ゆうべ returns 昨夜.
- **Tests:** 
> japanese-engine@3.00.0 test:ci
> node scripts/run-tests.js

[50/445] node tests/v170-reading-conflict-pending.test.js 1.9s
[100/445] node tests/n4-source-remainder-003.test.js 0.1s
[150/445] node tests/v180-adjective-conjugation.test.js 0.7s
[200/445] node tests/n5-batch021.test.js 0.1s
[250/445] node tests/n5-candidate-review-017.test.js 0.2s
[300/445] node tests/sentence-learning-evidence.test.js 0.3s
[350/445] node tests/v260-keigo.test.js 16.6s
[400/445] node tests/v160-rule-explanation-grammar-teiru.test.js 0.2s

445/445 registered commands passed with 8 jobs in 140s; slowest: 45.3s v170-ai-editorial-packet.test.js, 32.0s v170-ai-review-bundle.test.js, 21.5s v310-generators.test.js, 21.5s v170-practice-batches-interaction.test.js, 19.7s v170-ai-editorial-assessment-integration.test.js: 445/445. No V310 sheet is open.

## v3.10 — F31-005 candidates and selection (2026-12-22)

- **Candidates** (`web/data/v310-candidates.js`): 3,241 news1-only rows of Source006 (news1 without spec1, spec2, gai1 or news2), re-screened against Master V000001–V006557.
  - 6 rows are already Master words.
  - The rule pre-screen covers 83 rows: 13 NUMERAL, 25 COMPOUND, and 45 under the new NEWS rule (～者, ～案, ～化, ～省, ～庁, ～相).
  - 3,152 rows remain to judge.
- **Selection** (`web/data/v310-selection.js`): Claude judged all 3,152 rows in order with the v2.70–v3.00 codes and scanned the 83 screened rows. 人気者, 説明書 and 婚約者 were caught by the COMPOUND rule and are rescued.
  - 287 words are selected (8.9%): N3 285, plus two N4 gaps, 春休み and 自動販売機. 3 take a kana headword (かろうじて, まるごと, わりこみ). No search-only spellings.
  - C is applied strictly (64 rows, such as 坂道, 星空, 北口 and 国語辞典). The first pass picked 371; the strict C/H pass brought it to 287, inside the requirement's 123–288 range.
  - 通信販売 is coded X as a variant of the selected 通販.
- **Not done yet:** entry drafts and review sheets come next. Promotion from V006558 needs the owner's authorization.
- **Tests:** `tests/v310-vocabulary.test.js`.

## v3.10 — F31-005 drafts and V310-REVIEW-SHEET-001 to 008 issued (2026-12-22)

- **Selection correction:** 手取り is recoded H. The Source006 row is 手取り read てとり, a sumo term for a skilled wrestler, not てどり "take-home pay". The draft check caught this because the reading did not match the drafted てどり. 286 words are now selected (N3 284, N4 2).
- **Drafts:** `web/data/v310-entry-drafts.js` holds 286 complete entries by Claude: part of speech, both meanings, and an example with its reading and both translations. They follow the owner's v2.20–v3.00 drafting corrections.
  - 婚約者 is glossed "fiancé(e)", so it does not assume a gender.
  - Japanese inside four glosses (有給, 喫茶, 注意報, 通販) was removed, so no waiver is needed.
- **Checks:** the shared v1.90 checks (`web/data/v310-drafts.js`) block 0 entries. 10 flags are informational:
  - 6 words share a reading with a Master word;
  - 妖精 and 陽性 share a reading;
  - 春休み and 自動販売機 are basic-level gaps.
- **Sheets:** V310-REVIEW-SHEET-001 to 008 are issued (40 rows each; the last has 6), from `web/data/v310-review-sheets.js` and `scripts/v310-review-sheets.js`.
  - The effective-entry and confirmation modules are added when the sheets are returned.
  - Promotion from V006558 and verb-limit rows for the 14 new verbs (振り回す, 手渡す, 打ち切る, 振り込む, 薄れる, 膨らます, 休まる, 出遅れる, 書き込む, 報われる, 積み込む, 結びつく, 投げ出す, 飛び交う) need owner decisions after review.
- **Tests:** `tests/v310-vocabulary.test.js` covers drafts and sheets. `npm run test:ci`: 446/446.

## v3.10 — V310-REVIEW-SHEET-001 to 008 returned; V310-VOCAB-CONFIRM-SHEET-001 issued (2026-12-22)

- **Returned:** all 286 rows ACCEPT, each with a note: 83 corrections, 19 clarifications, 184 plain accepts.
- **Corrections:** the field corrections are parsed by their labels (meaning_en, meaning_zh_tw, example_ja, example_kana, example_en, example_zh_tw). Each value is applied as given; only the separator between a value and the owner's commentary is dropped, plus the final full stop of a meaning, as in v3.00.
  - A check confirms that every value appears word for word in the owner's note.
  - 81 corrections are in `web/data/v310-owner-note-revisions.js` REVIEW.
- **Confirmation sheet:** V310-VOCAB-CONFIRM-SHEET-001 (5 rows), via `v310-confirm-sheets.js`. Its rows:
  - 一覧 (the owner's wording quotes 一覧する, so it needs an exact-wording waiver, the v3.00 precedent);
  - わりこみ → headword 割り込み, with alternate spelling わりこみ and the new example (the owner's values; a headword change is a display change);
  - 手頃 and 手強い as search-only spellings;
  - wording Claude completed for 兄ちゃん (familiar, not polite to strangers).
- **Teaching points:** 5 notes are recorded as GUIDANCE for later usage notes: 今ひとつ, 背筋, 寒気, 鉢植え／盆栽, 兄ちゃん. The 入れ墨／タトゥー clarification is kept with them.
- **Effective entries:** `web/data/v310-effective-entries.js` gives 286 accepted, 81 revised by note, 0 blocked.
- **Tests:** `npm run test:ci`: 446/446.
- **Next:** after the confirmation sheet, promotion from V006558 (needs authorization) and verb-limit rows for the 14 new verbs.

## v3.10 — V310-VOCAB-CONFIRM-SHEET-001 returned (2026-12-22)

- **Returned:** all 5 rows ACCEPT as proposed.
  - The 一覧 exception holds only for the exact wording, so it is marked waiveExact.
  - 割り込み displays with alternate spelling わりこみ.
  - 手頃 and 手強い are search-only spellings.
  - 兄ちゃん takes the register wording.
- **Effective entries:** 286, 0 blocked, nothing awaiting confirmation.
- **Store collision, fixed:** the vocabulary confirm module was cloned from v3.00 with the store name `v310-owner-confirm-decisions.json`, which in v3.10 already holds V310-CONFIRM-SHEET-001 (the generator confirmations). The import appended the 5 vocabulary decisions to that file.
  - The file was restored from git, so it is unchanged.
  - The 5 decisions moved to their own store, `v310-owner-vocab-confirm-decisions.json`, with schema `V310-VOCAB-OWNER-CONFIRM-DECISIONS-1`.
  - The test checks that the two stores stay separate.
- **Tests:** `npm run test:ci`: 446/446.
- **Note:** this entry was first committed with its file names missing and test output pasted in, because the shell ran its backticks (an unquoted heredoc again). It was repaired in the next commit.

## v3.10 — promotion V006558–V006843 (2026-12-22)

- **Authorization:** asked "Do you authorize promoting the 286 accepted v3.10 words into Master as V006558 to V006843?", the owner answered "Yes".
- **Package:** `web/data/v310-promotion.js` (gates shared with v2.40–v3.00 through `promotion-pipeline.js`): 286 ready, 0 blocked; N3 284, N4 2 (春休み, 自動販売機, N4-gap-provisional).
- **Run:** `scripts/v310-promote.js` was rehearsed on a copy in the scratchpad, then run once with `--authorized`.
  - It wrote `web/data/n3-batch016-v310.js` and `web/data/n3-batch016-v310-examples.js`, and wired them into `master-vocabulary.js` and `index.html`.
  - Master is now 6,843 (`JE-MASTER-VOCABULARY-N3-6843`); `developmentExpansion` is v3.10.0 and `previousExpansion` is v3.00.0.
  - While cloning, the script's output file names first still pointed at the v3.00 batch. This was caught before any run.
- **Confirmed changes in Master:** 割り込み (also written わりこみ), search-only 手頃 and 手強い, the 一覧 and 兄ちゃん wording.
- **Tests:**
  - `tests/helpers/current-corpus.js` knows the v3.10 batch.
  - The v2.90 and v3.00 promotion tests are bound to their own ranges.
  - The master-vocabulary and N3-filter counts are updated.
  - `tests/v310-vocabulary.test.js` screens against Master up to V006557.
  - New `tests/v310-promotion.test.js`, registered after the vocabulary test.
  - `tests/v310-generators.test.js` keeps the default-session pin over 6,557 words and adds a pin over all 6,843 (`c731c412…`).
  - `tests/v180-grammar-patterns.test.js`: its historical ranking (the v1.80 examples only) never excluded the v2.80–v3.00 example files. The ranking did not change until the v3.10 batch was added. All later example files are now excluded.
  - `npm run test:ci`: 447/447.
- **Next:** verb-limit rows for the 14 new verbs (振り回す, 手渡す, 打ち切る, 振り込む, 薄れる, 膨らます, 休まる, 出遅れる, 書き込む, 報われる, 積み込む, 結びつく, 投げ出す, 飛び交う).

## v3.10 — V310-VERB-LIMITS-SHEET-001 issued (2026-12-22)

- **Rows:** `web/data/v310-verb-limits.js` (cloned from v3.00) holds 14 rows for the verbs promoted in v3.10: VOLITIONAL 8, NONVOL 6. Drafted by Claude with conservative flags: a pattern that needs context the generators cannot supply is EXCLUDE, following the v3.00 owner notes.
  - Every flag is excluded for 休まる, 報われる and 飛び交う, which need a subject such as 心, 努力 or うわさ.
  - The passive is allowed where it is the usual use: 振り回される, 打ち切られる, 振り込まれる, 投げ出される.
- **Runner:** `scripts/v310-verb-limits.js` (status, sheet, import). The sheet is `docs/reviews/owner-sheets/V310-VERB-LIMITS-SHEET-001.csv`.
- **Wiring:** `web/data/v270-base-patterns.js` (groups, BASE_KEEP, BASE_EXCLUDE) and `scripts/v230-verb-limits.js` (browser table, `v310Confirmed`) take the rows only once every row is accepted. The browser limits file is unchanged.
- **Until then:** the Grammar Engine refuses the 14 verbs for the limited patterns (verbs after V003750 without a row).
- **Tests:** new `tests/v310-verb-limits.test.js`, registered after the promotion test. Its synthetic decisions are built in memory, never written to a store. `npm run test:ci`: 448/448.

## v3.10 — V310-VERB-LIMITS-SHEET-001 returned (2026-12-22)

- **Returned:** all 14 ACCEPT with notes; every group as drafted (VOLITIONAL 8, NONVOL 6); no unconditional flag change.
- **Notes that confirm the row:** 振り回す, 薄れる, 休まる, 報われる, 結びつく, 投げ出す, 飛び交う. The curated contexts they mention are not generated.
- **CONTEXT:** each "ALLOW only with … context; otherwise retain EXCLUDE for automatic generation" is CONTEXT (`OWNER_CONTEXT`, as in v3.00), which the engine never generates:
  - 手渡す and 打ち切る: ないようにする;
  - 振り込む: the trial group;
  - 膨らます: ために, ようにする, passive, たびに, うちに;
  - 出遅れる: たびに;
  - 書き込む: たびに, うちに;
  - 積み込む: ないようにする, たびに, うちに.
- **Rationale:** clauses the owner called too broad are replaced with the owner's words (手渡す, 薄れる, 出遅れる, 結びつく, 書き込む). The rationale is not in the row snapshot and is not shown to learners.
- **Live:**
  - `web/data/v230-verb-limits-browser.js` was regenerated (`v310Confirmed`), with cache key `?v=3100`.
  - The 6 NONVOL verbs joined the engine's `BASE_CLASS_EXCLUDE` (GP000001, 003–006).
  - Newly generated: たびに for 振り込む; 最中に for 膨らます, 書き込む and 積み込む.
- **Tests:**
  - Counts updated in `tests/v250-grammar-engine.test.js` and `tests/v270-base-patterns.test.js`. The 360-verb base-table pin is kept for verbs before V006558, and a 366-verb pin is added.
  - Cache-key patterns updated in the v2.70–v3.00 verb-limit tests.
  - `tests/v310-verb-limits.test.js` gained a returned-sheet branch.
  - `npm run test:ci`: 448/448.

## v3.10 — version identity 3.10.0 (2026-12-22)

- **Owner:** asked "Do you approve changing the package version to 3.10.0?", the owner answered "Approve".
- **Changed:**
  - `package.json` is 3.10.0.
  - The three page labels in `web/index.html` (title, header, footer) read v3.10.0.
  - `tests/v300-version-identity.test.js` was renamed with history to `tests/v310-version-identity.test.js` and pins 3.10.0; the serial `test` chain names it.
  - The v3.00 test is listed in `docs/development/retired-tests.md`.
  - R31-003 is marked done in the requirements and roadmap; the release notes record the version.
- **Release notes:** `docs/releases/v3.10.0.md` was filled in the commit before this one and is still marked draft.
- **Next:** release acceptance (R31-004) and the release PR, which need approval, as do the merges, tag, GitHub Release and Pages update.

## v3.10 — R31-004 release acceptance (2026-12-22)

- **Owner approval:** "Yes" to R31-004 release acceptance and opening the release PR (no merge).
- **Release candidate:** `4544687` (version 3.10.0).
- **`npm test` (serial):** 448 commands, all pass, 7 min 28 s locally. **`npm run test:ci`:** 448/448.
- **Local verifier:** `CHROME_BIN=<Playwright chromium headless shell 1234> node scripts/v170-verify-local.js` passes all 15 stages ("PASS: local verification at 454468760c16266a75c0e7b5d1dcf1c99db3e00a").
- **Release notes:** `docs/releases/v3.10.0.md` is complete except the GitHub CI line, and is still marked draft.
- **Open:** AC-F31-008 (CI on `npm run test:ci`) needs the `workflow` scope.
- **Next:** the merges (the release PR, and requirements PR #121), tag `v3.10.0`, the GitHub Release and the Pages update each need explicit owner approval.
- **CI (added after the PR opened):** release PR #122 opened. CI run 50980219548 passes on `fbf1e29`; the serial suite step took 5 min 45 s. AC-R31-004 is met.

## v3.10 — v3.10.0 released (2026-12-22)

- **Owner approvals, 2026-12-22:**
  - "Yes" to merging release PR #122;
  - "Approve" to the annotated tag and the GitHub Release.
- **Merge:** `f558eb3` (PR #122 → `main`; requirements PR #121 shows as merged, because its commits are included). Before the merge, CI run 50981350236 passed on the PR head `72c6991`. CI run 50989023725 on `main` passes.
- **Tag:** annotated `v3.10.0` on `f558eb3`.
- **GitHub Release:** "Japanese Engine v3.10.0 — every grammar pattern drillable: 14 N5/N4 generators and 286 news1 words", from `docs/releases/v3.10.0.md` with the status set to Released.
- **Docs:** README, roadmap, PROJECT_MEMORY and the release notes now describe v3.10.0 as released. This branch (`docs/v3.10.0-release-record`) needs owner approval to merge.
- **Still open:**
  - the Pages update to v3.10.0 (owner approval);
  - CI on `npm run test:ci` (`workflow` scope).

## v3.10 — docs record merged; GitHub Pages updated to v3.10.0 (2026-12-22)

- **Owner approval:** "Yes" to merging docs PR #123 and updating the GitHub Pages site to v3.10.0.
- **Docs PR #123:** merged as `8253b3f` (CI run 50994951553 passed on its head).
- **Pages:** gh-pages is now `f85f2ec`, a snapshot of `git archive v3.10.0:web` plus `.nojekyll`, on top of the v3.00.0 snapshot.
  - The file list was checked against `v3.10.0:web`.
  - The Pages build finished, and https://chenmarvin.github.io/japanese-engine/ serves "Japanese Engine v3.10.0" and the batch 016 vocabulary file.
  - The first push (`aaa9068`) lacked the attribution line. It was replaced with `--force-with-lease` by `f85f2ec`, which has the same tree.
- **Still open:** CI on `npm run test:ci` (`workflow` scope).

## v3.20 — requirements approved; documentation alignment; verifier accepts feature/v3.20-* (2026-12-22)

- **Owner:** "Yes" to `docs/requirements/v3.20-requirements.md` with every recommendation, OD-1 to OD-6 (draft PR #125).
- **Work branch:** `feature/v3.20-context-drills`, created from the requirements branch.
- **R32-002:** README, roadmap and `PROJECT_MEMORY.md` describe v3.10.0 as released and v3.20 as in development.
- **F32-006:** `scripts/v170-verify-local.js` accepts `feature/v3.20-*` branches. CI on `npm run test:ci` still needs the `workflow` scope.
- **Next:** draft the F32-001 clause items, the F32-002 pair items and the F32-004 Help rows, issued together.

## v3.20 — F32-001/002/004 drafted; six owner sheets issued (2026-12-22)

- **F32-001:** `web/data/v320-context-items.js` has 60 clause items, 20 for each pattern:
  - GP000043: Vている, with 間に (12 items) or 間 (8 items);
  - GP000055: a plain form + おかげで, including one ironic item;
  - GP000066: a plain form + せいで.

  The clause comes from the v3.10 `clause()` engine path; the reading uses kana for the link (あいだ／あいだに). The items are on `V320-CONTEXT-SHEET-001` to `003`, one sheet per pattern.
- **F32-002:** `web/data/v320-pair-items.js` has one item for each of the 72 CONTEXT pairs (`OWNER_CONTEXT` in the v2.90, v3.00 and v3.10 verb limits: 27 + 30 + 15).
  - The verb form comes from the Conjugation Engine. Each flag maps to one pattern:
    - tameNi: GP000037; youNiSuru and youNiSuruNegative: GP000045; passive: GP000038 (て or past);
    - deliberate: GP000016 てみる or GP000029 ことにする, whichever the owner's example uses;
    - causativeRequest: GP000049; tabiNi: GP000067; saichuuNi: GP000068; uchiNi: GP000058.
  - Sentence sources:
    - 65 are the owner's verb-limit examples, verbatim. The test checks that each sentence occurs in the stored owner note.
    - 3 complete an owner phrase (the かむ たびに, 最中に and うちに fragments).
    - 4 are drafted by Claude: the causative requests, for which no note gives an example. Claude recommends REJECT for 思いやる.
  - Every cell stays CONTEXT; the test checks this.
  - The items are on `V320-PAIR-SHEET-001` and `002` (36 each).
- **F32-004:** All three topics already state the contrasts the drills rely on:
  - HT000078: 間 vs 間に;
  - HT000114: おかげで, its ironic use, and ～せいで;
  - HT000125: せいで vs おかげで.

  The two `V320-HELP-SHEET-001` rows replace HT000078's last two sentences (en and zh), which say the clause forms are not drilled.
- **Tooling:** `scripts/v320-sheets.js` (status | issue | import) and `tests/v320-sheets.test.js`, registered in the serial chain. Nothing is wired into the engine, Help or Practice before the sheets are accepted; the test checks this.
- **Tests:** `npm run test:ci`: 449/449 pass.
- **Next:** the owner returns the six sheets. Then the F32-003 usage sheet.

## v3.20 — V320 context, pair and Help sheets returned and imported (2026-12-22)

- **Owner:** all six sheets were returned. 133 ACCEPT and 1 REJECT, each with a note. Imported with `scripts/v320-sheets.js import`.
- **Clause items (60 ACCEPT):** 9 rows corrected in the owner's wording (`CHANGED_ROWS` in `v320-context-items.js`).
  - The corrections are to context lines and zh/en renderings.
  - V320C032 is rebuilt as このかばんが軽いおかげで… and equals the owner's sentence.
  - V320C040 carries the owner's "(sarcastic)" and "（反諷）" labels. `IRONIC` records it, so the drill labels ironic おかげで as an exception, not as interchangeable with せいで.
- **Pair items (71 ACCEPT, 1 REJECT):**
  - V320P014 (the 思いやる causative request) is rejected. That cell stays CONTEXT and is not drilled.
  - 12 rows were corrected. V320P037 (コピー機のローラーに挟まる) and V320P070 (規定の積載量を超えて) are rebuilt and equal the owner's sentences.
  - The "with clarification" notes confirm curated use only.
- **Help (2 ACCEPT):** row 2 takes the owner's zh text verbatim. Owner condition: publish only together with the accepted items and verified Practice/N3 integration.
- **Checks:** the test checks every corrected field verbatim against the stored note. No Claude-completed wording, so no confirmation sheet is needed.
- **Next:** the F32-003 usage sheet; then wiring into Practice, Rule Explanations and the N3 setting (with the Help revision).

## v3.20 — F32-003 usage notes drafted; V320-USAGE-SHEET-001 issued (2026-12-22)

- **Pool:** the F28-006 screen over the v3.10 owner notes found 97 notes. The screen covers these sheets: vocabulary review, vocabulary confirmation, context, verb-limit, noun, rule and generator confirmation. The Help, usage and usage-confirmation sheets are left out, as in v3.10.
- **Drafts:** 30 drafts (UN000781–UN000810, `web/data/v320-usage-note-drafts.js`) cover 32 pool notes. They include:
  - the five guidance notes (今ひとつ, 背筋, 寒気, 鉢植え／盆栽, 兄ちゃん);
  - 入れ墨／タトゥー;
  - the verb-limit collocations 心が休まる, 努力が報われる and うわさが飛び交う;
  - contrasts such as 鳴き声／泣き声, 健診／検診, 習う／練習する and チケット／切符.
- **Recorded reasons (65):**
  - RULE: 22;
  - CONTEXT: 30;
  - DRILL: 5;
  - IDENTITY (same-reading words kept apart): 3;
  - GLOSS: 3;
  - SPELLING: 2.
- **Files:** `web/data/v320-usage-notes.js`, `scripts/v320-usage-notes.js` and `tests/v320-usage-notes.test.js`, which checks for no gendered pronouns, no "most common" rankings and no notes on words that already have one.
- **Tests:** 450/450 pass.
- **Next:** the owner returns V320-USAGE-SHEET-001. Wiring into Practice, Rule Explanations and the N3 setting (clause and pair items and the Help revision) can proceed meanwhile.

## v3.20 — V320-USAGE-SHEET-001 returned; 30 usage notes live (2026-12-23)

- **Owner decisions:** all 30 ACCEPT, each with a note, imported with `scripts/v320-usage-notes.js import`.
- **Corrections:** 11 give replacement text, applied verbatim in `web/data/v320-usage-note-revisions.js`:
  - both texts for UN000785, 790, 793, 803, 804, 807, 809 and 810;
  - the Chinese for UN000781, 786 and 796.
- **Other notes:** the remaining 19 confirm or clarify the draft without asking for a change. No Claude-completed wording, so no confirmation sheet is needed.
- **App:** `web/data/v320-usage-notes-browser.js` is loaded after `v310-search-readings.js` in `web/index.html` (`?v=3200`). The app now has 810 usage notes. The count in `tests/v300-generators.test.js` includes the v3.20 file.
- **Tests:** 450/450 pass.
- **Next:** wiring the accepted clause and pair items into Practice, Rule Explanations and the N3 setting, with the HT000078 revision published together with them. Default sessions stay unchanged.

## v3.20 — Clause and pair items wired; V320-CONFIRM-SHEET-001 issued (2026-12-23)

- `scripts/v320-sheets.js browser` writes `web/data/v320-generators-browser.js` (accepted clause and pair items, Help topic per pattern, Master IDs per pattern, held items, accepted labels) and `web/data/v320-help-browser.js` (HT000078 revision).
- Grammar Engine (`applyV320`): an accepted item is drilled only through its own variant ID (`V320C001`–`060`, `V320P001`–`072`), checked before any other path. The clause is rebuilt by the Conjugation/Adjective Engine (`v300Clause`), the pair by the controlled CF plus its tail; the sentence and reading must equal the accepted item, or the item is refused. Exports `V320_IDS`, `V320_VARIANTS`, `V320_WORDS`, `V320_HELP`. Paths without a V320 variant are unchanged: a CONTEXT pair cell is still refused from the bare verb (for GP000045 only the `negative` variant is CONTEXT for the five ～ないようにする items).
- Practice (`app.js`): a pattern's items are offered for the words they belong to. Rule Explanations: an item exercise resolves to the pattern's Help topic (checked first, since GP000037/045 etc. also have earlier generators). Planned sessions: with N3 grammar on, a word's items join its pattern's variant rotation; `{withoutV320:true}` rebuilds the earlier N3 sessions; default sessions unchanged (v3.10 digest still passes).
- Help: the accepted HT000078 revision is live (listed before the v2.90 revision of the same topic). Cache keys of changed scripts bumped to `v=3200`.
- V320C040 (ironic おかげで): the owner note asks for an exception label; the label wording is Claude's, so it is on `V320-CONFIRM-SHEET-001` (`web/data/v320-confirm.js`) and the item is held (not drilled) until accepted. Practice shows an accepted label after the hint.
- Tests: new `tests/v320-generators.test.js` (every item rebuilt, refusals, CONTEXT cells, Rule Explanations, Help, N3/default sessions, page order); `v290-generators` (HT000078 now serves the v3.20 text), `v310-generators` (cache-key-agnostic order check) and `v320-sheets` (wiring guard removed) updated. `npm run test:ci` 451/451.

## v3.20 — V320-CONFIRM-SHEET-001 returned; V320C040 live with its label (2026-12-23)

- Owner: ACCEPT with correction. `proposed_label_en` kept; `proposed_label_zh_tw` replaced verbatim by the owner's text (`v320-confirm.js` `OWNER_ZH`, REVISED disposition), which avoids suggesting that the result itself is mocked. Owner context: せいで is natural for the same adverse outcome without sarcasm but is not the target of this labelled item.
- Imported (`v320-owner-confirm-decisions.json`); browser data regenerated: nothing held; 131 items drillable (60 clause, 71 pair). Practice shows the label after the hint.
- `tests/v320-generators.test.js` checks the label against the draft (English) and the returned sheet (zh, verbatim). `npm run test:ci` 451/451. No V320 sheet open.

## v3.20 — Version identity 3.20.0; release-notes draft (2026-12-23)

- Owner approval 2026-12-23 ("Yes"): `package.json` 3.20.0; page title, header and footer read v3.20.0; `tests/v320-version-identity.test.js` replaces `tests/v310-version-identity.test.js` (listed in `docs/development/retired-tests.md`). R32-003 done.
- Draft release notes `docs/releases/v3.20.0.md` (AC-R32-002-02): counts from the generated browser data and decision stores; verification limited to what has run.
- `npm run test:ci` 451/451. Next: R32-004 release acceptance (serial `npm test`, verifier, release PR CI), which needs owner approval.

## v3.20 — R32-004 release acceptance (2026-12-23)

- **Owner approval:** "Yes" to R32-004 release acceptance and opening the release PR (no merge).
- **Release candidate:** `19611e7` (version 3.20.0).
- **`npm test` (serial):** 451 commands, all pass, 6 min 47 s locally. **`npm run test:ci`:** 451/451.
- **Local verifier:** `CHROME_BIN=<Playwright chromium headless shell 1234> node scripts/v170-verify-local.js` passes all 15 stages ("PASS: local verification at 19611e7d6c159416869fbbdede104ac86ad94a84").
- **Release notes:** `docs/releases/v3.20.0.md` complete except the GitHub CI line; still marked draft.
- **Open:** CI on `npm run test:ci` needs the `workflow` scope.
- **Next:** the merges (the release PR, and requirements PR #125), tag `v3.20.0`, the GitHub Release and the Pages update each need explicit owner approval.
- **GitHub CI (2026-12-23):** release PR #126, run 51289702057 passes on `d75d6d8` (full regression, Node 22, 7 min 4 s).

## v3.20.0 released (2026-12-23)

- **Merge (owner approval 2026-12-23):** release PR #126 merged as `2f233be`; requirements PR #125 was marked merged with it. Main CI run 51292317170 passes.
- **Tag and Release (owner approval 2026-12-23):** annotated tag `v3.20.0` on `2f233be`; GitHub Release "Japanese Engine v3.20.0 — drills in context: 60 clause items, 71 CONTEXT pair items and 30 usage notes", body from `docs/releases/v3.20.0.md`.
- **Docs:** README, roadmap, `PROJECT_MEMORY.md` and the release notes now describe v3.20.0 as released.
- **Open:** GitHub Pages still serves v3.10.0 (update needs owner approval); CI on `npm run test:ci` needs the `workflow` scope.
- **Docs PR #127** merged 2026-12-23 (`e31306f`, owner approval).
- **GitHub Pages (owner approval 2026-12-23):** gh-pages `3e64079` is `web/` at tag `v3.20.0` (`.nojekyll` kept); the Pages build succeeded and the site title reads "Japanese Engine v3.20.0". v3.20 is closed apart from the CI switch (`workflow` scope).

## v3.30 — Requirements approved; documentation alignment (2026-12-24)

- **Owner approval 2026-12-24 ("Approve"):** `docs/requirements/v3.30-requirements.md`, every recommendation OD-1 to OD-6: items for all 160 older CONTEXT cells; usage notes from the v3.20 owner notes; Help check of six topics (sheet only if needed); access unchanged; no vocabulary; Pages at release with approval.
- **Docs:** README, roadmap and `PROJECT_MEMORY.md` describe v3.20.0 as released and v3.30 as in development (R33-002).
- **Verifier:** `scripts/v170-verify-local.js` accepts `feature/v3.30-*` (AC-F33-006-01).
- **Work branch:** `feature/v3.30-context-items`, from requirements PR #129.

## v3.30 — F33-001 pair items and F33-002 usage notes drafted; five sheets issued; F33-003 Help check (2026-12-24)

- **F33-001:** `web/data/v330-pair-items.js`, one item for each of the 160 CONTEXT cells in the v2.10 (102), v2.30 (8) and v2.40 (50) verb limits, in table order (V330P001–V330P160). Sentences are built with the v3.20 pair builder (`v320-pair-items.js` `build()`, Conjugation Engine forms). Sources:
  - OWNER 136: the owner's example in the verb-limit note, verbatim;
  - OWNER_FRAGMENT 8: the owner's phrase up to ために, completed by Claude;
  - CLAUDE 16: no usable owner sentence for that pattern. The reason names any owner example the draft was adapted from (for example 品質にこだわるようにしている, 別の回線につながらないように設定する), and the owner's sense instructions (nonviolent 倒す, benign 突っ込む, harmless 崩す, intentional 逃がす and 生む).
  - By pattern: ようにする 115, the passive 24, ために 14, てみる 5, ことにする 1, させてください 1. The 間に合わせる causative request is flagged as one the owner may reject.
  - Issued as `V330-PAIR-SHEET-001`–`004` (40 rows each) with `scripts/v330-sheets.js`.
- **F33-002:** `web/data/v330-usage-notes.js` (pipeline as v3.20) over the v3.20 context, pair and confirmation notes (Help and usage notes left out): 36 pool notes, 6 drafts (UN000811 狭い, 812 通う, 813 聞こえる, 814 見える, 815 以上, 816 なかなか) covering 7 notes, 29 with recorded reasons. Examples reuse the accepted v3.20 items. Issued as `V330-USAGE-SHEET-001` (`scripts/v330-usage-notes.js`).
- **F33-003:** the six topics already state what the items rely on; no sheet (`docs/reviews/v330-help-check.md`).
- **Tests:** `tests/v330-sheets.test.js` (independent rebuild of every item, owner text verbatim, kana readings, coverage of all 232 live CONTEXT cells with the v3.20 items, each cell still CONTEXT and refused from the bare verb, not wired) and `tests/v330-usage-notes.test.js`. `npm run test:ci` 453/453.

## v3.30 — V330 sheets returned; pair items and usage notes live (2026-12-24)

- **Pair sheets:** V330-PAIR-SHEET-001 to 004 returned, every row with a note: 159 ACCEPT, V330P110 REJECT (間に合わせる causative request; the cell stays CONTEXT with no item). 38 corrections applied as given (`CHANGED_ROWS`, values copied from the notes and checked verbatim). Seven of them rewrite the sentence (P022, P024, P099, P112, P138, P140, P145); each is rebuilt from the Conjugation Engine and must equal the owner's sentence_ja and sentence_kana (`OWNER_SENTENCE`). The rest correct context lines and translations. Notes on P025 and P143 accept them as neutral illustrations.
- **Usage sheet:** V330-USAGE-SHEET-001 returned, 6 ACCEPT. UN000812's English is the owner's text, verbatim ("I regularly went"); the other five confirm the draft. `v330-usage-notes-browser.js` loads after the v3.20 notes; 816 usage notes in all.
- **Wiring:**
  - `scripts/v330-sheets.js browser` writes `web/data/v330-generators-browser.js`.
  - The Grammar Engine merges the 159 V330Pnnn items into the v3.20 item path, so manual Practice, Rule Explanations and the N3 setting use them unchanged. `V320_VARIANTS`/`V320_WORDS`/`V320_HELP` list both releases' items, and `V330_ITEM_IDS` lists the v3.30 ones.
  - N3 sessions draw them; `{withoutV330:true}` rebuilds the v3.20 N3 sessions. Default sessions are unchanged (pins pass). CONTEXT cells are still refused from the bare verb. Cache keys bumped for the engine and sessions (`v=3300`).
- **Tests:** new `tests/v330-generators.test.js`; returned-sheet checks in `v330-sheets` and `v330-usage-notes`; the usage-note total in `v300-generators` and a cache-key check in `v320-generators` updated. `npm run test:ci` 454/454.

## v3.30 — Version identity 3.30.0; release-notes draft (2026-12-24)

- Owner approval 2026-12-24 ("Yes"): `package.json` 3.30.0; the page title, header and footer read v3.30.0; `tests/v330-version-identity.test.js` replaces `tests/v320-version-identity.test.js` (listed in `docs/development/retired-tests.md`). R33-003 done.
- Draft release notes `docs/releases/v3.30.0.md` (AC-R33-002-02): counts from the decision stores and the generated browser data; verification limited to what has run.
- `npm run test:ci` 454/454. Next: R33-004 release acceptance, which needs owner approval.

## v3.30 — R33-004 release acceptance (2026-12-24)

- **Owner approval:** "Yes" to R33-004 release acceptance and opening the release PR (no merge).
- **Release candidate:** `4189b3d` (version 3.30.0).
- **`npm test` (serial):** 454 commands, all pass, 8 min 3 s locally. **`npm run test:ci`:** 454/454.
- **Local verifier:** `CHROME_BIN=<Playwright chromium headless shell 1234> node scripts/v170-verify-local.js` passes all 15 stages ("PASS: local verification at 4189b3d2035ebeebcf7ed8ac9b55babd34b96ce9").
- **Release notes:** `docs/releases/v3.30.0.md` complete except the GitHub CI line; still marked draft.
- **Open:** CI on `npm run test:ci` needs the `workflow` scope.
- **Next:** the merges (the release PR, and requirements PR #129), tag `v3.30.0`, the GitHub Release and the Pages update each need explicit owner approval.
- **GitHub CI (2026-12-24):** release PR #130, run 51489012627 passes on `ebaedb09` (full regression, Node 22, 7 min 8 s).

## v3.30 — Merged, tagged and released (2026-12-24)

- **Merge (owner "Yes"):** release PR #130 merged as `8c18b9e`, only once CI run 51490224317 had passed on its head `87f6ee3`. Requirements PR #129 shows merged with it. Main CI run 51504854936 passes on `8c18b9e`.
- **Tag and Release (owner "Yes"):** annotated tag `v3.30.0` on `8c18b9e`; GitHub Release "Japanese Engine v3.30.0" published 2026-12-24 with `docs/releases/v3.30.0.md` (status Released, merge line added) as its body.
- **This docs branch:** marks the release notes Released, and updates the README, roadmap and `PROJECT_MEMORY.md`.
- **Open:**
  - the Pages update to v3.30.0 (owner approval);
  - CI on `npm run test:ci` (needs the `workflow` scope).

## v3.30 — Docs merged; Pages at v3.30.0 (2026-12-24)

- **Owner "Yes" (2026-12-24):** docs PR #131 merged as `c4aa03c`, after its CI run 51511437169 passed.
- **GitHub Pages:** `gh-pages` now holds `web/` as of tag `v3.30.0` (`.nojekyll` kept): commit `88ff8be`, build "built". The live site's title reads "Japanese Engine v3.30.0".
- **v3.30 is closed.** CI on `npm run test:ci` still needs the `workflow` scope (`! gh auth refresh -h github.com -s workflow`).

## CI on `npm run test:ci` (2026-12-24)

- **What:** `.github/workflows/ci.yml` now runs the registered suite through the parallel runner (`npm run test:ci`) instead of the serial `npm test`. `tests/v280-test-runner.test.js` now requires that step. This closes the tooling item carried since v2.80.
- **Why it waited:** pushing a workflow edit needs a token with the `workflow` scope. The owner ran `gh auth refresh -h github.com -s workflow` on 2026-12-24.
- **Unchanged:** the serial `npm test` stays in `package.json` for local release acceptance.
- **Merged 2026-12-24 (owner "Yes"):** PR #133 as `d18ba2f`. Main CI on `d18ba2f` passes. Its CI run 51531239156 used `npm run test:ci`: 454/454 with 4 jobs in 174 s, job 4 min 5 s. The roadmap's tooling items F29-007, F30-007, F31-008, F32-006 and F33-006 now record the switch as done.

## v3.40 — Requirements draft (2026-12-24)

- **Trigger:** the owner said "continue" after v3.30 closed.
- **Draft:** `docs/requirements/v3.40-requirements.md`. Theme: practising in context.
- **Measured on `main` @ 6675d00** (scratch scripts, not committed):
  - in one full pass of manual pattern practice (6,842 Next presses), the v3.20 and v3.30 items make up 0.3%–7.6% of drills, by pattern;
  - for GP000045, 101 of 141 accepted items appear and 40 never do (15 v3.20, 25 v3.30), 29 of them on words with two items, because of the fixed variant rotation;
  - every item of the other 11 patterns appears at least once;
  - progress attempts carry no context-item ID.
- **Proposed** OD-1 to OD-6:
  - a Context drills choice in manual Practice covering all 390 items;
  - every item reachable in pattern practice;
  - item-level progress;
  - usage notes from the v3.30 owner notes;
  - no vocabulary;
  - Pages at release.
- **Awaiting the owner's approval.**

## v3.40 — Requirements approved (2026-12-24)

- **Owner approval:** "Approve", 2026-12-24, with every recommendation (OD-1 to OD-6).
- **Branch:** `feature/v3.40-context-practice`, from `feature/v3.40-requirements` (draft PR #135).
- **Verifier:** accepts `feature/v3.40-*` branches (AC-F34-006-01).
- **Docs:** README, roadmap and `PROJECT_MEMORY.md` describe v3.40 as in development.

## Unit study (2026-12-25 to 2026-12-26, released as v3.40.0)

- **What:** a Units / 單元 tab on the branch `feature/unit-study`: units of 10 (N5, N4, N3; each word in one unit), reviews 1, 3, 7, 14, 30, 60, 120 and 240 days after learning, morning and evening sessions with an evening retest, an adaptive number of new words (starts at 15), "I know it" marking, and backup/restore.
- **Files:** `web/unit-study-engine.js` (pure scheduling), `web/unit-study-ui.js`, `web/unit-study.css`, `tests/unit-study-engine.test.js`, `scripts/build-test-page.js` (one self-contained HTML file for trying a branch).
- **Storage:** its own key, `japanese-engine-unit-study-v1`. The existing Practice, Learn and Progress data, scheduling and Master Vocabulary are unchanged.
- **Kanji beside kana:** `web/data/unit-kanji-forms.js`, JMdict spellings for words kept in kana; used only in Units, Master Vocabulary unchanged, owner review pending.
- **Extra practice:** today's difficult words (never changes score or dates), 5 extra new words after a finished day (needs an 85% score and a light next day), and a reminder when the evening starts within 3 hours of the morning.
- **Guide:** `web/usage-guide.js`, a How to use / 使用說明 tab in the three display languages; its figures come from the engine and the learner's settings.
- **Merge:** requested by the owner on 2026-12-26. Merged as `dfbc388` (PR #136); PR and main CI pass.
- **Version 3.40.0 (owner approval 2026-12-26, "Approve"):** `package.json`, the three page labels and `tests/v340-version-identity.test.js` (replaces the v3.30 test, listed in `docs/development/retired-tests.md`). The same approval covers the GitHub Pages update.
- **Released 2026-12-26:** version PR #137 merged as `0926d46` (main CI run 51895984918 passes), annotated tag `v3.40.0` on that commit, GitHub Release published. `gh-pages` `05db6f0` serves `web/` at v3.40.0.
- **Open:** owner review of the added kanji forms.

## v3.50 — Context practice renumbered from v3.40 (2026-12-26)

- **Why:** v3.40.0 was released with the unit study feature while the approved "practising in context" requirements still used that number.
- **Owner:** "Yes, renumber to v3.50 and update the docs", 2026-12-26. Scope and OD-1 to OD-6 are unchanged.
- **Requirements:** `docs/requirements/v3.40-requirements.md` is now `docs/requirements/v3.50-requirements.md`. F34-nnn, R34-nnn and V340-* sheets became F35-nnn, R35-nnn and V350-*. The two v3.40 requirements entries above keep the old names as history.
- **Branch:** `feature/v3.50-context-practice`, from `feature/v3.40-context-practice` with `main` @ `0926d46` merged in. The draft PR stays #135.
- **Verifier:** accepts `feature/v3.50-*` branches (AC-F35-006-01).
- **Docs:** README, roadmap, `PROJECT_MEMORY.md` and the v3.40.0 release notes record v3.40.0 as released.
- **State:** no v3.50 feature code yet.
- **Merged 2026-12-26 (owner "Yes"):** PR #135 as `a8ed8ff`; its CI run 51905333481 passes.

## v3.50 — F35-002: every accepted item reachable in pattern practice (2026-12-26)

- **Measured first:** one full pass (6,842 questions) for each of the 68 patterns in manual Practice, on `web/app.js` at `a8ed8ff`. 42 of the 390 accepted items were never shown: 40 on GP000045, as the requirements say, and 2 v3.00 items on GP000065, which the requirements had not counted.
- **Cause:** most words get one turn per pass, so a word with two items could not show both.
- **Change:** after a word's last turn, Next shows its items that the pass has not shown, then moves on (`practiceRotation`, `practiceMissedItems` and `practiceExtra` in `web/app.js`). A full pass is 40 questions longer for GP000045 and 2 longer for GP000065.
- **Unchanged:** every ordinary drill keeps its order and content, for words with and without items. All 68 patterns are byte-identical to the recorded pass. Planned Sessions do not use this code.
- **Tests:** `tests/v350-item-reach-1` and `-2` (all 390 items, plus the page's Next and Check buttons) and `tests/v350-ordinary-practice-1` to `-3` (the 52 patterns without items), with the recorded hashes in `tests/fixtures/v350-ordinary-practice-pass.json`.

## v3.50 — F35-001 and F35-003: Context drills and item progress (2026-12-26)

- **Owner:** "Yes" to building both on the v3.50 branch, 2026-12-26.
- **Context drills:** a fourth choice in manual Practice, for all 390 accepted items or one of 16 patterns. `web/context-drills.js` holds the practice sets, the round order, the counts and the interface text; `CONTEXT_ITEMS` in the Grammar Engine lists the items. Each drill still goes through its own variant ID.
- **Round:** each item once, in a fixed order, patterns spread evenly, never the same word twice in a row. A round opens at the first item not practised yet, because a 390-question round that always reopened at question 1 would rarely be finished. This is on the sheet for the owner.
- **Progress:** an attempt records `contextItemId` when the drill is one of the 390 items, also in Grammar practice and in N3 sessions. Older attempts have no ID, load unchanged and are not counted. Summary, analytics, weakness and mastery outputs are the same with and without the field (test).
- **Layout fix:** long pattern names made the pattern selector wider than a phone screen (1,484 px on a 390 px phone, also in v3.40.0's Grammar choice). `web/styles.css` now limits it to the page width.
- **Guide:** the How to use tab's Practice row mentions Context drills; the text is on the sheet.
- **Sheet:** `V350-UI-SHEET-001` issued (8 rows; `scripts/v350-ui-sheet.js`), with four screenshots in `docs/reviews/owner-sheets/V350-UI-SHEET-001/`.
- **Tests:** `tests/v350-context-drills.test.js`, and `tests/v350-context-drills-browser.test.js` in real Chrome at phone width in the three display languages. `tests/v330-generators.test.js` no longer pins the engine script's cache number.

## v3.50 — F35-004: usage notes drafted; V350-USAGE-SHEET-001 issued (2026-12-26)

- **Owner:** "Yes" to preparing the usage-note sheet, 2026-12-26.
- **Pool:** all 166 v3.30 owner notes (160 pair, 6 usage). The F28-006 keyword screen was not used, because AC-F35-004-01 asks for every note.
- **Drafts:** 9 notes from 16 owner notes: UN000817 ばれる (見つかる), 818 焼ける (焦げる), 819 温まる (the spelling 暖まる), 820 接する (触れる), 821 生む, 822 崩す, 823 傷, 824 映える, 825 解ける (ほどく). Each uses accepted v3.30 example sentences.
- **Not drafted, with reasons:** 107 standard confirmations, 18 translation corrections, 10 sentence or context points, 6 notes on text already live, 6 grammar points, 2 already covered by UN000685 こだわる, 1 rejected item.
- **Grammar points:** listed in `docs/reviews/v350-grammar-points.md` for a later Help check.
- **Sheet:** `V350-USAGE-SHEET-001` (9 rows). Nothing is learner-facing before the owner accepts it. `V350-UI-SHEET-001` is also open.
- **Tests:** `tests/v350-usage-notes.test.js`.

## v3.50 — Both V350 sheets returned and applied (2026-12-26)

- **`V350-UI-SHEET-001`:** 8 ACCEPT. The owner's texts for the note, the progress line and the guide row are applied verbatim; the bilingual count shows as in Chinese. Decisions: `web/data/v350-owner-ui-decisions.json`.
- **Row 8, rounds:** the owner asked for the current round to be kept apart from the cumulative counts. The first build opened every visit at question 1 once all items had been practised. The current round is now read from the recorded attempts: a visit opens at the first question not answered in it, Next skips those already answered in it, and a finished round starts again at question 1. A wrong answer counts as answered, a retry of the round's last question does not open the next round, and a question passed over comes back before the round ends. If question 1 is the last one answered, the next round continues with question 2, so the same question is not shown twice in a row; question 1 comes later in that round.
- **`V350-USAGE-SHEET-001`:** 9 ACCEPT. UN000818, 821, 824 and 825 carry the owner's texts verbatim; the other five notes confirm the drafts. 9 notes live, 825 in total.
- **Release notes:** drafted, `docs/releases/v3.50.0.md`.
- **No V350 sheet is open.** The version change to 3.50.0 needs the owner's approval.

## v3.50 — Version identity 3.50.0 (2026-12-26)

- **Owner approval:** "Yes", 2026-12-26, for the version change only.
- **Changed:** `package.json`, the three page labels, and `tests/v350-version-identity.test.js`, which replaces the v3.40 test (listed in `docs/development/retired-tests.md`).
- **Still needs approval:** release acceptance (R35-004), merge, tag, GitHub Release and the Pages update.

## v3.50 — Release acceptance (2026-12-26)

- **Owner approval:** "Yes", 2026-12-26, for release acceptance and the release PR, without merging.
- **First round, on `1973b2f`:** local verifier 15/15; CI run 51913013977 failed 1 of 463. The new Chrome test deleted its temporary profile while Chrome's helper processes were still writing (ENOTEMPTY).
- **Fix, `b6bfb99`:** `tests/helpers/chrome-page.js` uses the shared shutdown helper and waits for all Chrome processes; a cleanup problem no longer hides a failed check. No app change.
- **Second round, on `b6bfb99`:** local verifier 15/15 (serial suite included); CI run 51914105880 passes, 463/463.
- **PR:** #138. Merge, tag, GitHub Release and the Pages update need owner approval.

## Unit study — kanji forms review sheets issued (2026-12-26)

- **Owner request:** "make the kanji forms review sheet", 2026-12-26.
- **Sheets:** all 270 forms in `web/data/unit-kanji-forms.js`, once each. `UNIT-KANJI-SHEET-001` has 94 forms Claude recommends changing (2) or removing (92), grouped by reason; `UNIT-KANJI-SHEET-002` has 176 forms to keep, those with a remark first.
- **Basis:** Units labels these forms as mainly for recognition. The recommendations are Claude's judgement of current usage and readings, not a corpus count.
- **Effect of a removal:** Units shows "No common kanji form" for the word and no longer accepts that kanji as a typed answer. Master Vocabulary is not affected.
- **Nothing is changed yet.** This review is not part of v3.50.

## v3.50.0 released (2026-12-26)

- **Merge (owner "Yes"):** PR #138 as `a27ff40`, after CI run 51915211923 passed on `4bd8426`. Main CI run 51915575060 passes, 463/463.
- **Tag, release and Pages (owner "approve"):** annotated tag `v3.50.0` on `a27ff40`; GitHub Release published with `docs/releases/v3.50.0.md`; `gh-pages` `340e889` holds `web/` at the tag plus `.nojekyll`. The live page shows v3.50.0, and the page and the eight other files checked are identical to the tag.
- **Still open:** the kanji forms review, on `UNIT-KANJI-SHEET-001` and `-002`; the live site shows the current forms until it is done.

## Unit study — kanji forms review applied (2026-12-26)

- **Returned:** `UNIT-KANJI-SHEET-001` and `-002`, 270 ACCEPT, every row with a note. The notes are binding: on sheet 002, 69 of Claude's 176 KEEP recommendations became REMOVE and one became CHANGE (あんこ: 餡子).
- **Result:** 106 forms kept, 3 changed (叔父さん／伯父さん, 叔母さん／伯母さん, 餡子), 161 removed; 109 forms remain. Decisions: `web/data/unit-kanji-decisions.json`. `scripts/unit-kanji-review.js build` generates `web/data/unit-kanji-forms.js` from them.
- **Typed answers:** either spelling of a "／" pair is accepted. A removed form is no longer accepted.
- **Usage hints:** the notes limit nine forms to part of the word's meaning (for example 叔母さん for relatives only). A short hint says so on cards that already show the meaning, never on the question. The wording is Claude's; it is on `UNIT-KANJI-CONFIRM-SHEET-001`.
- **Meanings:** the notes correct 16 meanings. They are applied verbatim in `web/data/v260-master-corrections.js` (the v2.60 rule: an explicit owner note on another sheet authorizes a correction), so every tab shows them. Released Master records are unchanged.
- **Other notes** describe ordinary usage (kana is usual, other readings) and need no change; the How to use tab already says the kanji is mainly for recognition.
- **Tests:** `tests/unit-kanji-review.test.js` checks decisions, generated data, the meanings and seven typed cards in real Chrome. Local suite 464/464.
- **Not released:** no version, merge or site change; these need owner approval.

## Unit study — usage hints confirmed (2026-12-26)

- **Returned:** `UNIT-KANJI-CONFIRM-SHEET-001`, 9 ACCEPT. Five notes rewrite the hint (おじさん, おばさん, ただ, クラブ in English only, おばあちゃん); the owner's texts are used verbatim.
- **ただ:** the owner corrected Claude's draft, which wrongly limited 只 to "free of charge".
- **Data:** `web/data/unit-kanji-label-decisions.json`; `scripts/unit-kanji-review.js build` puts the accepted texts in `web/data/unit-kanji-forms.js`.
- No UNIT-KANJI sheet is open. Not released.

## v3.50.1 — Version identity (2026-12-26)

- **Owner approval:** "approve", 2026-12-26, for version 3.50.1, the release checks and the release PR without merging.
- **Changed:** `package.json`, the three page labels, the version test (renamed to `v3501-`), release notes `docs/releases/v3.50.1.md`.

## v3.50.1 — Release acceptance (2026-12-26)

- On `2453cb9`: local verifier 15/15 (serial suite included); CI run 51921116310 passes, 464/464.
- Release PR #140. Merge, tag, GitHub Release and the Pages update need owner approval.

## v3.50.1 released (2026-12-26)

- **Merge (owner "approve"):** PR #140 as `8511c50`, after CI passed on `b282b1e`. Main CI run 51922331937 passes, 464/464.
- **Tag, release and Pages (owner "approve"):** annotated tag `v3.50.1` on `8511c50`; GitHub Release published with `docs/releases/v3.50.1.md`; `gh-pages` `dafa43b` holds `web/` at the tag plus `.nojekyll`. The live page shows v3.50.1; the page and the eight other files checked are identical to the tag.
- No owner sheet is open.

## v3.60 — Help pages check: requirements drafted (2026-12-26)

- **Owner request:** "draft the requirements for the Help pages check", 2026-12-26.
- **Draft:** `docs/requirements/v3.60-requirements.md`, OD-1 to OD-6 open. Nothing is implemented.
- **Measured in Chrome on `45f1cbb`:** 18 of 127 topics show no examples; 113 linked sentences on 53 topics are never displayed; 234 of 258 examples have no translation available. Of the six collected grammar points, two gaps remain (HT000080, HT000073).

## v3.60 — Help check done, example display built, sheet issued (2026-12-26)

- **Owner approval:** "approve", 2026-12-26, every recommendation OD-1 to OD-6.
- **Check:** `docs/reviews/v360-help-check.md`. All 113 linked sentences fit; the 13 practice statements are true; no contradiction between overlapping topics.
- **Display (`web/help-ui.js`):** a topic's examples, then its linked sentences, read from the corpus by ID with kana and translation. 359 examples in total, 125 with a translation; no topic is without one.
- **Sheet:** `V360-HELP-SHEET-001`, 10 rows (`web/data/v360-help.js`, `scripts/v360-help.js`). Nothing in it is live.
- **Tests:** `tests/v360-help-browser.test.js` (127 topics, three language views, phone width; also in the local verifier), `tests/v360-help-sheet.test.js`. `tests/help-ui.test.js` follows the new cache number of `help-ui.js`.

## v3.60 — Help sheet import and wiring built ahead of the return (2026-12-27)

- **State:** `V360-HELP-SHEET-001` is still blank, so no Help text changed. `web/data/v360-help-browser.js` is generated and empty.
- **Import:** `scripts/v360-help.js import FILE [--date]` records the owner's decisions; `browser` writes the accepted summaries. A row with a note stays pending until its outcome is recorded in `DISPOSITIONS` (`web/data/v360-help.js`). A topic accepted in one language only is refused.
- **HT000011:** it already has a v2.70 revision, and `help-topics.js` applies only the first revision found for a topic. The v3.60 summary is therefore built on the revised text, so the v2.70 practice note stays.
- **Tests:** `tests/v360-help-sheet.test.js` simulates a return and checks that only the five summaries change, each by its addition. `tests/v270-help-revisions.test.js` allows the later HT000011 text but requires the practice note. `tests/v320-generators.test.js` no longer pins the cache number of `help-topics.js` (now 3600).

## v3.60 — V360-HELP-SHEET-001 returned and applied (2026-12-27)

- **Owner decisions:** 10 ACCEPT, all with notes. Rows 7 and 8 (HT000075) confirm the draft. The other eight carry a replacement for the addition, applied verbatim (`OWNER_TEXT` in `web/data/v360-help.js`); no confirmation sheet is needed. The owner confirmed くれる in HT000093, which Claude had added.
- **Live:** HT000080, HT000073, HT000011, HT000075 and HT000093, in both languages. HT000011 keeps its v2.70 practice note.
- **Tests:** `tests/v360-help-sheet.test.js` checks that each owner text appears word for word in its note and in the live topic.
- **Next:** R36-003, version 3.60.0, needs owner approval.

## v3.60 — Version identity (2026-12-27)

- **Owner approval:** "yes", 2026-12-27, for version 3.60.0 only. Release acceptance, merge, tag, release and Pages still need approval.
- **Changed:** `package.json`, the three page labels, the version test (renamed to `v360-`), release notes `docs/releases/v3.60.0.md`.

## v3.60 — Release acceptance (2026-12-27)

- **Owner approval:** "yes", 2026-12-27, for release acceptance and the release PR without merging.
- On `236096d`: local verifier 16/16 (serial suite included; the Help browser test is the added stage); CI run 52073254653 passes, 466/466.
- Release PR #142. Merge, tag, GitHub Release and the Pages update need owner approval.

## v3.60.0 released (2026-12-27)

- **Merge (owner "yes"):** PR #142 as `08a9b73`; its files are identical to the checked branch head `68a0740`. Main CI run 52075077226 passes, 466/466.
- **Tag, release and Pages (owner "yes"):** annotated tag `v3.60.0` on `08a9b73`; GitHub Release published with `docs/releases/v3.60.0.md`; `gh-pages` `5f4b621` holds `web/` at the tag plus `.nojekyll`. The seven changed files were fetched from the live site and match.

## v3.70 — Help example translations: requirements drafted (2026-12-27)

- **Owner request:** "OK", 2026-12-27, to a next version that translates the Help examples still in Japanese only.
- **Draft:** `docs/requirements/v3.70-requirements.md`, OD-1 to OD-6 open. Nothing is implemented.
- **Measured:** of the 234 examples, 91 already have an owner-accepted reading and translation (SG000001–SG000091, v2.10–v2.30 grammar sheets) that v3.60 did not use; 118 are sentences without one (117 different); 25 are forms.

## v3.70 — Accepted translations shown, drafts and sheets issued (2026-12-27)

- **Owner approval:** "yes", 2026-12-27, every recommendation OD-1 to OD-6.
- **Correction:** the draft requirements counted 91 accepted and 117 to draft. Measured on the page: 90 and 118, because SG000003 is also corpus sentence S002240 and was already shown.
- **Display (`web/help-ui.js`):** an example takes its reading and translation from the corpus, then from the accepted grammar examples (SG…), then from the accepted Help items (HX…). Examples without a translation fall from 234 to 144: 119 sentences and 25 forms.
- **Drafts:** `web/data/v370-help-examples.js`, HX000001–HX000118. `web/data/v370-reading-check.js` confirms 114 readings from Master Vocabulary; the other four contain 東京, 愛用品 or 萎れる, which Master does not hold in that spelling. One sentence change is proposed (HX000101, adding 日本へ).
- **Sheets:** `V370-EXAMPLE-SHEET-001` and `-002`, 59 rows each. Nothing in them is live. Accepted rows go live independently of rows still open.
- **Tests:** `tests/v370-help-examples.test.js`; `tests/v360-help-browser.test.js` now checks every shown SG and HX text in three language views.
