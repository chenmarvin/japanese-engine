# v1.70 — Reviewer handoff snapshots

Reviewer exports use `V170-LINGUISTIC-REVIEW-HANDOFF-2` and `snapshotVersion: 2`.
Generate a fresh dossier with:

```sh
node scripts/v170-export-linguistic-review.js /tmp/v170-review.json
```

The exporter refuses to overwrite an existing file. It exports unresolved risk
records with blank review evidence. It never approves or promotes vocabulary.

Each row separates original source headword/kana from proposed draft headword,
kana, and romanization. It includes source POS evidence, source same-kana Master
IDs, and Master matches for the proposed canonical identity and reading. These
matches are collision evidence for review, not proof of semantic distinctness.
The dossier also carries Japanese examples, complete example kana, both English
and Traditional Chinese meanings/translations, notes, risk reasons, and actions.

Complete only the row's `review` object. Keep the exported source and content
fields intact. `importReviewed` checks each submitted row against both its export
baseline and the current live risk queue. It rejects changes to source evidence,
draft readings or romanization, examples or their kana, either locale's content,
collision IDs, review notes, risk reasons/actions, and eligibility flags. Changing
both the submitted row and the supplied baseline does not bypass the live check.

A stale snapshot must be re-exported and its current content reviewed again.
Version 1 exports lack the complete snapshot fields and are intentionally rejected;
they must not be relabeled as version 2. JSON object-key reordering within the
English/Traditional Chinese fields is harmless. Only submitted rows are compared
with live content, so unrelated edits do not invalidate a current partial review.
Duplicate source identities and duplicate submissions are rejected.

Snapshot agreement establishes what content the submitted review refers to; it
does not authenticate a reviewer, certify linguistic accuracy, create editorial
acceptance, or satisfy all lexical-quality and controlled-promotion requirements.
Independent evidence and existing review gates remain required. No real reviewer
decisions are supplied by the regression fixtures.

`tests/v170-review-handoff-snapshot.test.js` covers portable JSON round trips,
both locales, changed and stale content, forged baselines, collision changes,
partial reviews, old versions, duplicates, and input immutability. Existing handoff,
export, risk-queue and full-suite tests exercise the live workbook integration.

## Example-only corrections

Snapshot v2 now includes a blank editable `review.correctedExampleKana`. A CORRECTED review may retain the original headword and vocabulary kana while correcting example Japanese or kana. Such reviews, and every correction covering EXAMPLE_READING_REQUIRES_REVIEW, require a nonempty complete corrected example kana and an exact current Japanese/kana example snapshot. Imports derive `sourceExample` and `sourceExampleKana` from the already bound dossier. Direct resolution callers must supply those fields themselves. A no-op correction is rejected. Existing lexical-only corrections remain compatible when correctedExampleKana is omitted; supplying it activates the same snapshot checks.

Reserve/staged gates, controlled promotion assessment and risk-queue closure require any supplied corrected example kana to match the proposal. A documented correction cannot close the queue while its kana remains unapplied. Reviewer identity, date, citation, evidence and complete reason coverage remain mandatory. These checks do not authenticate a reviewer, establish linguistic accuracy, or promote vocabulary.

## Reusing completed example reviews

Imported resolutions retain sourceExample and sourceExampleKana for both dispositions. Every later resolution assessment rechecks those fields against live triage. If either field is supplied, both must be nonempty and match; changing the draft after import requires a fresh review rather than replaying old evidence.

VERIFIED_AS_IS applies to the example that was reviewed. Reserve/staged gates and controlled promotion assessment report LINGUISTIC_REVIEW_CONTENT_MISMATCH if a proposal changes its Japanese or kana. Risk-queue closure also rejects such a proposal, or one with changed source identity/reference. An as-is review may still resolve the current live risk without a promotion proposal. The existing unappliedCorrections count includes submitted reviews whose proposal no longer matches.

Legacy direct callers that omit both example snapshot fields remain compatible. This is an explicit compatibility limit: only snapshot-bearing resolutions, including every portable import, carry this additional binding. Meaning, translation and other proposal changes still require the independent editorial/lexical review gates; this check specifically binds example Japanese and kana and does not authenticate reviewer identities.

## Assess reviewer files without applying them

Export the current dossier, then give the reviewer its complete records. Save completed records as a JSON array in a separate file, preserving every source/content field and editing only `review`. Do not fabricate reviewer identities or evidence to satisfy the gates.

```sh
node scripts/v170-export-linguistic-review.js dossier.json
npm run v170:assess-review -- dossier.json reviewed-records.json assessment.json
```

The equivalent direct command is `node scripts/v170-assess-linguistic-review.js HANDOFF.json REVIEWED_RECORDS.json REPORT.json [DECISIONS.json] [PROPOSALS.json]`. The optional files must be JSON arrays accepted by the existing editorial manifest and lexical proposal gates. To assess proposals without editorial decisions, supply a file containing `[]` in the decisions position. No input or output file is overwritten. Invalid JSON, evidence, schema, stale snapshots or review decisions prevent report creation. Exit codes: 0 for a completed assessment (even when readiness is blocked), 1 for validation/I/O failure, 2 for invalid argument count.

The report uses V170-LINGUISTIC-REVIEW-ASSESSMENT-1 and includes assessed counts/blockers, imported resolutions with their source example snapshots, and the remaining review queue. The terminal prints only a report path/count summary. `remainingReview` is informational; the original exported dossier remains the input baseline for accumulated completed records. A correction without a matching proposal remains outstanding. Empty reviewed arrays produce a baseline report; they do not imply review completion.

This command writes only the requested assessment file. It does not apply reviews to the workbook, change source data or Master Vocabulary, close production risks, or promote vocabulary. Reported reviewer outcomes are conditional on supplied evidence, not authenticated approvals. Preserve the original dossier and completed records alongside the report for review.

Meaning-review imports additionally retain immutable `sourceMeanings` and `sourceExampleTranslations` locale pairs. MEANING_REQUIRES_REVIEW requires both current snapshots on every resolution assessment. All readiness paths compare any supplied bilingual snapshots against proposed meanings/translations, including CORRECTED submissions, so old sense evidence cannot authorize changed bilingual content. This additive evidence applies to meaning-risk records in snapshot version 2; their changed content/risk metadata requires fresh dossiers.
