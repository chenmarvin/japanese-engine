# Retired and unregistered tests (v1.80 F8-005)

`npm test` runs 364 registered test files. The `tests/` folder holds 97 more files that are **not** in `npm test`. On 2026-12-03 each was run in a clean clone at `c4e7680` (feature/v1.80-requirements), and each of the 30 failing files was re-run at the `v1.70.0` tag.

- **67 pass.** They are older slices, completions or variants whose coverage is already part of registered tests. They are kept as historical evidence and can be run by hand.
- **30 fail, and failed identically at v1.70.0.** These are **retired**: they pin release baselines from earlier versions (corpus counts, version strings, source snapshots) that later releases changed on purpose. They are not regressions and must not be re-registered without rewriting them.

## Retired (fail at v1.70.0 and at v1.80)

- `tests/browser-learning-trend.test.js`
- `tests/core-example-practical-review-004.test.js`
- `tests/core-example-practical-review-005.test.js`
- `tests/n4-full-lexical-quality.test.js`
- `tests/n4-lexical-review-001-completion.test.js`
- `tests/n4-source-004.test.js`
- `tests/n4-source-005.test.js`
- `tests/n4-source-snapshot-004.test.js`
- `tests/n4-source004-reconciliation.test.js`
- `tests/n4-source005-candidate-selection.test.js`
- `tests/n4-source005-curriculum-filter.test.js`
- `tests/n4-source005-master-promotion-330.test.js`
- `tests/n4-source005-reviewable-evidence.test.js`
- `tests/v035-foundation.test.js`
- `tests/v035-release-baseline.test.js`
- `tests/v040-foundation.test.js`
- `tests/v040-release-baseline.test.js`
- `tests/v045-foundation.test.js`
- `tests/v045-release-baseline.test.js`
- `tests/v050-foundation.test.js`
- `tests/v050-release-baseline.test.js`
- `tests/v055-foundation.test.js`
- `tests/v055-release-baseline.test.js`
- `tests/v070-acceptance.test.js`
- `tests/v070-foundation.test.js`
- `tests/v075-foundation.test.js`
- `tests/v090-acceptance.test.js`
- `tests/v090-foundation.test.js`
- `tests/v105-acceptance.test.js`
- `tests/v160-version-identity.test.js`

## Retired at a version change

- `tests/v170-version-identity.test.js` pins package version 1.70.0. It was replaced by `tests/v180-version-identity.test.js` at v1.80.0 (2026-12-04), as `v160-version-identity` was at v1.70.0.

- `tests/v180-version-identity.test.js` pins package version 1.80.0. It was replaced by `tests/v190-version-identity.test.js` at v1.90.0 (2026-12-04).

- `tests/v190-version-identity.test.js` pins package version 1.90.0. It was replaced by `tests/v200-version-identity.test.js` at v2.00.0 (2026-12-05, owner approval of the version change).

- `tests/v200-version-identity.test.js` pins package version 2.00.0. It was replaced by `tests/v210-version-identity.test.js` at v2.10.0 (2026-12-08, owner approval of the version change).

- `tests/v210-version-identity.test.js` pins package version 2.10.0. It was replaced by `tests/v220-version-identity.test.js` at v2.20.0 (2026-12-10, owner approval of the version change).

## Unregistered but passing (historical, runnable by hand)

