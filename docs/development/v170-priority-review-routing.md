# Evidence-aware pending review routes for the five priority cases

The older remediation worklist still presented 妻 as a candidate for 具 and routed 児 toward bound-form reclassification after later AI evidence had qualified those suggestions. The reading-conflict packet also continued asking whether independent 詞/ことば and 児/こ attestation existed. Current routing now reflects the recorded evidence while preserving the old instructions and proposals as history.

## Scope and authority

This change updates **five workflow routes**, preserves **four historical blocked suggestions**, and exposes **zero active replacement candidates**. It performs **zero new linguistic assessments, full-entry assessments, scoped linguistic recommendations or fresh source lookups**. It uses the existing GPT-6 **AI recommendations**, including the 500 full-entry reports and separately scoped evidence. The current routes remain AI handoff guidance and all editorial decisions stay PENDING.

| Entry | Current review action | Preserved limitation |
| --- | --- | --- |
| 詞/ことば | Review a matching full-kana bilingual example and Master 言葉 linkage, using the recorded independent contexts. | Current 歌詞/かし remains compound-only; general frequency/curriculum and both flags remain pending. |
| 五/いつ | Compare the unapplied counting-aloud proposal with current 五つ/いつつ and decide numeral curriculum placement. | No automatic 五つ substitution; preserve original 五/いつ and num evidence. |
| 具/つま | Recover original spelling-reading-sense restrictions before proposing content. | The current JMdict mirror's wife sense is restricted to 妻; original Source005 licensing remains unreconstructed. The old 妻 suggestion is historical and unverified. |
| 児/こ | Review the unapplied noun example and sense-specific linkage to Master 子. | Independent noun evidence does not certify current じ character practice, all dictionary senses or a separate slot. No bound-only inference. |
| 事由/じゆう | Adjudicate the formal receptive/productive AI role proposal, current bilingual example and curriculum placement. | Master 理由 Chinese limitation, failed reference, source licensing and slot/JLPT decisions remain pending. |

## Implementation

`v170-priority-review-routing.js` centralizes the five source identities, existing-evidence paths, current-example snapshots, actionable review requirements and explicit AI/pending status. Reading-conflict adjudication, the five-entry packet, the four-entry blocked worklist, the consolidated 63-entry remediation worklist and the read-only 500-entry AI owner packet use this shared routing. Source identity/reference and current-example mismatches fail closed; owner-packet integration also requires the retained AI DEFER status and source-reading flag.

The original blocked proposal objects remain verbatim under `historicalProposal`, labelled `HISTORICAL_UNAPPLIED_ROUTING_SUGGESTION`. The original pending-evidence objects and review instructions survive under historical fields. Current candidate headword/kana fields are null. The existing 46 unapplied **content** proposals are a separate ledger and remain unchanged.

The packet's `dictionaryVerified` boolean retains its old routing value for compatibility. Its new `dictionaryVerificationScope` explicitly limits it to the legacy route flag, rather than bilingual validation or editorial approval. Current recorded AI evidence is carried separately. Four blocked routes and one verification route remain; these workflow labels are not editorial decisions.

No Source005 record, draft, original AI assessment, recheck, citation date, risk flag, reading amendment, Master entry or generated browser corpus is changed. The 23 source-reading conflicts still consist of 18 contextual amendments plus four blocked routes and one verification route. All five remain full-entry AI DEFER recommendations.

## Verification and handoff

Portable regressions exercise the connected adjudication → packet → blocked → consolidated worklist path with fixtures. They preserve historical candidates, reject stale source/example/status claims and false approval, check deep immutability and confirm unchanged input records. The owner-packet regression verifies five visible current review actions and rejects forged replacements. Native integration compares all five packets against real source-bound full-entry records, current bilingual examples, flags and Master boundaries; it also verifies that these AI routes cannot satisfy legacy editorial/risk APIs.

Full final-commit Node 22 push and PR CI must verify all original source files, 500 entries, 20 batches, unchanged generation, the complete suite, editorial/remediation gates and review-artifact export/upload. Portable fixture success alone does not establish native source verification or linguistic accuracy.

Existing totals remain **1,500 approved Master entries**, **500 provisional entries**, **20 selectable practice batches**, **500 full-entry AI assessments** (primary 80 accept / six correct / 221 defer / 193 reject), **46 unapplied content proposals**, **500 editorial PENDING**, and **63 unresolved risk entries / 64 assignments**. Five orthographic recommendations and earlier 詞/事由/児 supplements remain separate overlapping scopes. Published version stays **1.60.0**. Original source licensing, matching examples, sense/variant/slot/curriculum and editorial adjudication remain pending. No merge, tag, release, version change, risk closure, human-review fabrication or promotion is performed.
