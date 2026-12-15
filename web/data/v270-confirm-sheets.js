'use strict';
// v2.70 F27-003: confirmation sheet for changes Claude derived from binding owner notes on the V270 review sheets
// (interpreted wording, check waivers, display and headword-note changes). Same code as v2.20–v2.50.
module.exports=require('./effective-entries-pipeline.js').createConfirmSheets({version:'V270',label:'v2.70',
 notes:()=>require('./v270-owner-note-revisions.js'),storeFile:require('path').join(__dirname,'v270-owner-confirm-decisions.json')});
