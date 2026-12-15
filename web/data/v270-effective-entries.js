'use strict';
// v2.70 F27-003 (AC-F27-003-04): effective entry = accepted draft + binding owner-note revisions; changes on the
// confirmation sheet apply once confirmed. Promotion reads this module. Same code as v2.20–v2.50.
const SCHEMA='V270-EFFECTIVE-ENTRIES-1';
const prepare=require('./effective-entries-pipeline.js').createEffectiveEntries({schema:SCHEMA,
 drafts:()=>require('./v270-drafts.js').prepare().drafts,reviewStore:()=>require('./v270-review-sheets.js').readStore(),
 notes:()=>require('./v270-owner-note-revisions.js'),confirmStore:()=>require('./v270-confirm-sheets.js').readStore(),
 check:entries=>require('./v190-draft-checks.js').check(entries,{foldKana:true,mixedScript:true,
  master:require('./master-vocabulary.js').entries.filter(e=>e.id<=require('./v270-drafts.js').LAST_MASTER),
  selection:require('./v270-selection.js').prepare()})});
module.exports=Object.freeze({SCHEMA,prepare});
