'use strict';
// v2.70 F27-003: binding owner notes on V270-REVIEW-SHEET-001–007. Same structure and shared code as v2.20–v2.50
// (effective-entries-pipeline.js): REVIEW (owner wording applied as given), CONFIRM (changes Claude completed or
// interpreted; each applies only after an owner ACCEPT on V270-CONFIRM-SHEET-NNN), GUIDANCE (teaching points recorded
// for a later release). Empty until the owner returns the review sheets.
const SCHEMA='V270-OWNER-NOTE-REVISIONS-1';
const REVIEW=Object.freeze({});
const CONFIRM=Object.freeze([]);
const GUIDANCE_PATTERN=/\b(Teach|teach|Distinguish|Link|Recognize|Explain|Contrast|contrast|compare)\b/;
const CONFIRM_REPLY=Object.freeze({});
module.exports=Object.freeze({SCHEMA,REVIEW,CONFIRM,CONFIRM_REPLY,GUIDANCE_PATTERN});
