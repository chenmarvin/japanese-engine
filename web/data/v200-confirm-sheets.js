'use strict';
// v2.00 F20-003 (AC-F20-003-03): confirmation sheet for changes Claude derived from binding owner notes on the review
// sheets: interpreted wording, identity, level and romaji changes, and one check waiver. Same code as v1.90.
module.exports=require('./effective-entries-pipeline.js').createConfirmSheets({version:'V200',label:'v2.00',
 notes:()=>require('./v200-owner-note-revisions.js'),storeFile:require('path').join(__dirname,'v200-owner-confirm-decisions.json')});
