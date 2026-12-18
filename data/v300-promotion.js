'use strict';
// v3.00 F30-004: gated promotion package for the 145 owner-accepted words (V006413–V006557, S006413–S006557).
// Same gates, level labels and spelling fields as v2.40–v2.90 (promotion-pipeline.js). Building the package changes
// nothing; writing it into Master needs explicit owner authorization (given 2026-12-18).
const SCHEMA='V300-PROMOTION-1';
const FIRST_V=6413,FIRST_S=6413,COUNT=145,LAST_MASTER='V006412';
const list=x=>Array.isArray(x)?[...x]:[x];
const prepare=require('./promotion-pipeline.js').create({schema:SCHEMA,firstV:FIRST_V,firstS:FIRST_S,count:COUNT,
 effective:()=>require('./v300-effective-entries.js').prepare(),selection:()=>require('./v300-selection.js').prepare(),
 // Duplicates are checked against Master as released at v2.90 (V000001–V006412).
 baseline:()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER),reviewRef:/^V300-REVIEW-SHEET-\d{3}#\d+$/,
 tags:['v300','expansion015','source006'],
 entrySource:'Japanese Engine v3.00 Expansion 015; selected from Source006 (JMdict spec2 frequency evidence) and promoted after owner ratification',
 sentenceSource:'Japanese Engine v3.00 Expansion 015 Core Example; owner-ratified',candidatePrefix:'V300-SEL-',
 extraEntry:e=>({
  ...(e.alternateSpelling?{alsoWritten:list(e.alternateSpelling)}:{}),
  ...(e.searchSpelling?{searchSpellings:list(e.searchSpelling)}:{}),
  ...(e.headwordNote?{spellingNote:e.headwordNote}:{})})});
module.exports=Object.freeze({SCHEMA,FIRST_V,FIRST_S,COUNT,LAST_MASTER,prepare});
