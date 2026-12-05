'use strict';
// v1.90: confirmation sheets for changes Claude derived from binding owner notes (interpreted wording, identity
// changes). ACCEPT confirms the change as written; REJECT keeps the previous text; REVISE needs a note.
// Shared with v2.00 (effective-entries-pipeline.js, AC-F20-007-02).
module.exports=require('./effective-entries-pipeline.js').createConfirmSheets({version:'V190',label:'v1.90',
 notes:()=>require('./v190-owner-note-revisions.js'),storeFile:require('path').join(__dirname,'v190-owner-confirm-decisions.json')});
