'use strict';
// v2.80 F28-005 (AC-05): gated promotion package for the 150 owner-accepted words (V005995–V006144, S005995–S006144).
// Same gates, level labels and spelling fields as v2.40–v2.70 (promotion-pipeline.js). Building the package changes
// nothing; writing it into Master needs explicit owner authorization (given 2026-12-16).
const SCHEMA='V280-PROMOTION-1';
const FIRST_V=5995,FIRST_S=5995,COUNT=150,LAST_MASTER='V005994';
const list=x=>Array.isArray(x)?[...x]:[x];
const prepare=require('./promotion-pipeline.js').create({schema:SCHEMA,firstV:FIRST_V,firstS:FIRST_S,count:COUNT,
 effective:()=>require('./v280-effective-entries.js').prepare(),selection:()=>require('./v280-selection.js').prepare(),
 // Duplicates are checked against Master as released at v2.70 (V000001–V005994).
 baseline:()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER),reviewRef:/^V280-REVIEW-SHEET-\d{3}#\d+$/,
 tags:['v280','expansion013','source006'],
 entrySource:'Japanese Engine v2.80 Expansion 013; selected from Source006 (JMdict spec1/gai1 frequency evidence) and promoted after owner ratification',
 sentenceSource:'Japanese Engine v2.80 Expansion 013 Core Example; owner-ratified',candidatePrefix:'V280-SEL-',
 extraEntry:e=>({
  ...(e.alternateSpelling?{alsoWritten:list(e.alternateSpelling)}:{}),
  ...(e.searchSpelling?{searchSpellings:list(e.searchSpelling)}:{}),
  ...(e.headwordNote?{spellingNote:e.headwordNote}:{})})});
module.exports=Object.freeze({SCHEMA,FIRST_V,FIRST_S,COUNT,LAST_MASTER,prepare});
