# v1.70 provisional meaning and translation amendments

These are cited draft-authoring changes, not independent reviewer decisions. Both affected entries remain Draft, unapproved and excluded from Master Vocabulary. Dictionary pages were inspected on 2026-10-19.

| Selection | Previous draft | Selected provisional sense and translation | Evidence |
| --- | --- | --- | --- |
| V170S005D000245 興業 | Only entertainment/show business, with an example translated as show-business history | Starting an enterprise / promoting industry; the unchanged Japanese history example is translated as industrial-development history in EN and zh-TW | [大辞泉・精選版日本国語大辞典](https://kotobank.jp/word/%E8%88%88%E6%A5%AD-494694) gives enterprise/industry as the primary sense. The historical dictionary also attests performance usage corresponding to 興行; that sense is preserved in the rationale and is not declared invalid. |
| V170S005D000402 次点 | Runner-up/second place; the election example was translated as finishing second overall | The general next-highest-score sense is retained; the election translation specifies the highest-ranked unsuccessful candidate in both locales | [大辞泉・精選版日本国語大辞典](https://kotobank.jp/word/%E6%AC%A1%E7%82%B9-521956) distinguishes the next-highest score from the candidate immediately after successful candidates. Multiple winners need not make that candidate second overall. |

## Authorship and verification boundary

`v170-provisional-sense-amendments.js` retains original EN/zh-TW meanings and translations alongside the selected replacements, dictionary citation, rationale and pending status. Applying an amendment requires the exact original headword, kana, romanization, Japanese example, example kana and both original locale pairs. It rejects changed source/content and any reviewed/validated input. The helper does not mutate its input and preserves source IDs, readings, Japanese examples and all pending quality flags.

Draft sets 012 and 018 apply this helper during authorship. The generated browser corpus carries amended meanings/translations and a persistent MEANING_REQUIRES_REVIEW flag. Cards, practice questions and feedback expose the same notice in EN, zh-TW and bilingual modes. The reviewer queue asks for dictionary-based verification of the selected sense and both locale pairs, preserving documented alternatives. A cited authorship amendment never closes its own flag.

The existing full-content dossier snapshot checks require fresh export/review when these meanings or translations change. Reviewers can verify the amended draft as-is with complete independent evidence. Further authoring changes require regenerated dossiers and review; no automated sense decision or promotion is performed.

## Current verification state

The registered sense-amendment regression tests original-content binding, both locales, immutable evidence, unapproved-only guards, actual draft-module integration, preview equality, triage/actions and independent provenance/reason requirements. The all-500/all-20 interaction test exercises the new meaning notice in all three locales through cards/questions/feedback. Full CI checks exact browser/workbook generation.

Current triage contains 63 unresolved entries and 64 reason assignments: 23 source-reading, 8 orthographic, 30 surface, 1 example-reading and 2 meaning reasons. All 500 editorial decisions remain pending. The 500-example surface audit remains 497 with existing surface evidence and three explicit compound-only review gaps; meaning repairs do not change that coverage. Master remains 1,500, with no vocabulary promotion, merge, tag or release.

Meaning-risk resolutions must retain `sourceMeanings` and `sourceExampleTranslations` for both en and zh-TW. Portable imports derive immutable copies from the content-bound dossier; direct resolution callers must supply them. Every later assessment checks them against the current draft. Reserve/staged gates, controlled readiness and risk-queue closure reject proposals with changed meanings or translations for either review disposition. A lexical correction cannot silently replace the reviewed bilingual sense. Further sense authoring requires a current draft and fresh dossier review.
