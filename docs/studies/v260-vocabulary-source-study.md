# v2.60 vocabulary source study (F26-006)

**Status:** report only, AI-drafted. Claude Opus 5.5 (`claude-opus-5-5`) made the judgements on 2026-12-14. They are evidence that a later release can use to choose its vocabulary method. They are **not owner decisions**, and no word in this study is selected, drafted or promoted (AC-F26-006-03, AC-F26-006-04; OD-1 (a), OD-7 (a)).

**Data:** `web/data/v260-source-study.js` (the judgements and statistics) and `docs/studies/v260-vocabulary-source-study-judgements.csv` (one row per judged word). Test: `tests/v260-source-study.test.js`.

## 1. Population and sample

- **Source:** Source006 (`v190-source-snapshot-006.js`, JMdict, EDRDG, CC BY-SA 4.0; records SHA-256 `ca60f107…6473ea`). This is the same frozen snapshot used since v1.90. There is no new snapshot.
- **Unused group:** the ranked candidates from position 6,110 that have no ichi1 mark. The v2.20 candidate order never used them. There are 9,821 of them; 10 are excluded by the v2.20 rules (7 are Master words written another way, such as 良く → よく, and 3 were owner decisions in v1.70), which leaves **9,811**. `v220-candidates.js` now keeps this group in rank order as `unused`. The v2.20 `candidates` and `counts` are unchanged.
- **Sample:** every 10th word of the group, starting with the first. That gives **982 words**, fixed and reproducible from the code.
- **Codes:** the v2.20 codes. S5, S4 and S3 mean select, with the level. The others are reasons not to select: H above N3, J journalese or institutional, P proper noun, D dated, C transparent compound or set phrase, N numeral or counter, M same word as a Master word, X other or unclear headword. The M screen uses the live Master (V000001–V005744).

## 2. Results

**Overall yield: 101 of 982 = 10.3%** (95% Wilson interval 8.5%–12.3%). Scaled to the 9,811-word group, that is about **1,009 selectable words (838–1,211)**.

| Code | Count | Share |
|---|---:|---:|
| S3 select N3 | 96 | 9.8% |
| S4 select (N4 gap) | 4 | 0.4% |
| S5 select (N5 gap) | 1 | 0.1% |
| H above N3 | 560 | 57.0% |
| J journalese / institutional | 137 | 14.0% |
| X other / unclear headword | 66 | 6.7% |
| C compound / set phrase | 52 | 5.3% |
| P proper noun | 31 | 3.2% |
| D dated | 18 | 1.8% |
| M already in Master | 9 | 0.9% |
| N numeral / counter | 8 | 0.8% |

### By priority mark

A word can carry several marks, so the rows overlap. The estimate scales each mark's yield to the number of words in the group with that mark.

| Mark | Sample | Selected | Yield | 95% interval | Words in group | Estimated selectable (range) |
|---|---:|---:|---:|---:|---:|---:|
| news1 | 327 | 19 | 5.8% | 3.8%–8.9% | 3,261 | 189 (122–290) |
| news2 | 166 | 18 | 10.8% | 7.0%–16.5% | 1,662 | 180 (116–274) |
| spec1 | 161 | 31 | 19.3% | 13.9%–26.0% | 1,554 | 299 (216–405) |
| spec2 | 157 | 12 | 7.6% | 4.4%–12.9% | 1,622 | 124 (72–209) |
| gai1 | 337 | 39 | 11.6% | 8.6%–15.4% | 3,389 | 392 (291–523) |

Two subsets that don't overlap:

- **spec1 or gai1:** 70 of 498 = 14.1% (11.3%–17.4%). That is about 694 selectable (557–859) among 4,940 words.
- **news marks only:** 31 of 484 = 6.4% (4.5%–8.9%). That is about 312 selectable (222–436) among 4,871 words.

### What the numbers mean

