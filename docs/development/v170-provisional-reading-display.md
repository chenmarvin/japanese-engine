# Provisional kana lookup and reading display

The 500-entry preview now supports kana lookup and shows a labelled **draft reading** on vocabulary cards, practice questions and answer feedback. Previously original Source005 kana was absent from the browser search data, and cards showed kana only for amended readings. Searching `えんかつ` now finds 円滑; `エンカツ` and half-width `ｴﾝｶﾂ` find the same entry.

## Source and draft readings

The browser generator exports an immutable `sourceReadings` index keyed by all 500 stable selection IDs. Each value comes directly from the current workbook's original `kana`, separate from the existing draft records and their review snapshots. The draft reading is the existing `correctedKana` when present, otherwise the original source reading. A missing original reading fails rather than guessing from romaji or an example.

All 18 existing provisional reading amendments show both readings, with distinct localized labels. For example, 左右 shows draft `さゆう` and original source `そう`; either reading is searchable. Original katakana, such as サボる, remains unchanged. Hiragana/katakana, width and case normalization affect lookup only; they do not rewrite evidence or display text. Search also includes the existing example kana.

The five priority cases retain their original readings and pending warnings. Displaying `つま` for 具 does not establish spouse-sense licensing; its current `ぐ` character-mention example remains separate and unresolved. Draft reading labels do not assert linguistic correctness. All existing risk notices remain on cards, questions and feedback in English, Traditional Chinese and bilingual modes.

## Verification

`tests/v170-generate-browser-drafts.test.js` checks every generated original reading against the real workbook, exact 500-ID coverage, immutable index, all 18 amendments, existing risk arrays and unchanged Master content. With `V170_REQUIRE_GENERATED_BROWSER=1`, it also requires the checked-in browser file to equal native generation. CI emits `V170_BROWSER_READING_SUMMARY` with the verified scope and false mutation/approval claims.

`tests/v170-practice-batches-interaction.test.js` exercises all 500 questions across all 20 selectable batches, kana lookup, card/question/feedback reading display, localization, original-versus-amended labels, normalization, escaped reading text, missing-reading rejection and the existing session/retry/completion controls. Practice still records no persistent progress.

The local workspace lacks original frozen Source005 modules. Its portable generated fixture is not native source verification; final-commit full Node 22 push and PR CI must verify real generation, the complete suite, editorial/remediation controls and review artifact upload.

## Editorial boundary

This change adds **zero linguistic assessments**, applies no vocabulary corrections, and issues no editorial decisions. Existing scope remains 500 full-entry GPT-6 **AI recommendations**, 46 scoped unapplied proposal rechecks and four revised versions within those 46. Primary recommendations remain 80 accept / six correct / 221 defer / 193 reject; none is editorial ACCEPT.

Approved Master remains **1,500**, provisional entries **500**, selectable batches **20**, editorial decisions PENDING **500**, and unresolved risks **63 entries / 64 assignments**. All five priority cases retain AI deferral. Original Source005 gloss/sense restrictions remain unreconstructed; fresh direct upstream retrieval failed. No merge, tag, release, version change or promotion is performed.
