# AI evidence assessment: five priority lexical cases

Assessment date: 2026-10-23. Reviewer type: AI; reviewer ID: GPT-6; agent: Codex. The exact serving-model identifier is not exposed. This report follows [the governance policy](../v170-ai-linguistic-editorial-governance.md). Its scope is **LEXICAL_EVIDENCE_AND_EXAMPLE_GAPS**, not a complete full-entry assessment. All five recommendations and full-entry recommendations are **DEFER_FOR_EVIDENCE**. No source or draft correction is applied.

## V170S005D000286 — 詞 / ことば

大辞泉 lists 詞 as a spelling of ことば, including specialized literary senses. This supports the source spelling/reading, but 歌詞/かし in the current example is a different compound and cannot demonstrate standalone 詞/ことば. Do not reject the source identity as unattested.

Confidence: HIGH in these evidence findings and gaps, not approval. Proposed action: `HOLD_FOR_MATCHING_EXAMPLE_AND_VARIANT_REVIEW`.

[デジタル大辞泉（コトバンク）](https://kotobank.jp/word/%E8%A8%80%E8%91%89-490828), inspected 2026-10-23. The ことば headword includes 詞 as an alternative spelling and distinguishes specialized senses.

Remaining evidence:

- Author and review an ordinary example using standalone 詞 with ことば reading, including kana and both translations.
- Reconcile specialized literary senses with the generic draft gloss and curriculum rationale; compare 言葉/ことば with Master before any substitution.

## V170S005D000291 — 五 / いつ

大辞泉 has a separate いつ/五 entry used in counting aloud and before nouns. 五つ/いつつ is also a separate attested lexical unit. The apple example demonstrates 五つ rather than a standalone occurrence of 五/いつ. Do not describe いつ as unattested or necessarily bound-only.

Confidence: HIGH in these evidence findings and gaps, not approval. Proposed action: `HOLD_FOR_COUNTING_CONTEXT_OR_DISTINCT_LEXEME_REVIEW`.

[デジタル大辞泉（コトバンク）](https://kotobank.jp/word/%E4%BA%94-429841), inspected 2026-10-23. The separate いつ entry describes counting aloud and use before nouns. [デジタル大辞泉（コトバンク）](https://kotobank.jp/word/%E4%BA%94%E3%81%A4-434405), inspected 2026-10-23. 五つ/いつつ is an independent counting headword.

Remaining evidence:

- Assess a counting-aloud example for 五/いつ, register and curriculum suitability; keep the original source pair.
- If considering 五つ/いつつ instead, check Master identity, lexical classification, meaning and translations before selecting any replacement.

## V170S005D000347 — 具 / つま

漢字ペディア lists out-of-table つま for 具. 大辞泉 separately attests a historical spouse sense under 具/ぐ. These facts do not jointly verify the exact 具/つま spouse pair, and they do not establish that the source character is a typo for 妻. The metalinguistic example reads ぐ and does not teach 具/つま.

Confidence: MEDIUM in these evidence findings and gaps, not approval. Proposed action: `HOLD_SOURCE_IDENTITY_WITHOUT_AUTOMATIC_WIFE_SUBSTITUTION`.

[漢字ペディア（日本漢字能力検定協会）](https://www.kanjipedia.jp/kanji/0001673700/), inspected 2026-10-23. The kanji entry lists つま among out-of-table readings. [デジタル大辞泉・精選版 日本国語大辞典（コトバンク）](https://kotobank.jp/word/%E5%85%B7-482058), inspected 2026-10-23. Historical spouse/companion senses occur under the ぐ headword.

Remaining evidence:

- UNVERIFIED: trace the exact original JMdict/Source005 spelling-reading-sense restrictions and sourceEntryId before deciding whether the pair is licensed.
- Obtain a lexical dictionary entry linking the exact 具/つま pair to the spouse sense, or document why a separate candidate is required; do not silently replace it with 妻.
- Resolve register and full bilingual example evidence for the selected lexical identity.

## V170S005D000376 — 児 / こ

漢字ペディア has a lexical 児/こ entry for a child/infant or one's child. 大辞泉 also includes 児 as a spelling under the noun こ. Bound-form-only is therefore too strong. The current sentence mentions the kanji with じ reading; it does not exemplify the source こ lexeme, and the compound-element-only gloss needs reassessment.

Confidence: HIGH in these evidence findings and gaps, not approval. Proposed action: `HOLD_FOR_ORDINARY_KO_EXAMPLE_AND_GLOSS_REVIEW`.

[漢字ペディア（日本漢字能力検定協会）](https://www.kanjipedia.jp/kotoba/0002864800), inspected 2026-10-23. The lexical entry is 児/こ with child and offspring senses. [デジタル大辞泉（コトバンク）](https://kotobank.jp/word/%E5%AD%90-3235), inspected 2026-10-23. The noun こ lists 子 and 児 spellings.

Remaining evidence:

- Author and independently review an ordinary 児/こ example with aligned Japanese/kana and EN/zh-TW translations.
- Reassess the compound-element-only gloss, orthographic register and curriculum fit, including existing 子/こ identity and sense coverage.

## V170S005D000396 — 事由 / じゆう

漢字ペディア explicitly supports 事由/じゆう, a reason sense and the 欠席の事由 collocation, while distinguishing a legal sense. The current reason-for-absence Japanese/kana and EN/zh-TW translations are semantically aligned by AI usage assessment. Dictionary attestation alone does not establish the intended curriculum level or every register claim.

Confidence: HIGH in these evidence findings and gaps, not approval. Proposed action: `RETAIN_ATTESTED_IDENTITY_PENDING_CURRICULUM_AND_REGISTER_REVIEW`.

[漢字ペディア（日本漢字能力検定協会）](https://www.kanjipedia.jp/kotoba/0002868600), inspected 2026-10-23. The entry supplies じゆう, ordinary reason and legal senses, and an absence-reason collocation.

Remaining evidence:

- UNVERIFIED: obtain curriculum-level evidence or an explicit suitability rationale; no JLPT membership is inferred from the dictionary.
- Review general reason versus legal sense coverage in both locales; formal-register suitability and translation alignment are AI usage judgments, not dictionary-certified curriculum approval.

## Coverage and export

```sh
npm run v170:export-ai-assessment -- ai-priority-lexical.json priority
```

The existing default/`duplicates` and `reading` selectors remain compatible. The V170-AI-EDITORIAL-ASSESSMENT-1 schema dispatches validation by exact authored batch. Source identity, full bilingual draft/risk snapshots and canonical collision evidence are checked against current data; exported records include the actual workbook sourceRef and source snapshot. Tampering or stale evidence requires reassessment, and export refuses overwrites.

This batch has **five scoped recommendations**, with **495 entries outside this scope**. Across the three disjoint batches there are **23 distinct entries with scoped AI recommendations and 477 without any**. Those 23 IDs exactly reconcile with the current source-reading-conflict inventory. **Zero full-entry approvals** exist; none of the 23 is counted as a completed full-entry review. All **500 editorial decisions remain PENDING** and all **63 risk records remain unresolved**. The 1,500 approved Master entries and 20 provisional practice batches remain unchanged.

These findings qualify the earlier remediation hypotheses: dictionary evidence prevents treating 詞/ことば or 児/こ as unattested, 五/いつ as necessarily bound-only, or 具 as an established typo for 妻. Existing blocked routes and required evidence remain in force. Separate dictionary statements are not automatically a verified spelling/reading/sense combination. No replacement candidate is selected or applied.

Dictionary attestation supports lexical evidence, not JLPT membership. Register, bilingual alignment and ordinary-example judgments beyond explicit dictionary statements are labelled AI usage judgments. Original Source005 pair/sense restrictions for 具/つま remain UNVERIFIED. Next work is full-entry assessment, with dictionary evidence, all Japanese/kana/romaji and both locales, curriculum rationale, collisions and traceability; scoped counts must not be relabelled as full review. No merge, tag, release, published-version change or promotion is authorized.
