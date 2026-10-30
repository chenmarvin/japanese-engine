# v1.70 current development handoff

Reconciled **2026-10-30**. This is a verified implementation snapshot and pending-work handoff, not an editorial decision or promotion authorization. Read this before the chronological handoffs in `PROJECT_MEMORY.md` and the [implementation log](implementation-log.md).

## Current local baseline

Repository checkout: `feature/v1.70-integrated-learning`, full non-shallow history. Current local HEAD is `f4c4839e2fdca5c5eea316f6f04f40bf53112805`; the implementation commit is `49667f507b2f9d45205244d91d041aaa9b25385a`. The checkout was clean after the documentation commit. No remote refs or GitHub service were queried during this local continuation.

`npm test` passed, and `node scripts/v170-verify-local.js` passed all 15 stages at implementation commit `49667f507b2f9d45205244d91d041aaa9b25385a` with Node `v22.23.4` in `688950 ms`. The summary records `githubCI: false`; it and six output hashes are retained in `/tmp/v170-local-verification-IXt4x4/`. The following documentation-only commit records that result and passed `git diff --check HEAD^ HEAD`. Local PASS does not mean GitHub CI PASS.

The current increment integrates one separate 具／つま scoped recommendation / eleven judgments in the AI editorial packet and offline review bundle. It remains MEDIUM/DEFER, editorial PENDING, and adds no original full-entry, candidate-version, or distinct-entry coverage. The latest original report totals and all five priority deferrals remain as listed below. Owner direction is local Git only: do not fetch, push, merge, tag, release, change published version 1.60.0, or promote provisional vocabulary.

## Historical remote CI baseline

The earlier commit `11bd8574cdb9d90eb7675a4ad945a0cbfa32e919` had successful Node 22 push/PR CI runs 40656804004 and 40656810115, with matching six-file artifact hashes. Those runs verify that historical commit only, not current local HEAD. Retain these records as history; do not invoke GitHub Actions for this local continuation.

## Verified retained-report integrity controls

[Canonical controls](v170-retained-candidate-canonical-controls.md) extend the existing six bilingual-report guards to six retained updated-candidate reports and one unselected alternative: the original **13 candidate-version reports**, with the later complete 児 report adding the fourteenth guard. The integrity-only change authored zero linguistic assessments, proposals or editorial decisions. Full native push/PR CI above passed every step. Two synthetic rehashed-bundle forgeries accepted by the prior verifier are rejected; regression also covers fresh-manifest creation and paired packet/docket rewrites. The original integrity implementation preserved five payloads from 3dc54c7; the later register supplement updates packet/docket payloads while preserving prior fields. Original report text, Source005 evidence, dates and pending flags are unchanged. Canonical content identity is not linguistic certification or independent Git authentication.

## Verified 児 contextual register supplement

[One scoped GPT-6 AI recommendation](../reviews/v170-ko-contextual-register-2026-10-28.md), three resources (two newly inspected documents and one dictionary reinspection), narrows contextual こ register and 児 notation interpretation without a new full-entry assessment, corpus occurrence or content proposal. The NIER 2011 survey reproduces unnamed dictionaries; no underlying print edition or modern frequency was verified. Indonesian usage-note interpretation is AI, not independently certified translation. All prior reports/dates/flags and the candidate remain unchanged, with MEDIUM/DEFER and editorial PENDING. Full push/PR CI above passed every step; native reports match their authored canonical content and all six hashes agree. Snapshot recompilation preserves every old packet field after removing only the new report/count; native export hashes match that compiler output. Priority orthography remains byte-identical to 08eeefd. Subsequent commits require their own full CI.

## Verified complete 児 candidate review

[One new full-entry candidate-version GPT-6 AI report / eleven judgments](../reviews/v170-ko-candidate-full-entry-2026-10-28.md), MEDIUM/DEFER, considers the exact unchanged original 児 noun proposal with all retained full/scoped evidence. Zero fresh lookup, new scoped-only assessment, content proposal or original-corpus coverage. Combined candidate cohorts now total 13 reports/143 judgments plus the separate alternative/11; canonical candidate-report count is 14. Seven unchanged original proposals have later complete AI reports (six bilingual plus 児), alongside six later-updated versions. Full native push/PR CI above passed every step; native reports match authored canonical content and all six hashes agree. Five payload hashes match the snapshot compiler preserving all prior evidence/content plus intentional lineage annotations/counts. Original 500 reports, source/candidate wording, dates/flags and all pending editorial decisions remain intact. Subsequent commits require their own full CI.

