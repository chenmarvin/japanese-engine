'use strict';
// v1.90 F9-004: gated promotion of the 1,000 owner-accepted words into Master (V002001–V003000, S002001–S003000).
// Every word must have an owner ACCEPT, no pending confirmation, no blocking check, and no Master duplicate.
// IDs follow the selection order, so they never shift. Promotion itself needs explicit owner authorization (RG-06).
// Levels (OD-3, OD-6): expansion words get jlpt "N3" + curriculumLevel "N3-provisional"; basic words missing
// from Master keep their real level with curriculumLevel "N5-gap-provisional" / "N4-gap-provisional".
// Shared with v2.00 (promotion-pipeline.js, AC-F20-007-02).
const SCHEMA='V190-PROMOTION-1';
const FIRST_V=2001,FIRST_S=2001,COUNT=1000;
const prepare=require('./promotion-pipeline.js').create({schema:SCHEMA,firstV:FIRST_V,firstS:FIRST_S,count:COUNT,
 effective:()=>require('./v190-effective-entries.js').prepare(),selection:()=>require('./v190-selection.js').prepare(),
 // Duplicates are checked against the live Master before v1.90 (V000001–V002000).
 baseline:()=>require('./v180-master-baseline.js').entries,reviewRef:/^V190-REVIEW-SHEET-\d{3}#\d+$/,tags:['v190','expansion006','source006'],
 entrySource:'Japanese Engine v1.90 Expansion 006; selected from Source006 (JMdict frequency evidence) and promoted after owner ratification',
 sentenceSource:'Japanese Engine v1.90 Expansion 006 Core Example; owner-ratified',candidatePrefix:'V190-SEL-'});
module.exports=Object.freeze({SCHEMA,FIRST_V,FIRST_S,COUNT,prepare});
