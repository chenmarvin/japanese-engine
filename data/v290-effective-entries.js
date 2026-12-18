'use strict';
// v2.90 F29-004 (AC-F29-004-03): effective entry = accepted draft + binding owner-note revisions; changes on the
// confirmation sheet apply once confirmed. Promotion reads this module. Same code as v2.20–v2.70.
const SCHEMA='V290-EFFECTIVE-ENTRIES-1';
const prepare=require('./effective-entries-pipeline.js').createEffectiveEntries({schema:SCHEMA,
 drafts:()=>require('./v290-drafts.js').prepare().drafts,reviewStore:()=>require('./v290-review-sheets.js').readStore(),
 notes:()=>require('./v290-owner-note-revisions.js'),confirmStore:()=>require('./v290-confirm-sheets.js').readStore(),
 check:entries=>require('./v190-draft-checks.js').check(entries,{foldKana:true,mixedScript:true,
  master:require('./master-vocabulary.js').entries.filter(e=>e.id<=require('./v290-drafts.js').LAST_MASTER),
  selection:require('./v290-selection.js').prepare()})});
module.exports=Object.freeze({SCHEMA,prepare});
