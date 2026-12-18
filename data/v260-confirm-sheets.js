'use strict';
// v2.60 F26-005: confirmation sheet for changes Claude derives from binding owner notes on V260-REVIEW-SHEET-001.
module.exports=require('./effective-entries-pipeline.js').createConfirmSheets({version:'V260',label:'v2.60',
 notes:()=>require('./v260-owner-note-revisions.js'),storeFile:require('path').join(__dirname,'v260-owner-confirm-decisions.json')});
