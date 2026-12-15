# v2.70 study: generators for the 14 detection-only N3 patterns (F27-006)

**Status:** report only, AI-drafted by Claude (claude-opus-5-5), 2026-12-14 (OD-7 (b)). It is evidence, not a decision. No generator, field or sheet is added (AC-F27-006-03).

## 1. Question

v2.60 left 14 N3 (provisional) patterns as detection-only. The reason given was "Master records no semantic class". This study answers three questions:

- What would a generator for each pattern attach to?
- What class must its input have?
- Could Master record those classes without changing canonical records?

## 2. The 14 patterns

Each pattern is listed with what it attaches to and the class its input needs. "Data today" names what the engine could already use; "Missing" names what a generator would still need.

| Pattern | Attaches to | Input class needed | Safe generator frame (draft) | Data today | Missing |
| --- | --- | --- | --- | --- | --- |
| GP000041 Nによって／による | noun | a dimension that varies (国, 季節, 人, 年齢) for "depends on". Means, cause and agent each need a further class. | Nによって違います | none | VARIES_BY noun class |
| GP000042 他動詞Vて＋ある | transitive verb + its object noun | a transitive, deliberate action that leaves a visible result (窓を開ける, 名前を書く; not 食べる, 読む) | Nが Vてあります | transitivity from Source006 JMdict `vt`/`vi`: 562 of 901 matched Master verbs are transitive (468 vt only, 94 both); 102 Master verbs have no Source006 pair; the VOLITIONAL group from verb limits | a RESULT_STATE verb flag; a verb–object pair (collocation) |
| GP000043 間／間に | Vている clause, or Nの | a period noun (夏休み, 留守) or a durative clause | Nの間に～ | `time` tag on 51 nouns (mostly points in time, not periods) | PERIOD noun class; a main clause |
| GP000050 ようだ／みたいだ | plain clause or noun | an observation the speaker can infer from | ～ようです | plain forms (CF) | sentence-level evidence context |
| GP000051 そうだ (hearsay) | plain clause | reported information, ideally with a source | (Nによると) ～そうです | plain forms (CF) | INFO_SOURCE noun class (shared with GP000053) |
| GP000053 Nによると／によれば | noun | a source of information (天気予報, ニュース, 新聞, 先生の話) | Nによると、～そうです | none | INFO_SOURCE noun class |
| GP000054 Nにとって | noun | a person or group holding a viewpoint (私, 子供, 会社) | Nにとって大切です | `people`/`family` tags on 49 nouns | VIEWPOINT (person or group) class; a small set of evaluative predicates |
| GP000055 おかげで | clause or Nの | a cause with a favourable result (先生, 薬, 練習) | Nのおかげで～ | none | FAVOURABLE_CAUSE class; result clause |
| GP000056 はずだ | clause | an expectation backed by evidence | ～はずです | plain forms (CF) | sentence-level evidence context (as in v2.30) |
| GP000057 らしい | clause or noun | inference or hearsay (not the 男らしい suffix) | ～らしいです | plain forms (CF) | sentence-level evidence context |
| GP000059 Nと共に／Vると共に | noun or Vる | a companion (person) or something that changes (時代, 年齢) | Nと共に～ | none | PERSON and CHANGING_QUANTITY classes |
| GP000060 Nに対して | noun (clause + のに対して for contrast) | a target of an attitude or action (person, group, question) | Nに対して～ | none | TARGET class plus attitude predicates; contrast needs two clauses |
| GP000065 わけではない | clause | a statement that can be partly denied | ～わけではありません | plain forms (CF) | sentence-level context |
| GP000066 せいで | clause or Nの | a cause with an unfavourable result (雨, 事故, 風邪) | Nのせいで～ | none | UNFAVOURABLE_CAUSE class; result clause |

The patterns fall into three groups:

