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

## Compatibility with existing controls
Existing `v170-linguistic-risk-resolution.js`, `v170-editorial-review-dossier.js`, `v170-linguistic-review-manifest.js`, and `v170-controlled-promotion-review.js` retain their current requirements until a separately tested, explicit AI-review schema is implemented. Do not pass AI recommendations into legacy `reviewerId` fields as if they were completed independent human reviews. Do not synthesize 500 `ACCEPT` decisions.

A flagged record remains blocked if its evidence is missing, contradictory, low-confidence, or unverified; the same applies to entries not flagged by heuristic triage but found questionable in full review. Corrections must be rechecked against the latest draft and their examples/translations.

## Priority unresolved cases
- `V170S005D000286` 詞/ことば — standalone lexical evidence vs compound-only example.
- `V170S005D000291` 五/いつ — standalone vs 五つ/いつつ lexical boundary.
- `V170S005D000347` 具/つま — source headword/gloss conflict.
- `V170S005D000376` 児/こ — ordinary lexical usage vs bound form.
- `V170S005D000396` 事由/じゆう — register, curriculum suitability and bilingual sense.

The existing 18 provisional contextual reading amendments also require independent evidence assessment; no amendment is automatically accepted.

## Release invariant
Approved Master Vocabulary remains **1,500** until a later, explicitly authorized controlled promotion. The 500 drafts and 20 practice batches remain provisional. No merge, tag, release, or promotion is authorized by this document.
