# v1.70 Source005 reading-conflict adjudication plan

Status: **editorial candidates only**. No reviewer approval, vocabulary promotion, or release authorization is implied.

The 23 SOURCE_READING_CONFLICT records in the provisional 500-word workbook must be reviewed against independent Japanese dictionary evidence. The original Source005 spelling, reading, sourceRef and selectionId must remain traceable. A contextually plausible correctedKana is not itself proof of approval.

## Evidence-first worklist

| Selection ID suffix | Headword | Source reading | Provisional contextual reading | Next verification |
| --- | --- | --- | --- | --- |
| 000144 | 我 | あれ | われ | Verify literary first-person sense and register |
| 000151 | 改定 | かいじょう | かいてい | Verify contemporary rules-revision sense |
| 000176 | 破れる | われる | やぶれる | Verify paper-tearing sense and conjugation |
| 000198 | 机 | つき | つくえ | Verify standalone desk noun |
| 000217 | 鬼 | き | おに | Distinguish standalone noun from compound reading |
| 000219 | 義兄 | あに | ぎけい | Verify kinship meaning and pronunciation |
| 000220 | 義姉 | あね | ぎし | Verify kinship meaning and pronunciation |
| 000221 | 義弟 | おとうと | ぎてい | Verify kinship meaning and pronunciation |
| 000222 | 義母 | はは | ぎぼ | Verify kinship meaning and pronunciation |
| 000223 | 義妹 | いもうと | ぎまい | Verify kinship meaning and pronunciation |
| 000225 | 客 | かく | きゃく | Distinguish standalone guest reading from honorific お客さん |
| 000230 | 弓 | ゆ | ゆみ | Verify standalone archery noun |
| 000238 | 境 | きょう | さかい | Verify standalone boundary noun |
| 000272 | 極める | きめる | きわめる | Verify mastery sense and inflection |
| 000273 | 結う | いう | ゆう | Verify contemporary hair-tying usage and alternate reading |
| 000286 | 詞 | ことば | ことば | **BLOCK**: 歌詞 is not standalone 詞/ことば evidence; investigate orthography and example |
| 000290 | 門 | と | もん | Verify standalone gate sense and reading |
| 000291 | 五 | いつ | いつ | **BLOCK**: 五つ/いつつ does not prove standalone 五/いつ; review lexical unit |
| 000333 | 左右 | そう | さゆう | Verify contemporary left/right usage |
| 000347 | 具 | つま | つま | **BLOCK**: spouse gloss conflicts with written headword; investigate possible source-data defect, do not silently replace with 妻 |
| 000366 | 酸味 | すみ | さんみ | Verify sourness reading and example |
| 000376 | 児 | こ | こ | **BLOCK**: metalinguistic example is not ordinary standalone lexical usage; check compound-only role |
| 000396 | 事由 | じゆう | じゆう | Verify grounds/reason meaning and example; do not treat as a defect solely due to cautionary note |

## Review and acceptance gate

1. Record independent dictionary citations with the precise headword, reading, sense, and register; source links already embedded in provisional notes are leads, **not independent sign-off**.
2. For each candidate, distinguish source reading, canonical learning reading, alternative readings, and example surface reading; preserve Source005 provenance.
3. Verify English and Traditional Chinese meanings, Japanese example, example kana, romaji, and JLPT suitability together.
4. Record reviewer identity, date, evidence and explicit disposition through the existing controlled resolution/handoff workflow. For corrections, reconcile the matching correction proposal before closing the risk.
5. Run focused v1.70 reading, risk, handoff, collision, example-evidence, and practice-batch tests plus the full `npm test` suite. Keep all provisional records ineligible for promotion pending authorization.

**Non-goals:** Automatically approving the other 437 entries, treating absence of flags as approval, changing the 1,500-record Master Vocabulary, merging, tagging, or releasing.
