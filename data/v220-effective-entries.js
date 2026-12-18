'use strict';
// v2.20 F22-003: effective entry = accepted draft + binding owner-note revisions (AC-F22-003-03). Changes on the
// confirmation sheet apply once confirmed. Promotion (F22-004) will read this module. Same code as v1.90/v2.00.
const SCHEMA='V220-EFFECTIVE-ENTRIES-1';
const prepare=require('./effective-entries-pipeline.js').createEffectiveEntries({schema:SCHEMA,
 drafts:()=>require('./v220-drafts.js').prepare().drafts,reviewStore:()=>require('./v220-review-sheets.js').readStore(),
 notes:()=>require('./v220-owner-note-revisions.js'),confirmStore:()=>require('./v220-confirm-sheets.js').readStore(),
 check:entries=>require('./v190-draft-checks.js').check(entries,{foldKana:true,
  master:require('./master-vocabulary.js').entries.filter(e=>e.id<=require('./v220-drafts.js').LAST_MASTER),
  selection:require('./v220-selection.js').prepare()})});
module.exports=Object.freeze({SCHEMA,prepare});
