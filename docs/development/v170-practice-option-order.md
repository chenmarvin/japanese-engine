# Provisional practice answer order

The 500-entry preview previously placed the correct answer first in every question: positions **500 / 0 / 0 / 0**. A learner could choose the first button throughout all 20 batches without recognizing any meaning.

Questions now use a deterministic permutation keyed by the stable selection ID. The correct answer occurs in positions **111 / 121 / 150 / 118** across the current 500-entry corpus. Grading compares the selected meaning with the expected meaning; no button position carries correctness. Each question still contains four unique existing English meaning options and exactly one copy of its expected answer.

Order remains stable when a question is rebuilt, retried, restarted, rendered after search/language changes, or loaded in a fresh browser context. The implementation permutes a copy of the existing four candidate records; it does not mutate the corpus, consume global random state or record persistent learner progress. This change does not alter the distractor selection policy or claim that provisional meanings are editorially approved.

## Regression coverage

The existing browser interaction test covers all **500 entries / 20 selectable batches** and now verifies:

- All four correct-answer positions occur, with one unique expected answer per question.
- All **2,000 option-grade comparisons** preserve expected correctness and false recording/approval claims.
- Independent browser-context reloads and reversed call order produce identical questions.
- Search and all three locale rerenders preserve option order in every batch.
- Choosing the first displayed button across every batch produces the expected first-pass score, rather than automatically receiving full credit.
- Existing feedback, retry, restart, completion, duplicate-answer, reading-display and pending-risk controls still hold, with unchanged input data.

The browser test runs with global `Math.random` disabled. It emits `V170_PRACTICE_OPTION_ORDER_SUMMARY`, including the actual position distribution and grading scope. The older first-50 browser test now asserts uniqueness and deterministic rebuilding instead of enforcing a correct-first ordering.

Local portable browser regressions do not substitute for native source validation. Full Node 22 push and PR CI on the final commit must pass generated-source equality, the complete suite, editorial/remediation controls and artifact upload.

## Editorial boundary

This is a practice implementation correction with **zero new linguistic assessments or editorial decisions**. Existing scope remains **500 full-entry GPT-6 AI assessments**, **46 scoped proposal rechecks**, and **five separately scoped orthographic recommendations**; the scope sets overlap. All five priority cases retain full-entry AI deferral. Original Source005 evidence, bilingual drafts, source/current readings, flags, proposals and report files remain unchanged.

Approved Master remains **1,500**, provisional entries **500**, selectable batches **20**, editorial PENDING **500**, unresolved risks **63 entries / 64 assignments**, and published version **1.60.0**. All 46 proposals remain unapplied. Original selected-sense licensing and pending example/curriculum/variant/editorial decisions remain unresolved. No merge, tag, release or promotion is performed.
