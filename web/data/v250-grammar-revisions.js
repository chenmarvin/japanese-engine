'use strict';
// v2.50 F25-003 — dispositions of owner notes on V250-GRAMMAR-SHEET-001 (all 5 rows ACCEPT with a note, 2026-12-12).
// An item ACCEPTed with a note takes effect only once it has a row here (the note is binding).
// Row: [itemId, kind ('TEXT_REVISED'|'NO_CHANGE'), summary, fields].
// Every note adopts the proposal as written; the rest of each note is guidance for how the generated items are explained
// (recorded in GUIDANCE and in the implementation log).
const REVISIONS=Object.freeze([
 ['GP000058-uchiNiLimit','NO_CHANGE','Accepted: Vているうちに only (CF009, 708-verb filter); Vないうちに, other Vる uses, adjective and noun uses stay detection-only.',{}],
 ['GP000062-baHodoLimit','NO_CHANGE','Accepted: the closed list of 30 verbs, CF016 + CF001, する repeated for する verbs; adjective forms stay detection-only.',{}],
 ['GP000067-scope','NO_CHANGE','Accepted: opt-in N3 scope; default Planned Sessions and earlier detection/generation unchanged; kanji and kana fragments; v2.50 verbs wait for F25-006.',{}],
 ['GP000067-tabiniGenerate','NO_CHANGE','Accepted: Vるたびに from CF001 with the 21 exclusions (803 of 824); Nのたびに stays detection-only.',{}],
 ['GP000068-saichuuGenerate','NO_CHANGE','Accepted: Vている最中に from CF009 with the proposed filters (708 of 824); Nの最中に stays detection-only.',{}]
]);
// Guidance from the notes, for the Rule Explanations and later releases.
const GUIDANCE=Object.freeze({
 'GP000058-uchiNiLimit':'Explain that Vているうちに often describes a change during an ongoing activity, and that Vないうちに concerns acting before a situation changes. Do not present the generator limits as grammatical restrictions.',
 'GP000062-baHodoLimit':'The second clause must express a corresponding change; do not infer unrestricted verb eligibility.',
 'GP000067-tabiniGenerate':'Exclusions are safeguards for standalone practice, not claims that the forms are always ungrammatical in context.',
 'GP000068-saichuuGenerate':'Some excluded movement and involuntary verbs occur naturally in context; do not present exclusions as categorical grammar rules.'
});
module.exports=Object.freeze({REVISIONS,GUIDANCE,AFTER_CONFIRM:Object.freeze({})});
