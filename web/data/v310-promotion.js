'use strict';
// v3.10 F31-005: gated promotion package for the 286 owner-accepted words (V006558–V006843, S006558–S006843).
// Same gates, level labels and spelling fields as v2.40–v3.00 (promotion-pipeline.js). Building the package changes
// nothing; writing it into Master needs explicit owner authorization (given 2026-12-22).
const SCHEMA='V310-PROMOTION-1';
const FIRST_V=6558,FIRST_S=6558,COUNT=286,LAST_MASTER='V006557';
const list=x=>Array.isArray(x)?[...x]:[x];
const prepare=require('./promotion-pipeline.js').create({schema:SCHEMA,firstV:FIRST_V,firstS:FIRST_S,count:COUNT,
 effective:()=>require('./v310-effective-entries.js').prepare(),selection:()=>require('./v310-selection.js').prepare(),
 // Duplicates are checked against Master as released at v3.00 (V000001–V006557).
 baseline:()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER),reviewRef:/^V310-REVIEW-SHEET-\d{3}#\d+$/,
 tags:['v310','expansion016','source006'],
 entrySource:'Japanese Engine v3.10 Expansion 016; selected from Source006 (JMdict news1 frequency evidence) and promoted after owner ratification',
 sentenceSource:'Japanese Engine v3.10 Expansion 016 Core Example; owner-ratified',candidatePrefix:'V310-SEL-',
 extraEntry:e=>({
  ...(e.alternateSpelling?{alsoWritten:list(e.alternateSpelling)}:{}),
  ...(e.searchSpelling?{searchSpellings:list(e.searchSpelling)}:{}),
  ...(e.headwordNote?{spellingNote:e.headwordNote}:{})})});
module.exports=Object.freeze({SCHEMA,FIRST_V,FIRST_S,COUNT,LAST_MASTER,prepare});
