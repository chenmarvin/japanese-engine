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
- Released corpus baseline: 233 V / 233 Core Examples; current v0.8 development corpus: 320 V / 320 Core Examples.
- Controlled registries: 17 CF / 11 GP / 17 SP / 7 EP / 30 HT.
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

### Step 072 — SP000004 past-motion destination forms
Extended the existing destination-motion detector to 行きました／来ました／帰りました, shared by primary and structural matching. S000277, S000278 and S000285 now resolve to SP000004. Tests cover these examples and past 来る／帰る, while preserving non-motion 山に登ります, location-stay and unsupported negative forms. Full local `npm test` passes: 320/320 audited, 314/320 covered, six explicit gaps; released v0.7 remains 231/233. No new pattern IDs or vocabulary records were introduced.

### Step 073 — Help for destination へ／に and polite past motion
Added append-only HT000030 with aligned JA/zh-TW/EN labels and bilingual explanations of へ versus に with motion verbs, preservation of destination relation in polite past, and the contrast with location-stay にいます. Linked CF002/CF006 and SP000004/SP000015. Help lookup/search and registry tests verify links, stable released IDs and example retrieval. Full local `npm test` passes, including unchanged analytical acceptance 314/320 and released v0.7 231/233.

### Step 074 — browser current-corpus wiring
The v0.8 Master Vocabulary was 320 in tests but the page loaded only through Batch007, and `app.js` independently reconstructed the old 200-record aggregate. Wired Batch008–010, the canonical current Master Vocabulary and their Core Examples into `index.html`; the UI now consumes that aggregate, reports 320/320 example coverage and labels its current development state. A browser-context startup test runs scripts in actual page order and checks rendered 320-word count, last ID, 320 primary links, status and HT000030. Full local `npm test` passes; analytical acceptance remains 314/320 and released v0.7 remains 231/233. Prevention rule: corpus promotion must verify the browser entry point and rendered denominator, not only Node aggregation.

### Step 075 — stable-ID vocabulary lookup and newest-entry detail
The browser showed V IDs but search indexed only surface/reading/meaning. Added ID to the existing search fields and an explicit V000320 placeholder. The actual page-script VM test now searches V000320, opens its card and verifies that S000320 and its Japanese Core Example appear in Word Detail. Full local `npm test` passes; 320-word and 320-example denominators and 314/320 analytical acceptance remain unchanged.

### Step 076 — v0.8.1 release preparation
Confirmed annotated v0.8.0 is already published at merge 69af982. Prepared a separate v0.8.1 release candidate for later SP000004, HT000030 and browser integration/search changes; package and page labels are 0.8.1. The original v0.8.0 tag remains immutable. Merge/tag verification is recorded separately after completion.
