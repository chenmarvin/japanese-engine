'use strict';
// v2.20 F22-005 — dispositions of owner notes on V220-GRAMMAR-SHEET rows: [itemId, 'TEXT_REVISED' | 'NOTED', note, changes].
// TEXT_REVISED applies `changes` over the draft content; wording Claude completes from a note is listed in CONFIRM and
// stays hidden until the owner confirms it (AC-F22-005-06). Empty until the owner returns the sheet.
const REVISIONS=Object.freeze([]);
const CONFIRM=Object.freeze({});
module.exports=Object.freeze({REVISIONS,CONFIRM});
