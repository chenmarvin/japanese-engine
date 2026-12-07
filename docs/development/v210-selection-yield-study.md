# v2.10 selection-yield study (F21-006)

Status: completed 2026-12-07. Data and computation: `web/data/v210-selection-study.js` (tested by `tests/v210-selection-study.test.js`). The judgements were made by Claude Opus 5.5 (AI). They are evidence for choosing a method only: no judged word is learner-facing or goes into Master in v2.10 (AC-F21-006-04). The recommendation in section 5 is for the owner to decide in the next vocabulary release's requirements (AC-F21-006-05).

## 1. Question

v2.00 selected about 17% of the Source006 candidates it judged; v1.90 selected 47%. Further down the newspaper-frequency ranking, most candidates are journalese or above N3. Would a different ordering of the same evidence reach more of the words a learner needs?

## 2. Method

- **Evidence:** Source006 (`v190-source-snapshot-006.js`, JMdict with priority markers), unchanged; its records hash is checked (AC-F21-006-01). The v1.90 and v2.00 selections are untouched.
- **Pool:** the 14,160 ranked candidates from position 6,110 onward (where v2.00 stopped judging), minus 54 that are now in Master under some spelling: **14,106 candidates**.
- **Orderings compared (AC-F21-006-02):**
  - **A, CONTINUE:** the current method. Candidates stay in newspaper-frequency rank order, continuing from position 6,110.
  - **B, BAND49:** band 49 first. These candidates carry the news1 or ichi1 marker but have no newspaper frequency rank. They are kept in their existing order (strongest markers first).
  - **C, ICHI1:** every candidate with the ichi1 marker (JMdict's evidence that a word is in a basic-vocabulary list), in rank order.
- **Sample:** the first 300 candidates of each ordering, i.e. the words the next expansion would actually reach first. The three samples share only 3 candidates, so 897 candidates were judged, each with the v1.90/v2.00 codes.
- **Same-word check:** two picks turned out to be Master words written in kana (素晴らしい = V000889 すばらしい, 下さる = V000769 くださる) and are coded M. Every other pick with the same reading as a Master word was checked by hand and is a different word (for example 学期 and 楽器, 硬貨 and 効果).

## 3. Results (AC-F21-006-03)

| Ordering | Pool | Sample positions | Selected | Rate | Levels (N5/N4/N3) | Main skip reasons |
| --- | --- | --- | --- | --- | --- | --- |
| A CONTINUE | 14,106 | 6,110–6,409 | 16 | 5.3% | 0 / 0 / 16 | above N3 180, journalese 63, compound 24 |
| B BAND49 | 1,874 | 13,453–13,754 | 249 | 83.0% | 5 / 39 / 205 | above N3 27, other (unclear headword) 15, dated 7 |
| C ICHI1 | 4,300 | 6,110–7,336 | 166 | 55.3% | 2 / 7 / 157 | above N3 115, journalese 8, other 5 |

Examples of selected words:

- A: 検索, 手助け, 祖父母, 送料, 新品, 飼い主.
- B: mostly everyday loanwords: ニュース, ノート, サッカー, ジュース, チャンス, スケジュール, インタビュー; also 通す, その他.
- C: everyday kanji words: 運動会, 学期, 居酒屋, 決心, 削除, 薬局, 虫歯, 燃える, 積む, 余る, 目 (eye), 本屋.

**How much is left to find (an upper bound).** Selection rates fall further down every ordering, so if each sample's rate held for its whole ordering, the remaining selectable words would be at most about 750 under A, 1,555 under B and 2,379 under C. B and C overlap: some band-49 candidates also carry ichi1.

## 4. Findings

1. **The newspaper ranking is exhausted.** Continuing it (A) yields about 1 word in 19, all N3, and the reviewer would spend most of the time rejecting journalese (仮処分, 外郭団体, 検察庁) and advanced vocabulary.
2. **Master is missing everyday loanwords.** Master has only 99 katakana headwords, almost all N5. Band 49 is mostly loanwords: JMdict gives them the ichi1 or gai1 marker but no newspaper frequency rank, so the v1.90/v2.00 method placed them after position 13,453 and never reached them. Basic words such as ニュース, ノート, ハンカチ, ネクタイ and バター (proposed N5), and サッカー, ジュース and パスポート (proposed N4), are not in Master.
3. **Master is missing some basic kanji words too.** Their newspaper rank is low even though they are everyday words, for example 目 (position 6,537), 泊まる (11,193) and 匂い (11,226). The same gap showed up in F21-005, where usage notes name 目, 米, 泊まる and 匂い as partner words that Master lacks.
4. **Loanwords need a headword rule.** 15 of the band-49 skips are loanwords whose JMdict headword is an old kanji spelling of a word normally written in katakana (型録 for カタログ, 馬穴 for バケツ, 弗 for ドル). JMdict marks these "usually kana" (uk). If such words used their kana form as the headword, most of the 15 would be selectable.

## 5. Recommendation for the next vocabulary expansion (for the owner to decide)

- **Ordering:** change to an ichi1-first ordering that includes band 49: first the candidates with ichi1, then band 49, each in its existing order. Stop using pure newspaper rank. This gives 55–83% selection in the first samples, against 5% for the current method.
- **Headword rule:** for a JMdict entry marked "usually kana", use the kana form as the headword (カタログ, バケツ). This needs an owner decision because it changes how headwords are chosen.
- **Levels:** the new orderings reach N5 and N4 words that are missing from Master (about 15% of B's selections). They would be promoted with the existing gap labels (`N5-gap-provisional`, `N4-gap-provisional`), as in v1.90 and v2.00.
- **Size:** at these rates a 750-word expansion would need about 1,000–1,400 judged candidates rather than v2.00's 4,109. The judging effort per word is lower, and owner review stays at about 19 sheets.
- **Source:** no new source snapshot is needed. Source006 still holds the evidence; the change is only in how it is ordered.
