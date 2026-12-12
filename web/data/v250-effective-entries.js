'use strict';
// v2.50 F25-005: effective entry = accepted draft + binding owner-note revisions. Changes on the confirmation sheet
// apply once confirmed. Promotion (AC-F25-005-04) will read this module. Same code as v2.20.
const SCHEMA='V250-EFFECTIVE-ENTRIES-1';
const prepare=require('./effective-entries-pipeline.js').createEffectiveEntries({schema:SCHEMA,
 drafts:()=>require('./v250-drafts.js').prepare().drafts,reviewStore:()=>require('./v250-review-sheets.js').readStore(),
 notes:()=>require('./v250-owner-note-revisions.js'),confirmStore:()=>require('./v250-confirm-sheets.js').readStore(),
 check:entries=>require('./v190-draft-checks.js').check(entries,{foldKana:true,
  master:require('./master-vocabulary.js').entries.filter(e=>e.id<=require('./v250-drafts.js').LAST_MASTER),
  selection:require('./v250-selection.js').prepare()})});
module.exports=Object.freeze({SCHEMA,prepare});
