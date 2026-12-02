# Provisional practice answer localization

The preview previously displayed English answer options in all three interface languages. Translating the existing English-only candidate sets directly would also produce duplicate Traditional Chinese labels in three of the 500 questions.

`buildQuestion(index, locale = 'en')` now uses existing draft meanings for English (`en`), Traditional Chinese (`zh-TW`) and bilingual (`bi`, Chinese / English) choices. The English default and `checkAnswer(index, choice, locale = 'en')` preserve the previous default grading behavior. Unsupported practice API locales raise `RangeError`; out-of-corpus questions still return null. An empty mounted selector uses the page's default Traditional Chinese language, including grading, so legacy page initialization remains supported.

Distractors must have distinct English and Chinese labels before deterministic ordering. Every language uses the same four record identities and correct-answer slot. Questions expose frozen `optionSelectionIds` and their `locale`; the mounted controls grade with the question's displayed locale. Changing language updates labels without resetting answers, advancing the session, changing option identities or recording another attempt. Search rerenders, retries and reloads retain that order. The current correct-position distribution remains **111 / 121 / 150 / 118**.

This renders existing meanings, including pending or questionable text. It does not translate, rewrite or approve them. Source readings, all 18 draft reading amendments, examples, pending-risk notices and feedback retain their existing boundaries. Provisional sessions do not write persistent progress.

## Verification

`node tests/v170-practice-batches-interaction.test.js` checks:

- **500 questions × 3 locales × 4 options = 6,000 localized grading cases**, each bound to its candidate record and existing meaning, with unique labels and exactly one expected answer.
- All **20 batches in each of 3 locales** through mounted controls: **1,500 first-pass answers and 60 successful retries** after one deliberate miss per batch/language.
- Identical option identities and correct slots across locales and independent browser reloads; unchanged source data; no global random state or persistence APIs.
- Language changes before answering, language/search changes after answering, duplicate-answer guards, completion, restart, feedback and risk/readings display.

The test emits `V170_PRACTICE_LOCALIZATION_SUMMARY` alongside the existing ordering summary. Local portable interaction checks pass; the partial workspace cannot run source-dependent browser tests because `n4-source005-reviewable-evidence.js` is absent. Full Node 22 push and PR CI on the final commit is required, including generation equality, all native tests, editorial/remediation checks and packet artifacts.

## Handoff and editorial boundaries

Zero new linguistic assessments, source lookups, content proposals or editorial decisions. Existing **500/500 full-entry GPT-6 AI assessments** remain recommendations, with primary counts **80 accept recommendations / 6 correct recommendations / 221 defer / 193 reject candidates**. The separate scoped reports overlap those entries and do not add full-entry coverage. The **46 original scoped proposal rechecks**, four revisions within those 46, and one additional scoped 詞 example proposal remain **47 distinct unapplied proposal-bearing entries**.

Approved Master remains **1,500**, provisional vocabulary **500**, selectable batches **20 × 25**, editorial PENDING **500**, unresolved risks **63 entries / 64 assignments**, published version **1.60.0**. The five priority cases retain AI deferral; original Source005 sense licensing, matching examples, Master/variant, curriculum and editorial decisions remain pending. No merge, tag, release, version change or promotion.


The initial localization commit `3c67538653cb88f0a3ed4315af8172d292023ea4` failed full push/PR CI (40195807961 / 40195811775): a legacy whole-page fixture initializes selectors with empty strings. The follow-up restores the existing Traditional Chinese default at the mount boundary and tests empty initialization plus a successful localized answer. Both full CI runs on the final follow-up commit must pass; the initial failure is not a completed milestone.
