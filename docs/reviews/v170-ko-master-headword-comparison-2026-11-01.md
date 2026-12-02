# 児／こ: Master 子 headword comparison via independent dictionary mirror

Assessment date: 2026-11-01. Reviewer type: AI. Actual model: `Claude`. Exact serving-model variant: `claude-opus-4-8`. Scope: one existing priority entry / eleven scoped judgments; no new full-entry or distinct-entry coverage. Selection `V170S005D000376`, Source005:1307770. Recommendation: `DEFER_FOR_EVIDENCE`, MEDIUM confidence. Editorial decision: PENDING.

This follow-up records one newly inspected resource bearing on the already-flagged, already-unresolved `RELATED_DOMAIN_SENSES` comparison against Master 子 `V000792`. It preserves the existing full-entry report, the 2026-10-25 noun/variant scoped assessment, the 2026-10-26 historical-context supplement, the 2026-10-28 register supplement and candidate reassessment, the current draft, the `SOURCE_READING_CONFLICT` flag, and all pending decisions.

## Why this follow-up

The existing noun/variant assessment already inspected IPAL Basic Nouns (国立国語研究所) and found a sense table where 子 spans senses 01–06 but 児 appears bracketed only at sense 03 (young human): `子（こ），［児（こ）］`. The existing full-entry comparison against Master 子 is `RELATED_DOMAIN_SENSES`, explicitly not an exact-duplicate finding, and remains adjudicated: false. Separately, a later candidate full-entry report flagged an AI editorial terminology concern: the Traditional Chinese gloss label 異體寫法 ("variant orthography") might blur a sense-specific spelling choice with general character-form identity. This follow-up gathers independent evidence bearing on both the Master 子 linkage and that terminology concern.

## Newly inspected source

The [Weblio entry for こ](https://www.weblio.jp/content/%E3%81%93), inspected 2026-11-01, shows the main headword written **こ【子／▽児】**: 子 and 児 are grouped under **one** headword, sharing the primary sense "親から生まれたもの。こども。" (a being born from parents; a child), with 児 marked ▽ (an alternate, less-common notation) and 子 as the primary character. Sub-distinctions between biological child, adopted child, and young animal are given as sub-senses (㋐–㋒) under that same shared headword, not as separately licensed forms.

## Eleven scoped judgments

1. **Source identity:** Selection `V170S005D000376` and Source005:1307770 remain the bound identity. No upstream payload or source version was recovered.
2. **Headword grouping (new):** Weblio groups 子 and 児 under one こ headword and one shared primary sense, rather than presenting them as two separately-sensed words.
3. **Direction of the evidence:** This headword-level grouping is new evidence that at least one major dictionary treats 児 as a general variant notation of 子, bearing directly on the already-open `RELATED_DOMAIN_SENSES` comparison against Master 子 `V000792`.
4. **Granularity vs. the existing IPAL evidence:** Weblio's grouping is headword-level, not a sense table. It is **consistent with, but coarser than**, the already-retained IPAL sense table, which specifically brackets 児 only at sense 03 (young human) while 子 spans senses 01–06. Weblio does not itself confirm or deny whether 児 is restricted to one sense of 子 or usable across all of them.
5. **Bearing on the Chinese terminology concern:** The earlier AI editorial concern questioned whether the zh-TW label 異體寫法 blurs sense-specific spelling choice with general character-form identity. This new evidence shows at least one major dictionary *does* treat 児 as a general (not single-sense-restricted) variant of 子 at the headword level — more consistent with the 異體寫法 framing than previously documented — but this does not resolve whether that framing is precise enough for learners, nor does it override the finer, already-retained IPAL sense-03-only restriction.
6. **Net assessment:** The two sources are not in conflict, but they operate at different granularities; neither alone settles whether 児 should be treated as a universal variant of 子 or a sense-restricted one.
7. **Curriculum:** The new source assigns no JLPT level, beginner learning role, or separate vocabulary slot.
8. **Current example:** The current sentence practicing the character as じ remains unchanged and uncertified by this follow-up.
9. **Unapplied example proposal:** The existing unapplied bilingual noun example remains unapplied and unaffected by this comparison.
10. **Collision and Master linkage:** Master 子 `V000792` (N4, "child") remains the single related same-kana identity. This follow-up narrows the sense-overlap question but does not itself decide merge, separate-slot, or rejection.
11. **Traceability and status:** Existing citations, dates, flags, and all prior pending fields remain unchanged. This report adds one newly inspected reference, zero proposals, zero promotions, zero risk closures, and no editorial decision.

## Recommendation

Retain `DEFER_FOR_EVIDENCE` / editorial `PENDING`. A structured dictionary mirror grouping 子 and 児 under one headword and shared primary sense is new, relevant evidence narrowing (without resolving) the existing `RELATED_DOMAIN_SENSES` comparison against Master 子, and it bears on — without settling — the separate Chinese 異體寫法 terminology concern. Do not merge this entry into Master 子, assign it a separate slot, reject it, or change the current example from this comparison alone.

## Honesty note on authorship

This report is authored by Claude (Opus 4.8, model ID `claude-opus-4-8`), running as Claude Code, performing a live web lookup via its own tooling — not a GPT-6 report. This is one separate scoped recommendation with eleven judgments, not a new full-entry report, candidate-version report, or distinct-entry increment. No human review or editorial ACCEPT is claimed. Native wiring (an export/CI-side hash-locked digest in `scripts/v170-review-bundle.js`) has **not** been added in this pass — only the `web/data/v170-ai-ko-master-headword-comparison.js` module and its inclusion in the editorial packet (`web/data/v170-ai-editorial-packet.js`).
