# Required native keyboard regression for provisional practice

The existing Chrome HTML-parser test activates controls with DOM clicks. This separate required CI test uses Chrome DevTools Protocol `Input.dispatchKeyEvent` to exercise browser-generated Tab, Shift+Tab, Enter, Space, Home/End and arrow-key behavior. No browser driver package or persistent profile is added. Node 22's built-in WebSocket connects only to the local Chrome process started by the test.

Run `node tests/v170-practice-keyboard-browser.test.js` with Chrome/Chromium available, optionally using `CHROME_BIN`. Missing Chrome or native WebSocket, browser startup failure, missing Git history, timeout or an assertion failure fails the test; none is a skip. The CI checkout retains full history. The baseline source is `54c10927f9311e32e56fbb0e643cae6133b44518`, preceding the prompt focus change in `055fd5916c17e72b61e0e50bf1100156e74da0df`. A native keyboard answer/Next must reproduce missing prompt focus on that old source before the current implementation is accepted.

## Required scope and limits

- Production preview markup and actual generated 500-entry assets; EN, Traditional Chinese and bilingual mode; all 20 batches per locale.
- 1,500 first-pass correct answers, alternating Enter and Space; 1,500 ignored duplicate activations; 1,500 Next prompt-focus and feedback-clear checks.
- Native Tab traversal includes any contextual Help controls before Next. It must reach the expected answer and Next without pointer clicks.
- 60 completed batch sessions, 57 native Next batch activations and three native Restart activations with reset scores and restored prompt focus.
- Count trusted keydown events, reject untrusted scripted keydowns, reject storage writes and preserve the complete generated draft data before/after practice and restart.

Locale initialization and initial focus on the batch selector are scripted test setup. Subsequent picker selection, answer, Next, queued retry, completion navigation and restart activation use native keys. The added selector/incorrect-retry scope below is verified on implementation 11bd857; subsequent commits require their own full CI. The test does not claim keyboard coverage of the locale selector, incorrect retries for all 500 entries, full-app navigation or Help activation. Those retain their separate existing regressions. This is not screen-reader, layout, linguistic or editorial certification.

The local cloud workspace previously could not launch Chromium because of an OS socket permission error; the later permission-enabled attempt returned no result. A standalone local Python runner therefore remains unverified. This Node test is a new, required remote CI check, not retroactive success for that runner. Verify both full push/PR CI on the final commit and inspect `V170_PRACTICE_KEYBOARD_BROWSER_SUMMARY` before claiming its required counts passed.

This change authors zero linguistic/full-entry/scoped AI assessments, content proposals, editorial decisions or risk closures. The original 500 GPT-6 full-entry reports and overlapping scoped reports remain AI recommendations. Preserve original Source005 evidence, current vocabulary, unapplied proposals, all five priority deferrals, 500 editorial PENDING, Master 1,500 approved / 500 provisional / 20 batches and published version 1.60.0. No merge, tag, release or promotion.


## Verified implementation (2026-10-28)

