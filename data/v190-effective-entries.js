'use strict';
// v1.90: effective entry = accepted draft + binding owner-note revisions. Only ACCEPTed (or REVISE, once its note is
// applied) words are effective; the checks run again on the revised text. Promotion (F9-004) reads this module.
// Shared with v2.00 (effective-entries-pipeline.js, AC-F20-007-02).
const SCHEMA='V190-EFFECTIVE-ENTRIES-1';
const prepare=require('./effective-entries-pipeline.js').createEffectiveEntries({schema:SCHEMA,
 drafts:()=>require('./v190-drafts.js').prepare().drafts,reviewStore:()=>require('./v190-review-sheets.js').readStore(),
 notes:()=>require('./v190-owner-note-revisions.js'),confirmStore:()=>require('./v190-confirm-sheets.js').readStore(),
 check:entries=>require('./v190-draft-checks.js').check(entries)});
module.exports=Object.freeze({SCHEMA,prepare});
