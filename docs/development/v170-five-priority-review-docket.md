# Read-only five-priority editorial review docket

The complete owner packet contains 500 provisional records. The new docket provides a focused view of the five unresolved cases **詞/ことば, 五/いつ, 具/つま, 児/こ and 事由/じゆう**, preserving the corresponding full packet records verbatim. It compiles existing GPT-6 **AI recommendations**; it authors no assessment, proposes no new content and imports no editorial decision.

## Scope and preserved evidence

| Scope | Counts |
| --- | --- |
| Priority docket | 5 references to existing full-entry AI assessments; all 5 DEFER and editorial PENDING |
| Priority risks | 5 flagged entries / 6 reason assignments |
| Priority proposals | 3 proposal-bearing entries; 2 scoped example proposals |
| Full corpus | 500 provisional entries / 20 batches / 500 full-entry AI recommendations / 500 editorial PENDING |
| Full-corpus proposals | 46 original proposal rechecks, 4 older revisions and 2 scoped examples; 47 distinct unapplied proposal-bearing entries |
| Approved Master | 1,500 entries |
| Added by compilation | 0 linguistic/full-entry assessments, lookups, content proposals, decisions or risk closures |

The docket now also references two separately authored candidate-version full-entry AI reassessments (詞 and 五), from six such reports across the corpus; all six remain DEFER. These are not two new vocabulary entries or a new reassessment of all five priority cases.

The five-record subset does not replace a full-corpus denominator. All primary full-entry AI counts remain **80/6/221/193**, and full-corpus risks remain **63 entries / 64 assignments**.

The JSON preserves source identities, raw POS, original/current readings, all flags, original full-entry assessments/citations, older proposal/recheck versions, combined unapplied candidates, scoped supplements, failed references and their original dates/statuses. The Markdown shows current, earlier full-entry candidate and combined candidate wording, current/candidate example scopes, and the already recorded next actions and pending review requirements. The matching JSON retains every older recheck and supplement in full.

The evidence-link inventory is **navigation only**. URLs may refer to failed or unverified retrievals. Each URL's occurrence paths point back to its source objects in JSON; link presence assigns no inspection status, verification date or linguistic authority. Never treat the inventory as a list of verified citations.

## Export and CI

```sh
npm run v170:export-priority-docket -- priority-docket.json json
npm run v170:export-priority-docket -- priority-docket.md markdown
```

Exports use exclusive file creation and refuse to overwrite an existing file. The compiler validates the complete source packet before selecting records, checks the five pending routes and full-corpus boundaries, and rejects changed/stale docket output. It has no decision-import or promotion API. Legacy editorial/risk imports must continue to reject these AI records.

Native integration checks all five docket records against the actual 500-entry packet and emits `V170_AI_PRIORITY_DOCKET_SUMMARY`. Portable regressions cover scope/count confusion, current-to-candidate substitution, altered citation/failure dates, false approval/link verification, immutable inputs and exclusive CLI exports. CI exports JSON and Markdown beside the existing owner packet and orthography supplement, hashes all five files, and uploads them together in the existing review artifact. Full Node 22 push and PR CI on the final commit must pass source/generation equality, the complete suite and editorial/remediation gates. Local portable tests do not replace native source validation in the partial workspace.

## Remaining work

This handoff does not resolve original Source005 licensing, exact form/sense and Master/variant linkage, matching full-kana bilingual examples, register/curriculum/slot suitability or any editorial decision. All five full-entry AI deferrals persist; all 47 proposal-bearing entries remain unapplied. Published version remains **1.60.0**. No source/draft amendment, risk closure, human-review fabrication, merge, tag, release, version change or provisional promotion.
