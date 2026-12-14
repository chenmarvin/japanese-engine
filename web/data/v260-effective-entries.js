'use strict';
// v2.60 F26-005: effective entry = accepted draft + binding owner-note revisions (shared code, as v2.50).
const SCHEMA='V260-EFFECTIVE-ENTRIES-1';
const prepare=require('./effective-entries-pipeline.js').createEffectiveEntries({schema:SCHEMA,
 drafts:()=>require('./v260-drafts.js').prepare().drafts,reviewStore:()=>require('./v260-review-sheets.js').readStore(),
 notes:()=>require('./v260-owner-note-revisions.js'),confirmStore:()=>require('./v260-confirm-sheets.js').readStore(),
 check:entries=>require('./v190-draft-checks.js').check(entries,require('./v260-drafts.js').checkOptions())});
module.exports=Object.freeze({SCHEMA,prepare});
