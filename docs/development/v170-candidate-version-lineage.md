# Version-specific AI assessment references

The owner packet preserves **500 original full-entry GPT-6 AI records** alongside later candidate versions. These references must not be confused with new assessments or additional vocabulary entries.

| Current version relationship | Entries |
| --- | ---: |
| Candidate unchanged from original full-entry proposed draft | 494 |
| Candidate changed later | 6 |
| Later scoped proposal revisions | 4 |
| Later scoped example proposals | 2 |
| Separate full-entry AI reassessments of those updated versions | 6 |
| Updated versions without a recorded full-entry reassessment | 0 |

The six changed versions are 空ける D000155, 笠 D000173, 卿 D000237, 詞 D000286, 五 D000291 and 誌 D000390. The four revisions and two scoped examples retain their own original scopes and dates. Six new candidate-version full-entry AI recommendations, authored 2026-10-26, now consider all eleven dimensions; **all six remain DEFER**. See [the reassessment report](../reviews/v170-candidate-full-entry-reassessment-2026-10-26.md).

This closes a version-coverage gap, not a source-evidence or editorial gap. It creates zero new vocabulary entries or content proposals. Original primary counts remain 80/6/221/193, with separate candidate-version counts of six DEFER. All 47 proposal-bearing entries remain unapplied and all 500 editorial decisions remain PENDING. The 494 unchanged versions are not thereby approved or independently certified.

## Mechanical provenance controls

`v170-ai-candidate-version-lineage.js` compares candidates with their recorded example/recheck/original snapshots. It rejects identity/non-content changes, untracked fields, unrecorded scoped versions, stale annotations and forged full-entry reassessments. A recorded reassessment is accepted only if its source-bound module validates the exact candidate and retained evidence. The lineage compiler itself authors zero assessments.

Original assessment dates are copied unchanged. A commit absent from the original per-entry record remains explicit null; it is never inferred from the export HEAD or a citation. Annotations must survive JSON/docket copying exactly. Later proposal-origin scope and current candidate reassessment status are separate fields.

Packet JSON/Markdown expose the all-500 lineage and six new reports. The five-priority docket preserves exact records and reports two candidate-version reassessments (詞 and 五), not a new review of all five priority cases. Native integration compares the original 500 records, exact current/candidate snapshots, all eleven dimensions, retained citations and legacy editorial/risk rejection. The updated bundle verifier keeps six candidate-version reports distinct from 500 original records and checks the priority subset. Full final-commit Node 22 push/PR CI remains required for source/generation equality, complete suite, editorial/remediation, exports, integrity and artifacts.

Approved Master **1,500**; provisional **500**; practice batches **20 × 25**; original full-entry AI coverage **500/500**; candidate-version full-entry reassessments **6, all DEFER**; editorial PENDING **500**; risks **63 entries / 64 assignments**; published version **1.60.0**. Original Source005 licensing, matching examples, Master/variant/slot/curriculum and all editorial decisions remain unresolved. No source/draft amendment, risk closure, human-review fabrication, merge, tag, release, version change or promotion.

## Earlier integration history

The first implementation commit `0c670ff62aeb054b87976e7bc3b9e7425a7a73b6` failed native push/PR CI 40247234769 / 40247238301 on 2026-10-26: an undefined original-record commit field disappeared during JSON cloning of docket records. The correction uses explicit null for absent provenance and adds exact JSON round-trip regression coverage. The failed commit is not a verified milestone; both full final-commit runs must pass.
