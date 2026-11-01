# 詞／ことば: Master 言葉 register comparison via independent dictionary mirrors

Assessment date: 2026-11-01. Reviewer type: AI. Actual model: `Claude`. Exact serving-model variant: `claude-opus-4-8`. Scope: one existing priority entry / eleven scoped judgments; no new full-entry or distinct-entry coverage. Selection `V170S005D000286`, Source005:1264540. Recommendation: `DEFER_FOR_EVIDENCE`, MEDIUM confidence. Editorial decision: PENDING.

This follow-up records two newly inspected resources bearing on the already-flagged, already-unresolved question of how 詞／ことば relates to Master 言葉 `V000355`. It preserves the existing full-entry report, the 2026-10-25 lexical-context-evidence supplement, the 2026-10-25 unapplied example proposal, the 2026-10-29 candidate reassessment, the current draft, both `SOURCE_READING_CONFLICT` and `HEADWORD_SURFACE_REQUIRES_INSPECTION` flags, and all pending decisions.

## Why this follow-up

The existing full-entry report already found: "Inspected 言葉／ことば entry explicitly includes 詞 and generic expression as well as specialized literary spoken/prose portions. The generic draft overlaps Master 言葉 V000355, but selected literary/variant scope remains ambiguous and pending." That finding is a `CANONICAL_REVIEW_REQUIRED` / `AMBIGUOUS_SOURCE_SENSE` comparison against Master 言葉, explicitly left open. This follow-up gathers independent evidence specifically targeted at that open comparison, rather than at the separate (also still-open) current-example or Source005-licensing gaps.

## Newly inspected sources

The [Weblio entry for 詞](https://www.weblio.jp/content/%E8%A9%9E), inspected 2026-11-01, shows that Weblio's main headword for ことば is written こと‐ば【言葉／▽詞／▽辞】 — **言葉, 詞, and 辞 are presented as alternate kanji notations of one single headword entry**, sharing one core sense: "人が声に出して言ったり文字に書いて表したりする、意味のある表現" (a meaningful expression conveyed through speech or writing). Separately, the character 詞 has its own standalone kanji-dictionary entry under the **on-reading し** (not ことば) with four distinct senses: (1) words/phrases as in 賀詞・祝詞, (2) grammatical word class as in 動詞・副詞・名詞, (3) poetry/verse as in 詞章・歌詞・作詞, (4) a Chinese verse form (宋詞). Those four senses are explicitly filed under し, not under ことば.

A [Yahoo! Chiebukuro community Q&A](https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q1064724650), inspected 2026-11-01, directly asks the difference between 言葉 and 詞(ことば). Its top answer states 言葉 is the broad category ("ことばと呼ばれるもの全てを指す、大きな区分") and 詞 narrows it to: grammatical-class terms (動詞・名詞), "song/chant" compounds (祝詞, 作詞), and the 作詞-versus-作詩 convention.

## Eleven scoped judgments

1. **Source identity:** Selection `V170S005D000286` and Source005:1264540 remain the bound identity. No upstream payload or source version was recovered.
2. **Headword grouping (new):** Weblio's structured dictionary entry groups 言葉, 詞, and 辞 as alternate notations of **one** headword and sense, rather than as separately licensed words. This is new evidence directly bearing on the already-open `AMBIGUOUS_SOURCE_SENSE` comparison against Master 言葉.
3. **Direction of the evidence:** This headword grouping leans toward 詞／ことば being an orthographic variant of the same word as Master 言葉 `V000355`, rather than a separately licensed literary sense — strengthening, but not closing, the existing same-kana review requirement.
4. **Reading separation:** 詞's four distinct, narrower senses (grammar-class term, song/chant, poetry, Chinese verse form) are explicitly filed under the **し** reading in the same dictionary, not under ことば. They must not be read as senses of 詞／ことば.
5. **Community answer reliability:** The Chiebukuro answer's three listed "narrowing" uses of 詞 (動詞・名詞, 祝詞・作詞) match the dictionary's **し**-reading senses, not senses specific to ことば. This community answer is unverified and appears to conflate the two readings; it should not be treated as settling the ことば-reading scope.
6. **Net assessment:** The more structured, citable evidence (Weblio) favors treating 詞／ことば as very close to or the same as Master 言葉's sense; the less reliable community evidence does not independently establish a distinct ことば-specific literary register for 詞.
7. **Curriculum:** Neither new source assigns a JLPT level, beginner learning role, or separate vocabulary slot.
8. **Current example:** The current sentence `歌詞をノートに書きました。` / `かしを ノートに かきました。` remains compound-only evidence (歌詞), illustrating 歌詞 rather than standalone 詞／ことば. This follow-up does not repair that gap.
9. **Unapplied example proposal:** The existing 2026-10-25 haiku-context example proposal (`俳句に使う詞を選びました。`) remains unapplied and is unaffected by this comparison.
10. **Collision and Master linkage:** Master 言葉 `V000355` (N5, "word; language") remains the single related same-kana identity. This follow-up narrows the sense-overlap question but does not itself decide merge, separate-slot, or rejection.
11. **Traceability and status:** Existing citations, dates, flags, and all prior pending fields remain unchanged. This report adds two newly inspected references, zero proposals, zero promotions, zero risk closures, and no editorial decision.

## Recommendation

Retain `DEFER_FOR_EVIDENCE` / editorial `PENDING`. A structured dictionary mirror treating 言葉／詞／辞 as alternate notations of one shared ことば headword and sense is new, relevant evidence that sharpens (without resolving) the already-flagged ambiguous comparison against Master 言葉 `V000355`. A secondary community answer's narrower account of 詞's distinct uses corresponds to the character's し-reading senses in the same dictionary and should not be relied on for the ことば reading without independent confirmation. Do not merge this entry into Master 言葉, assign it a separate slot, reject it, or change the current example from this comparison alone — those remain editorial/curriculum decisions for human review, informed by this and the prior evidence.

## Honesty note on authorship

This report is authored by Claude (Opus 4.8, model ID `claude-opus-4-8`), running as Claude Code, performing live web lookups via its own tooling — not a GPT-6 report. This is one separate scoped recommendation with eleven judgments, not a new full-entry report, candidate-version report, or distinct-entry increment. No human review or editorial ACCEPT is claimed. Native wiring (an export/CI-side hash-locked digest in `scripts/v170-review-bundle.js`) has **not** been added in this pass — only the `web/data/v170-ai-kotoba-master-register-comparison.js` module and its inclusion in the editorial packet (`web/data/v170-ai-editorial-packet.js`).