Implementation [487a242](https://github.com/chenmarvin/japanese-engine/commit/487a24213af2f2e69cd2ae4d9a55607e8dad207a) passed full [push CI](https://github.com/chenmarvin/japanese-engine/actions/runs/40633737032) and [PR CI](https://github.com/chenmarvin/japanese-engine/actions/runs/40633742049). Both native keyboard summaries match all required counts above, plus 12,228 trusted keydowns and zero untrusted keydowns/storage writes. The old focus regression was reproduced. Both complete runs also passed the existing native source/browser/editorial/remediation/export/bundle/artifact checks, with identical six-file export hashes. Review artifacts 12792828409 / 12792547925 bind that exact commit. Later commits need their own full CI.


## Native batch-picker and incorrect-retry extension (2026-10-28)

The old required test explicitly excluded arbitrary batch selection and incorrect retries. Extend the same mandatory CI gate; missing Chrome/history, timeout, startup and assertion failures remain failures, never skips. Production UI/data are unchanged by this test extension.

- **60 checked native target selections:** all 20 batches in each of EN, Traditional Chinese and bilingual mode. Visit end/start alternately in order 20, 1, 19, 2, …, 11, 10. Shift+Tab returns from the question to the actual picker; native Home/End and arrows select the batch. Check all twenty exact one-based option ranges, selected value, retained picker focus, actual question/options, zero score, cleared feedback and disabled unanswered Next. Answer the selected first question and advance natively: 60 correct answers, duplicate guards and prompt-focus/clear checks.
- **Three complete incorrect-retry sessions:** batch 1 once per locale. Answer its first question incorrectly through native keys, reject duplicate activation, complete the other 24 first-pass questions, observe the missed first question return, answer it correctly, complete and restart. Scope is three wrong first answers, 72 correct remaining first-pass answers, three correct retries, 78 attempts/duplicate guards/Next focus-clear checks, three completions and three restarts. Do not claim every entry or every batch has native wrong-answer coverage.
- Each extra scope has separate trusted-keydown/untrusted-keydown/storage counters and data-immutability checks. Fresh fixture navigations separate their observations from the existing 1,500-answer traversal; do not add overlapping interactions to vocabulary coverage. Main traversal retains its original 1,500 answers/duplicate guards/Next checks, 60 completions, 57 Next batch activations and three restarts. The original pre-focus baseline failure must still reproduce.

`V170_PRACTICE_KEYBOARD_BROWSER_SUMMARY` adds `batchPicker` and `incorrectRetry` objects. The existing top-level counters describe the retained full traversal. At preparation, Node syntax and the portable mounted 500-entry/20-batch/three-locale regression passed against exact remote UI/assets. Portable events alone are not native Chrome evidence; the verified full native push/PR results are recorded below. Subsequent commits require their own full CI. No successful local Chrome run is claimed from the partial workspace or prior failed Python runner.

This extension authors zero linguistic/full-entry/scoped AI assessments, evidence certifications, content proposals or editorial decisions. Preserve original 500 full-entry reports, 13 combined-candidate reports/143 judgments, separate alternative/11 and earlier scoped reports. All five priority cases remain deferred; 500 editorial PENDING; Master 1,500 approved / provisional 500 / 20 batches / risks 63 entries and 64 assignments / published 1.60.0. No source/current/candidate vocabulary change, risk closure, merge, tag, release, version change or promotion.


## Verified picker/retry implementation (2026-10-28)

Implementation [11bd857](https://github.com/chenmarvin/japanese-engine/commit/11bd8574cdb9d90eb7675a4ad945a0cbfa32e919) passed every step of full [push CI 40656804004](https://github.com/chenmarvin/japanese-engine/actions/runs/40656804004) and [PR CI 40656810115](https://github.com/chenmarvin/japanese-engine/actions/runs/40656810115). Both native summaries match exactly:

| Independent interaction scope | Verified result |
| --- | --- |
| Batch picker | 60 checked target selections / score resets / correct answers / duplicate guards / Next focus-clear checks; all 20 batches in each of three locales; **867 trusted keydowns** |
| Incorrect retry | Three complete batch-1 sessions, one per locale; three wrong first answers, 72 other correct first-pass answers, three correct retries, **78 attempts / duplicate guards / Next focus-clear checks**, three completions and restarts; **630 trusted keydowns** |
| Retained full traversal | 1,500 correct answers / duplicate guards / Next checks, 60 completions, 57 Next batch activations, three restarts; **12,228 trusted keydowns**; old-source focus failure reproduced |

Every scope records zero untrusted keydowns and storage writes and preserves generated draft data. The 60 picker targets are checked final selections; intermediate arrow changes are not additional counted cases. These scopes overlap the same provisional entries and add no vocabulary or learning approvals. Locale initialization/initial focus remains scripted; native retry coverage is batch 1 in three locales, not all 500 wrong-answer cases. Full-app navigation, Help activation, screen readers and layout remain outside this gate.

The complete source/browser/editorial/remediation/export/bundle/artifact pipeline passed. All six export hashes match between runs. The five linguistic payloads remain byte-identical to 9ae4d4c; only the manifest's expected commit changes. Nonexpired artifacts 12802133927 / 12802736099 each contain 1,123,384 bytes and are tied to 11bd857. Production UI, vocabulary, source evidence, all AI reports and pending flags are unchanged. This closes the two specified remote native-verification gaps; it does not establish independent linguistic approval or retroactive success of the local Python runner. Subsequent commits require their own full CI.


## Prepared Chrome shutdown/profile cleanup hardening

Final handoff b115ab003db5bf8ef1dd29cec6a280bd76a68e3d passed push CI 40658543484, but [PR CI 40658550584](https://github.com/chenmarvin/japanese-engine/actions/runs/40658550584) failed after the native summary: ENOTEMPTY deleting the temporary Chrome profile. Later editorial/export/artifact steps were skipped in that failed PR run. Do not call the final commit fully verified from its passing behavioral assertions or earlier implementation CI.

The previous cleanup waited for exit and used exitCode alone; a signalled child legitimately retains null exitCode, and stdio close occurs after exit. The new helper observes close immediately after spawn, waits for it after SIGTERM, escalates to SIGKILL only if the process is still running, and fails if bounded closure never occurs. Successful waits cancel their timers. Profile removal now has five bounded retries with a 100 ms retry delay; persistent deletion errors still fail the test. The cleanup unit writes a final temporary-profile file between simulated exit and close, verifies shutdown cannot return early or kill an already signalled/closed child, and checks escalation and permanent-close failure. It is required by npm test. No real local Chrome success is inferred from this lifecycle regression; full final-commit native push/PR CI remains required. All behavior scopes and every vocabulary/source/pending field remain unchanged.
