# v1.70 editorial review of all 500 provisional entries

All 500 allocated entries require editorial decisions. The separate linguistic-risk dossier covers only 59 flagged entries; the other 441 are not implicitly approved. This workflow prepares and assesses editorial evidence without applying it to production data.

## Export and return a dossier

```sh
npm run v170:editorial-review -- export editorial-dossier.json
```

The default dossier contains 20 batches of 25, in main-workbook order, with unique source identities. Each record contains the complete immutable source/workbook snapshot (including draft readings, romanization, bilingual meanings/examples, POS evidence, notes and pending quality fields), current linguistic-risk reasons and canonical Master collision IDs. Collision metadata is evidence, not a decision. The nested `source.review` contains draft evidence and must remain unchanged.

Only the top-level `review` object is editable. A reviewer supplies `decision`, `reviewerId`, `reviewDate` (YYYY-MM-DD) and nonempty `evidence`. Completed decisions are ACCEPT, REVISE, REJECT or DEFER. PENDING is exported with blank evidence; it is not a completed submission. Put completed records in a JSON array in `editorial-returned.json`. Preserve the full record, including every source field. No reviewer identity or evidence is generated automatically.

```sh
npm run v170:editorial-review -- assess editorial-dossier.json editorial-returned.json editorial-decisions.json
```

The command validates completed records against both the original export and current live workbook, risk inventory and canonical collision evidence. It then uses the existing editorial manifest to validate decisions and provenance. Missing/duplicate selections, duplicate source references, edited content, stale submitted records, invalid dates and absent evidence fail. Reordering JSON object keys is allowed; changing array order/content is not. Unrelated draft edits do not invalidate otherwise current partial reviews. Empty submitted arrays yield no decisions and leave all entries pending.

`editorial-decisions.json` is a JSON array accepted directly by the existing read-only linguistic assessment:

```sh
npm run v170:assess-review -- risk-dossier.json risk-returned.json assessment.json editorial-decisions.json
```

Use the separate risk export command to create `risk-dossier.json`; `risk-returned.json` must contain completed risk-review records, or `[]` if no risk decisions are available. Optional lexical proposals remain the last argument to that command. Editorial ACCEPT neither resolves a linguistic risk nor satisfies the lexical promotion gate.

## Boundaries and verification

Export/assessment exclusively creates its requested output; it does not overwrite existing reports or input files. The terminal prints counts, review coverage and the output path. Exit codes are 0 for successful file creation, 1 for invalid evidence or I/O failure, and 2 for invalid CLI arguments. A successful assessment can still leave every production entry pending.

No workbook, Master entry, production review decision or linguistic resolution is changed. Decisions are conditional on supplied reviewer evidence; snapshot agreement does not authenticate reviewers or establish linguistic accuracy. The exported decision array is bound to content when imported: regenerate/reassess returned records after relevant content changes rather than replaying an old decision array against new material. Direct legacy manifest callers still validate source identity and provenance only.

`tests/v170-editorial-review-handoff.test.js` covers portable content binding, both locales, stale/forged exports, independent provenance, partial reviews, CLI paths and file protection. The registered manifest integration test checks all 500 entries, 20 batches, all 59 risk flags and the real editorial-to-risk CLI handoff while preserving the live queue and Master. Test reviewer declarations are temporary fixtures, not production approval records.

The new snapshot/file API is implemented in `web/data/v170-editorial-review-dossier.js`. The established `v170-editorial-review-handoff.js` packet pagination, evaluation and workstream API remains unchanged.
