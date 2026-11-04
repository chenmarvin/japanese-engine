# Owner ratification sheets (v1.70 editorial decisions)

Each `V170-OWNER-SHEET-NNN.csv` lists provisional entries with the AI recommendation and evidence summary. **Only the project owner fills the `owner_decision` column.** AI recommendations never become editorial decisions by themselves (see `docs/v170-ai-linguistic-editorial-governance.md`).

## How to fill a sheet

1. Open the CSV in Excel, Google Sheets or LibreOffice.
2. For each row, type in `owner_decision`:
   - `AGREE` (or `Y` / `OK`) — take the `suggested_decision` (mapped from the AI recommendation);
   - `ACCEPT`, `REVISE`, `REJECT` or `DEFER` — your own decision;
   - leave blank — undecided; the row stays PENDING and will appear on a later sheet.
3. Optional: add a reason or instruction in `owner_note` (for example "apply AI proposal" on a REVISE row).
4. Do not edit any other column. `snapshot`, `ai_recommendation` and `suggested_decision` bind your decision to the exact content you saw; if the entry changed since export the import refuses the row.
5. Save as **CSV UTF-8**. (In Excel: *Save As → "CSV UTF-8 (Comma delimited)"*. Plain "CSV" can corrupt Japanese/Chinese text and is refused.)

Then tell Claude the sheet is done, or run:

```
node scripts/v170-owner-ratification.js import docs/reviews/owner-sheets/V170-OWNER-SHEET-001.csv
node scripts/v170-owner-ratification.js status
```

Decisions are appended to `web/data/v170-owner-editorial-decisions.json` (reviewer `PROJECT_OWNER`, sheet ID and row recorded). A sheet can be imported once; corrections go on a new sheet and the latest decision wins. New sheets: `node scripts/v170-owner-ratification.js sheet --filter AI_RECOMMEND_ACCEPT --size 40` (filters: `AI_RECOMMEND_ACCEPT`, `AI_RECOMMEND_CORRECT`, `DEFER_FOR_EVIDENCE`, `REJECT_CANDIDATE`, `ALL`).

## What a decision does and does not do

- `ACCEPT` counts toward editorial review completion in the release-readiness audit. It does **not** promote the entry: unresolved linguistic risk flags and the controlled-promotion gate still apply.
- `REJECT` removes the entry from the 2,000-word path; a replacement candidate is then needed.
- `REVISE` marks the entry for correction (an AI proposal or your note); the revised entry needs a fresh sheet row after the change, because its snapshot changes.
- `DEFER` records that you want more evidence first.
