# Retained candidate-report canonical controls

Prepared 2026-10-28. Engineering integrity controls only; zero new linguistic assessments or editorial decisions.

## Reproduced gap and change

At baseline `3dc54c70185362652ea1138e8366aa676f7f3b50`, the offline verifier accepted two synthetic modifications after the five-file bundle was rehashed: a false `translationsIndependentlyVerified` flag on D155's updated-candidate report and an invented human-certification claim inside the unselected D173 alternative's English rationale. These were test attacks, not real certification or human review. Structural checks alone did not bind those fields to the recorded reports.

Bind the exact stable-JSON SHA-256 of the six retained updated-candidate reports and one unselected alternative. Retain the six existing bilingual-candidate digest guards. All **13 candidate-version reports** now have canonical content guards: six updated reports / 66 judgments, six original bilingual-correction reports / 66 judgments and one unselected alternative / 11 judgments. They overlap the original 500 entries; the alternative overlaps an already counted candidate. The manifest exposes `canonicalCandidateVersionReports: 13` without adding assessment coverage.

The retained-report fixture comes from packet bytes whose SHA-256 is `cb849d6e611b03e054ba6aef2e0f718926d0ea01d2010f14c18176421847e0a0`, matching the successful native export at 3dc54c7, [push CI 40639781298](https://github.com/chenmarvin/japanese-engine/actions/runs/40639781298), artifact 12795710053. It preserves actual report content, original source/current/proposed snapshots, evidence dates and flags. The unit test's surrounding 500-row layout remains synthetic and adjusts only row ordinal/batch placement for these native fixture rows. The fixture is not a newly performed linguistic review.

## Verification and limits

The portable regression accepts unchanged reports and rejects altered confidence, attestation, translation/kana certification, source licensing, judgments and rationales. Fresh-manifest creation rejects forged content before writing, including paired priority packet/docket rewrites. The patched verifier rejects both reproduced forged bundles; it accepts all five unchanged native payloads. Full final-commit native push/PR CI must additionally verify live Source005 bindings, browser generation, parser/Help/localization, trusted keyboard traversal, editorial/remediation gates, exports and artifacts.

Hashes bind recorded AI content under a trusted verifier. They do not certify Japanese accuracy, authenticate a human reviewer, establish original source licensing or independently authenticate Git. A caller-supplied expected commit is not a Git signature. Changing verifier code and its baselines remains a code-review trust boundary; legitimate future report revisions require deliberate baseline and fixture updates with native verification. Other corpus fields retain their existing structural/source controls and are not newly claimed to have canonical content guards.

All assessments remain explicitly GPT-6 AI recommendations. Original full-entry coverage stays 500/500 (80 AI accept recommendations, six correct, 221 defer, 193 reject), with zero newly authored assessments in this change. All five priority cases remain DEFER and 500 editorial decisions PENDING. Master 1,500 approved / 500 provisional / 20 selectable batches / 47 unapplied provisional proposal-bearing entries / one separate unapplied Master gloss proposal / 63 risk entries and 64 assignments / published 1.60.0 remain unchanged. No source/current vocabulary mutation, promotion, merge, tag, release or version change.
