# v1.70 — Contextual draft reading amendments

Status: provisional content amendments; independent editorial decisions remain pending.
Dictionary pages were inspected on 2026-10-19. Their evidence supports the reading
selected for these examples; it does not certify the full bilingual entry, JLPT
placement, lexical distinctness, or an approved vocabulary addition.

| Selection | Source reading retained | Draft reading / romanization | Dictionary evidence and context |
| --- | --- | --- | --- |
| V170S005D000144 我 | あれ | われ / ware | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E6%88%91-456341): align with われ explicitly quoted in the example; the pronoun means I/self, not demonstrative that. Historical あれ is also a first-person pronoun reading. |
| V170S005D000225 客 | かく | きゃく / kyaku | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E5%AE%A2-459984): align romanization with おきゃくさん in the guest example. かく remains dictionary-attested literary usage. |
| V170S005D000273 結う | いう | ゆう / yuu | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E7%B5%90%E3%81%86-650165): use the headword reading for tying hair; the dictionary also records the alternative いう form. |
| V170S005D000290 門 | と | もん / mon | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E9%96%80-143120): choose もん for the gate one passes through; source と remains preserved for separate adjudication. |
| V170S005D000230 弓 | ゆ | ゆみ / yumi | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E5%BC%93-145366): use the standalone bow reading; ゆ is documented chiefly as a compound-forming reading, not declared nonexistent. |
| V170S005D000151 改定 | かいじょう | かいてい / kaitei | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E6%94%B9%E5%AE%9A-458041): use the contemporary reading for revising rules. The source reading is also documented historically. |
| V170S005D000176 破れる | われる | やぶれる / yabureru | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E7%A0%B4%E3%82%8C%E3%82%8B-649020): intransitive tearing, matching the paper example. |
| V170S005D000198 机 | つき | つくえ / tsukue | [漢字ペディア](https://www.kanjipedia.jp/kotoba/0001184800): the standalone desk reading matches the example. |
| V170S005D000217 鬼 | き | おに / oni | [漢字ペディア](https://www.kanjipedia.jp/kotoba/0001230200): the standalone ogre in a folktale; キ is a valid reading in other contexts. |
| V170S005D000238 境 | きょう | さかい / sakai | [漢字ペディア](https://www.kanjipedia.jp/sakuin/doukunigi/items/0002556100): a standalone boundary; compounds such as 境界 retain their own readings. |
| V170S005D000272 極める | きめる | きわめる / kiwameru | [漢字ペディア](https://www.kanjipedia.jp/kotoba/0001580300): the reading for reaching an extreme, applied to the mastery context. Other senses require separate review. |
| V170S005D000333 左右 | そう | さゆう / sayuu | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E5%B7%A6%E5%8F%B3-508717): the contemporary reading for looking left and right. そう remains a documented older reading. |
| V170S005D000366 酸味 | すみ | さんみ / sanmi | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E9%85%B8%E5%91%B3-514910): align romanization with さんみ already used in the example. すみ is also dictionary-attested and is not declared invalid. |
| V170S005D000219 義兄 | あに | ぎけい / gikei | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E7%BE%A9%E5%85%84-473096): align romanization with the dictionary headword reading already used in the brother-in-law example. Source alternatives remain pending adjudication. |
| V170S005D000220 義姉 | あね | ぎし / gishi | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E7%BE%A9%E5%A7%89-473470): align with the sister-in-law example reading. |
| V170S005D000221 義弟 | おとうと | ぎてい / gitei | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E7%BE%A9%E5%BC%9F-474878): align with the younger brother-in-law example reading. |
| V170S005D000222 義母 | はは | ぎぼ / gibo | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E7%BE%A9%E6%AF%8D-475582): align with the mother-in-law example reading; the dictionary includes other non-biological mother relationships. |
| V170S005D000223 義妹 | いもうと | ぎまい / gimai | [大辞泉・日本国語大辞典](https://kotobank.jp/word/%E7%BE%A9%E5%A6%B9-475672): align with the younger sister-in-law example reading. |

The amendments preserve `japanese`, `kana`, `sourceEntryId`, selection IDs, and
the original Japanese examples. `correctedKana` records the provisional contextual
reading separately. All eighteen romanizations now follow that reading; the 鬼 and 境
example kana are also amended. Other bilingual meanings and translations are
unchanged and remain pending review.

`v170-provisional-reading-amendments.js` checks the original headword, reading,
romanization, and example context before applying an amendment. It refuses to
apply to reviewed or validated content. No reviewer identity, validation flag,
linguistic risk resolution, editorial acceptance, or promotion is generated.
All 63 tracked risk entries remain open, including these eighteen source-reading flags and the example-reading flag below.

Verification: `tests/v170-provisional-reading-amendments.test.js` checks the eighteen
contextual readings, source preservation, dictionary locators, drift rejection,
and pending status. Strict browser-generation CI compares the generated records
with the live workbook; the all-500/all-20 practice regression remains required.


## Additional example-kana repair

V170S005D000136 retains source 花鳥/かちょう and Japanese example
`この絵には花鳥が描かれています。`. Its kana is now
`この えには かちょうが えがかれて います。`, replacing the missing-kana
form `えがれて`. The [dictionary entry for 描く](https://kotobank.jp/word/%E6%8F%8F%E3%81%8F-444016)
(accessed 2026-10-19) supports えがく as a godan verb. The existing Conjugation
Engine supplies CF011 描かれる/えがかれる, followed by CF009
描かれて/えがかれて for the derived ichidan passive. This does not create a
new grammar or conjugation entity or declare the alternative reading かく invalid.

`tests/v170-example-kana-repair.test.js` verifies that derivation, the authored
and browser readings, source identity, pending flags, and localized notices.
The newly tracked `EXAMPLE_READING_REQUIRES_REVIEW` flag persists after the
provisional repair. Independent reviewers must validate the entire example;
the amendment is not a risk-resolution decision. The tracked total rises from
53 to 54 because this previously unflagged issue is now included.


## 我 and 弓 provisional repair (2026-10-19)

The 我 draft previously glossed its source あれ as the demonstrative that, but the dictionary documents 我/あれ as a historical first-person pronoun. Its example already explicitly quotes われ. The draft now uses われ/ware and aligned EN I/self and zh-TW 我/自己 glosses marked as a literary pronoun. The Japanese example and its translations remain unchanged; it is still a metalinguistic example requiring editorial adjudication, not a claim of everyday register or curriculum suitability.

The standalone 弓 example now uses ゆみを instead of ゆを, with yumi romanization and contextual kana ゆみ. The original source ゆ remains unchanged and is dictionary-attested chiefly in compounds. The existing archery meanings and translations remain unchanged.

Both previously unflagged entries now retain SOURCE_READING_CONFLICT flags despite these authored repairs. Current triage is 63 unresolved entries with 64 reasons: 23 source-reading, 8 orthographic, 30 surface, 1 example-reading and 2 meaning reasons; 詞 has overlapping reading/surface reasons. No production editorial decision or resolution was supplied. Old dossiers containing either changed entry must be regenerated and reviewed against current content.


## 客, 結う and 門 contextual alignment (2026-10-19)

The 客 draft now uses kyaku and contextual きゃく, matching お客さん/おきゃくさん already present in its example. The bilingual guest/visitor gloss no longer describes the selected contextual reading as rare; source かく remains intact. The 結う hair-tying example now uses ゆう/yuu and かみを ゆう, while preserving original source いう. The 門 example now uses もん/mon and おおきな もんを, while preserving original source と. Japanese examples and their bilingual translations are unchanged.

These three previously unflagged entries now carry persistent SOURCE_READING_CONFLICT flags, increasing the tracked inventory from 56 to 59 (23 source-reading, 8 orthographic, 27 surface and 1 example-reading). None was approved or resolved by the amendments. Existing dossier snapshots for the affected records must be regenerated before review import.
