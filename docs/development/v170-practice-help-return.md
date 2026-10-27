# Draft preview: contextual Help return

Returning from contextual Help restores focus to the draft card or answer-feedback button that opened it, while preserving the saved scroll position. When a language/search rerender replaces that button, return resolves the corresponding live control using its controlled Help topic and draft selection identity. It does not focus an unrelated card or an answer-feedback link with the same topic. If the original control no longer exists, return falls back to draft search for a card origin or the question prompt for feedback.

Topic browsing inside Help retains the original draft return target. Direct tab navigation still clears the origin. Vocabulary Detail, CF/GP and approved Practice return behavior retain their existing contracts. This does not change grading, batch selection, answers, stored progress or vocabulary/AI/source/pending records.

Draft cards carry a non-visible selection identity for return lookup; selector values are compared as data rather than interpolated into CSS selectors. The retained DOM reference is reused only while connected inside the preview. Focus uses `preventScroll` after restoring the saved scroll position.

The production preview introduction now states **500 provisional entries in 20 selectable batches**, replacing the stale 50-entry wording. It explicitly excludes those entries from Master Vocabulary, permanent progress and JLPT classification. Published version remains **1.60.0**.

## Verification scope

- The portable Help event regression covers existing Detail/CF/GP/Practice/draft navigation plus **18** retained, recreated and missing card/feedback returns in English, Traditional Chinese and bilingual modes. Unrelated controls are ignored and fallbacks preserve scroll.
- The mounted provisional practice regression retains all **500 entries / 20 batches / three locales**, 6,000 localized option grades and the existing session/focus/pending-data guards.
- The required real-Chrome regression uses the **production preview section** extracted from `web/index.html`, with the actual browser corpus, Help Engine and Help UI. It checks visible entry/batch counts against the loaded corpus.
- The real-browser Help cases cover all **15 Help-linked draft entries / 17 contextual links** in each of three locales: **51 retained-card + 51 recreated-card + 51 recreated-feedback returns = 153 focus/scroll checks**, with **51 Next-clearing checks** after feedback returns. Each case browses another Help topic; rebuilt cases also change language and rerender search while Help is open. Batch, question, search and score are preserved.
- The browser test separately requires the exact old Help/UI source at `b9b8509d1e84f21856cff5f5c0e5abc3db2d3c3c` to reproduce the lost-focus defect. The existing `5d4b8b4` feedback-parser reproduction remains required.
- The earlier real-browser 1,500 first-pass answers, 120 retries, 720 answered rerenders, 2,340 feedback checks and 60 completed batches remain a separate traversal scope. Additional answers used to reach contextual feedback are reported separately; they are not new vocabulary or assessment coverage.

These are synchronous DOM click/change/focus checks in a production-section fixture. They do not certify physical keyboard input, screen-reader announcements, visual layout, complete application tab navigation or linguistic truth. Local portable results do not establish a Chrome pass. Full final-commit push/PR CI must pass the complete suite, real browser, actual-source/corpus/editorial/remediation gates, exports/bundle and artifacts before a milestone is reported.

## Preserved review boundary

New linguistic/full-entry/scoped AI assessments, source lookups, content proposals and editorial decisions: **zero**. Original 500 full-entry GPT-6 AI reports, six combined-candidate reassessments/66 judgments and one unselected alternative assessment/11 judgments retain their separate scopes. All five priority cases remain deferred; 47 provisional proposal-bearing entries and one Master-only gloss proposal stay unapplied.

Approved Master **1,500** / provisional **500** / batches **20** / editorial **500 PENDING** / risks **63 entries, 64 assignments** remain unchanged. No source/draft amendment, risk closure, human-review fabrication, editorial ACCEPT, merge, tag, release, version change or promotion is performed.
