'use strict';
// v2.90 F29-004: gated promotion package for the 268 owner-accepted words (V006145–V006412, S006145–S006412).
// Same gates, level labels and spelling fields as v2.40–v2.80 (promotion-pipeline.js). Building the package changes
// nothing; writing it into Master needs explicit owner authorization (given 2026-12-17).
const SCHEMA='V290-PROMOTION-1';
const FIRST_V=6145,FIRST_S=6145,COUNT=268,LAST_MASTER='V006144';
const list=x=>Array.isArray(x)?[...x]:[x];
const prepare=require('./promotion-pipeline.js').create({schema:SCHEMA,firstV:FIRST_V,firstS:FIRST_S,count:COUNT,
 effective:()=>require('./v290-effective-entries.js').prepare(),selection:()=>require('./v290-selection.js').prepare(),
 // Duplicates are checked against Master as released at v2.80 (V000001–V006144).
 baseline:()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER),reviewRef:/^V290-REVIEW-SHEET-\d{3}#\d+$/,
 tags:['v290','expansion014','source006'],
 entrySource:'Japanese Engine v2.90 Expansion 014; selected from Source006 (JMdict spec1/gai1 frequency evidence) and promoted after owner ratification',
 sentenceSource:'Japanese Engine v2.90 Expansion 014 Core Example; owner-ratified',candidatePrefix:'V290-SEL-',
 extraEntry:e=>({
  ...(e.alternateSpelling?{alsoWritten:list(e.alternateSpelling)}:{}),
  ...(e.searchSpelling?{searchSpellings:list(e.searchSpelling)}:{}),
  ...(e.headwordNote?{spellingNote:e.headwordNote}:{})})});
module.exports=Object.freeze({SCHEMA,FIRST_V,FIRST_S,COUNT,LAST_MASTER,prepare});
