'use strict';
// v2.00 F20-003: owner review sheets for the 750 complete-entry drafts, about 40 rows per sheet (19 sheets; the last
// holds 30). Same rules and code as v1.90 (entry-review-pipeline.js, AC-F20-007-02).
const pipeline=require('./entry-review-pipeline.js');
module.exports=pipeline.create({version:'V200',label:'v2.00',target:750,
 drafts:()=>require('./v200-drafts.js').prepare().drafts,checks:()=>require('./v200-drafts.js').checks(),
 storeFile:require('path').join(__dirname,'v200-owner-review-decisions.json')});
