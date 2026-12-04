# Owner ratification sheets (v1.70 editorial decisions)

Each `V170-OWNER-SHEET-NNN.csv` lists provisional entries with the AI recommendation and evidence summary. **Only the project owner fills the `owner_decision` column.** AI recommendations never become editorial decisions by themselves (see `docs/v170-ai-linguistic-editorial-governance.md`).

## How to fill a sheet

1. Open the CSV in Excel, Google Sheets or LibreOffice.
2. For each row, type one explicit decision in `owner_decision`. `suggested_decision` is only the AI's hint; your entry always overrules it. Shorthands such as `AGREE`, `Y` or `OK` are refused because they were ambiguous (see 2026-11-04 note below).
   - `ACCEPT` — approve this word for v1.70;
   - `REJECT` — do not add this entry;
   - `REVISE` — needs correction (say what in `owner_note`, e.g. "apply AI proposal");
   - `DEFER` — decide later, after more evidence.
   - leave blank — undecided; the row stays PENDING and will appear on a later sheet.
3. **Another spelling of an approved word?** Write `ACCEPT` and put `alt: <approved headword>` in `owner_note` (for example `alt: そして` for 而して). The entry then becomes an alternate spelling of that word instead of a new word. Entries the AI rejected as duplicates are linked automatically; deferred entries never are.
4. Optional: add a reason or instruction in `owner_note` (for example "apply AI proposal" on a REVISE row).
5. Do not edit any other column. `snapshot`, `ai_recommendation` and `suggested_decision` bind your decision to the exact content you saw; if the entry changed since export the import refuses the row.
6. Save as **CSV UTF-8**. (In Excel: *Save As → "CSV UTF-8 (Comma delimited)"*. Plain "CSV" can corrupt Japanese/Chinese text and is refused.)

Then tell Claude the sheet is done, or run:

```
node scripts/v170-owner-ratification.js import docs/reviews/owner-sheets/V170-OWNER-SHEET-001.csv
node scripts/v170-owner-ratification.js status
```

Decisions are appended to `web/data/v170-owner-editorial-decisions.json` (reviewer `PROJECT_OWNER`, sheet ID and row recorded). A sheet can be imported once; corrections go on a new sheet and the latest decision wins. New sheets: `node scripts/v170-owner-ratification.js sheet --filter AI_RECOMMEND_ACCEPT --size 40` (filters: `AI_RECOMMEND_ACCEPT`, `AI_RECOMMEND_CORRECT`, `DEFER_FOR_EVIDENCE`, `REJECT_CANDIDATE`, `ALL`).

## What a decision does and does not do

- `ACCEPT` on an entry that duplicates an approved word (same reading, and the AI assessment cites that word) attaches it to the approved word as an **alternate spelling** (shown as 其他寫法 / Also written on the word page, and searchable) instead of adding a new word. It does not count toward the 2,000. See `web/data/v170-alternate-spellings-source.js`.
- `ACCEPT` counts toward editorial review completion in the release-readiness audit. It does **not** promote the entry: unresolved linguistic risk flags and the controlled-promotion gate still apply.
- `REJECT` removes the entry from the 2,000-word path; a replacement candidate is then needed.
- `REVISE` marks the entry for correction. With `owner_note` "apply AI proposal" the AI's proposed changes are applied as an overlay (`web/data/v170-owner-applied-revisions.js`): learners see the revised text, the AI-assessed draft stays as the baseline, and a correction sheet (e.g. 017) shows the revised text for your final `ACCEPT`. Other REVISE notes need a new AI proposal first.
- `DEFER` records that you want more evidence first.

## 2026-11-04 note: AGREE withdrawn

Sheets 004–005 were filled with `AGREE`, which the importer read as "take the AI suggestion" (REJECT), but the owner meant "I approve this word". The 79 resulting REJECT entries were voided (kept in `voids` with the reason) and, on the owner's chat instruction to ACCEPT all 79, re-recorded as ACCEPT via correction sheet 007. The owner was told beforehand that most are rare spellings duplicating approved Master words and will stay blocked at the duplicate/collision gate.