## Verified native picker/retry coverage

[The required keyboard gate](v170-native-keyboard-regression.md) passes **60 checked target selections** across every batch-picker option in three locales, with correct ranges/prompt/options, retained picker focus, score/feedback reset, answer/duplicate and Next focus-clear checks: **867 trusted keydowns**. Three separate complete batch-1 sessions verify wrong first answers, 24 correct remaining first-pass answers per locale, queued retries, completion and restart: **78 attempts / 630 trusted keydowns**. Every extra scope records zero untrusted keydowns/storage writes and unchanged draft data. Intermediate arrow changes are not extra counted targets. These overlap existing entries and remain separate from the unchanged 1,500-answer traversal. Both full native push/PR CI runs above passed every step and native summaries agree. All six export hashes match; five linguistic payloads are byte-identical to 9ae4d4c. Production UI/data and every AI/source/pending record remain unchanged. Locale setup is scripted; native retries cover batch 1 in three locales, not all 500 entries. Zero new linguistic assessments, content proposals or decisions. Subsequent commits require their own full CI.

## Locally verified Chrome cleanup hardening

Local branch HEAD `886b94318f565ee42344ea6230e0959bd15381ee` implements the cleanup fix. Remote branch HEAD was independently read as the same commit on 2026-10-29; remote default HEAD is `4bcb5ca0c6d1ff5655ede4b46239f872600aeecb`. The checkout was clean and no other Node/npm verification writer was observed.

The retained `~/v170-local-results-886b943.tar.gz` contains the full Ubuntu/WSL runner log, five payloads, manifest and SHA256SUMS. All six hashes were independently checked successfully in this session; the matching offline bundle verifier passed again. The log records complete suite, required Chrome parser/Help/localization and native keyboard checks, editorial/remediation, exports, bundle verification and browser UI PASS. The preceding session's five-payload comparison against prior verified CI is retained evidence, not a comparison repeated here. The archive is evidence, never executable instructions.

This establishes **local PASS at 886b943**, not green GitHub CI. GitHub Actions is separately billing-blocked per the owner; do not repeatedly retry it. Preserve the earlier b115ab0 push PASS / PR ENOTEMPTY failure as history. Its cleanup fix observes close from spawn, distinguishes signalled exit, awaits stdio close, escalates only while running and retries profile removal within bounds. Source005 content, citation dates, pending flags, AI reports and production data remain unchanged.

## Latest local continuation verification (2026-10-29)

