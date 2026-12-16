'use strict';
// v2.80 F28-005: binding owner notes on V280-REVIEW-SHEET-001–004. Same structure and shared code as v2.20–v2.70
// (effective-entries-pipeline.js): REVIEW (owner wording applied as given), CONFIRM (changes Claude completed or
// interpreted; each applies only after an owner ACCEPT on V280-CONFIRM-SHEET-NNN), GUIDANCE (teaching points recorded
// for a later release). Empty until the review sheets come back.
const SCHEMA='V280-OWNER-NOTE-REVISIONS-1';
const REVIEW=Object.freeze({});
const CONFIRM=Object.freeze([]);
const CONFIRM_REPLY=Object.freeze({});
const GUIDANCE_PATTERN=/\b(Teach|teach|Distinguish|Link|Recognize|Explain|Contrast|contrast|compare)\b/;
module.exports=Object.freeze({SCHEMA,REVIEW,CONFIRM,CONFIRM_REPLY,GUIDANCE_PATTERN});
