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

Built V000001–V000200 with exactly 200 primary Core Examples, bilingual content, POS-safe Word Detail and automated QA. v0.2.0 merged/tagged at `99247a0b5f6d22fb2f44883ba05421d5b71e3e6f`.

## Steps 028–034 — v0.3 Conjugation Engine
**Date:** 2026-09-16–17  
**Status:** Completed / released

Established CF001–CF017, V1/V2/V3 morphology, 15 paradigms × 17 forms = 255 verified surfaces, applicability/teaching-validity controls and irregular/exception handling including 行く, ある, する, 来る and 帰る. User completed representative UI acceptance. v0.3.0 merged/tagged at `3dc9f25fc3e339b876daf01649321ad2964c021a`.

## Steps 035–038 — v0.4 Grammar Engine
**Date:** 2026-09-17  
**Status:** Completed / released

Created GP000001–GP000006: ～てください, ～ている／～ています, ～たい／～たいです, ～てもいいです, ～てはいけません, ～なければなりません. Grammar remains distinct from conjugation. Six patterns × six representative paradigms = 36 generated expressions verified. v0.4.0 merged/tagged at `d880a768c0ecf76f7e5001dfde02fbbe3c3a5560`.

## Steps 039–041 — v0.5 Help/Reference foundation
**Date:** 2026-09-17  
**Status:** Completed

Established repository-level `PROJECT_MEMORY.md`/`AGENTS.md`, HT000001–HT000016 Help topics, Help Engine/UI, multilingual search and CF/GP cross-links. User verified automated and manual Help acceptance.

## Step 042 — v0.5 structured generated readings
**Date:** 2026-09-17  
**Status:** Completed / user verified

Integrated structured orthographic surface + kana reading into Conjugation Engine and propagated readings through Grammar Engine while retaining backward compatibility for legacy inputs without kana. Added explicit irregular 来る reading regression coverage and UI rendering only when reading differs from surface. User verified the complete 12-suite baseline and representative UI behavior.

## Step 043 — v0.5.0 release
**Date:** 2026-09-17  
**Status:** Completed / released

PR #25 merged Help/Reference and structured readings to main at `9aa8ca43fcd4a9d43ccfaefd9c5377f1e29e397d`. Annotated tag `v0.5.0` points to the same release baseline. Frozen release content: 200 Vocabulary + 200 Core Examples + 17 CF + 6 GP + 16 HT + structured readings; 12 suites user verified.

## Steps 044–048 — v0.6 Sentence Engine foundation and semantic hardening
**Date:** 2026-09-17  
**Status:** Completed

Built the initial Sentence Pattern registry and multi-layer Sentence Engine, then hardened structural particle evidence after audits exposed false positives from lexical/discourse kana. `web/particle-evidence.js` established controlled evidence for structural で/と roles. Semantic distinctions were preserved rather than broadening stable patterns merely to increase coverage.

Historical intermediate metrics such as 192/200, 188/200 and 186/200 structural coverage are diagnostic development evidence, not the final v0.6 baseline.

## Step 049 — v0.6 Sentence Engine Phase 2 controlled coverage
**Date:** 2026-09-17  
**Status:** Completed / released in v0.6.0

Final Phase 2 taxonomy:
- SP000001–SP000016. Phase 2 adds SP000014 な-adjective attributive noun relation, SP000015 location-state `にいます／いました`, and SP000016 location question `Xはどこですか`.
- GP000001–GP000010. GP000007 `あまり～ません`, GP000008 `もう～ました`, GP000009 `まだ～ていません`, GP000010 `～けれども、～` remain productive/context grammar. Grammar Engine generation remains deliberately limited to GP000001–GP000006.
- EP000001–EP000007: `だから`, three greetings, `すみません`, `ごめんなさい`, `また明日`.
- SP000012 separates means/instrument で from SP000005 action-location で; SP000013 separates quotation と from SP000006 companion と.

