'use strict';
// v2.80 F28-005: confirmation sheet for changes Claude derived from binding owner notes on the V280 review sheets
// (interpreted wording, check waivers, display and headword-note changes). Same code as v2.20–v2.70. Sheets are named
// V280-VOCAB-CONFIRM-SHEET-NNN: V280-CONFIRM-SHEET-NNN already holds the F28-004 renderings confirmations.
module.exports=require('./effective-entries-pipeline.js').createConfirmSheets({version:'V280-VOCAB',label:'v2.80 vocabulary',
 notes:()=>require('./v280-owner-note-revisions.js'),storeFile:require('path').join(__dirname,'v280-owner-confirm-decisions.json')});
