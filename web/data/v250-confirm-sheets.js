'use strict';
// v2.50 F25-005: confirmation sheet for changes Claude derived from binding owner notes on the review sheets
// (interpreted wording, check waivers, display and headword-note changes). Same code as v2.20.
module.exports=require('./effective-entries-pipeline.js').createConfirmSheets({version:'V250',label:'v2.50',
 notes:()=>require('./v250-owner-note-revisions.js'),storeFile:require('path').join(__dirname,'v250-owner-confirm-decisions.json')});
