# Distinct written forms in provisional practice options

The existing English/Chinese label-uniqueness rule allowed two candidate records with the same Japanese written headword when their meanings differed. Against `b40a3c02ce08f562dc899272b4501d79718db3b8`, six question sets contained duplicate written forms:

| Question selection ID | Prompt | Repeated form among options |
| --- | --- | --- |
| V170S005D000125 | 加味 | 家 |
| V170S005D000126 | 奇怪しい | 家 |
| V170S005D000127 | 家 | 家 |
| V170S005D000156 | 開城 | 外 |
| V170S005D000157 | 開場 | 外 |
| V170S005D000158 | 外 | 外 |

The 家 records have different readings うち/け; the 外 records have と/ほか. Readings remain displayed and preserved. This is a conservative practice selection rule, not a linguistic finding that these senses/readings are identical or that every earlier grade was incorrect.

`buildQuestion` now selects four records with distinct NFKC written-form keys as well as distinct existing English and Chinese meaning labels. It checks all selected options, including distractor-to-distractor collisions. NFKC applies only to temporary comparison keys: source strings, displayed glyphs, kana, meanings and source identities are unchanged. Different written forms are not declared semantically distinct, and no dictionary, lexical or editorial approval follows from the rule.

The selection order and selection-ID-seeded permutation stay deterministic across English, Traditional Chinese and bilingual modes. Direct comparison with the preceding implementation verifies **exactly six changed option sets**, **zero remaining sets with repeated written-form keys**, and unchanged correct-answer slots for **all 500 questions**. Correct-position totals remain **111 / 121 / 150 / 118**.

## Regression coverage

The existing browser interaction regression checks all **500 entries × 3 locales = 1,500 question sets** for four distinct written forms. It retains **6,000 localized option grades**, **1,500 mounted first-pass answers and 60 retries**, all **20 batches in three locales**, independent reload/order stability, search/language feedback, source readings, pending notices and session-only behavior.

Synthetic A/Ａ fixtures verify width-alias exclusion while preserving the original fullwidth display. If fewer than four distinct forms/labels exist, question construction rejects the set rather than emitting duplicate options. `V170_PRACTICE_DISTINCT_FORM_SUMMARY` explicitly reports that semantic ambiguity is **not** certified absent. The original input data remain unchanged.

Local portable interaction checks pass. The workspace lacks large Source005 modules, so final-commit full Node 22 push and PR CI must also pass native source-dependent tests, generation equality, all editorial/remediation gates and uploaded review artifacts. The direct old/new six-set comparison is local implementation verification, not a new linguistic assessment.

## Handoff boundaries

Zero new full-entry/scoped linguistic assessments, lookups, content proposals or editorial decisions. Existing **500/500 full-entry GPT-6 AI recommendations** retain primary **80/6/221/193** counts. The **46 original proposal rechecks**, four older revisions, and two scoped example proposals (one on an original proposal entry, one outside those entries) still cover **47 distinct unapplied proposal-bearing entries**. Earlier evidence scopes remain separate and overlapping.

Approved Master **1,500**; provisional **500**; selectable practice batches **20 × 25**; editorial PENDING **500**; unresolved risks **63 entries / 64 assignments**; published version **1.60.0**. All five priority full-entry AI deferrals, original Source005 licensing and pending example/Master/variant/slot/curriculum/editorial decisions persist. No source/draft mutation, risk closure, human-review fabrication, merge, tag, release, version change or promotion.
