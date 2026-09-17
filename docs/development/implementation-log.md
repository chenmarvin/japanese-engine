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

Built Sentence Engine, controlled particle evidence and final taxonomy SP000001–SP000016, GP000001–GP000010 and EP000001–EP000007. SP000012 separates means/instrument で from SP000005 action-location で; SP000013 separates quotation と from SP000006 companion と. GP000007–GP000010 are detection-only productive/context grammar; generation remains GP000001–GP000006.

Final frozen v0.6 audit: analytical 200/200; structural 191/200; GP 7/200; EP 7/200; multi-SP 26; SP+GP 3; five no-SP/GP examples are EP-covered. PR #26 merged at `ae414409cb5d05270419eac99be9f0121483ccbe`; annotated v0.6.0 tag is immutable.

## Steps 051–052 — v0.7 baseline and Help integration
**Date:** 2026-09-17  
**Status:** Completed / user verified / development

Created `feature/v0.7-controlled-coverage` from v0.6.0, package `0.7.0-dev`, synchronized Phase 2 design, expanded Help to HT000001–HT000027 and added CF/GP/SP/EP reverse retrieval/search. User verified complete tests green.

## Step 053 — project-controlled N5 target framework
**Date:** 2026-09-17  
**Status:** Completed / development

Created `web/data/n5-target.js` and deterministic target tests. `JE-N5-TARGET-001` explicitly states that N5 membership is a Japanese Engine curriculum decision because JLPT does not publish a fixed official vocabulary list. Seed is the released aggregate V000001–V000200. Matching/inclusion policy is controlled separately from release coverage.

## Step 054 — N5 candidate inventory and deterministic reconciliation
**Date:** 2026-09-17  
**Status:** Completed / development

Added Candidate Batch 001 with 100 candidate records and deterministic `japanese|kana` canonical-key reconciliation. Verified result: 67 present / 33 missing against the released 200-record aggregate. Candidate records do not directly mutate Master Vocabulary.

Known provenance limitation: source metadata names public N5 study lists, but repository metadata alone is not proof that the external lists were independently source-audited. Do not promote that wording to a verified provenance claim without evidence review.

## Step 055 — N5 candidate review gate
**Date:** 2026-09-17  
**Status:** Implemented / methodology debt remains

Created `N5-REVIEW-001`. Current implementation mechanically marks all 33 exact-key-missing candidates accepted. Tests make this behavior deterministic. This is not equivalent to an individual lexical/alias review: exact `japanese|kana` absence can still reflect orthographic or alias issues. Preserve the historical decision data, but strengthen methodology before release if source-audited N5 completeness is claimed.

## Step 056 — N5-B008 promotion V000201–V000233
**Date:** 2026-09-17  
**Status:** Completed / user verified

Promoted the exact 33 accepted missing candidates append-only to V000201–V000233 with `candidateRef` and `reviewRef`. An early mapping error exposed already-present candidate records; the batch was corrected to the deterministic 33-item missing set. Final promotion test verifies 33/33 traceability, no canonical duplicates and target corpus size 233.

## Step 057 — Core Examples S000201–S000233
**Date:** 2026-09-17  
**Status:** Completed / user verified

Added one primary Core Example for each V000201–V000233. An initial latter-batch mapping mismatch was caught by deterministic example ownership tests and corrected. Current corpus verifies 233/233 examples with exactly one primary target per vocabulary record.

## Step 058 — v0.7 sentence-analysis expansion
**Date:** 2026-09-17  
**Status:** Completed / user verified

Added SP000017 nominal-predicate question `XはYですか／Xは何ですか`, preserving SP000016 precedence for `Xはどこですか`. Generalized controlled SP000007 clock-time recognition and SP000015 location-state recognition. Added GP000011 `Vた後で～` as detection-only temporal-sequence grammar. Grammar Engine generation remains GP000001–GP000006 = 36 expressions.

Help expanded to HT000028 for GP000011 and HT000029 for SP000017, bringing Help to 29 topics.

## Step 059 — semantic false-positive hardening
**Date:** 2026-09-17  
**Status:** Completed / user verified

Hardened particle/sentence detection based on corpus evidence:
- temporal `後で` no longer creates action-location SP000005;
- quoted contents do not leak copular `で` into outer-clause structural evidence;
- `駅はどこですか` does not double-classify as generic SP000017;
- lexical `が` inside `曲がります` no longer creates false subject SP000008.

Regression tests preserve true action-location `公園で走ります`, true subject cases such as `足が痛いです`, SP000007 `九時に始まります`, SP000015 `午前は学校にいます`, and SP000017 nominal questions.

GP000011 also legitimately detects a historical 200-corpus `Vた後で～` example, so current-engine analysis of that frozen corpus reports GP 8/200 and SP+GP 4 while analytical coverage remains 200/200. Frozen v0.6 release metrics remain historical 7/200 and 3 respectively.

## Step 060 — current 233-record Master Vocabulary aggregate
**Date:** 2026-09-17  
**Status:** Completed / user verified

Added `web/data/master-vocabulary.js` as the current aggregate corpus entry point: original seed + released batches through N5-B007 + N5-B008 = V000001–V000233. The historical aggregate V000001–V000200 is preserved separately; `vocabulary.js` itself remains the 50-record seed. Tests verify contiguous IDs, unique canonical keys and reuse of the first 200 released record objects rather than rewriting them.

## Step 061 — formal v0.7 controlled analytical acceptance
**Date:** 2026-09-17  
**Status:** Completed / user verified

Integrated Batch 008 promotion/audit plus current corpus acceptance into normal `npm test`. Formal current acceptance is **231/233** Core Examples with at least one controlled SP, GP or EP analysis. The two reviewed gaps are deliberately retained:
- S000230 `左へ曲がります。`
- S000232 `今、勉強します。`

No SP/GP/EP is created solely to force 100%. User verified the complete integrated suite green. Current controlled content: **233 V, 233 Core Examples, 17 CF, 11 GP, 17 SP, 7 EP, 29 HT**.

# Current Development State
As of 2026-09-17:
- v0.1.0 through v0.6.0 are released/tagged; v0.6.0 is immutable.
- Current branch: `feature/v0.7-controlled-coverage`.
- Package: `0.7.0-dev`.
- Current corpus: 233 V / 233 Core Examples.
- Controlled registries: 17 CF / 11 GP / 17 SP / 7 EP / 29 HT.
- Grammar generation remains GP000001–GP000006 = 36 generated expressions.
- Current formal analytical acceptance: 231/233; reviewed gaps S000230 and S000232.
- Historical 200-example current-engine analysis remains 200/200; GP is now 8/200 because GP000011 is a forward semantic improvement.

# v0.7 release-readiness review items
Before release, review candidate provenance and the mechanical N5-REVIEW-001 acceptance methodology; harden GP000011 positive/negative regression coverage; search/update stale current-state documentation; keep historical 200 baselines distinct from current 233 acceptance; and run the full suite after any remediation. Do not claim an official JLPT N5 list or source-audited completeness without supporting evidence.

# Release control
A release is not merged merely because implementation is complete. Final PR merge/tag actions require explicit user authorization.
