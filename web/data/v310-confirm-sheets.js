'use strict';
// v3.10 F31-005: confirmation sheet for changes Claude derives from binding owner notes on the V310 review sheets
// (interpreted wording, check waivers, display, headword, POS and level changes). Same code as v2.20–v3.00. The store is
// v310-owner-vocab-confirm-decisions.json: v310-owner-confirm-decisions.json holds V310-CONFIRM-SHEET-001 (generators). Sheets are named
// V310-VOCAB-CONFIRM-SHEET-NNN, as in v2.90–v3.00.
module.exports=require('./effective-entries-pipeline.js').createConfirmSheets({version:'V310-VOCAB',label:'v3.10 vocabulary',
 notes:()=>require('./v310-owner-note-revisions.js'),storeFile:require('path').join(__dirname,'v310-owner-vocab-confirm-decisions.json')});