## Replacement sheets (`V170-REPLACEMENT-SHEET-NNN.csv`, from 2026-12-01)

193 owner ACCEPTs became alternate spellings of approved words, so 193 slots need new words. Claude shortlisted 227 common-spelling candidates (`docs/reviews/V170-REPLACEMENT-CANDIDATES.md`), drafted each one (meaning, example, translations) and assessed its own drafts. That assessment is a **self-assessment by the drafting model** (Claude Opus 5.5), not an independent review: 217 are recommended `ACCEPT`, 10 marginal/surplus ones `DEFER`.

Fill `owner_decision` exactly as on the main sheets (`ACCEPT` / `REJECT` / `REVISE` with a note / `DEFER` / blank). `ACCEPT` means "use this word and draft as a replacement"; it does not yet assign a slot or promote the word. Then:

```
node scripts/v170-replacement-ratification.js import docs/reviews/owner-sheets/V170-REPLACEMENT-SHEET-001.csv
node scripts/v170-replacement-ratification.js status
```

Decisions go to `web/data/v170-owner-replacement-decisions.json` (separate from the 500-entry store). The same safeguards apply: snapshot binding, refusal of edited `suggested_decision`, ambiguous shorthands and re-imports.

## Notes on ACCEPT rows are binding (owner choice 2026-12-02)

Since sheets 012–017 and R001–R006, an `ACCEPT` with a correction in `owner_note` means "accept this word **with these changes**". Claude records the decision exactly as written, then gives every note a disposition (`web/data/v170-owner-note-dispositions*.js`):

- **text applied**: glosses, examples and translations from the note are applied as an overlay (`web/data/v170-owner-note-revisions.js`); draft files and AI reports keep the ratified text;
- **no change**: the note confirms the draft or is teaching guidance;
- **after risk resolution**: the note asks for a change once a source-reading risk is reconciled;
- **identity change**: the note changes the word itself (headword, reading, kana-first display, replacement word or alternate-spelling link). These go on `V170-IDENTITY-SHEET-NNN.csv` for your decision and block release (`OWNER_NOTE_CHANGES_PENDING`) until implemented.

`docs/reviews/owner-sheets/OWNER-NOTE-CHANGES.md` lists every applied change (before → after) and every identity proposal. On an identity sheet write `ACCEPT` (make the proposed change), `REJECT` (keep the entry as it is), `REVISE` with `owner_comment` (a different change) or `DEFER`. Then:

```
node scripts/v170-owner-note-changes.js identity-import docs/reviews/owner-sheets/V170-IDENTITY-SHEET-001.csv
node scripts/v170-owner-note-changes.js status
```

## Risk sheets (`V170-RISK-SHEET-NNN.csv`, from 2026-12-02)

Owner choice 2026-12-02: linguistic risks close by real dictionary evidence plus your decision. Each row is a risk on a word that will become new vocabulary. It shows the learner-facing text, the JMdict lookup Claude performed (with URL and date) and Claude's AI recommendation. Write in `owner_decision`:

- `VERIFIED`: the entry is correct as shown;
- `CORRECTED`: the entry was corrected (for example by your earlier note) and is now correct;
- `DEFER`: not yet.

`ACCEPT` is refused here because it is ambiguous for a risk. Risks on alternate spellings, dropped entries, exact duplicates and replaced source words close automatically as not applicable. Then:

```
node scripts/v170-risk-closure.js import docs/reviews/owner-sheets/V170-RISK-SHEET-001.csv
node scripts/v170-risk-closure.js status
```

## v1.80 correction sheets (`V180-CORRECTION-SHEET-NNN.csv`, from 2026-12-03)

Corrections to released Master records (v1.80 rule: released data changes only with owner ratification). Each row shows the record, the current and proposed value, dictionary evidence and the reason. In `owner_decision` write `ACCEPT` (apply this correction), `REJECT` (keep as is) or `DEFER`. On these sheets `ACCEPT` means only "apply the proposed correction".

