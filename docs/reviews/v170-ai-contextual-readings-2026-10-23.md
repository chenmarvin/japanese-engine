# AI contextual-reading recommendations: 15 entries

Assessment date: 2026-10-23. Reviewer type: AI; reviewer ID: GPT-6; agent: Codex. The exact serving-model identifier is not exposed. This batch follows [the AI assessment policy](../v170-ai-linguistic-editorial-governance.md). All recommendations are **AI_RECOMMEND_ACCEPT for CONTEXTUAL_READING_ONLY**, with **DEFER_FOR_EVIDENCE for full-entry review**. HIGH confidence applies to the selected dictionary-attested reading, not the entire entry.

| Selection / headword | Original reading retained | Selected draft reading | Dictionary and scoped rationale |
| --- | --- | --- | --- |
| V170S005D000144 我 | あれ | われ / ware | [Dictionary](https://kotobank.jp/word/%E6%88%91-456341), inspected 2026-10-23. Align the pronoun reading with われ explicitly quoted in the example; the bilingual gloss is I/self, not the demonstrative that. The dictionary also documents the historical first-person あれ reading. |
| V170S005D000151 改定 | かいじょう | かいてい / kaitei | [Dictionary](https://kotobank.jp/word/%E6%94%B9%E5%AE%9A-458041), inspected 2026-10-23. Use the contemporary revision reading in this rules example; the dictionary also documents historical かいじょう. |
| V170S005D000176 破れる | われる | やぶれる / yabureru | [Dictionary](https://kotobank.jp/word/%E7%A0%B4%E3%82%8C%E3%82%8B-649020), inspected 2026-10-23. Use the intransitive tearing reading for paper in the supplied example. |
| V170S005D000217 鬼 | き | おに / oni | [Dictionary](https://www.kanjipedia.jp/kotoba/0001230200), inspected 2026-10-23. Use the standalone ogre reading in the folktale example; キ remains a valid compound reading. |
| V170S005D000219 義兄 | あに | ぎけい / gikei | [Dictionary](https://kotobank.jp/word/%E7%BE%A9%E5%85%84-473096), inspected 2026-10-23. Align romanization to the dictionary headword reading already used in this brother-in-law example; source alternatives remain pending adjudication. |
| V170S005D000220 義姉 | あね | ぎし / gishi | [Dictionary](https://kotobank.jp/word/%E7%BE%A9%E5%A7%89-473470), inspected 2026-10-23. Align romanization to the dictionary headword reading already used in this sister-in-law example; source alternatives remain pending adjudication. |
| V170S005D000221 義弟 | おとうと | ぎてい / gitei | [Dictionary](https://kotobank.jp/word/%E7%BE%A9%E5%BC%9F-474878), inspected 2026-10-23. Align romanization to the dictionary headword reading already used in this brother-in-law example; source alternatives remain pending adjudication. |
| V170S005D000222 義母 | はは | ぎぼ / gibo | [Dictionary](https://kotobank.jp/word/%E7%BE%A9%E6%AF%8D-475582), inspected 2026-10-23. Align romanization to the dictionary headword reading already used in this mother-in-law example; source alternatives remain pending adjudication. |
| V170S005D000223 義妹 | いもうと | ぎまい / gimai | [Dictionary](https://kotobank.jp/word/%E7%BE%A9%E5%A6%B9-475672), inspected 2026-10-23. Align romanization to the dictionary headword reading already used in this sister-in-law example; source alternatives remain pending adjudication. |
| V170S005D000230 弓 | ゆ | ゆみ / yumi | [Dictionary](https://kotobank.jp/word/%E5%BC%93-145366), inspected 2026-10-23. Use the standalone archery noun reading ゆみ in this example; the dictionary also documents ゆ chiefly as a compound-forming reading. |
| V170S005D000238 境 | きょう | さかい / sakai | [Dictionary](https://www.kanjipedia.jp/sakuin/doukunigi/items/0002556100), inspected 2026-10-23. Use the standalone boundary reading in this sentence; do not generalize to compounds such as 境界. |
| V170S005D000273 結う | いう | ゆう / yuu | [Dictionary](https://kotobank.jp/word/%E7%B5%90%E3%81%86-650165), inspected 2026-10-23. Use the dictionary headword reading ゆう for tying hair in this contemporary example; the dictionary also documents the alternative いう form. |
| V170S005D000290 門 | と | もん / mon | [Dictionary](https://kotobank.jp/word/%E9%96%80-143120), inspected 2026-10-23. Use the dictionary gate reading もん in this passage-through-a-gate example; preserve source と for separate contextual adjudication. |
| V170S005D000333 左右 | そう | さゆう / sayuu | [Dictionary](https://kotobank.jp/word/%E5%B7%A6%E5%8F%B3-508717), inspected 2026-10-23. Prefer the contemporary left-and-right reading here; そう is also a documented older reading. |
| V170S005D000366 酸味 | すみ | さんみ / sanmi | [Dictionary](https://kotobank.jp/word/%E9%85%B8%E5%91%B3-514910), inspected 2026-10-23. Align the headword romanization to さんみ already used in the example; すみ is also a dictionary-attested reading. |

The five 義 kinship readings are dictionary headword readings for the selected examples. Their complete in-law, step/adoptive or sworn-relationship sense coverage and aligned English/Traditional Chinese glosses remain evidence tasks. 我 uses a quoted reading example; this does not establish ordinary pronoun usage or register suitability. 門 also permits かど; this batch does not claim もん is the only valid gate reading. Historical/alternative あれ, かいじょう, ゆ, いう, そう and すみ remain preserved and require separate source adjudication. No original reading is declared invalid by this batch.

## Export and validation

```sh
npm run v170:export-ai-assessment -- ai-contextual-readings.json reading
```

The default or explicit `duplicates` selector still exports the [three duplicate recommendations](v170-ai-canonical-duplicates-2026-10-23.md). Both reports use V170-AI-EDITORIAL-ASSESSMENT-1 with distinct batch IDs. Validation binds each separately authored batch to current source identity, full bilingual draft/risk snapshots and current canonical collisions. This batch additionally binds the original amendment metadata. It rejects tampering, changed scope/provenance and stale content; export refuses overwrites and invalid batch selectors. It is not an arbitrary AI-output importer.

This batch contains **15 recommendations out of 500 allocated entries**, leaving **485 outside this particular scope**. Combined with the disjoint three-record duplicate batch, **18 distinct entries have a scoped recommendation and 482 have none**. These 18 IDs exactly cover the contextual amendment inventory. This is not full-entry assessment coverage: **zero full-entry approvals**, all **500 editorial decisions PENDING**, all **63 linguistic risks unresolved**. The other five source-reading-conflict entries remain outside these recommendations.

Legacy editorial manifests and risk-resolution APIs reject these recommendation records. Source005, draft content, 20 practice batches, allocation and the 1,500-entry Master remain unchanged. The report neither applies a correction nor closes a risk, replaces a slot or authorizes promotion, merge, tag or release.
