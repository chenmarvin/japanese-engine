# v1.70 compound-only example evidence

A headword's kanji appearing inside another word does not establish use of the selected lexeme. The existing surface checker treated every literal substring as dictionary evidence. Three current examples expose that limitation:

| Source lexeme | Current example word | Existing example reading | Result |
| --- | --- | --- | --- |
| 虚 / そら | 虚偽 | きょぎ | No evidence for the selected そら lexeme |
| 公 / きみ | 公園 | こうえん | No evidence for the selected きみ lexeme |
| 詞 / ことば | 歌詞 | かし | No evidence for the selected ことば lexeme |

These entries remain provisional and require independent lexical/example adjudication. No replacement example, meaning or reviewer decision is invented by this control.

## Controlled behavior

The shared surface-evidence module records these exact headword/reading/compound combinations. It returns COMPOUND_ONLY_REQUIRES_REVIEW when every headword occurrence belongs to the listed different compound. It examines every occurrence, so a separate literal target occurrence is not hidden by an earlier compound. A different selection ID cannot bypass the rule; a different headword/reading is outside this controlled case rather than automatically declared invalid.

This is not a Japanese tokenizer or a general proof of lexical validity. Other unsupported compounds can remain undiscovered. Valid suffix/counter/honorific uses such as 家/け in 田中家, 個/こ in 三個 and 客/きゃく in お客さん remain supported. Existing conjugation and explicit orthographic evidence paths remain unchanged.

Reserve and staged quality gates reject these unsupported examples with CORE_EXAMPLE_LEXEME_MISMATCH, including in otherwise fully populated reviewed proposals. Controlled promotion assessment inherits those blockers. Editorial submission reconciliation also rejects the examples through the same shared evidence check, even when other review fields are complete. The editorial issue register now identifies the concrete mismatch instead of only a broad single-kanji embedding heuristic. Triage uses HEADWORD_SURFACE_REQUIRES_INSPECTION, so the current browser/reviewer notices already support it.

## Coverage and review boundary

All 500 allocated examples remain in the audit: 497 have existing dictionary/generated/orthographic surface evidence, and three are explicit known review gaps. This count describes structural surface evidence, not 497 linguistically approved entries. The denominator remains 500; failed examples are never dropped to improve the coverage percentage.

Current triage has 63 flagged entries and 64 reason assignments: 23 source-reading, 8 orthographic, 30 surface, 1 example-reading and 2 meaning reasons. 詞 has both a source-reading and surface flag. 虚 and 公 are newly included; none of the 59 previous risk entries is closed. All 500 editorial decisions remain pending, and Master Vocabulary remains 1,500.

The portable compound regression covers all three cases, repeated/standalone occurrences, different IDs/readings, valid counterexamples, both lexical gates, controlled readiness, editorial triage and preview metadata. The full-corpus surface regression explicitly enumerates the three gaps while auditing all 500 entries. Tests use process-local declarations only; no production evidence or approvals are applied.