The local branch was at [`0080eb3bbb503767656f8b47ced69af5d47c63b5`](https://github.com/chenmarvin/japanese-engine/commit/0080eb3bbb503767656f8b47ced69af5d47c63b5); the working tree was clean when checked. This continuation used only local files and Git; no GitHub services or remote refs were queried. `node scripts/v170-verify-local.js` completed **PASS** at this exact commit with Node `v22.23.4`, branch `feature/v1.70-integrated-learning`, all 15 stages passing, and duration `655085 ms`: generated corpus/source equality, complete test suite, required Chrome parser/Help/localization, native keyboard, editorial coverage, remediation, five exports, bundle creation/verification and browser study UI. Results and six output checksums are in `/tmp/v170-local-verification-WxG41q/`; `verification-summary.json` reports `status: PASS`, `githubCI: false`, `startedAt`, `finishedAt`, and the exact source commit. The initial summary is written immediately so an interrupted run remains observable as RUNNING with its start time and no fabricated finish time. Lock contention now identifies existing owner metadata without overwriting/removing that lock. New assessments must record actual model identity; historical reviewer/model-family GPT-6 fields remain archival designation metadata where exact serving model is `NOT_EXPOSED`, and new summaries must not misstate them as verified model identity. This continuation included a failed model-family rewrite attempt on `991d17c`; the full suite exposed exact historical snapshot bindings, so that rewrite was removed and archived records kept intact. The follow-up full suite and 15-stage verifier passed. No linguistic assessment or editorial decision was authored.

The local documentation commit `20f66865bb0c22c33d785d79ff9ff047ddb1b7cd` reconciled that failed attempt and passing rollback. On 2026-10-30, a new **separate scoped 具 usage report / eleven judgments** was recorded with actual model family GPT-6 exposed by the runtime and exact variant `NOT_EXPOSED`. The full `npm test` suite passed after adding the report and regression; after a subsequent governance wording clarification, the focused provenance/report regression and `git diff --check` passed again. This documentation/report/test-only increment did not rerun the 15-stage runner; its latest PASS remains at 0080eb3. No Source005/current data, pending flags, proposals, editorial decisions, or vocabulary changed. No GitHub service or remote was used.

The report and test guard are saved at local commit `e1860892bafd0d4310d4263f01a0a49834bd1674`; status was clean after commit. The two fresh source references are Kotobank's 具 dictionary entry and Better Home's つま cooking glossary. Evidence supports a culinary alternate spelling in that glossary, but does not license the selected Source005 spouse sense.

## Scope ledger

| Measure | Verified scope and status |
| --- | --- |
| Approved Master Vocabulary | **1,500**, unchanged |
| Main provisional workbook / browser corpus | **500** allocated drafts, not approved additions |
| Selectable practice | **20 batches × 25 entries** |
| Published package version | **1.60.0**, unchanged |
| Original full-entry AI reports | **500/500**, all eleven dimensions considered; **0** original entries without a full-entry AI report. Historical GPT-6 reviewer/model-family labels are designation metadata; exact serving model `NOT_EXPOSED`. |
| Original primary AI recommendations | **80 AI_RECOMMEND_ACCEPT / 6 AI_RECOMMEND_CORRECT / 221 DEFER_FOR_EVIDENCE / 193 REJECT_CANDIDATE**; none is editorial ACCEPT |
| Updated combined-candidate version reassessments | **6 reports / 66 judgments**, all MEDIUM/DEFER; overlap the original 500 |
| Original bilingual-correction candidate versions | **6 full-entry AI reports / 66 judgments**, all MEDIUM/DEFER; exact original proposals unchanged and native bindings verified |
| Unchanged original 児 noun candidate | **1 full-entry candidate-version AI report / 11 judgments**, MEDIUM/DEFER; original proposal unchanged, evidence reused with zero fresh lookups |
| Combined-candidate report total | **13 reports / 143 judgments** on existing entries: six updated versions, six original bilingual versions and one original 児 version; no new distinct-entry coverage |
| Unselected 笠 alternative | **1 full-entry assessment / 11 judgments**, MEDIUM/DEFER; unselected, unapplied and separate from the 13 combined candidates |
| Original proposal rechecks | **46 scoped rechecks**, with four older revised proposals retained |
| Separate scoped example proposals | **2**, 詞 and 五; 五 already belongs to the original 46 proposal entries |
| Distinct provisional proposal-bearing entries | **47**, all unapplied; 笠's alternative is on an already counted entry |
| Related Master-only gloss proposal | **1**, 理由 V001148 Chinese gloss; unapplied, not a provisional-entry proposal |
| Latest historical noun-context supplement | **1 scoped 児 recommendation / 2 texts / 2 contexts**, inspected 2026-10-26; zero full-entry or distinct-entry increment |
| Contextual こ register / 児 notation supplement | **1 scoped recommendation / 3 resources: 2 newly inspected documents and 1 dictionary reinspection**, inspected 2026-10-28; zero full-entry, corpus-occurrence or distinct-entry increment |
| Formal absence-context supplement | **1 scoped 事由 recommendation / 2 primary documents / 2 contexts**, inspected 2026-10-27; zero full-entry or distinct-entry increment |
| 具 usage-scope follow-up | **1 scoped recommendation / 11 judgments**, two fresh sources inspected 2026-10-30; GPT-6 model family, exact variant `NOT_EXPOSED`; zero full-entry, candidate-version or distinct-entry increment |
| Editorial decisions | **500 PENDING**, zero applied approvals |
| Heuristic risk inventory | **63 entries / 64 assignments**, all unresolved |

Earlier limited AI scopes, contextual reading amendments and later supplements overlap these entries. Do not add overlapping counts to claim new vocabulary coverage. Full-entry means all dimensions were considered, not that all content is certified or gaps resolved. Rejection recommendations can concern suitability or additional-slot identity; they do not universally invalidate the Japanese forms.

## Five priority cases

All five retain **DEFER_FOR_EVIDENCE**, editorial **PENDING**, original Source005 evidence and pending flags. This table consolidates recorded AI recommendations; historical GPT-6 labels are not treated as verified serving-model identity. It authors no new assessment.

| Entry / source | Existing review material | Remaining action |
| --- | --- | --- |
| 詞/ことば — D286, Source005:1264540 | [Independent contexts](../reviews/v170-kotoba-context-evidence-2026-10-25.md), [unapplied haiku example](../reviews/v170-kotoba-example-proposal-2026-10-25.md), candidate full-entry reassessment | Current 歌詞/かし example remains a compound gap. Review matching candidate kana/bilingual wording, literary/domain scope, Master 言葉 linkage and curriculum/slot decision. |
| 五/いつ — D291, Source005:1268060 | [Numeral/learning boundary](../reviews/v170-itsu-learning-boundary-2026-10-25.md), [unapplied counting example](../reviews/v170-itsu-example-proposal-2026-10-25.md), candidate full-entry reassessment | Distinguish source 五/いつ from current 五つ/いつつ. Adjudicate counting curriculum, full example/kana/translations and selected source sense; no automatic substitution. |
| 具/つま — D347, Source005:1294330 | [Form/sense boundaries](../reviews/v170-gu-sense-boundary-2026-10-25.md), [new usage-scope follow-up](../reviews/v170-gu-usage-scope-reassessment-2026-10-30.md) | A current cooking glossary supports 具 as an alternate spelling for culinary つま, but does not license the selected Source005 spouse sense. Recover original spelling–reading–sense restrictions before proposing bilingual content. Preserve current ぐ character practice; no substitution or draft amendment is proposed. |
| 児/こ — D376, Source005:1307770 | [IPAL/variant evidence](../reviews/v170-ko-sense-variant-2026-10-25.md), [historical noun contexts](../reviews/v170-ko-historical-contexts-2026-10-26.md), existing unapplied noun example | Noun attestation does not certify current じ character practice, independent certification of candidate/kana/translations, modern register/frequency, every sense or a separate slot. The complete candidate has a separate eleven-dimension AI report; review Chinese variant terminology, sense-specific Master 子 linkage and curriculum. |
| 事由/じゆう — D396, Source005:1314510 | [Formal/receptive role](../reviews/v170-jiyuu-curriculum-evidence-2026-10-25.md), [absence contexts](../reviews/v170-jiyuu-absence-contexts-2026-10-27.md), [Master-only 理由 gloss proposal](../reviews/v170-riyuu-master-locale-dependency-2026-10-26.md) | Adjudicate formal receptive recognition versus productive 理由 priority, bilingual absence-example wording, register and curriculum. Actual Master Chinese content and its earlier limitation remain unchanged. |

The [priority docket](../../web/data/v170-ai-priority-docket.js) preserves original/current/proposed versions and source limitations. Source005 form/sense restrictions remain unreconstructed where recorded. Current mirrors do not reconstruct a captured source version. Candidate revisions require rechecking the latest complete draft; an old full-entry report must not silently become a review of a new version.

### Source-access diagnostic

On **2026-10-27**, navigation through JapanDict's link for sequence 1294330 returned an official [JMdictDB site-access page](https://www.edrdg.org/jmwsgi/entr.py?q=1294330&sid=&svc=jmdict) requiring a password. **Only the access page was inspected; the dictionary entry body was not inspected.** This is an access diagnostic, not lexical evidence or a new AI recommendation. It does not update the old citation's verification date or prove that all possible evidence sources are exhausted.

Workspace execution was interrupted during handoff preparation. Do not infer a commit or execution success from an interrupted operation. The GitHub connector remained available; exact remote-baseline edits and remote CI provide the continuation path. Recheck actual workspace readiness rather than assuming an earlier execution result still applies.

## Practice and quality verification

The portable mounted-event suite covers 500 drafts / 20 batches / three locales, including 6,000 localized option grades and pending AI/risk notices. **45 portable AI regression files plus one native AI integration command** passed at the implementation baseline.

The separate real-Chrome test reproduces the old feedback-parser defect from `5d4b8b4`, then checks the fixed UI with **1,500 first-pass answers, 120 retries, 720 answered rerenders, 2,340 containment checks, 1,620 Next clears and 60 completed batch sessions**, with zero storage writes. See [feedback DOM controls](v170-practice-feedback-dom.md). This does not certify screen-reader announcements, layout, linguistic truth or full-app navigation. A portable fixture alone does not establish real HTML parsing.

The example audit's **497 surface-supported / 3 compound-gap** tally is mechanical, not 497 approved examples. Eleven controlled annotations and 489 unclassified usages do not establish independent linguistic certification. See [the scope audit](v170-current-example-scope-audit.md).

## Continue safely

1. Read AGENTS, this handoff, current memory/log and the [AI editorial governance policy](../v170-ai-linguistic-editorial-governance.md).
2. Inspect local branch, HEAD, status, affected files/tests and active local runs before writing. This project is currently local-only: do not fetch or inspect remote HEAD/CI, and do not overlap or overwrite another active run.
3. Continue Phase 4 by advancing evidence gaps in the five priority cases, preserving all prior reports and keeping every new scope separately counted. Original-corpus full-entry coverage is complete; do not count another pass or scoped supplement as new distinct-entry coverage.
4. Preserve original source content, old dates/citations, pending flags and unapplied versions. Never invent human review, editorial ACCEPT or independent sentence/kana/bilingual certification.
5. Run appropriate local verification on each implementation; record exact tested commit and results separately from historical CI. No GitHub service is authorized or needed for local development.

Owner authorization to continue development does **not** authorize merging, tagging, releasing, changing the published version or promoting drafts. Existing legacy review gates remain in force. Future controlled promotion implementation requires separate explicit owner authorization.

## Verified implementation: draft Help return (2026-10-27)

The [contextual Help return change](v170-practice-help-return.md) restores draft-trigger focus, including after locale/search rebuilds, and corrects the visible preview intro to 500 provisional entries / 20 batches. Portable Help and all-500 practice checks pass; the real-browser regression requires old-source reproduction and 153 Help returns across all 15 mapped entries/17 links/three locales. Both full push/PR runs linked above passed on the verified implementation commit. This adds zero linguistic/full-entry/scoped AI assessments, proposals or editorial decisions; all review boundaries above remain unchanged.

## Verified implementation: practice language controls (2026-10-27)

[Practice language controls](v170-practice-language-controls.md) align selected-language headings, batch/navigation/result/score/completion labels, card count/approval notices and both contextual Help titles in bilingual mode. Portable checks cover 500 cards × three locales, 51 Help titles, 60 control states, 1,500 first-pass result labels and 60 completions. Required Chrome checks add 60 control states / 2,340 localized feedback / 60 completions and reproduce the old heading failure from 25ae656d334abfe169ccd1bf8b39f61d40e6ac58. Preserve existing parser/Help regressions, grading/retry/focus behavior and all original evidence/pending data. Both full push/PR runs linked above passed on this implementation. Zero new linguistic/full-entry/scoped AI assessments, lookups, vocabulary proposals or editorial decisions.


## Verified scoped linguistic supplement (2026-10-28)

On 2026-10-28, after the owner reconnected GitHub, the connector successfully created the exact prepared assessment blob `bd7495a14a6467ce4191cc3051ef28bd6dc506df`. Connector writing is verified; the separate CLI token still reports invalid. Earlier interrupted writes did not establish publication or native verification. Implementation commit c08c2f4c827457976741c8cb7dbd90748b9e2c4e was published with expected-head protection. Both full push/PR runs and artifacts linked above passed on the subsequent verified baseline, retaining that exact linguistic implementation, including native Source005 integration, real Chrome, editorial/remediation gates and canonical offline bundle verification. All six exported file hashes match between runs. The native scoped report matches canonical SHA-256 2fc7e7e718cd07da0c75a9e35d544c1efa041aec471396f3c61cd1d16e680f6a. The separate local keyboard-only runner has no successful result and is not certified by the existing Chrome suite. Subsequent documentation commits require their own complete CI.

One new scoped GPT-6 AI recommendation for D396 / Source005:1314510, MEDIUM/DEFER: two primary university documents/two contexts support explaining absence grounds with 事由 and the English phrase pairing 欠席の事由 / Reason for Absence. One landing page is navigation only; an older indexed PDF's extracted-text/HTTP404 screenshot discrepancy is a diagnostic, not lexical evidence. The separately linked current one-page PDF was visually inspected. See [bounded evidence and limitations](../reviews/v170-jiyuu-absence-contexts-2026-10-27.md). Exact project sentence, full kana and complete English/Traditional Chinese certification, original Source005 restrictions, curriculum/Master/slot decisions remain pending. No new Chinese evidence or publication date inferred from an upload path.

The separate module preserves the original batch-20 plan, citations/dates, source/current snapshot, empty proposal and prior curriculum evidence. Packet/docket counts and canonical offline bundle checks preserve one bounded report and source/current/prior-evidence links. Portable report, packet/docket fixture and paired-export tamper tests pass, and the implementation’s full native push/PR CI passed as linked above. Original 500 full-entry AI reports, six combined-candidate reports/66 judgments, one unselected alternative/11 judgments, 47 unapplied provisional proposal-bearing entries and one Master-only gloss proposal remain unchanged. All five cases remain DEFER and 500 editorial decisions PENDING. Master 1,500/provisional 500/20 batches/package 1.60.0. Zero new full-entry assessments, proposals, source/current changes, risk closures, editorial decisions, human-review fabrication, merge/tag/release/version change/promotion.


## Verified native keyboard practice (2026-10-28)

The [required native keyboard regression](v170-native-keyboard-regression.md) complements click-based parser/Help checks with native Tab/Enter/Space across all 20 batches and three locales. Required scope is 1,500 first-pass correct answers, 1,500 ignored duplicate activations, 1,500 Next focus/clear checks, 60 completions, 57 Next batch activations and three restarts. It checks trusted keydowns, zero storage writes, unchanged draft data and reproduction of the pre-focus baseline. Implementation 487a24213af2f2e69cd2ae4d9a55607e8dad207a introduced this gate; both full push/PR runs linked above verify it in the current baseline. Their native keyboard summaries match: 1,500 answers/duplicate checks/Next focus checks, 60 completions, 57 batch advances, three restarts, 12,228 trusted keydowns, zero untrusted keydowns and zero storage writes. The old-source focus failure was reproduced. All six bundle files match across runs. The keyboard-only implementation preserved the five review payloads; the later bilingual assessment cohort now updates packet/docket exports in the current baseline. This closes the separate remote keyboard-verification gap, with no new linguistic coverage. Subsequent documentation commits require their own complete CI. The separate local Python runner remains unverified. No new linguistic assessment or editorial decision.

If execution stops, explicitly report that it stopped, the reason, saved verified work and the exact resume action. A completed work slice and a credential/permission/source-access blocker need different resume instructions. Standing development authorization remains valid; do not imply work continues between sessions or that scheduled execution/notification succeeded without evidence.


## Verified AI assessment cohort: six original correction-candidate versions

The [six original bilingual-correction candidates](../reviews/v170-bilingual-candidate-reassessments-2026-10-28.md) have six full-entry AI reports / 66 judgments, all MEDIUM/DEFER; exact serving-model IDs were not exposed in their historical records. They are disjoint from the six updated-version reports. Together with the later complete 児 candidate report, current combined-candidate scope is 13 reports / 143 judgments, all overlapping the original 500 entries. The unselected alternative remains one separate report / 11 judgments. Original six primary AI correction recommendations and all current/proposed wording remain unchanged. There are zero new original-corpus entries, scoped-only recommendations, content proposals or editorial decisions, and no fresh source lookups. All old citations/dates and pending flags remain intact.

Packet, version lineage and canonical offline guards distinguish these unchanged original proposal versions from later revisions and reject stale/forged content, dates, approval or certification. Full-corpus new-cohort scope is six/66; the five-priority subset has zero of these reports, so every priority deferral remains. Original bilingual-cohort implementation b5c1f72b0bdfaf004d9222c464dc5c93b0eb99c1 passed push/PR runs 40638375508 / 40638381995; the current baseline CI linked above preserves those same six reports. All six actual native reports match their authored canonical digests, both runs’ native reports match, and all six exported file hashes match. The five review payload hashes also match the locally compiled verified-artifact result; priority orthography remains byte-identical to the preceding baseline. Full source/browser/keyboard/editorial/remediation/bundle/artifact checks passed. This verifies controls and provenance, not independent linguistic approval. Subsequent documentation commits require their own full CI.


## Hourly continuation configuration observation

Read-only lookup on 2026-10-28 confirms the existing progress task is enabled with an hourly recurrence and Asia/Taipei timezone. The detailed lookup exposes no recorded run/result or next-run time and reports delivery status unknown. Do not imply unattended progress or delivery succeeded from that configuration. Do not duplicate the task or overlap repository writes. An optional manual Continue can request an immediate session under the standing authorization.

## 2026-10-29 scoped 詞 candidate reassessment

One additional scoped AI reassessment of the existing unapplied haiku candidate is recorded in [the gpt-6-luna review](../reviews/v170-kotoba-luna-candidate-reassessment-2026-10-29.md): eleven candidate-focused judgments, MEDIUM/DEFER, editorial PENDING. Direct inspection of Kotobank Digital Daijisen and Japan Traditional Haiku Association supports 詞/ことば and a haiku-specific usage domain. It does not certify the AI-composed sentence/kana/translations, general spelling frequency, Source005 licensing, curriculum fit, or Master 言葉 slot relationship. No fresh full-entry or distinct-entry coverage; the existing candidate and source/current snapshots, old citation dates and two flags are unchanged. This does not alter 500 original report counts (80/6/221/193), 13 combined candidates/143 judgments, or separate alternative 1/11. All five priority cases remain DEFER and 500 decisions remain PENDING.


## 2026-10-29 scoped 五 candidate reassessment

One additional scoped AI reassessment of the existing spoken-counting candidate is recorded in [the gpt-6-luna review](../reviews/v170-itsu-luna-candidate-reassessment-2026-10-29.md): eleven judgments, MEDIUM/DEFER, editorial PENDING. Direct inspection of Kotobank distinguishes the いつ counting-aloud subentry and its sequence from 五つ／いつつ; Kyoto University lesson structure separately lists 五／いつ and 五つ／いつつ. These sources do not certify the full AI-composed sentence/kana/translations, resolve project curriculum fit, or reconstruct original Source005 restrictions. No full-entry/distinct-entry increment or source/current mutation. All five cases remain deferred and 500 decisions remain PENDING.

## Current local continuation — 具 packet integration (2026-10-30)

The separate 具／つま usage-scope report is integrated into the canonical AI editorial packet, export, and offline review bundle. The packet and manifest carry a separate count of one usage-scope report / eleven judgments, bound to `V170S005D000347`; this does not inflate original full-entry, candidate-version, or distinct-entry counts. Provenance is actual model family GPT-6 / exact variant NOT_EXPOSED, MEDIUM/DEFER, editorial PENDING. Focused packet, native integration, offline bundle tests, and complete `npm test` passed. The 15-stage verifier passed at implementation commit `49667f507b2f9d45205244d91d041aaa9b25385a`, Node `v22.23.4`, duration `688950 ms`, all 15 stages, `githubCI: false`; retained results: `/tmp/v170-local-verification-IXt4x4/`. No source/current/candidate text, citation dates, pending flags, proposals, risk status, editorial decisions, or promotions changed. Original reports remain 500 (80/6/221/193); candidate reports 13/143 judgments plus alternative 1/11; approved Master 1,500; provisional 500/20 batches; editorial decisions 500 PENDING; published version 1.60.0. Continue with local Git and local verification only; no GitHub services or remote refs are authorized.

## 2026-10-30 — 具 Source005 payload availability

The existing 具 report now distinguishes the two local Source005 spelling/reading rows from unavailable sense restrictions. Snapshot `N4-SRC-005-SNAPSHOT` (captured 2026-10-01 from `jmdict-eng-common 3.6.2`) includes 妻／つま and 具／つま with common/POS/misc metadata but no sense body or `re_restr`/`stagk`/`stagr` values. The EDRDG JMdict DTD 1.07 was inspected 2026-10-30 and documents those field roles; it is a schema reference, not the absent historical entry. The existing report remains one scope / eleven judgments, MEDIUM/DEFER, editorial PENDING, actual GPT-6 family / exact variant NOT_EXPOSED. No source/current content, citation dates, flags, proposals, risk closures or editorial decisions changed. Focused tests and complete `npm test` passed; the 15-stage local verifier remains pending.
