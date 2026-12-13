'use strict';
// v2.60 F26-005: binding owner notes on V260-REVIEW-SHEET-001, in the shared structure (effective-entries-pipeline.js):
// REVIEW (owner wording applied as given), CONFIRM (changes Claude completed or interpreted; need V260-CONFIRM-SHEET-NNN),
// GUIDANCE (matched by GUIDANCE_PATTERN, recorded for later). Empty until the sheet returns.
const SCHEMA='V260-OWNER-NOTE-REVISIONS-1';
const REVIEW=Object.freeze({});
const CONFIRM=Object.freeze([]);
const GUIDANCE_PATTERN=/\b(Teach|teach|Distinguish|Link|Recognize|Explain|Contrast|contrast|compare)\b/;
const CONFIRM_REPLY=Object.freeze({});
module.exports=Object.freeze({SCHEMA,REVIEW,CONFIRM,CONFIRM_REPLY,GUIDANCE_PATTERN});
