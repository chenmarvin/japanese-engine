# Five priority orthography recommendations

Assessment date: **2026-10-24**. Reviewer type: **AI**; reviewer ID: **GPT-6**, agent Codex; exact serving-model identifier not exposed. These are **five new scoped AI recommendations**, all `DEFER_FOR_EVIDENCE`, under [AI editorial governance](../v170-ai-linguistic-editorial-governance.md). They add **zero full-entry assessments or distinct-entry coverage** and do not replace earlier lexical or full-entry reports.

## Inspected primary reference

The Agency for Cultural Affairs [official reading index](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/kanji/joyokanjisakuin/index.html) identifies its source as the **2010-11-30 常用漢字表**. Inspected the selected character entries and the text of the linked [official PDF](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/pdf/joyokanjihyo_20101130.pdf), including preface/use notes on PDF pages 1–2. Page numbers below are **one-based PDF pages**, not printed page labels. No original upstream JMdict entry was inspected through this reference.

The preface describes guidance for general modern writing. It does not impose blanket coverage on specialist or personal writing and does not deny historical written usage. Its examples illustrate use; they do not constitute an exhaustive dictionary, vocabulary syllabus or JLPT list. Consequently, main-column omission cannot justify an automatic linguistic rejection, and inclusion cannot establish editorial acceptance.

## Exact five-entry scope

| Source identity | Main reading-column observation | PDF page | GPT-6 AI recommendation and remaining issue |
| --- | --- | --- | --- |
| 詞/ことば — `V170S005D000286`, Source005:1264540 | 詞 lists シ; standalone ことば is absent from that column. | 66 | Keep dictionary-attested ことば separate from the standard reading column. Current 歌詞/かし remains compound-only evidence; review a matching example, literary/variant scope and existing Master 言葉 linkage. |
| 五/いつ — `V170S005D000291`, Source005:1268060 | 五 lists ゴ, いつ and いつつ. The example associated with いつ is 五日. | 51 | **Do not classify いつ as out-of-table.** This does not turn current 五つ into standalone 五/いつ evidence or approve the unapplied counting-aloud proposal. Numeral segmentation and curriculum linkage remain pending. |
| 具/つま — `V170S005D000347`, Source005:1294330 | 具 lists グ; つま is absent from that column. | 42 | Main-column omission does not refute dictionary reading attestation or resolve spouse-sense licensing. Original Source005 restrictions remain unreconstructed; retain the current ぐ mention and pending flag, with no automatic 妻 substitution. |
| 児/こ — `V170S005D000376`, Source005:1307770 | 児 lists ジ and ニ; standalone こ is absent from those columns. | 67 | Independent こ noun attestation remains valid evidence. Compound/name notes do not license a standalone reading or establish bound-only status. Existing proposed noun example, orthographic/register choice and Master 子 linkage remain pending. |
| 事由/じゆう — `V170S005D000396`, Source005:1314510 | 事 lists ジ/ズ/こと; 由 lists ユ/ユウ/ユイ/よし. **事由 itself is an example under ユウ.** | 67, 149 | Orthographic support includes an explicit word example, beyond an inferred component combination. Formal/legal sense, bilingual translations, 理由 overlap and curriculum suitability still require separate adjudication; no JLPT level is inferred. |

All five original identities/readings, bilingual drafts, canonical blockers and source-reading flags remain unchanged. Earlier dictionary evidence, the 具 current-mirror restriction, original UNVERIFIED citations and all unapplied proposals remain separate and intact. This report neither reconstructs original source licensing nor treats an official writing reference as dictionary certification of examples/translations.

## Export, controls and handoff

```sh
npm run v170:export-ai-assessment -- priority-orthography.json priority-orthography
```

The path must be new; export refuses overwrites. The separate batch ID is `V170-AI-PRIORITY-ORTHOGRAPHY-001`, with scope `PRIORITY_ORTHOGRAPHY_ONLY`. It uses the existing AI recommendation schema and is rejected by legacy editorial/risk decision APIs. Current source/draft/risk/canonical snapshots are validated through the existing five-case lexical producer; native integration additionally matches every original/source/collision snapshot against its real full-entry report. Stale identity, translations, examples, risk flags or collision evidence require reassessment.

Regressions reject changing 五 to an unlisted-reading finding, erasing the explicit 事由 example, conflating nonlisting with rejection, inventing JLPT/curriculum or source-sense licensing, relabelling the reviewer as human, manufacturing editorial ACCEPT, changing PDF provenance/pages, erasing flags or replacing 具 with 妻. Native CI verifies unchanged Master/workbook/readiness and all five full-entry deferrals.

Development-branch CI exports `priority-orthography.json` beside the existing owner packet's JSON and Markdown and hashes all three files. All five observations overlap the existing 500 full-entry records; **495 entries are outside this new scope**, rather than unassessed overall. The owner packet's existing full-entry recommendations and 46 scoped proposal rechecks are not rewritten by this supplement.

Full-entry totals remain **500 / 500 distinct entries**, primary AI recommendations **80 accept / six correct / 221 defer / 193 reject**. The 46 proposal-bearing entries remain unapplied; four revised versions remain within those 46. Approved Master **1,500**, provisional entries **500**, selectable batches **20**, editorial decisions PENDING **500**, unresolved risks **63 entries / 64 assignments**. Five new scoped orthographic recommendations do not make 505 distinct entries or constitute five new full-entry reviews.

Remaining work: original 具 selected-sense licensing; matching example and variant/curriculum decisions for the priority cases; modern 最后 display/source/curriculum decisions; all 46 unapplied proposals and all pending editorial decisions. No merge, tag, release, published-version change or promotion is authorized or performed.
