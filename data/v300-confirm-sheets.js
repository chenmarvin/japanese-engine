'use strict';
// v3.00 F30-004: confirmation sheet for changes Claude derives from binding owner notes on the V300 review sheets
// (interpreted wording, check waivers, display, headword, POS and level changes). Same code as v2.20–v2.90. Sheets are named
// V300-VOCAB-CONFIRM-SHEET-NNN, as in v2.90.
module.exports=require('./effective-entries-pipeline.js').createConfirmSheets({version:'V300-VOCAB',label:'v3.00 vocabulary',
 notes:()=>require('./v300-owner-note-revisions.js'),storeFile:require('path').join(__dirname,'v300-owner-confirm-decisions.json')});
