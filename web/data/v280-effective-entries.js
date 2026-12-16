'use strict';
// v2.80 F28-005 (AC-F28-005-03): effective entry = accepted draft + binding owner-note revisions; changes on the
// confirmation sheet apply once confirmed. Promotion reads this module. Same code as v2.20–v2.70.
const SCHEMA='V280-EFFECTIVE-ENTRIES-1';
const prepare=require('./effective-entries-pipeline.js').createEffectiveEntries({schema:SCHEMA,
 drafts:()=>require('./v280-drafts.js').prepare().drafts,reviewStore:()=>require('./v280-review-sheets.js').readStore(),
 notes:()=>require('./v280-owner-note-revisions.js'),confirmStore:()=>require('./v280-confirm-sheets.js').readStore(),
 check:entries=>require('./v190-draft-checks.js').check(entries,{foldKana:true,mixedScript:true,
  master:require('./master-vocabulary.js').entries.filter(e=>e.id<=require('./v280-drafts.js').LAST_MASTER),
  selection:require('./v280-selection.js').prepare()})});
module.exports=Object.freeze({SCHEMA,prepare});
