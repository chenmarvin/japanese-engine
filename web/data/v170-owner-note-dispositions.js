'use strict';
// How Claude executed each owner note recorded with a decision (owner choice 2026-12-02: notes are binding).
// Key: '<sheetId>#<row>'. Disposition:
//  NO_CHANGE        - note confirms the draft or gives teaching guidance with no text change;
//  TEXT_APPLIED     - note's text corrections are applied in the owner-note overlay (same word identity);
//  IDENTITY_PENDING - note changes the word itself (headword, reading, replacement word) or says
//                     "not unchanged"; blocks release until the owner confirms the changed entry.
// Every entry carries a short summary of what was done, so the owner can check it on a confirmation sheet.
module.exports=Object.freeze({});
