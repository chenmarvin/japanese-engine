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
