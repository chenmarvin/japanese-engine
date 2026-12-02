# Historical 最后 attestation and frozen Source005 evidence boundaries

Date: 2026-10-24 UTC. **GPT-6 AI evidence recommendation**, not human review, editorial ACCEPT, modern-display approval or promotion. Follows [governance](../v170-ai-linguistic-editorial-governance.md). Scope: **one historical evidence supplement** for V170S005D000346, plus **six exact-record native source-capability checks**. Neither adds full-entry assessment coverage. The five priority cases remain full-entry AI deferrals and editorial PENDING.

Verified pre-change baseline: [490a6f2](https://github.com/chenmarvin/japanese-engine/commit/490a6f2f30c3f9b86569d0b30862835e21f1e8a3), successful full [push CI 40092549071](https://github.com/chenmarvin/japanese-engine/actions/runs/40092549071) and [PR CI 40092552286](https://github.com/chenmarvin/japanese-engine/actions/runs/40092552286). This implementation requires passing full CI on its own final commit; those earlier runs do not validate it.

## Exact historical occurrence

The inspected [Aozora digital transcription of 宮沢賢治「イギリス海岸」](https://www.aozora.gr.jp/cards/000081/files/50766_40548.html) explicitly renders **最后（さいご）の一人** in a passage about the last rider crossing a bridge. It is exact spelling-and-reading occurrence evidence, not merely inference from 最後. The word-index site [ふりがな文庫](https://furigana.info/w/%E6%9C%80%E5%90%8E) led to that transcription; the transcription itself was then inspected.

The transcription footer reports base edition **「イーハトーボ農学校の春」角川文庫、角川書店, 1996-03-25**, and a parent collected edition. Only the digital transcription was inspected. No printed base edition, original manuscript, dictionary XML or original JMdict sense payload is claimed inspected. The work's internal date is separate from the printed edition date; neither may be substituted for an inspection date.

This narrows the earlier evidence gap: historical 最后/さいご occurrence is now attested in a digital literary transcription. It does **not** verify contemporary frequency, ordinary modern display, exact Source005 dictionary-version applicability, every sense/POS label or separate curricular-slot identity. The current [Takoboto ID1293810](https://takoboto.jp/?w=1293810) inspection displays 最後, so it cannot itself verify the frozen 最后 spelling. Exact JapanDict 最后 retrieval and the linked Kotobank exact-form lookup remain unavailable; their failures are not proof that the historical form is unattested.

The original UNVERIFIED citation in the batch-18 assessment remains intact with verifiedOn null. A separate **PRIMARY_TEXT_TRANSCRIPTION** citation and **SINGLE_AOZORA_TRANSCRIPTION_OCCURRENCE** evidence object preserve this new observation. The report keeps **DEFER_FOR_EVIDENCE**, the original current Japanese/kana/translations, source identity and all pending decisions. No kanji normalization or draft repair is applied.

## Evidence control

The controlled historicalUsageEvidence case binds source ID1293810, exact 最后/さいご, work/author, the inspected ruby-bearing occurrence, source URL, inspection date and reported base edition. It requires false printed-edition inspection, false modern-display approval, false current-draft change/adjudication and NOT_RECONSTRUCTED original Source005 licensing. The earlier failed dictionary lookup must remain separately UNVERIFIED. It rejects changing source/canonical reading or turning historical attestation into an accept, correct or rejection recommendation without the pending modern/source adjudication.

Portable negative regressions isolate those conditions from normal collision/Master blockers. They reject missing evidence, changed spelling/reading/quote, false print/modern-frequency/original-licensing claims, recategorizing a transcription as dictionary verification, erased failed lookup, changed identity, false adjudication and stale exported reports/coverage. Complete eleven-dimension full-entry scope and all primary recommendation counts remain unchanged.

## Six-record frozen-source capability audit

Native integration reads the real repository files, rather than fixture substitutes:

- [Frozen Source005 snapshot](../../web/data/n4-source-snapshot-005.js): exact record fields entryId, japanese, kana, commonEvidence, pos, misc, field and dialect.
- [Derived pair-applicable metadata](../../web/data/n4-source005-pair-metadata.js): exact entry/pair identity, commonEvidence, snapshot/pair POS, misc, field, dialect and metadataDiffers.

| Selection | Frozen source identity checked |
| --- | --- |
| V170S005D000286 | 詞 / ことば |
| V170S005D000291 | 五 / いつ |
| V170S005D000347 | 具 / つま |
| V170S005D000376 | 児 / こ |
| V170S005D000396 | 事由 / じゆう |
| V170S005D000346 | 最后 / さいご |

The audit requires an exact entryId + spelling + kana match in both layers, emits the actual six raw and derived records, verifies the field schemas, preserves all records and asserts pending/non-promoting status. It explicitly labels current bilingual meanings as **PROVISIONAL_BILINGUAL_DRAFT_NOT_RAW_SNAPSHOT_GLOSS**. Neither inspected record schema stores bilingual gloss payloads or per-sense restriction fields. Their absence in these two layers does not establish absence in the original upstream dictionary.

For 具, the current draft annotation “source gloss: spouse” is therefore not a literal gloss field recovered from these frozen records. A pair's noun POS can be supported by an applicable garnish/accompaniment sense without licensing wife for every spelling; that is an AI reasoning limitation, not reconstruction of the original source version. The existing inspected mirror's wife-to-妻 restriction remains CURRENT_MIRROR_SELECTED_SENSE_ONLY. No original Source005/JMdict sense licensing is fabricated from POS or commonness tags. Original upstream payload/version evidence and editorial adjudication remain needed.

The native source-capability report has scope **SIX_FROZEN_RECORDS_AND_PAIR_METADATA_ONLY**, assessmentPerformed false and zero new full-entry assessments. It is a read-only schema/provenance audit, not six new linguistic reviews. It does not change the 63-entry production risk inventory or the 497-supported/three-controlled-gap example audit.

## Verification, counts and next handoff

All **500** entries still have full-entry AI assessments across **20** batches. Primary recommendations remain **80 AI accept, six AI correct, 221 defer, 193 reject**; no recommendation changes. All **46** proposals and four scoped revision versions remain unapplied. All **500 editorial decisions**, **63 flagged entries / 64 assignments** remain pending. Approved Master remains **1,500**, provisional entries **500**, version **1.60.0**. No merge, tag, release or promotion.

Native CI emits V170_AI_SOURCE_CAPABILITY_REPORT, the updated batch-18 report and exact cumulative coverage with historicalUsageEvidenceSelectionIds containing only D346. Full source, generated-browser, all-500/all-20, legacy-gate rejection, editorial coverage and remediation checks must pass on the final commit. Local portable fixture success does not establish native large-source verification. Large-blob connector retrieval failed during investigation; native CI is used to inspect the repository's genuine source layers without altering them.

Remaining work: original 具/つま selected-sense licensing/upstream evidence, modern 最后 dictionary-version/display/curriculum decisions, all pending variant/replacement/editorial adjudication and review of the unapplied proposals. Historical attestation resolves only the previous lack of an inspected exact literary occurrence.
