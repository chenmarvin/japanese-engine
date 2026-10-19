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
