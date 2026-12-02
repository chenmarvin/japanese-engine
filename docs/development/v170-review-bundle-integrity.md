# Review artifact bundle integrity

The CI review artifact now includes `review-bundle-manifest.json` alongside the five existing review files. The manifest records their exact byte sizes and SHA-256 hashes, the caller-supplied source branch commit, and separate full-corpus/priority counts. CI supplies the PR source-head SHA for pull requests and the pushed SHA for push events; it does not substitute the PR merge SHA as the source branch commit.

The verifier uses only Node built-ins and the downloaded files. It does not require the large Source005 modules or regenerate linguistic assessments. It checks:

- All five required files exist and match the manifest's exact bytes/hashes and expected commit argument.
- The owner packet contains 500 unique records across 20 batches, with 1,500 approved Master entries and all 500 editorial decisions PENDING.
- Recommendation counts are 80/6/221/193; proposal/recheck/example totals remain 47/46/2; flagged entries and assignments remain 63/64, recomputed from the rows.
- The five docket records exactly equal their corresponding full-packet records, retaining five original assessment references, three proposal-bearing entries, two scoped examples and six assignments.
- Six separate candidate-version full-entry AI reassessments cover 66 dimensions, all DEFER; the priority subset contains two. Their candidate/original snapshots match the packet, without inflating 500 distinct vocabulary entries to 506.
- One separate unselected 笠 alternative has an additional full-entry AI assessment (11 judgments) and one alternative content proposal. Its source/current/prior-candidate/citation snapshots and previous candidate assessment must match the packet. Exactly four example fields may differ in the alternative; selection, applied changes, independent certification and an increment in distinct vocabulary coverage are rejected. The priority subset contains zero alternatives. This report does not replace any of the six combined-candidate reports or increase the original 500-entry coverage.
- Exactly one scoped related-Master locale AI recommendation and one unapplied Master-only gloss proposal remain separate from the 47 provisional proposal-bearing entries. The proposal must be the recorded 理由 report, attached only to 事由, and preserve the corresponding original source/curriculum snapshots. Missing/duplicate records, altered evidence/dates/approval flags or cross-snapshot drift fail consistency checks even when both packet and docket are changed together.
- The separate orthography report retains its five AI deferrals and the same original/source snapshots. No approval, applied draft/source change or promotion is claimed by these reports.

Markdown is bound as exported bytes, not independently reinterpreted as linguistic evidence. The existing source-dependent CI checks and exporters remain responsible for creating the authoritative review content before manifest creation. The manifest is not a signature, independent Git authentication or a replacement for checking the CI run and its expected commit. Rewriting files and a manifest together is not proof that they came from that run.

The related-Master report uses a canonical JSON SHA-256 baseline (recursive object
key sorting, array order retained):
`6f3a41a0e036cc30f288d263e10874bd37187306557867f19b015c12c61dcb5a`.
This report matched both successful native exports at
`821b683d7368cf9744168e2fe3db4957f344c42f`. The digest binds its recorded contents,
including the complete Master snapshot, proposed Chinese gloss, earlier unverified
limitation and failed reference. It does not verify dictionary truth, grant
approval or authenticate an artifact independently. A later authored report
revision requires a deliberate verifier-baseline update and native source-bound
verification; use each bundle's matching source-commit verifier.

The manifest and `V170_AI_REVIEW_BUNDLE_SUMMARY` now expose
`scopedRelatedMasterLocaleAIRecommendations: 1` and
`unappliedRelatedMasterGlossProposals: 1`. They count existing report material;
the verifier authors zero recommendations or proposals.

They also expose `unselectedAlternativeFullEntryAIAssessments: 1` and
`unselectedAlternativeContentProposals: 1`. These refer to the separately authored
笠 report, not new work by the verifier or a selected/applied version. The corpus
still has 47 distinct provisional proposal-bearing entries because 笠 already
belongs to that set. See [the alternative report](../reviews/v170-kasa-alternative-full-entry-2026-10-26.md).

## Commands

Use the verifier from the bundle’s matching source commit. Use the commit verified in the CI run as `EXPECTED_SOURCE_COMMIT`, not an arbitrary value read back from the manifest:

```sh
node scripts/v170-review-bundle.js verify DOWNLOADED_ARTIFACT_DIRECTORY EXPECTED_SOURCE_COMMIT
```

CI creates the manifest only after all existing exports:

```sh
node scripts/v170-review-bundle.js create review-output EXPECTED_SOURCE_COMMIT
node scripts/v170-review-bundle.js verify review-output EXPECTED_SOURCE_COMMIT
```

Creation refuses to overwrite an existing manifest. Verification is read-only. A missing/changed file, stale or mixed docket, count/approval drift, wrong expected commit or modified manifest fails. The CLI emits `V170_AI_REVIEW_BUNDLE_SUMMARY` with five verified files and zero new assessments/decisions. CI logs SHA-256 hashes for all six artifact files; hashes should agree between successful push and PR runs on the same source commit.

Portable regression fixtures test artifact relationships and byte tampering, not Japanese content. Full final-commit Node 22 push and PR CI must verify the actual five exports, complete native suite, source/generation equality, editorial/remediation gates, manifest creation/verification and artifact upload.

The paired-mutation regression first reproduced the old missing-scope behavior:
removing the report from both packet and docket reached only the generic manifest
hash mismatch. Updated checks reject it at consistency validation before hash
comparison. Equivalent report object-key order is accepted with a fresh byte
manifest. An isolated VM permits only `fs`, `path` and `crypto` imports; native CI
separately exercises the real CLI on source-bound exports.

## Scope and remaining work

The verifier itself adds zero linguistic/full-entry/scoped assessments, lookups, content proposals or editorial decisions. The separately authored six candidate-version full-entry AI reassessments are referenced explicitly, in addition to the preserved original 500 records. The existing Master-only 理由 gloss proposal is separate and remains unapplied. Existing 500/500 full-entry GPT-6 AI recommendations remain distinct from all 500 editorial PENDING decisions and earlier overlapping scoped recommendations. The five priority cases remain AI DEFER. Original Source005 licensing, matching examples, Master/variant/slot/curriculum and editorial decisions remain pending; all 47 provisional proposal-bearing entries remain unapplied.

Approved Master **1,500**; provisional **500**; selectable practice batches **20 × 25**; risks **63 entries / 64 assignments**; published version **1.60.0**. No source/draft amendment, risk closure, human-review fabrication, merge, tag, release, version change or promotion.
