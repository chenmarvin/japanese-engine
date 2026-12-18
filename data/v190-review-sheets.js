'use strict';
// v1.90 F9-003: owner review sheets, one row per complete entry (OD-4), about 40 rows per sheet.
// The sheet code is shared with v2.00 (entry-review-pipeline.js, AC-F20-007-02); v1.90 sheets and imports are unchanged.
const pipeline=require('./entry-review-pipeline.js');
module.exports=pipeline.create({version:'V190',label:'v1.90',target:1000,
 drafts:()=>require('./v190-drafts.js').prepare().drafts,checks:()=>require('./v190-draft-checks.js').prepare(),
 storeFile:require('path').join(__dirname,'v190-owner-review-decisions.json')});
