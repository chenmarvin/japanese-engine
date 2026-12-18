'use strict';
// v2.40 F24-003: effective entry = accepted draft + binding owner-note revisions. Changes on the confirmation sheet
// apply once confirmed. Promotion (F24-004) will read this module. Same code as v2.20.
const SCHEMA='V240-EFFECTIVE-ENTRIES-1';
const prepare=require('./effective-entries-pipeline.js').createEffectiveEntries({schema:SCHEMA,
 drafts:()=>require('./v240-drafts.js').prepare().drafts,reviewStore:()=>require('./v240-review-sheets.js').readStore(),
 notes:()=>require('./v240-owner-note-revisions.js'),confirmStore:()=>require('./v240-confirm-sheets.js').readStore(),
 check:entries=>require('./v190-draft-checks.js').check(entries,{foldKana:true,
  master:require('./master-vocabulary.js').entries.filter(e=>e.id<=require('./v240-drafts.js').LAST_MASTER),
  selection:require('./v240-selection.js').prepare()})});
module.exports=Object.freeze({SCHEMA,prepare});