- **The group is much poorer than the v2.20 pool.** v2.50 selected 401 of 1,409 judged candidates (28.5%). This group yields about 10%. A 500-word release from it would need about **4,900 judgements** (4,050–5,850 from the interval), compared with about 1,750 at the v2.50 rate. That is roughly three times the review work per word that reaches the owner.
- **The news-marked rows are newspaper vocabulary.** In news1, 278 of 327 sampled words are H or J (安価, 公益法人, 送検, 弾劾). This matches the v2.10 study's rank-order sample, where 16 of 300 were selected (5.3%).
- **Most of the yield is in gai1 and spec1, and it is of a particular kind.** The gai1 picks are everyday loanwords (クーポン, チャージ, ドレッシング, ヒーター, ユニフォーム, リモート). The spec1 picks are mostly conversational items and set phrases (あっという間に, そうすると, お待たせしました, 年中無休, 百均). spec1 also has the most C and X codes (34 and 21 of 161). Its tail contains grammar fragments (も, わ, たい, からには), dates and counters (二十四日, 四人) and compounds (卒業後, 契約書), so it needs a C/X screen before any review.
- **Gaps below N3 are rare but real.** 5 picks fill N5/N4 gaps: 何人 (S5), 会社員, ございます, 明けましておめでとうございます and ずつ (S4). Like the M words (訊く, お酢, お年寄り, お久しぶり, 私 あたし), they show that the group still contains spellings and forms of basic words that the Master screen does not catch.
- **Uncertainty.** The intervals cover sampling error only. The judgements are one reviewer's (AI) and are not owner-calibrated. The H/S3 boundary is the least stable call. Treat the per-mark yields as ±5 percentage points of judgement noise on top of the intervals.

## 3. Sample selections (AI-drafted, not decisions)

The 101 words coded S3/S4/S5, in sample order (Source006 spellings; uk words would take the kana headword under OD-3):

狩り、入園、鳴き声、一つ一つ、校門、指先、書き込む、冷暖房、校歌、送迎、英訳、割り込み、下り坂、北口、傷口、読み上げる、平均点、小声、通販、話し方、音量、上り坂、習字、満腹、鼻水、網戸、皿洗い、日傘、水玉、滑り台、詰め込む、音痴、主語、起動、母音、部首、半熟、あっという間に、お負けに（おまけに）、かしら、これ等（これら）、そうすると、ちらっと、アニメ、オムレツ、カステラ、キウイ、キャップ、キャプテン、クーポン、クレーム、コンタクト、シェア、ストッキング、セロハンテープ、ソックス、チャージ、チャット、ツナ、デメリット、デリケート、ドレッシング、ハロウィン、バーゲンセール、バタバタ、パス、パッケージ、パパイヤ、ヒーター、ピーナッツ、フェリー、フリーズ、フロア、ヘルシー、ホームステイ、マーカー、メダル、ユーロ、ユニフォーム、ライバル、ラップ、リビング、リモート、何人 (S5)、会社員 (S4)、蒲公英（たんぽぽ）、機内、当店、明けましておめでとうございます (S4)、御座います（ございます, S4）、年中無休、身につける、宛（ずつ, S4）、だけれども、付いてくる、ふんわり、百均、お待たせしました、と言うより（というより）、キャラメル、だけども

## 4. Alternative sources (AC-F26-006-02)

None of these is in the repository yet. Each would need a frozen snapshot with its SHA-256, a licence check recorded in the snapshot metadata (as Source004–006 do), and matching rules against Master (spelling, JMdict entry, kana-written headword, same-kana check). The decisions are the owner's.

1. **Source006 restricted to spec1 ∪ gai1 (no new source).** Same snapshot, licence and matching rules as v2.20, ordered by rank. The estimated yield is 14% (about 690 words). A rule-based pre-screen could drop the obvious C/N/X rows (numbers, dates, counters, single kana, compounds of a Master word plus 後/中/書/者) before judgement, which would lift the effective yield. *Needs:* an owner decision only. This is the cheapest option.
2. **A fresh JMdict capture (same provider and licence as Source005/006).** The current EDRDG JMdict file, frozen with its hash, could be read with different evidence. Examples: entries with no priority mark, or a different reading of the existing marks. *Needs:* a new snapshot, its hash, and the extraction rules. It is the same licence, but the yield is unknown and would need its own sample.
3. **An N3 vocabulary list from the same publisher as Source004 (JLPT Sensei, N4 pages used in v1.x).** **Question for the owner:** the repository records how the N4 pages were captured, but not a licence that allows reuse. I cannot show the terms for an N3 list from this repository. If the owner wants it considered, the owner would need to confirm the terms. Claude would then capture a snapshot with a hash and reconcile it with Master in the same way as Source004.
4. **A corpus frequency list (for example, a frequency list from a balanced Japanese corpus).** **Question for the owner:** no such list or licence is in the repository, and Claude cannot cite one it cannot show. It is named only as a kind of source that would rank everyday vocabulary better than newspaper marks do.

## 5. Recommendation for v2.70 (for the owner to decide in its requirements)

If v2.70 adds vocabulary, use option 1 (Source006 spec1 ∪ gai1 with a rule pre-screen). Expect about 1 selection per 7 judgements and fewer than about 700 words in total. Plan a smaller batch (about 250–300 words) or pair it with option 2 or 3. Do not use the news-only rows: about 15 judgements per selection.
