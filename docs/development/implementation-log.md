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

## Step 044 — v0.6 Sentence Pattern foundation
**Date:** 2026-09-17  
**Status:** Completed / development

Created `feature/v0.6-sentence-engine` directly from frozen `v0.5.0`. Added stable SP000001–SP000011 and Sentence Engine. Controlled patterns cover topic nominal/adjective predicates, object, motion destination, action-location で, companion と, time point に, subject が, existence, semantic が preference/ability and controlled target/endpoint に. Detector precedence and immediate particle→predicate adjacency were regression tested.

## Step 045 — v0.6 multi-layer Sentence analysis
**Date:** 2026-09-17  
**Status:** Completed / development

Extended Sentence Engine beyond a single primary match. `analyze` now retains backward-compatible primary SP while exposing multiple structural SP IDs, surface-detected controlled GP IDs, canonical grammar links, vocabulary traceability and particle information. Added 200-Core-Example coverage audit.

Initial multi-layer audit showed 192/200 structural matches, but evidence review demonstrated this was inflated by raw substring/regex matching—especially `で` appearing lexically or in `です`. This result was explicitly rejected as a linguistic-quality baseline.

Git evidence includes `fb972b3`, `e4ce1b9`, `55971fb`.

## Step 046 — structural relation hardening and evidence audit
**Date:** 2026-09-17  
**Status:** Completed / user verified

Replaced several raw independent particle checks with predicate-aware relation checks and added regression guards. A narrow `とても` correction was required after tests demonstrated that bare `す` in the generic predicate regex allowed `です` to masquerade as a verbal ending.

After `fce377f`, user verified all 15 suites. Audit was corrected to 188/200 structural matches, 28 multi-SP sentences and 12 with no controlled SP/GP layer match. A dedicated secondary-evidence report (`2733144`) then exposed exact SP000005/SP000006 candidates. It showed genuine location/means で examples but also a false discourse `でも`; and genuine companion と examples but false quotation と / lexical `ありがとうございます` cases.

This established that accumulating lexical masks is not a scalable parsing strategy.

## Step 047 — controlled Particle Evidence layer
**Date:** 2026-09-17  
**Status:** Completed / user verified

Added `web/particle-evidence.js` and made Sentence Engine consume controlled evidence for structural で/と roles. Added a dedicated Particle Evidence regression suite and increased `npm test` to 16 suites.

The first local run correctly failed on discourse `でも`, exposing sentence-boundary leakage. Commit `a1285ad` made evidence analysis segment-aware. The next run still exposed `で` inside copula `です`; commit `8debf2d` distinguished copular `です` from particle `で` evidence.

After `8debf2d`, user ran the complete suite and **all 16 suites passed**.

Verified 200-Core-Example audit:
- structural SP = **186/200**
- detected GP = **3/200**
- multi-SP = **24**
- SP+GP = **3**
- no controlled SP/GP = **14**

Primary counts: SP000001=26, SP000002=29, SP000003=64, SP000004=21, SP000005=9, SP000006=2, SP000007=9, SP000008=3, SP000009=9, SP000010=8, SP000011=5.

Structural counts: SP000001=26, SP000002=29, SP000003=69, SP000004=21, SP000005=25, SP000006=5, SP000007=9, SP000008=3, SP000009=9, SP000010=8, SP000011=6.

Secondary SP000006 evidence is now exactly the three genuine companion examples S000108, S000175 and S000183. False quotation/lexical/discourse matches are removed. The lower coverage is accepted as higher-quality evidence rather than a regression target.

Current unmatched set: S000049, S000079, S000081, S000082, S000089, S000090, S000091, S000092, S000093, S000095, S000096, S000100, S000103, S000153. These should be classified by appropriate future layers rather than forced into SP.

## Step 048 — v0.6 semantic decision point
**Date:** 2026-09-17  
**Status:** In progress

The evidence audit identifies a real semantic distinction currently grouped under SP000005: location で (`図書館で本を読みます`) versus means/instrument で (`電車で学校へ行きます`, `飛行機で日本へ行きます`). SP000005 is already a stable action-location pattern, so its meaning should not be silently broadened. The next implementation step is to preserve SP000005 for location and evaluate a separate stable SP for means/instrument で.

Quotation と is also now explicitly distinguished from companion と. It may receive a separate controlled sentence pattern only if taxonomy/corpus evidence supports it; coverage percentage alone is not justification.

---

# Current Development State
## Step 049 — Sentence Engine Phase 2 controlled coverage
**Date:** 2026-09-17  
**Status:** Implemented / development branch; local automated verification

Added SP000014 for evidenced な-adjective attributive noun phrases and SP000015 for controlled location + います／いました. Introduced EP000001–EP000012 as a separate Expression/Discourse registry for adverbial polarity/aspect contexts, causal/contrastive connectors, greetings, apology, leave-taking and a location question. `analyze` now exposes expression IDs and traceability while retaining existing SP/GP fields. Quoted greetings are not treated as uttered greetings. No canonical Core Example text or released CF/GP IDs changed. Design limits are recorded in `docs/design/sentence-phase2.md`.

Local `npm test`: 17 suites PASS; 200/200 Core Examples have at least one evidenced SP/GP/EP classification. Structural coverage is 190/200 and GP coverage is 3/200, reported separately. This is not a v0.6 release or general-purpose parser claim.

As of 2026-09-17:
- v0.1.0 through v0.5.0 are released/tagged.
- Current branch: `feature/v0.6-sentence-engine`.
- Current package: `0.6.0-dev`.
- Controlled content: 200 V, 200 Core Examples, CF001–CF017, GP000001–GP000006, HT000001–HT000016, SP000001–SP000011.
- Current verified development baseline: **16 automated suites PASS** after `8debf2d`; structural evidence 186/200.
- Next objective: separate location-で from means/instrument-で without changing stable SP000005 semantics; then evaluate quotation/discourse and the 14 unmatched examples by proper layer.

# Release control
A release is not merged merely because implementation is complete. Final merge/tag actions require explicit user authorization.
