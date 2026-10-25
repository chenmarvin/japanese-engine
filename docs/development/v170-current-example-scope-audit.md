# Current-example scope audit: surface presence is limited evidence

The mechanical surface checker formerly labelled a literal substring match `DICTIONARY`. A visible headword alone cannot establish dictionary verification or ordinary lexical use: current 具 and 児 sentences discuss characters with different readings, and current 五 occurs inside 五つ. The checker now labels literal matches `LITERAL_SURFACE` and explicitly scopes every result to mechanical evidence. Dictionary and lexical-usage verification flags are false **for this checker only**; recorded dictionary citations and AI recommendations remain intact.

## Exact audit scope

All **500 current draft examples** receive mechanical scope annotations. The **11 controlled classifications** compile findings already recorded in the existing full-entry GPT-6 AI assessments; they are not new linguistic assessments or dictionary lookups.

| Current-example scope | Count | Controlled entries |
| --- | ---: | --- |
| Form/orthography mention only | 7 | 我, 公苑, 再, 具, 阪, 児, 土圭 |
| Compound-only gap | 3 | 虚 in 虚偽, 公 in 公園, 詞 in 歌詞 |
| Numeral lexeme only | 1 | 五/いつ in current 五つ/いつつ |
| Surface evidence with usage unclassified | 489 | No ordinary-usage conclusion is inferred. |

Mechanical evidence remains **497 valid surface-evidence cases / three controlled compound gaps**. That count includes the seven form mentions and one numeral lexeme and must not be reported as 497 linguistically validated examples. This audit verifies **zero ordinary lexical usages**, grants no dictionary/translation certification and closes no risk. The other 489 entries remain unclassified by this controlled scope detector; they are not automatically ordinary lexical uses or newly discovered failures.

The seven form-mention classifications already appear in full-entry Japanese-example rationales in batches 10, 17, 18, 19 and 20. Each controlled annotation retains its original source identity/kana, effective draft reading, exact current Japanese/kana snapshot and recorded assessment path. For 我, source あれ and the pre-existing contextual draft われ remain separate. Original source evidence is not rewritten.

## Controls and integration

`v170-current-example-scope.js` handles the eleven frozen current cases explicitly. It is not a general Japanese tokenizer, dictionary verifier or example-reading validator. Changed source references, spellings, readings, effective readings or current Japanese/kana snapshots require reassessment. Unknown examples receive an unclassified result; even an obvious-looking character mention outside the controlled inventory cannot become certified lexical usage.

The existing surface checker's valid/invalid behavior and conjugation/orthographic handling remain unchanged. The historical compound-evidence snapshots in full-entry reports retain their original two fields; the compatibility adapter avoids rewriting old AI plans, dates or evidence objects when the mechanical API adds scope metadata.

The read-only owner packet includes all 500 annotations and a summary. Markdown shows warnings on the eleven controlled entries and states that the other 489 usages remain unclassified. Existing full-entry recommendations, original/revised bilingual candidates, source/current snapshots, flags, citations and reading amendments stay unchanged. The annotations do not change the 46 unapplied content proposals or five priority AI deferrals.

Portable regressions audit the generated 500-entry fixture, stale controlled source/example/readings, false approval/certification, duplicate inventories, unknown examples and immutable inputs. The owner-packet test rejects forged lexical verification and checks all eleven visible warnings. Native integration separately compares all 500 annotations with the real workbook, source-bound full-entry reports and packet; the native report includes the eleven prior AI rationales and 489 unclassified IDs.

Full final-commit Node 22 push/PR CI must verify original Source005 data, all 500 entries/20 batches, unchanged generation, the complete suite, editorial/remediation gates and artifact export/upload. Tests establish mechanical controls and provenance, not independent linguistic accuracy.

New scope: **500 mechanical annotations / 11 controlled existing classifications / zero new linguistic, scoped or full-entry AI assessments / zero fresh lookups / zero new content proposals**. Existing scope remains 500 full-entry AI assessments, primary 80 accept / six correct / 221 defer / 193 reject, 46 scoped proposal rechecks with four revised candidates and the earlier orthography/詞/事由/児 supplements.

Approved Master **1,500**, provisional **500**, selectable batches **20**, editorial PENDING **500**, unresolved risks **63 entries / 64 assignments**, published version **1.60.0**. Original source licensing, matching examples, sense/variant/slot/curriculum and editorial adjudication remain pending. No source/draft correction, risk closure, human-review fabrication, editorial ACCEPT, merge, tag, release, version change or promotion is performed.
