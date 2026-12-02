# 詞/ことば: two inspected contextual attestations

**GPT-6 AI evidence supplement**, inspected 2026-10-25, agent Codex; exact serving-model identifier not exposed. Scope: **one already-assessed entry, two specific source contexts**. Selection `V170S005D000286`, Source005:1264540. This adds **zero full-entry assessments or distinct-entry coverage**. Its full-entry recommendation remains `DEFER_FOR_EVIDENCE`; editorial decision remains PENDING.

## What was inspected

| Source | Short explicit-reading occurrence | Evidence boundary |
| --- | --- | --- |
| [森林太郎『新訳源氏物語』初版の序, Aozora transcription](https://www.aozora.gr.jp/cards/000129/files/13201_17873.html) | 詞（ことば）から意に達する | The rendered text dates itself to January 1912. Its footer reports 河出書房新社「源氏物語上巻　日本文学全集1」, first edition 1965-06-03 and 24th edition 1971-07-15. These are transcription metadata; no printed edition or manuscript was inspected. |
| [日本伝統俳句協会「俳句入門講座-1」](https://haiku.jp/tsukuru/2430/) | 四季の詞(ことば) | The article reports publication on 2017-10-02 and explains seasonal-word terminology in haiku. This is a contemporary domain-specific primary article, not a general-frequency sample or dictionary entry. |

Both excerpts show 詞 as an independent lexical element with an explicit ことば reading, rather than the 詞 element of 歌詞/かし. The historical passage discusses reaching meaning through wording; the contemporary occurrence concerns haiku seasonal terms. These contexts strengthen exact form/reading attestation while leaving general learner presentation and curriculum placement undecided.

The association article's reading uses decomposed dakuten: `ことは\u3099`. The evidence retains those original code points and records explicit NFC comparison to `ことば`. Neither the source quotation nor Source005 reading is silently rewritten. The Aozora excerpt is inspected rendered transcription text, not a claim of physical-edition verification.

## What remains unresolved

The current draft is still `歌詞をノートに書きました。` / `かしを ノートに かきました。`. It illustrates 歌詞, not standalone 詞/ことば. Both `SOURCE_READING_CONFLICT` and `HEADWORD_SURFACE_REQUIRES_INSPECTION` remain. The unchanged mechanical audit still has **497 supported surfaces / three controlled compound-only gaps**; external occurrences do not repair a retained current example.

No replacement example, corrected gloss, canonical substitution or new proposal is applied. General modern frequency, appropriate literary/variant presentation, comparison with existing Master 言葉, selected-sense/curriculum decisions and original Source005 licensing remain pending. The earlier dictionary citation and its 2026-10-24 inspection date are preserved; these two additional primary citations carry their actual 2026-10-25 inspection date. Neither is relabelled as dictionary certification of the current bilingual example.

## Implementation and verification

The existing batch-16 full-entry report carries a separate `lexicalContextEvidence` supplement under `headwordKana`. Its original full-entry date remains 2026-10-24; the supplement records its own 2026-10-25 inspection date, GPT-6 AI identity and baseline commit. Coverage and the owner packet expose `lexicalContextEvidenceSelectionIds` containing only this entry. JSON retains complete context metadata; Markdown shows the two short excerpts, inspected URLs and scope warning.

Validation requires the exact source pair, two contexts, provenance/types/dates, printed-edition limitation, original Unicode, both current flags, no proposed content changes, false source-licensing/current-example/curriculum approval and mandatory deferral. Regressions reject broadening domain evidence into general usage, converting transcription metadata into print inspection, changing quotes or reading code points, erasing provenance/flags, inventing dictionary licensing, or using the supplement to reject or approve the entry. Native CI checks the real source-bound report, current example and unchanged flags, plus the full corpus, batches, editorial/remediation gates and artifact exports.

All **26 portable AI test files** pass locally; final-commit full Node 22 push and PR CI is required for native source verification. Existing scope remains **500 full-entry AI assessments / 500 distinct entries**, primary recommendations **80 accept / six correct / 221 defer / 193 reject**, **46 unapplied proposal-bearing entries** with four revised versions, and **five separately scoped orthographic recommendations**. One evidence supplement does not make 501 full-entry assessments.

Approved Master **1,500**; provisional entries **500**; selectable practice batches **20**; editorial decisions PENDING **500**; unresolved risks **63 entries / 64 assignments**. All five priority full-entry cases remain AI deferrals. No human review, editorial ACCEPT, source/draft change, risk closure, merge, tag, release, version change or promotion is performed.