- **Noun patterns** (GP000041, 053, 054, 059, 060, and the Nの forms of 043, 055 and 066). A generator needs a noun class and a small, fixed set of predicates. This is what "Master records no semantic class" means in practice.
- **GP000042 てある.** Most of the data exists. Transitivity is in Source006. The engine still needs a result-state flag and a verb–object pair, because 窓が開けてある needs a noun.
- **Clause patterns** (GP000050, 051, 056, 057, 065; the clause forms of 043, 055, 066). The class belongs to the whole sentence (evidence, a good or a bad outcome), not to a word. A noun class would not make these safe. They would need tagged sentences: the ratified example sentences, tagged on a sheet.

## 3. Measurement (AC-F27-006-02)

Master V000001–V005744 has 3,824 nouns.

- **Topic tags:** 340 nouns (8.9%) carry one beyond the provenance tags: `place` 55, `time` 51, `object` 44, `food` 35, `people` 30, `family` 19, and others. Only the v1.x foundation batches were tagged. These tags are topical, not the classes above.
- **Keyword estimates** (from the English meanings; rough, likely to over- and under-count):

| Class | Estimated Master nouns | Examples |
| --- | --- | --- |
| PERSON (viewpoint, companion, target) | about 250 | 父, 先生, 友達, 医者 |
| GROUP / ORGANIZATION | about 200 | 家族, 学校, 会社, 病院 |
| PERIOD | about 150 | 夏, 午後, 夏休み (points in time must be removed) |
| VARIES_BY (dimension) | about 210 | 国, 天気, 年齢, 場所 |
| INFO_SOURCE | about 100 | 新聞, 天気予報, 番組, 雑誌 |
| CAUSE (events) | about 90 | 雨, 事故, 風邪, 地震 (each would also need favourable or unfavourable) |

- **Overlap:** the classes overlap (家族 is a group and a viewpoint), so membership must be a set of classes per noun, not one label.
- **Total:** roughly 800–1,000 nouns would carry at least one class, about a quarter of Master nouns.
- **Verbs for てある:** 562 of the 901 Master verbs that have a Source006 pair are transitive. The 102 without a pair (mostly v2.x additions spelled differently from Source006) need judging.

## 4. How a class could be recorded without changing canonical records

v2.60 kept learner-facing headword display in a ratified side table (`v260-headwords.js` with `v260-owner-headword-decisions.json`). The same shape fits here:

- **Table:** `web/data/vNNN-noun-classes.js`, keyed by Master ID, `{classes: ['PERSON','VIEWPOINT'], reason}`. A snapshot hash binds each row to the Master record it was judged against.
- **Decisions:** `vNNN-owner-noun-class-decisions.json`, using the existing ACCEPT/REVISE sheet runner. `effective()` stays null until every row is decided, as in F27-001.
- **Engine use:** the engine takes the table as an option, as `options.limits` already works for ために. Without the option, the patterns stay detection-only. Nothing is added to the Master records, and generated forms stay separate.
- **てある:** a `RESULT_STATE` column on the verb-limit tables would be enough, with the object noun taken from the verb's ratified example sentence. It needs no new record type.

## 5. Cost and a possible order for a later release

There are two ways to fill the classes:

- **Screen every noun (the F27-002 shape).** Claude screens all 3,824 nouns, and only class members go on sheets. That is about 800–1,000 rows, or 20–25 sheets: too many for one release.
- **A closed list per pattern.** Pick 20–40 clear members per noun class, about 200 rows (5 sheets) for GP000041, 053, 054, 059 and 060. This is enough for drills, since a drill only needs a few safe nouns.

**Suggested first step:** the closed lists, plus the てある flag on verbs that are already classified. Together they would make 6 of the 14 patterns generative: 041, 042, 053, 054, 059 and 060. The Nの forms of 043, 055 and 066 could follow with PERIOD and CAUSE lists.

**What stays detection-only:** the clause patterns (050, 051, 056, 057, 065) are better left detection-only until example sentences carry ratified context tags. Generating them from bare forms would produce sentences like 食べるはずです with no evidence to support them, which is exactly what the v2.30 safeguards excluded.

## 6. Limits of this study

- The class counts are keyword estimates from English glosses, not judgements. They only show the order of size.
- No row was judged, and nothing here changes the engine, Master, or any sheet.
