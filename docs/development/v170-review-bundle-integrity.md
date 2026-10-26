# Review artifact bundle integrity

The CI review artifact now includes `review-bundle-manifest.json` alongside the five existing review files. The manifest records their exact byte sizes and SHA-256 hashes, the caller-supplied source branch commit, and separate full-corpus/priority counts. CI supplies the PR source-head SHA for pull requests and the pushed SHA for push events; it does not substitute the PR merge SHA as the source branch commit.

The verifier uses only Node built-ins and the downloaded files. It does not require the large Source005 modules or regenerate linguistic assessments. It checks:

- All five required files exist and match the manifest's exact bytes/hashes and expected commit argument.
- The owner packet contains 500 unique records across 20 batches, with 1,500 approved Master entries and all 500 editorial decisions PENDING.
- Recommendation counts are 80/6/221/193; proposal/recheck/example totals remain 47/46/2; flagged entries and assignments remain 63/64, recomputed from the rows.
- The five docket records exactly equal their corresponding full-packet records, retaining five original assessment references, three proposal-bearing entries, two scoped examples and six assignments.
- Six separate candidate-version full-entry AI reassessments cover 66 dimensions, all DEFER; the priority subset contains two. Their candidate/original snapshots match the packet, without inflating 500 distinct vocabulary entries to 506.
- The separate orthography report retains its five AI deferrals and the same original/source snapshots. No approval, applied draft/source change or promotion is claimed by these reports.

Markdown is bound as exported bytes, not independently reinterpreted as linguistic evidence. The existing source-dependent CI checks and exporters remain responsible for creating the authoritative review content before manifest creation. The manifest is not a signature, independent Git authentication or a replacement for checking the CI run and its expected commit. Rewriting files and a manifest together is not proof that they came from that run.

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

## Scope and remaining work

The verifier itself adds zero linguistic/full-entry/scoped assessments, lookups, content proposals or editorial decisions. The separately authored six candidate-version full-entry AI reassessments are referenced explicitly, in addition to the preserved original 500 records. Existing 500/500 full-entry GPT-6 AI recommendations remain distinct from all 500 editorial PENDING decisions and earlier overlapping scoped recommendations. The five priority cases remain AI DEFER. Original Source005 licensing, matching examples, Master/variant/slot/curriculum and editorial decisions remain pending; all 47 proposal-bearing entries remain unapplied.

Approved Master **1,500**; provisional **500**; selectable practice batches **20 × 25**; risks **63 entries / 64 assignments**; published version **1.60.0**. No source/draft amendment, risk closure, human-review fabrication, merge, tag, release, version change or promotion.
