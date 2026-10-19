# v1.70 — Contextual draft reading amendments

Status: provisional content amendments; independent editorial decisions remain pending.
Dictionary pages were inspected on 2026-10-19. Their evidence supports the reading
selected for these examples; it does not certify the full bilingual entry, JLPT
placement, lexical distinctness, or an approved vocabulary addition.

| Selection | Source reading retained | Draft reading / romanization | Dictionary evidence and context |
| --- | --- | --- | --- |
| V170S005D000151 改定 | かいじょう | かいてい / kaitei | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E6%94%B9%E5%AE%9A-458041): use the contemporary reading for revising rules. The source reading is also documented historically. |
| V170S005D000176 破れる | われる | やぶれる / yabureru | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E7%A0%B4%E3%82%8C%E3%82%8B-649020): intransitive tearing, matching the paper example. |
| V170S005D000198 机 | つき | つくえ / tsukue | [漢字ペディア](https://www.kanjipedia.jp/kotoba/0001184800): the standalone desk reading matches the example. |
| V170S005D000217 鬼 | き | おに / oni | [漢字ペディア](https://www.kanjipedia.jp/kotoba/0001230200): the standalone ogre in a folktale; キ is a valid reading in other contexts. |
| V170S005D000238 境 | きょう | さかい / sakai | [漢字ペディア](https://www.kanjipedia.jp/sakuin/doukunigi/items/0002556100): a standalone boundary; compounds such as 境界 retain their own readings. |
| V170S005D000272 極める | きめる | きわめる / kiwameru | [漢字ペディア](https://www.kanjipedia.jp/kotoba/0001580300): the reading for reaching an extreme, applied to the mastery context. Other senses require separate review. |
| V170S005D000333 左右 | そう | さゆう / sayuu | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E5%B7%A6%E5%8F%B3-508717): the contemporary reading for looking left and right. そう remains a documented older reading. |
| V170S005D000366 酸味 | すみ | さんみ / sanmi | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E9%85%B8%E5%91%B3-514910): align romanization with さんみ already used in the example. すみ is also dictionary-attested and is not declared invalid. |

The amendments preserve `japanese`, `kana`, `sourceEntryId`, selection IDs, and
the original Japanese examples. `correctedKana` records the provisional contextual
reading separately. All eight romanizations now follow that reading; the 鬼 and 境
example kana are also amended. Other bilingual meanings and translations are
unchanged and remain pending review.

`v170-provisional-reading-amendments.js` checks the original headword, reading,
romanization, and example context before applying an amendment. It refuses to
apply to reviewed or validated content. No reviewer identity, validation flag,
linguistic risk resolution, editorial acceptance, or promotion is generated.
All 53 existing risk flags remain open, including these eight source-reading flags.

Verification: `tests/v170-provisional-reading-amendments.test.js` checks the eight
contextual readings, source preservation, dictionary locators, drift rejection,
and pending status. Strict browser-generation CI compares the generated records
with the live workbook; the all-500/all-20 practice regression remains required.
