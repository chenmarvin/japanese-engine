# Provisional practice feedback containment

Answer feedback contains paragraphs for pending linguistic review, recorded AI
advice, readings, Japanese examples and translations. Its live region must accept
that block content. A paragraph wrapper is invalid: when a language or search
change rebuilds the quiz with an already answered question, HTML parsing closes
the outer paragraph and places the feedback outside the live region. A whole-page
text check can still pass while the named feedback region is empty.

Use a `div` for `v170QuizFeedback`, retaining `aria-live="polite"`. Answer state,
grading, deterministic choices, Next/retry behavior, batch selection and all
source/AI/pending content retain their existing behavior. This changes no language
assessment, proposal, editorial decision, Master record or provisional record.

## Verification

`tests/v170-practice-browser-dom.test.js` runs Chrome/Chromium's actual HTML parser
and DOM using the real browser assets. It first loads UI source from recorded
commit `5d4b8b425563f20f406f85268deb20794db0f4ab` and requires the specific feedback
containment failure. It then runs current UI source through all 20 batches in each
of English, Traditional Chinese and bilingual modes, with:

- 1,500 first-pass answers and 120 retries;
- 720 answered-question language/search rerenders;
- 2,340 feedback containment checks and 1,620 Next-clearing checks;
- 60 completed batch sessions, stable attempt counts and duplicate-answer guards;
- unchanged complete browser data and zero storage writes.

The test checks descendants of the live region, including both pending notices,
the result, reading, Japanese example and translated example. Expected text merely
appearing elsewhere in the page is insufficient. Next removes old feedback and
does not leave orphaned answer advice in the quiz.

Run `node tests/v170-practice-browser-dom.test.js` from a full Git checkout with
Chrome/Chromium installed; optionally select its executable with `CHROME_BIN`.
The CI workflow checks out complete history and runs this separately from the
portable Node suite. Missing browser, baseline Git object, launch failure or
missing browser result fails explicitly. There is no silent skip or added npm
dependency. Local managed execution may prohibit Chromium's required sockets;
that launch failure does not establish a passing browser regression. Full final
commit push and PR CI remain required.

The existing portable event fixture also recognizes the block container, and its
all-500/20/three-locale checks remain required. It does not substitute for the real
parser test. The browser regression uses synchronous DOM events in a small page
fixture; it does not certify screen-reader announcements, visual layout, pointer
input, linguistic accuracy or the complete application's navigation.

All existing assessment scopes remain separate: 500 original full-entry GPT-6 AI
recommendations, six combined-candidate full-entry reassessments, and one
unselected alternative full-entry assessment. All five priority deferrals and 500
editorial PENDING decisions persist. Approved Master remains 1,500; the 500 drafts
and 20 batches remain provisional. No merge, tag, release, version change or
promotion is performed.
