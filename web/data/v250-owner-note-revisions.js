'use strict';
// v2.50 F25-005: binding owner notes on the V250 review sheets (ACCEPT + note = accept with the note's changes).
// Same structure and shared code as v2.20 and v2.40 (effective-entries-pipeline.js):
//   REVIEW   wording the owner supplied verbatim, applied as given;
//   CONFIRM  changes Claude had to complete or interpret; each takes effect only after an owner ACCEPT on a V250
//            confirmation sheet;
//   GUIDANCE notes that ask what to teach or distinguish; recorded for a later release, not applied to v2.50 text.
// Empty until the first sheet returns.
const SCHEMA='V250-OWNER-NOTE-REVISIONS-1';
const REVIEW=Object.freeze({});
const CONFIRM=Object.freeze([]);
const GUIDANCE_PATTERN=/\b(Teach|teach|teaching|Distinguish|distinguish|Link|Recognize|Explain|Contrast|contrast|compare)\b/;
const CONFIRM_REPLY=Object.freeze({});
module.exports=Object.freeze({SCHEMA,REVIEW,CONFIRM,CONFIRM_REPLY,GUIDANCE_PATTERN});
