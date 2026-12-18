'use strict';
// v2.90 F29-004: confirmation sheet for changes Claude derived from binding owner notes on the V290 review sheets
// (interpreted wording, check waivers, display, headword, POS and level changes). Same code as v2.20–v2.80. Sheets are named
// V290-VOCAB-CONFIRM-SHEET-NNN: V290-CONFIRM-SHEET-NNN already holds the F29-002 renderings confirmations.
module.exports=require('./effective-entries-pipeline.js').createConfirmSheets({version:'V290-VOCAB',label:'v2.90 vocabulary',
 notes:()=>require('./v290-owner-note-revisions.js'),storeFile:require('path').join(__dirname,'v290-owner-confirm-decisions.json')});
