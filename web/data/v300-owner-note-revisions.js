'use strict';
// v3.00 F30-004: binding owner notes on V300-REVIEW-SHEET-001–004. Same structure and shared code as v2.20–v2.90
// (effective-entries-pipeline.js): REVIEW (owner wording applied as given), CONFIRM (changes Claude completed or
// interpreted; each applies only after an owner ACCEPT on V300-VOCAB-CONFIRM-SHEET-NNN), GUIDANCE (teaching points recorded
// for a later release). Empty until the sheets come back.
const SCHEMA='V300-OWNER-NOTE-REVISIONS-1';
const F=Object.freeze;
const REVIEW=F({});
const CONFIRM=F([]);
const CONFIRM_REPLY=F({});
const GUIDANCE_PATTERN=/\b(Teach|teach|Distinguish|distinguish|Link|Recognize|Explain|Contrast|contrast|compare)\b/;
module.exports=F({SCHEMA,REVIEW,CONFIRM,CONFIRM_REPLY,GUIDANCE_PATTERN});
