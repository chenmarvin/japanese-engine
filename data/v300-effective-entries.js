'use strict';
// v3.00 F30-004 (AC-F30-004-03): effective entry = accepted draft + binding owner-note revisions; changes on the
// confirmation sheet apply once confirmed. Promotion reads this module. Same code as v2.20–v2.90.
const SCHEMA='V300-EFFECTIVE-ENTRIES-1';
const prepare=require('./effective-entries-pipeline.js').createEffectiveEntries({schema:SCHEMA,
 drafts:()=>require('./v300-drafts.js').prepare().drafts,reviewStore:()=>require('./v300-review-sheets.js').readStore(),
 notes:()=>require('./v300-owner-note-revisions.js'),confirmStore:()=>require('./v300-confirm-sheets.js').readStore(),
 check:entries=>require('./v190-draft-checks.js').check(entries,{foldKana:true,mixedScript:true,
  master:require('./master-vocabulary.js').entries.filter(e=>e.id<=require('./v300-drafts.js').LAST_MASTER),
  selection:require('./v300-selection.js').prepare()})});
module.exports=Object.freeze({SCHEMA,prepare});
