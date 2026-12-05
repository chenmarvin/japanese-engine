'use strict';
// v2.00 F20-004: gated promotion package for the 750 owner-accepted words (V003001–V003750, S003001–S003750, OD-1).
// Same gates and level labels as v1.90 (promotion-pipeline.js, AC-F20-007-02). Building the package changes nothing;
// writing it into Master needs explicit owner authorization.
const SCHEMA='V200-PROMOTION-1';
const FIRST_V=3001,FIRST_S=3001,COUNT=750,LAST_MASTER='V003000';
const prepare=require('./promotion-pipeline.js').create({schema:SCHEMA,firstV:FIRST_V,firstS:FIRST_S,count:COUNT,
 effective:()=>require('./v200-effective-entries.js').prepare(),selection:()=>require('./v200-selection.js').prepare(),
 // Duplicates are checked against Master as released at v1.90 (V000001–V003000).
 baseline:()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER),reviewRef:/^V200-REVIEW-SHEET-\d{3}#\d+$/,
 tags:['v200','expansion007','source006'],
 entrySource:'Japanese Engine v2.00 Expansion 007; selected from Source006 (JMdict frequency evidence) and promoted after owner ratification',
 sentenceSource:'Japanese Engine v2.00 Expansion 007 Core Example; owner-ratified',candidatePrefix:'V200-SEL-'});
module.exports=Object.freeze({SCHEMA,FIRST_V,FIRST_S,COUNT,prepare});
