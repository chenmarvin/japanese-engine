'use strict';
// v2.60 F26-005 (AC-F26-005-04): owner review sheet for the 4 recorded words (V260-REVIEW-SHEET-001). Same rules, code
// and columns as v2.50 (entry-review-pipeline.js).
const pipeline=require('./entry-review-pipeline.js');
module.exports=pipeline.create({version:'V260',label:'v2.60',target:4,
 drafts:()=>require('./v260-drafts.js').prepare().drafts,checks:()=>require('./v260-drafts.js').checks(),
 storeFile:require('path').join(__dirname,'v260-owner-review-decisions.json'),
 extraColumns:[{name:'alternate_spelling',cell:d=>[].concat(d.alternateSpelling||[]).join('、')},{name:'headword_note',cell:d=>d.headwordNote||''},
  {name:'level_reason',cell:d=>d.levelReason}]});