- `tests/adaptive-review-timing.test.js`
- `tests/adaptive-study-plan-review-timing.test.js`
- `tests/app-current-state-review-timing.test.js`
- `tests/app-review-timing-wiring.test.js`
- `tests/browser-adaptive-review-timing-dependency.test.js`
- `tests/browser-practice-scheduling.test.js`
- `tests/browser-trend-aware-practice-rationale.test.js`
- `tests/core-example-practical-review-001.test.js`
- `tests/core-example-practical-review-002.test.js`
- `tests/core-example-practical-review-003.test.js`
- `tests/core-example-practical-review-006.test.js`
- `tests/learning-analytics-review-timing-boundary.test.js`
- `tests/learning-goals-review-timing.test.js`
- `tests/learning-recommendations-review-timing.test.js`
- `tests/learning-trend-classification.test.js`
- `tests/learning-trend-windows.test.js`
- `tests/learning-trend.test.js`
- `tests/mastery-items-schedule-resolver.test.js`
- `tests/mastery-review-timing.test.js`
- `tests/mastery-schedule-resolver.test.js`
- `tests/n4-examples-004-reviewed-001.test.js`
- `tests/n4-examples-004-reviewed-002.test.js`
- `tests/n4-examples-004-reviewed-003.test.js`
- `tests/n4-examples-004-reviewed-004.test.js`
- `tests/n4-examples-004-reviewed-005.test.js`
- `tests/n4-examples-004-reviewed-006.test.js`
- `tests/n4-examples-004-reviewed-007.test.js`
- `tests/n4-lexical-review-003-completion.test.js`
- `tests/n4-lexical-review-003-slice001.test.js`
- `tests/n4-lexical-review-003-slice002.test.js`
- `tests/n4-lexical-review-003-slice003.test.js`
- `tests/n4-lexical-review-003-slice004.test.js`
- `tests/n4-lexical-review-003-slice005.test.js`
- `tests/n4-lexical-review-003-slice006.test.js`
- `tests/n4-lexical-review-003-slice007.test.js`
- `tests/n4-lexical-review-003-slice008.test.js`
- `tests/n4-lexical-review-003-slice009.test.js`
- `tests/n4-pattern-candidate-evidence-003.test.js`
- `tests/n4-source005-acceptance-330.test.js`
- `tests/n4-source005-lexical-review-330.test.js`
- `tests/n4-source005-promotion-330.test.js`
- `tests/n4-source005-selection-batch001.test.js`
- `tests/n4-source005-selection-batch002.test.js`
- `tests/n4-source005-selection-batch003.test.js`
- `tests/n4-source005-selection-batch004.test.js`
- `tests/n4-temo-demo-concessive.test.js`
- `tests/practice-scheduling-integration.test.js`
- `tests/practice-scheduling.test.js`
- `tests/session-history-latest-scheduling.test.js`
- `tests/session-history-scheduling.test.js`
- `tests/source005-existence-fp.test.js`
- `tests/source005-te-sequence-fp.test.js`
- `tests/trend-aware-practice-evidence.test.js`
- `tests/trend-aware-practice-fallback.test.js`
- `tests/trend-aware-practice-priority.test.js`
- `tests/trend-aware-practice-rationale.test.js`
- `tests/v07-baseline-delta.test.js`
- `tests/v085-acceptance.test.js`
- `tests/v085-foundation.test.js`
- `tests/v085-release-scope.test.js`
- `tests/v170-consolidated-editorial-coverage.test.js`
- `tests/v170-editorial-evidence-reconciliation.test.js`
- `tests/v170-editorial-risk-inventory.test.js`
- `tests/v170-linguistic-remediation-plan.test.js`
- `tests/v170-local-verification-runner.test.js`
- `tests/v170-practice-browser-dom.test.js`
- `tests/v170-practice-keyboard-browser.test.js`

To re-check, run `node <file>` for each file listed here. A file that changes category should be noted in `docs/development/implementation-log.md`.
- `tests/v220-version-identity.test.js` pins package version 2.20.0. It was replaced by `tests/v230-version-identity.test.js` at v2.30.0 (2026-12-11, owner approval of the version change).

- `tests/v230-version-identity.test.js` pins package version 2.30.0. It was replaced by `tests/v240-version-identity.test.js` at v2.40.0 (2026-12-12, owner approval of the version change).

- `tests/v240-version-identity.test.js` pins package version 2.40.0. It was replaced by `tests/v250-version-identity.test.js` at v2.50.0 (2026-12-12, owner approval of the version change).

- `tests/v250-version-identity.test.js` pins package version 2.50.0. It was replaced by `tests/v260-version-identity.test.js` at v2.60.0 (2026-12-14, owner approval of the version change).

- `tests/v260-version-identity.test.js` pins package version 2.60.0. It was replaced by `tests/v270-version-identity.test.js` at v2.70.0 (2026-12-15, owner approval of the version change).

- `tests/v270-version-identity.test.js` pins package version 2.70.0. It was replaced by `tests/v280-version-identity.test.js` at v2.80.0 (2026-12-16, owner approval of the version change).

- `tests/v280-version-identity.test.js` pins package version 2.80.0. It was replaced by `tests/v290-version-identity.test.js` at v2.90.0 (2026-12-17, owner approval of the version change).

- `tests/v290-version-identity.test.js` pins package version 2.90.0. It was replaced by `tests/v300-version-identity.test.js` at v3.00.0 (2026-12-18, owner approval of the version change).

- `tests/v300-version-identity.test.js` pins package version 3.00.0. It was replaced by `tests/v310-version-identity.test.js` at v3.10.0 (2026-12-22, owner approval of the version change).

- `tests/v310-version-identity.test.js` pins package version 3.10.0. It was replaced by `tests/v320-version-identity.test.js` at v3.20.0 (2026-12-23, owner approval of the version change).

- `tests/v320-version-identity.test.js` pins package version 3.20.0. It was replaced by `tests/v330-version-identity.test.js` at v3.30.0 (2026-12-24, owner approval of the version change).

- `tests/v330-version-identity.test.js` pins package version 3.30.0. It was replaced by `tests/v340-version-identity.test.js` at v3.40.0 (2026-12-26, owner approval of the version change).
- `tests/v340-version-identity.test.js` pins package version 3.40.0. It was replaced by `tests/v350-version-identity.test.js` at v3.50.0 (2026-12-26, owner approval of the version change).
- `tests/v350-version-identity.test.js` pins package version 3.50.0. It was replaced by `tests/v3501-version-identity.test.js` at v3.50.1 (2026-12-26, owner approval of the version change).
- `tests/v3501-version-identity.test.js` pins package version 3.50.1. It was replaced by `tests/v360-version-identity.test.js` at v3.60.0 (2026-12-27, owner approval of the version change).
