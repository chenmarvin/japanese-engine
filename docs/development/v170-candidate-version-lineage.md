# Version-specific AI assessment references

The owner packet preserves original full-entry assessments together with later scoped proposal versions. The **500 full-entry AI assessment references do not become 500 new assessments of updated candidates**. Each record now exposes a mechanical comparison between its original full-entry proposed draft and the latest unapplied candidate.

Current comparison scope is **500 candidate snapshots**:

| Snapshot relationship | Entries |
| --- | ---: |
| Unchanged from the original full-entry AI proposed draft | 494 |
| Changed later under scoped evidence | 6 |
| Later scoped proposal revisions | 4 |
| Later scoped example proposals | 2 |
| New full-entry reassessments recorded for those updated versions | 0 |

The six changed candidates are:

| Selection ID | Headword | Later evidence scope |
| --- | --- | --- |
| V170S005D000155 | 空ける | Scoped proposal recheck/revision |
| V170S005D000173 | 笠 | Scoped proposal recheck/revision |
| V170S005D000237 | 卿 | Scoped proposal recheck/revision |
| V170S005D000286 | 詞 | Separate scoped example proposal |
| V170S005D000291 | 五 | Additional scoped example on an existing proposal entry |
| V170S005D000390 | 誌 | Scoped proposal recheck/revision |

These are six changed **candidate versions**, not six additional vocabulary entries, risk closures or editorial decisions. All six candidates remain unapplied. The 494 unchanged snapshots are not thereby linguistically certified or approved; they simply match the version already retained in the original AI report. For example, the older 児 noun candidate is unchanged and still unapproved. All 500 editorial decisions remain PENDING.

## Mechanical controls and exports

`v170-ai-candidate-version-lineage.js` checks that a candidate matches its recorded scoped example, proposal recheck or original proposed draft. It rejects identity/non-content changes, untracked content fields, a changed candidate lacking a recorded scoped version, stale annotations and false new-full-entry counts. It copies the original assessment date and, when present on that record, commit as reference metadata without changing those reports. A missing original record commit is explicitly null; no commit is inferred from the export HEAD or a citation. This is version provenance, not a new linguistic recommendation or independent review.

Each record reports changed fields and its later evidence scope. The owner packet JSON includes the all-500 summary; Markdown explicitly marks the six updated candidates as having scoped evidence with no recorded new full-entry reassessment. The five-priority docket preserves those annotations verbatim and shows the warning on 詞 and 五. Its source/candidate scopes and all older proposal/recheck versions remain separate.

Portable tests cover unchanged/revised/example versions, unknown or unrecorded changes, false full-entry coverage, immutable inputs and exact all-500/494/6 counts. Native integration compares the preserved full-entry references against real workbook-backed reports and emits `V170_AI_CANDIDATE_VERSION_LINEAGE_SUMMARY`. Final full Node 22 push and PR CI must pass the complete suite, generation/source equality, editorial/remediation, all review exports, bundle consistency and artifact upload. Local portable tests do not replace native source validation in the partial workspace.

## Unchanged boundaries

Zero new linguistic/full-entry/scoped assessments, source lookups, content proposals or editorial decisions. Existing **500/500 full-entry GPT-6 AI recommendations**, primary **80/6/221/193**, **46 original proposal rechecks**, four older revisions and two scoped examples remain separate overlapping scopes. There are still **47 distinct unapplied proposal-bearing entries**.

Approved Master **1,500**; provisional **500**; selectable practice batches **20 × 25**; editorial PENDING **500**; risks **63 entries / 64 assignments**; published version **1.60.0**. All five priority full-entry AI deferrals, original Source005 licensing and pending example/Master/variant/slot/curriculum/editorial decisions remain. No source/draft amendment, risk closure, human-review fabrication, merge, tag, release, version change or promotion.


The first implementation commit `0c670ff62aeb054b87976e7bc3b9e7425a7a73b6` failed native push/PR CI 40247234769 / 40247238301 on 2026-10-26: an undefined original-record commit field disappeared during JSON cloning of docket records. The correction uses explicit null for absent provenance and adds exact JSON round-trip regression coverage. The failed commit is not a verified milestone; both full final-commit runs must pass.