Final user-verified Core Example audit:
- controlled analytical coverage: **200/200**
- structural SP: **191/200**
- detected GP: **7/200**
- EP: **7/200**
- multi-SP: **26**
- SP+GP: **3**
- five examples have no SP/GP but are correctly EP-covered: S000091, S000092, S000093, S000096, S000100.

Do not create artificial SPs for those formulaic examples. The 200/200 figure means controlled analytical coverage, not full syntactic parsing.

## Step 050 — v0.6.0 release
**Date:** 2026-09-17  
**Status:** Completed / released

PR #26 merged `feature/v0.6-sentence-engine` to `main`. Release merge commit: `ae414409cb5d05270419eac99be9f0121483ccbe`. User explicitly authorized and created annotated tag `v0.6.0` pointing to that commit.

The release code/tests are the authoritative v0.6 baseline. Some prose documentation inside the frozen tag retained earlier Phase 2 design counts; those documents are corrected forward in v0.7 rather than rewriting the published tag.

## Step 051 — v0.7 development baseline and architecture synchronization
**Date:** 2026-09-17  
**Status:** Completed / development

Created `feature/v0.7-controlled-coverage` from frozen `v0.6.0` and changed package version to `0.7.0-dev`. Updated `docs/design/sentence-phase2.md` to the final 16 SP / 10 GP / 7 EP taxonomy and final 191/200 structural, 7/200 GP, 7/200 EP, 200/200 analytical metrics. Extended Help Engine API/search plumbing for future `spRefs` and `epRefs`.

User ran the complete baseline `npm test`; all existing suites passed before Help content expansion.

## Step 052 — v0.7 Help/Reference integration across CF/GP/SP/EP
**Date:** 2026-09-17  
**Status:** Completed / user verified / development

Expanded Help append-only from HT000001–HT000016 to **HT000001–HT000027** while preserving every released Help ID. New topics explain:
- GP000007 `あまり～ません`
- GP000008/GP000009 `もう／まだ` completion contrast
- GP000010 `けれども`
- SP000014 な-adjective noun modification
- SP000015 location `にいます／いました`
- SP000016 `どこですか` location questions
- EP000001 `だから`
- EP000002–EP000004 greetings
- EP000005/EP000006 `すみません／ごめんなさい`
- EP000007 `また明日`
- overall CF/GP/SP/EP layer separation.

Help topic schema now normalizes `spRefs` and `epRefs` alongside existing `cfRefs` and `gpRefs`. Help Engine supports reverse retrieval for all four controlled layers. Tests verify reference uniqueness/existence against the actual CF/GP/SP/EP registries and multilingual/reference search.

User ran complete `npm test` after implementation. Verified PASS includes:
- `PASS: 27 controlled Help topics; stable IDs, bilingual content and CF/GP/SP/EP traceability verified`
- `PASS: Help Engine CF/GP/SP/EP retrieval, direct lookup and multilingual search verified`
- unchanged final sentence audit: `PASS: 200/200 Core Examples controlled analytical coverage; SP=191/200, GP=7/200, EP=7/200`.

# Current Development State
As of 2026-09-17:
- v0.1.0 through **v0.6.0** are released/tagged.
- Current branch: `feature/v0.7-controlled-coverage`.
- Current package: `0.7.0-dev`.
- Controlled content: **200 V, 200 Core Examples, 17 CF, 10 GP, 16 SP, 7 EP, 27 HT**.
- v0.7 Phase 1 Help/Reference integration is user-verified green.
- Next objective: **v0.7 Phase 2 controlled N5 expansion**.

Phase 2 must first define a finite project-controlled N5 target vocabulary set and reproducible inclusion/coverage rules. It must not equate JLPT N5 with an unofficial arbitrary word count. Existing stable vocabulary IDs V000001–V000200 remain unchanged; additions append new IDs. New Core Examples must preserve deterministic traceability and be audited through SP/GP/EP without inventing structures solely for percentage coverage.

# Release control
A release is not merged merely because implementation is complete. Final merge/tag actions require explicit user authorization.
