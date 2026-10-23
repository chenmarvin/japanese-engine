# AI recommendation batch: three current canonical duplicates

Assessment date: 2026-10-23. Reviewer type: AI; reviewer ID: GPT-6; agent: Codex. The exact serving-model identifier is not exposed. This batch follows [the AI assessment policy](../v170-ai-linguistic-editorial-governance.md) and contains recommendations only, with no editorial decisions or risk closures.

| Selection | Original Source005 reading retained | Current draft identity | Existing Master | Recommendation and evidence |
| --- | --- | --- | --- | --- |
| V170S005D000198 机 | つき | 机 / つくえ | V000147 | REJECT_CANDIDATE for adding this current identity again. Its desk sense is already in Master. [漢字ペディア](https://www.kanjipedia.jp/kotoba/0001184800), inspected 2026-10-23, supports the standalone desk reading. |
| V170S005D000225 客 | かく | 客 / きゃく | V000758 | REJECT_CANDIDATE for the current additional identity. Guest overlaps the existing guest/customer entry. [大辞泉・精選版日本国語大辞典](https://kotobank.jp/word/%E5%AE%A2-459984), inspected 2026-10-23, also attests literary かく; that source reading is not invalidated or deleted. |
| V170S005D000272 極める | きめる | 極める / きわめる | V001437 | REJECT_CANDIDATE for an additional identical identity. Reconcile mastery/reaching-extremes senses with the existing entry rather than duplicating its canonical key. [漢字ペディア](https://www.kanjipedia.jp/kotoba/0001580300), inspected 2026-10-23, supports the selected headword/reading and reaching-a-limit sense. |

Confidence HIGH applies to the current exact canonical collision. It is not a high-confidence full-entry linguistic approval. This does not settle the original source readings, independently approve every bilingual nuance or example, or establish curriculum suitability. No replacement slot has been selected. Potential source alternatives and polysemy remain evidence tasks.

## Export and validation

```sh
npm run v170:export-ai-assessment -- ai-duplicate-assessment.json
```

The V170-AI-EDITORIAL-ASSESSMENT-1 report contains each actual sourceRef, full current source snapshot, original/proposed values, existing Master snapshot, citations, rationale, confidence, model limitations and remaining evidence. It reports 500 allocated entries, three scoped recommendations, 497 entries outside this batch and zero full-entry approvals. The authored expectations include the current bilingual drafts and Master content; content, risk, source or collision drift requires reassessment. Validation accepts JSON object-key reordering and rejects changed reports or stale source content. Export exclusively creates the requested file and never overwrites an existing one.

This schema validates separately authored batches: this three-record duplicate batch and the [15 contextual-reading recommendations](v170-ai-contextual-readings-2026-10-23.md). The default export remains this duplicate batch; append `reading` to export the contextual-reading batch. It is not a general importer that turns arbitrary model text into approved review decisions. AI records deliberately have no legacy editorial decision or linguistic disposition. Legacy manifests and risk resolution reject them; the test suite verifies that separation. Further assessment batches require separately authored evidence and coverage, not fabricated acceptance of the other 497 entries.

## Follow-up and invariant

Review proposed Master links and sense coverage, adjudicate the alternative source readings separately, and nominate distinct replacement candidates through the existing workflow before replacing any allocated slot. Source005, the 500-entry workbook, 20 practice batches and the 1,500-entry Master remain unchanged. All 500 editorial decisions and 63 linguistic risk records remain pending. No promotion, merge, tag or release is authorized by this report.
