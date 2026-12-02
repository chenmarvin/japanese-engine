# Provisional practice language controls

The draft preview follows the selected English, Traditional Chinese or bilingual mode for practice headings, batch labels, navigation, result feedback, score/session boundaries, completion, card approval boundaries and card counts. Bilingual contextual Help buttons show both titles for the same stable Help ID, matching answer feedback.

This repairs a display inconsistency: bilingual cards previously omitted the English Help title, while practice controls and approval/session notices used a fixed mix of languages. It changes no Japanese example, meaning, reading, translation, source snapshot, AI report, option identity, grading rule or session persistence. The 500 drafts remain excluded from the 1,500-entry approved Master and permanent progress. Labels use a small controlled copy table; dynamic values remain escaped.

## Verification scope

The existing mounted-event suite checks all 500 cards in three locales, all 51 localized contextual Help links (17 links × three locales), 60 batch/control states, 1,500 first-pass result labels and 60 localized completions. Existing 6,000 option-grade checks, retries, restart/wrap, focus and source/pending preservation checks remain in force.

The required real-Chrome regression reproduces the old selected-language heading failure from `25ae656d334abfe169ccd1bf8b39f61d40e6ac58` before testing the current UI. It adds 60 batch/control checks, 2,340 localized feedback checks and 60 completion checks to the existing 1,500 first-pass / 120 retry / 720 answered-rerender traversal. Existing parser and Help-focus regressions must still reproduce their respective old failures. Help return compares all numeric score values across language changes; changing displayed labels must not be mistaken for a grading change.

Three obsolete source-string assertions for fixed bilingual copy are replaced by mounted-control behavior checks. The first-50/native Source005 equality checks remain required in full CI. Local portable checks do not establish real HTML parsing, full-source integration, screen-reader behavior or linguistic certification.

## Review boundaries

New scope: **zero full-entry or scoped GPT-6 linguistic assessments, zero source lookups, zero vocabulary proposals, zero editorial decisions and zero risk closures**. This is interface copy and regression work. It preserves 500 original full-entry GPT-6 AI recommendations, six combined-candidate assessments/66 judgments, one unselected alternative assessment/11 judgments, 47 unapplied provisional proposal-bearing entries and one Master-only gloss proposal.

All five priority cases remain DEFER_FOR_EVIDENCE; all 500 editorial decisions remain PENDING. Approved Master 1,500 / provisional 500 / selectable batches 20 / unresolved risks 63 entries and 64 assignments / published version 1.60.0 remain unchanged. No merge, tag, release or promotion is authorized. Full push/PR CI on the final commit is required before reporting this work as verified.