Sheet 001: 23 released words tagged V3 whose headwords lack する (学習, 握手, 暗記 …). JMdict lists all 23 as する-nouns. The proposal is POS V3 → N, matching how Master stores する-nouns (練習, 結婚). Nothing else in the record changes.

## v1.80 usage-note sheets (`V180-USAGE-SHEET-NNN.csv`, from 2026-12-03)

During v1.70 review you wrote 105 notes with usage guidance ("distinguish 答える", "formal; use 理由 in speech", "teach 〜に沿って"…). Claude drafted 85 bilingual usage notes from them (the other 17 notes are replacement rationale, a translation fix, reading provenance, or belong to dropped or reserve words; the reasons are recorded). Each row shows your original note(s), the draft in Traditional Chinese and English, and the words it links to. Contrast notes show on both linked words.

Write `ACCEPT` (show it to learners), `REVISE` with what to change in `owner_note`, `REJECT`, or `DEFER`. Only `ACCEPT` makes a note visible. Then:

```
node scripts/v180-usage-notes.js import docs/reviews/owner-sheets/V180-USAGE-SHEET-001.csv
node scripts/v180-usage-notes.js status
```

**Usage sheet 003 (2026-12-03):** 23 usage notes drafted from your notes on correction sheet 001 (学習する, 失格になる, 首尾よく, 若返る, not teaching 娯楽する …). Same columns and decisions as sheets 001–002.

**Correction sheet 002 (2026-12-03):** one row. 私見's example sentence has a comma in the Japanese (これは私見ですが、改善が必要です。) that its kana line lacks. Proposed: add the comma to the kana line; nothing else changes. Sheets from 002 on use a general layout (field / current_value / proposed_value). Write `ACCEPT`, `REJECT` or `DEFER`.

## v1.90 review sheets (N3 expansion, from 2026-12-04)

`V190-REVIEW-SHEET-NNN.csv` holds 40 complete entries per sheet. 25 sheets cover the 1,000 new words. Each row is one word as it would enter Master: headword, reading, romaji, part of speech, proposed level, English and Traditional Chinese meanings, and one Core Example in Japanese, kana and both translations. All text was drafted by Claude, except the 20 v1.70 reserve words on sheet 001, which reuse the text you accepted in v1.70. Automated checks have already passed: reading matches JMdict, the word conjugates, the example uses the word, and the kana line matches the sentence including punctuation.

- `check_flags` lists things for you to look at: another Master word with the same reading or spelling, or a basic N5/N4 word missing from Master (confirm the level; decision OD-6).
- `proposed_level`: N3 for expansion words; N5 or N4 for basic words Master lacks. All levels are provisional, since there is no official list.
- Write one decision in `owner_decision`:
  - `ACCEPT`: add this word as shown. If you add a note, it is binding and its changes are applied (as in v1.70).
  - `REVISE`: change something first. Say what in `owner_note`, for example "meaning_en: …", "example: …" or "level N4".
  - `REJECT`: do not add this word. The next ranked word replaces it on a later sheet.
  - `DEFER`: decide later.
  - Leave it blank if undecided.
- Do not edit the other columns. Import refuses edited draft columns; put every change in `owner_note`.

## v1.90 correction sheets: Traditional Chinese meanings (2026-12-04)

`V190-CORRECTION-SHEET-001`–`005` (170 rows). These released words show 「待審：<English>」 instead of a Traditional Chinese meaning. `proposed_value` is Claude's draft, and `evidence` gives the English meaning it must match. Write `ACCEPT` (use the proposal), `REJECT` or `DEFER`. To use a different wording, write `ACCEPT` and put your wording in `owner_note`; notes are binding. Do not edit `proposed_value` itself.

## v1.90 confirmation sheet (2026-12-04)

`V190-CONFIRM-SHEET-001` (4 rows) covers changes I derived from your notes where I had to complete or interpret wording, plus the 真中 → 真ん中 headword change you asked for. `change` shows exactly what would be applied. Write `ACCEPT` to confirm it, `REVISE` with a note to change it, or `REJECT` to keep the previous text. The headword change blocks release until it is confirmed.
