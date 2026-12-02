# v1.70 provisional practice keyboard focus

The practice panel rebuilds its children when advancing, selecting a batch,
restarting, or changing language/search. Replacing a focused child can leave
keyboard users outside the question flow.

After Next, Restart or Next batch, focus the new Japanese prompt (or the
completion message). Both use `v170QuizPrompt` with `tabindex="-1"`, so the
destination can receive programmatic focus without adding a stop to normal Tab
navigation. Next remains disabled until an answer is submitted. Completion,
retry order, scoring and the last-batch wrap retain their existing behavior.

When changing batch, focus the replacement batch selector. Initial mounting,
search input and language changes do not request a new focus destination.
Partial DOM fixtures without a focus API remain supported.

The mounted DOM event regression models loss of focus when children are replaced.
It first reproduced the prior failure at batch selection. It verifies all 500
entries in 20 batches and English, Traditional Chinese and bilingual modes:

- 60 localized batch-selection focus checks;
- 1,560 localized Next focus checks, including 60 retries/completions;
- 60 restart and 60 next-batch focus checks, including last-batch wrap;
- 1,500 additional correct answers traversing restarted batches;
- no focus request on initial mount, and preserved search/language control focus.

`V170_PRACTICE_FOCUS_SUMMARY` records this bounded scope. This fixture does not
certify real-browser rendering or screen-reader announcements. Full Node 22 CI
also runs the existing question identity/order, 6,000 localized answer-grade,
source-reading/risk notice, browser/session and no-persistent-progress controls.

No linguistic assessment, source lookup, content proposal, editorial decision,
source/current/candidate mutation, risk closure or promotion is added. All 500
original full-entry GPT-6 AI recommendations and six candidate-version full-entry
reassessments remain distinct; all five priority cases remain deferred. Master
stays 1,500, drafts 500, selectable batches 20 and editorial decisions 500 PENDING.
