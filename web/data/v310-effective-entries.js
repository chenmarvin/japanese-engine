'use strict';
// v3.10 F31-005 (AC-F31-005-02): effective entry = accepted draft + binding owner-note revisions; changes on the
// confirmation sheet apply once confirmed. Promotion reads this module. Same code as v2.20–v3.00.
const SCHEMA='V310-EFFECTIVE-ENTRIES-1';
const prepare=require('./effective-entries-pipeline.js').createEffectiveEntries({schema:SCHEMA,
 drafts:()=>require('./v310-drafts.js').prepare().drafts,reviewStore:()=>require('./v310-review-sheets.js').readStore(),
 notes:()=>require('./v310-owner-note-revisions.js'),confirmStore:()=>require('./v310-confirm-sheets.js').readStore(),
 check:entries=>require('./v190-draft-checks.js').check(entries,{foldKana:true,mixedScript:true,
  master:require('./master-vocabulary.js').entries.filter(e=>e.id<=require('./v310-drafts.js').LAST_MASTER),
  selection:require('./v310-selection.js').prepare()})});
module.exports=Object.freeze({SCHEMA,prepare});
