# v1.70 AI-assisted linguistic editorial governance

Status: **Owner-authorized policy for AI-assisted assessment; not authorization to promote vocabulary.**
Authorization recorded in the project conversation on 2026-10-22. The owner approved GPT-6 as the designated **AI linguistic reviewer**, subject to traceability, unresolved-exception controls and separate final authorization.

## Model identity clarification (owner instruction, 2026-10-29)

For every new assessment, record the actual model identity exposed by the active runtime. Do not label an assessment or its recommendation as GPT-6 unless GPT-6 was the model that performed that assessment. If the runtime identifies the GPT-6 model family but does not expose its exact serving variant, record `GPT-6` as the actual family and `NOT_EXPOSED` for the exact variant; do not invent a variant. If no actual model identity is exposed, use `NOT_EXPOSED` and do not infer identity from the legacy reviewer designation, an agent name, or a prior assessment.

The original reports' `reviewerId: GPT-6` and `modelProvenance.family: GPT-6` fields are retained as historical designation metadata, not verified serving-model provenance; their own headers say the exact serving-model identifier was not exposed. Preserve those historical records, but describe their model identity as unverified/NOT_EXPOSED in new summaries. This clarification supersedes the earlier GPT-6 identity wording for new assessments. Never impersonate a human reviewer.

## Scope
- Review the 500 provisional entries in the v1.70 expansion workbook, including all 20 batches.
- Assess headword and kana, romaji, orthography, lexical sense, curriculum fit, Japanese core example and kana, English and Traditional Chinese meanings/translations, duplicate/collision evidence, and source traceability.
- Preserve Source005 identity, original source content, and draft snapshots. Do not silently rewrite source records.
- Label every assessment `reviewerType: AI`; record the actual model separately from the reviewer designation. For new assessments, never set `reviewerId` or a report label to GPT-6 unless GPT-6 actually performed it. Preserve legacy `reviewerId: GPT-6` fields without treating them as model provenance. **Never impersonate a human reviewer.**

## Required evidence for each assessment
Record selectionId and sourceRef; original and proposed values; issue category; explicit rationale; dictionary/source citation (or `UNVERIFIED`); confidence; evidence limitations; and one of `AI_RECOMMEND_ACCEPT`, `AI_RECOMMEND_CORRECT`, `DEFER_FOR_EVIDENCE`, or `REJECT_CANDIDATE`. These are **recommendations, not editorial ACCEPT decisions**.

Use authoritative Japanese dictionary sources where available. Do not invent URLs, citations, source lookups, human names, reviewer signatures or verification dates. An inference from Japanese usage alone must be marked as such. Distinguish source-reading conflicts, bound morphemes, compound-only examples, nonstandard orthography, register, and bilingual-sense issues.

## Separation of responsibilities
1. The actual AI model identified in each assessment prepares evidence-backed linguistic recommendations and proposed corrections in consolidated batches.
2. Automated gates verify schema, provenance, examples, uniqueness, source snapshots, collision checks, and the 20 practice batches. Tests alone are not linguistic evidence.
3. The owner reviews the consolidated report, outstanding exceptions, and CI/regression results.
4. **Only an explicit subsequent owner authorization** may enable a controlled promotion implementation. This policy approval is not that authorization.

## Owner bulk ratification (owner instruction, 2026-11-04)

Editorial decisions are made by the owner in bulk. Claude prepares ratification sheets (`docs/reviews/owner-sheets/`, ~40 rows each) showing each entry's current draft, risks, AI recommendation, rationale and any candidate change. The owner fills `owner_decision` per row with an explicit `ACCEPT`/`REVISE`/`REJECT`/`DEFER` (blank stays PENDING; ambiguous shorthands such as `AGREE` are refused since 2026-11-04). Entries recorded against the owner's intent are withdrawn through the store's `voids` list, never deleted. `scripts/v170-owner-ratification.js import` records exactly those entries in `web/data/v170-owner-editorial-decisions.json` with `reviewerType: OWNER`, `reviewerId: PROJECT_OWNER`, sheet ID/row and a content snapshot. Rows whose content or AI recommendation changed since export are refused; recorded decisions that go stale fail the test suite. Claude never fills `owner_decision` or creates owner decisions. The release-readiness audit reads these decisions by default. An owner ACCEPT is an editorial decision; it does not close linguistic risk flags or perform promotion.

## Compatibility with existing controls
Existing `v170-linguistic-risk-resolution.js`, `v170-editorial-review-dossier.js`, `v170-linguistic-review-manifest.js`, and `v170-controlled-promotion-review.js` retain their current requirements until a separately tested, explicit AI-review schema is implemented. Do not pass AI recommendations into legacy `reviewerId` fields as if they were completed independent human reviews. Do not synthesize 500 `ACCEPT` decisions.

A flagged record remains blocked if its evidence is missing, contradictory, low-confidence, or unverified; the same applies to entries not flagged by heuristic triage but found questionable in full review. Corrections must be rechecked against the latest draft and their examples/translations.

## Priority unresolved cases
- `V170S005D000286` 詞/ことば — standalone lexical evidence vs compound-only example.
- `V170S005D000291` 五/いつ — standalone vs 五つ/いつつ lexical boundary.
- `V170S005D000347` 具/つま — source headword/gloss conflict.
- `V170S005D000376` 児/こ — ordinary lexical usage vs bound form.
- `V170S005D000396` 事由/じゆう — register, curriculum suitability and bilingual sense.

Added 2026-11-04 (owner-directed expansion to ten; see `web/data/v170-extended-priority-cases.js`):
- `V170S005D000151` 改定/かいじょう — source kana conflicts with drafted かいてい.
- `V170S005D000245` 興業/こうぎょう — selected sense and slot value beside 工業.
- `V170S005D000256` 虚/そら — compound-only example (虚偽).
- `V170S005D000261` 公/きみ — compound-only example (公園); literary pronoun.
- `V170S005D000402` 次点/じてん — electoral sense amendment and gloss accuracy.

The existing 18 provisional contextual reading amendments also require independent evidence assessment; no amendment is automatically accepted.

## Release invariant
Approved Master Vocabulary remains **1,500** until a later, explicitly authorized controlled promotion. The 500 drafts and 20 practice batches remain provisional. No merge, tag, release, or promotion is authorized by this document.

## Linguistic risk closure (owner decision, 2026-12-02)

The owner chose "AI evidence + owner sheet" for the 63 flagged linguistic risks. Risks on entries that will not become new vocabulary (alternate spellings, entries dropped by owner identity decisions, exact duplicates of approved Master words, source words the owner replaced) close as `NOT_APPLICABLE`, with the reason recorded by `web/data/v170-risk-closure.js`. Risks on live entries close only when the owner records `VERIFIED` or `CORRECTED` on a `V170-RISK-SHEET-NNN.csv` row. Each row is bound to a snapshot of the learner-facing text, the AI recommendation and a real dictionary lookup stored in `web/data/v170-risk-jmdict-evidence.json` (JMdict via the jisho.org API, retrieved 2026-12-02, URL recorded). The AI assessment (`web/data/v170-risk-ai-assessment.js`) is labelled `reviewerType: AI`, `model: claude-opus-5-5`; it never closes a risk by itself, and no citation may be invented. `ACCEPT` is refused on risk sheets because it is ambiguous there. The legacy independent-review path in `v170-linguistic-risk-resolution.js` is unchanged and still available.
