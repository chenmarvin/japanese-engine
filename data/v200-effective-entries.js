'use strict';
// v2.00 F20-003: effective entry = accepted draft + binding owner-note revisions (AC-F20-003-03). Changes on the
// confirmation sheet apply once confirmed. Promotion (F20-004) will read this module. Same code as v1.90.
const SCHEMA='V200-EFFECTIVE-ENTRIES-1';
const prepare=require('./effective-entries-pipeline.js').createEffectiveEntries({schema:SCHEMA,
 drafts:()=>require('./v200-drafts.js').prepare().drafts,reviewStore:()=>require('./v200-review-sheets.js').readStore(),
 notes:()=>require('./v200-owner-note-revisions.js'),confirmStore:()=>require('./v200-confirm-sheets.js').readStore(),
 check:entries=>require('./v190-draft-checks.js').check(entries,{
  master:require('./master-vocabulary.js').entries.filter(e=>e.id<=require('./v200-drafts.js').LAST_MASTER),
  selection:require('./v200-selection.js').prepare()})});
module.exports=Object.freeze({SCHEMA,prepare});
