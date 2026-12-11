'use strict';
// v2.40 F24-003: confirmation sheet for changes Claude derived from binding owner notes on the review sheets
// (interpreted wording, check waivers, display and headword-note changes). Same code as v2.20.
module.exports=require('./effective-entries-pipeline.js').createConfirmSheets({version:'V240',label:'v2.40',
 notes:()=>require('./v240-owner-note-revisions.js'),storeFile:require('path').join(__dirname,'v240-owner-confirm-decisions.json')});
