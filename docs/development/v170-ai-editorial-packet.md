# Read-only v1.70 AI editorial review packet

The packet brings the existing **500 full-entry GPT-6 AI assessments**, all **20 practice batches** and **46 scoped proposal rechecks**, plus **one separately authored scoped 詞 example proposal**, into one review artifact (**47 distinct unapplied proposal-bearing entries**). Compilation adds **zero linguistic assessments**; the separate example report records its own one-entry AI recommendation. The packet applies no draft changes and records no editorial decisions. All **500 editorial decisions remain PENDING**.

## Generate the packet

```sh
npm run v170:export-ai-editorial-packet -- editorial-packet.json json
npm run v170:export-ai-editorial-packet -- editorial-packet.md markdown
```

Both output paths must be new. The exporter refuses to overwrite files. The JSON packet uses schema `V170-AI-EDITORIAL-PACKET-1`; it is not a completed editorial-decision array or a risk-resolution import. No importer or approval adapter is provided.

On the development branch, CI generates both files after the complete regression, editorial-coverage and remediation checks, prints all three file SHA-256 hashes, and uploads one artifact named `v170-ai-editorial-review-packet-RUN_ID`, retained for 30 days. The artifact contains `editorial-packet.json`, `editorial-packet.md` and the separately scoped `priority-orthography.json` supplement. The five new orthographic AI recommendations overlap existing full-entry records; they are not new full-entry coverage. See [the five-case report](../reviews/v170-ai-priority-orthography-2026-10-24.md). A missing artifact fails its upload step. The final run must complete successfully before the packet is reported as CI-verified. Run links and artifact metadata identify the exact verified commit; a pending upload or an earlier successful run is not evidence of delivery.

## Contents and review scope

Each of the 500 ordered records contains:

- Source005 identity, original reading, current effective identity/reading, romanization and raw source POS.
- The complete original eleven-dimension AI assessment, including source/draft snapshots, citations, source limitations, collision evidence and remaining evidence.
- Current bilingual draft and the earlier unapplied AI proposal.
- The scoped proposal recheck, when one exists, including the preserved earlier proposal and any of the four revised candidate versions.
- An effective **unapplied** candidate and six field comparisons: English/Traditional Chinese meanings, Japanese example, full example kana, and both example translations.
- All retained linguistic-risk flags, canonical blockers and explicitly UNVERIFIED citations.
- Explicit `editorialDecision: PENDING`, false reviewer approval/eligibility, and false draft-change/source-mutation/risk-closure/promotion claims.

Twenty batch summaries preserve exact one-based entry ranges: 1–25 through 476–500. Markdown provides all 500 entries, six bilingual comparisons per entry, original/current reading context, AI recommendation, pending flags, rationale and remaining evidence. The four revised versions have separate earlier-versus-revised comparison tables. Complete dimension-by-dimension evidence and citation provenance remain in JSON.

The effective candidate is for editorial consideration only. For 453 entries without proposals it reproduces current draft content; that is not a finding that the draft is correct. For the original 46 full-entry proposal-bearing entries it uses the existing proposal, or the scoped revised version for **空ける, 笠, 卿 and 誌**. For 詞, it uses the separate haiku-context AI example candidate while retaining the original empty proposal and current compound example. Four revision versions do not create four additional proposal-bearing entries. Original proposals remain preserved.

## Counts and distinctions

| Measure | Current packet scope |
| --- | ---: |
| Existing full-entry AI assessments / distinct entries with any AI assessment | 500 / 500 |
| New linguistic or full-entry assessments from compilation | 0 |
| Practice batches | 20 × 25 |
| Original full-entry proposals / their scoped rechecks | 46 / 46 |
| Separate scoped example proposals / unapplied union | 1 / 47 |
| AI-only revised proposal versions, all unapplied | 4 |
| Primary AI recommendations | 80 accept / 6 correct / 221 defer / 193 reject |
| Editorial decisions PENDING | 500 |
| Unresolved risk entries / assignments | 63 / 64 |
| Approved Master / provisional entries | 1,500 / 500 |

Primary full-entry recommendations, scoped rechecks and editorial decisions are separate. `AI_RECOMMEND_ACCEPT` is never converted into editorial ACCEPT. All five priority cases remain full-entry AI deferrals. Only 五 and 児 were among the earlier 46 proposal rechecks. The separately scoped 詞 example proposal is newly authored and retains its own evidence-reuse/AI-composition limits; compilation does not claim that the older rechecks covered it.

The packet preserves the separately dated two-context 詞/ことば evidence supplement (historical transcription and contemporary haiku-domain article), source-sense restriction evidence for 具, historical-transcription evidence for 最后, all 18 existing contextual reading amendments and both existing sense amendments. It does not reconstruct original upstream sense licensing. Original failed citations and their inspection dates survive. Master-variant reuse, quoted-form examples, bound/compound contexts and ordinary lexical examples retain their distinct evidence scopes. No flag or curriculum decision is silently closed.

## Validation and regressions

