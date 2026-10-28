# Required native keyboard regression for provisional practice

The existing Chrome HTML-parser test activates controls with DOM clicks. This separate required CI test uses Chrome DevTools Protocol `Input.dispatchKeyEvent` to exercise browser-generated Tab, Enter and Space behavior. No browser driver package or persistent profile is added. Node 22's built-in WebSocket connects only to the local Chrome process started by the test.

Run `node tests/v170-practice-keyboard-browser.test.js` with Chrome/Chromium available, optionally using `CHROME_BIN`. Missing Chrome or native WebSocket, browser startup failure, missing Git history, timeout or an assertion failure fails the test; none is a skip. The CI checkout retains full history. The baseline source is `54c10927f9311e32e56fbb0e643cae6133b44518`, preceding the prompt focus change in `055fd5916c17e72b61e0e50bf1100156e74da0df`. A native keyboard answer/Next must reproduce missing prompt focus on that old source before the current implementation is accepted.

## Required scope and limits

- Production preview markup and actual generated 500-entry assets; EN, Traditional Chinese and bilingual mode; all 20 batches per locale.
- 1,500 first-pass correct answers, alternating Enter and Space; 1,500 ignored duplicate activations; 1,500 Next prompt-focus and feedback-clear checks.
- Native Tab traversal includes any contextual Help controls before Next. It must reach the expected answer and Next without pointer clicks.
- 60 completed batch sessions, 57 native Next batch activations and three native Restart activations with reset scores and restored prompt focus.
- Count trusted keydown events, reject untrusted scripted keydowns, reject storage writes and preserve the complete generated draft data before/after practice and restart.

Locale initialization and the initial focus on the batch selector are scripted test setup. Subsequent answer, Next, completion navigation and restart activation use native key input; the test does not claim keyboard coverage of the locale selector, arbitrary batch selection, incorrect-answer retries, full-app navigation or Help activation. Those retain their separate existing regressions. This is not screen-reader, layout, linguistic or editorial certification.

The local cloud workspace previously could not launch Chromium because of an OS socket permission error; the later permission-enabled attempt returned no result. A standalone local Python runner therefore remains unverified. This Node test is a new, required remote CI check, not retroactive success for that runner. Verify both full push/PR CI on the final commit and inspect `V170_PRACTICE_KEYBOARD_BROWSER_SUMMARY` before claiming its required counts passed.

This change authors zero linguistic/full-entry/scoped AI assessments, content proposals, editorial decisions or risk closures. The original 500 GPT-6 full-entry reports and overlapping scoped reports remain AI recommendations. Preserve original Source005 evidence, current vocabulary, unapplied proposals, all five priority deferrals, 500 editorial PENDING, Master 1,500 approved / 500 provisional / 20 batches and published version 1.60.0. No merge, tag, release or promotion.


## Verified implementation (2026-10-28)

Implementation [487a242](https://github.com/chenmarvin/japanese-engine/commit/487a24213af2f2e69cd2ae4d9a55607e8dad207a) passed full [push CI](https://github.com/chenmarvin/japanese-engine/actions/runs/40633737032) and [PR CI](https://github.com/chenmarvin/japanese-engine/actions/runs/40633742049). Both native keyboard summaries match all required counts above, plus 12,228 trusted keydowns and zero untrusted keydowns/storage writes. The old focus regression was reproduced. Both complete runs also passed the existing native source/browser/editorial/remediation/export/bundle/artifact checks, with identical six-file export hashes. Review artifacts 12792828409 / 12792547925 bind that exact commit. Later commits need their own full CI.
