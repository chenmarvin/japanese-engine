# v2.90 vocabulary source options (F29-006)

**Status:** report only, AI-drafted by Claude Opus 5.5 (`claude-opus-5-5`) on 2026-12-17 (AC-F29-006-01, OD-7 (a)). It is evidence for the next vocabulary release's requirements, **not an owner decision**. Nothing is selected, captured or added (AC-F29-006-02).

**Starting point:** the v2.60 source study (`docs/studies/v260-vocabulary-source-study.md`), with the yields of v2.70–v2.90. The numbers below come from these modules, and anyone can recompute them:
- `web/data/v220-candidates.js`;
- `web/data/v270-candidates.js`;
- `web/data/v270-selection.js`, `v280-selection.js` and `v290-selection.js`;
- the v2.60 judgement CSV.

## 1. What v2.70–v2.90 used

The v2.60 study's option 1 was Source006 restricted to JMdict spec1 ∪ gai1, with a rule pre-screen. It is now **used up**.
- Of the 4,940 rows in the group, 19 were already in Master and 128 were pre-screened in v2.70: 52 numerals, 25 function words, 15 fragments and 36 compounds.
- The remaining **4,793 have all been judged.**

| Release | Candidates judged | Selected | Yield |
|---|---:|---:|---:|
| v2.70 | 2,259 (positions 1–2,259) | 250 | 11.1% |
| v2.80 | 1,194 (to 3,453) | 150 | 12.6% |
| v2.90 | 1,340 (to 4,793, the last) | 268 | 20.0% |
| **Total** | **4,793** | **668** | **13.9%** |

**What the yields show:**
- **The forecast held.** The v2.60 study estimated 14.1% (about 694 words) for this group. The result was 13.9% (668 words).
- **v2.70 and v2.80 stopped at a word target**, so their yield covers only the candidates judged before the target was reached. The v2.90 tail was richer in everyday loanwords and set phrases.

Once promoted, the 268 v2.90 words take Master to 6,412.

## 2. What is left

### 2a. Source006 rows outside spec1 ∪ gai1 (no new source)

4,871 unused Source006 rows carry neither spec1 nor gai1. Every one has a news mark, a spec2 mark, or both. The v2.60 sample (484 of these rows) splits them into two groups:

| Group | Rows | Sample | Selected | Yield (95% Wilson) | Estimated selectable (range) | Judgements per selection |
|---|---:|---:|---:|---:|---:|---:|
| spec2 (with or without news) | 1,621 | 157 | 12 | 7.6% (4.4%–12.9%) | ≈124 (71–209) | ≈13 |
| news1 only | 3,241 | 326 | 19 | 5.8% (3.8%–8.9%) | ≈189 (123–288) | ≈17 |
| news2 without spec2 | 9 | 1 | 0 | — | — | — |

**What the rows are like:**
- **spec2 picks** are concrete everyday nouns: 上り坂, 習字, 皿洗い, 日傘, 水玉, 滑り台, 詰め込む, 音痴, 半熟. School-grammar terms also appear (主語, 母音, 部首).
- **news1-only picks** are similar: 鳴き声, 校門, 指先, 書き込む, 冷暖房, 送迎, 通販, 小声, 平均点. But 277 of the 326 sampled rows were H or J: newspaper and institutional vocabulary.

**What's in the repository, licence, and what the owner would need to provide:**
- **In the repository:** the same frozen snapshot (`v190-source-snapshot-006.js`, records SHA-256 `ca60f107…6473ea`) and the same matching rules as v2.70–v2.90.
- **Licence:** JMdict, EDRDG, CC BY-SA 4.0, recorded in the snapshot metadata.
- **Owner:** only a decision, such as which group, how many words, and whether to extend the v2.70 pre-screen with a rule for news-style compounds (～者, ～案, ～化, ～省). This is the cheapest option, but the review cost is 2–3 times v2.70–v2.90's per selected word.
- **Realistic ceiling:** about 300 words from both groups together, after about 5,000 judgements.

### 2b. A fresh JMdict capture (same provider and licence)

**In the repository:**
- Source005 (captured 2026-10-01) and Source006 (captured 2026-12-04, source file SHA-256 `7e9ece45…b88f`, 219,369 entries) both come from EDRDG's JMdict.
- `scripts/v190-source006-extract.js` shows how a capture is extracted and hashed.

**Licence:** the same CC BY-SA 4.0; the evidence is already recorded for Source005/006.

**What a new capture would add:** JMdict's priority marks (news/ichi/spec/gai) come from old frequency studies and seldom change. So a new capture is unlikely to add many newly marked common words. Its realistic uses are two:
- entries with **no priority mark**: a very large, unranked pool whose yield is unknown and would need its own sample;
- picking up corrections to existing entries.

**Owner:** a decision to capture. Claude would freeze the file with its hash, write extraction rules and sample the yield before any selection.

### 2c. An N3 vocabulary list

**In the repository:** Source004 is JLPT Sensei's N4 list (`n4-source-snapshot-004.js`, captured 2026-10-01). Its metadata calls it "non-official third-party" evidence and records the URL and capture date. **No licence or terms allowing reuse are recorded.**

**Licence evidence:** none for an N3 list. There is no official JLPT vocabulary list, so any N3 list is a third-party compilation.

**Owner:** name the list, and confirm its terms or permission. Claude would then capture a snapshot with a hash and reconcile it with Master, as for Source004. Such a list would rank by learner level rather than newspaper frequency. That fits the project's N3 target better than 2a.

### 2d. A corpus frequency list

**In the repository:** nothing; no list and no licence.

**Licence evidence:** none. I can't name a specific list's terms without evidence the repository can show.

**Owner:** name a list from a balanced Japanese corpus and provide its licence terms. Claude would freeze it with its hash and match it against Master (spelling, reading, kana-written headword, same-kana check). It would rank everyday vocabulary better than JMdict's news marks. Its entries are not tagged with a learner level, so each pick would still need the S3/S4/S5 judgement.

## 3. Summary for the owner (AI view, not a decision)

- **With no new source:** the next vocabulary release can draw about 120 words from the spec2 rows of Source006, at about one selection per 13 judgements, plus about 190 more from news1-only rows at about one per 17.
- **Beyond that:** a better-yielding source needs licence evidence that only the owner can supply: an N3 list (2c) or a corpus frequency list (2d).
- **A fresh JMdict capture (2b)** carries no licence question but is unlikely to raise the yield.
- **Without new vocabulary:** a release could also take a non-vocabulary direction, such as sentences with ratified context tags for the clause patterns left out of v2.90.