Compilation rechecks the current source-bound full-entry reports and proposal rechecks. It rejects incomplete or duplicate allocation, changed recommendation/proposal coverage, mismatched prior/source/current evidence, source/canonical identity or risk changes, incomplete bilingual candidates and wrong Master boundaries. Packet validation refuses any edited or stale output; regeneration is required after current evidence changes.

Portable regressions cover all 500 records and 20 batch boundaries, all 46 proposals/four revisions, original-versus-current reading, controlled source/historical evidence, false approval and mutation claims, stale source/proposal coverage, incomplete candidates, Markdown escaping, file overwrite refusal and unchanged input objects. Native integration matches every packet entry to its current full-entry record, verifies all pending flags/counts, rejects every row through the legacy editorial/risk APIs, and asserts unchanged Master/workbook/readiness.

The local workspace lacks the large original Source005 files; local fixture success is not native source verification. Full Node 22 push and PR CI on the final commit must verify the source, generated-browser, all-500/all-20, editorial and remediation checks and artifact generation/upload.

## Remaining work

Use the packet with [AI editorial governance](../v170-ai-linguistic-editorial-governance.md), the [proposal recheck report](../reviews/v170-ai-proposal-recheck-2026-10-24.md), and the [historical/source-boundary report](../reviews/v170-historical-attestation-source-boundaries-2026-10-24.md). The packet makes existing pending work reviewable; it does not complete that adjudication.

Original 具/つま upstream selected-sense licensing, modern 最后 source/display/curriculum decisions, the 46 unapplied proposals, all provisional variant/replacement/curriculum decisions and all 63 flagged risks remain pending. The local upstream download attempt failed at the proxy, and the added-network request was aborted; no successful unattended download or new upstream evidence is claimed. Repository connectors and native CI remain usable for authorized work.

No merge, tag, release, published-version change or provisional promotion is authorized by this packet.

The [2026-10-25 詞 supplement](../reviews/v170-kotoba-context-evidence-2026-10-25.md) concerns one existing entry and two inspected contexts, adding zero full-entry or distinct-entry coverage. JSON preserves original Unicode, source scope and dates; Markdown exposes the excerpts and inspected URLs. The current compound-only example and both pending flags remain unchanged.

The [2026-10-25 事由 learning-role supplement](../reviews/v170-jiyuu-curriculum-evidence-2026-10-25.md) binds four inspected documents and one failed/unverified related lookup for one existing entry. Its bilingual receptive/formal versus productive learning objective is explicitly an unadjudicated GPT-6 AI synthesis. The source slides do not explicitly assign the individual words to roles. Master 理由 Chinese `待審：reason`, original source licensing, current-example certification and all pending flags remain unchanged. This is not an additional content correction or full-entry assessment.

The [2026-10-25 児 noun/variant recommendation](../reviews/v170-ko-sense-variant-2026-10-25.md) is a separate one-entry scoped AI report: two newly inspected PDFs and one dictionary reinspection. Packet JSON binds the unchanged full-entry/source/current/proposal/Master snapshots; Markdown exposes sense-specific linkage, source URLs and pending limits. Original full-entry/recheck citations and all 46 content proposals stay unchanged. New scoped recommendation count is one; full-entry and distinct-entry increments are zero.

The [evidence-aware priority routing handoff](v170-priority-review-routing.md) aligns all five priority actions with existing AI evidence. Four old blocked suggestions remain historical; current replacement candidates are null. The owner packet exposes the same pending routes as reading-conflict and consolidated remediation worklists. This workflow correction adds zero linguistic/full-entry assessments or fresh lookups and leaves the 46 content proposals unchanged.

The [current-example scope audit](v170-current-example-scope-audit.md) adds 500 mechanical annotations: seven recorded form mentions, three compound-only gaps, one numeral lexeme and 489 usages left unclassified. The 497/3 surface-evidence tally remains unchanged and is not lexical/dictionary certification. JSON preserves all annotations and prior assessment paths; Markdown warns on the eleven controlled cases and states the remaining unclassified count. This adds zero linguistic/full-entry assessments or lookups.

The [scoped 詞 example proposal](../reviews/v170-kotoba-example-proposal-2026-10-25.md) adds one unapplied haiku-context candidate with full kana and both translations. It reuses prior lexical/domain evidence without fresh lookups or source-sentence certification. Original 46 proposals/rechecks plus this separate example give 47 distinct unapplied entries; full-entry coverage stays 500 and all editorial decisions/flags remain pending. CLI export metadata reports all three counts explicitly.

The [具 form/sense evidence assessment](../reviews/v170-gu-sense-boundary-2026-10-25.md) records five inspected resources (three new for that case, two reinspections) and two failed lookups. Its one scoped GPT-6 AI recommendation stays DEFER: component/current-mirror evidence does not reconstruct original Source005 licensing. No wife/garnish amendment is proposed, and the 47-entry unapplied proposal ledger remains unchanged. JSON preserves source/Master/current/restriction/citation snapshots; Markdown shows evidence scopes, inspected URLs and UNVERIFIED failures.
