'use strict';
// v2.20 F22-004: gated promotion package for the 750 owner-accepted words (V003751–V004500, S003751–S004500).
// Same gates and level labels as v1.90/v2.00 (promotion-pipeline.js). Building the package changes nothing; writing it
// into Master needs explicit owner authorization (given 2026-12-10).
// Spellings (OD-3, owner notes): alternateSpelling is shown to learners as alsoWritten; searchSpelling (rare or
// historical notation such as 型録, 頁, 米) is kept only in searchSpellings, which search reads and the word page does not
// show (AC-F22-004-08). The owner-reviewed headword note is kept as spellingNote for traceability.
const SCHEMA='V220-PROMOTION-1';
const FIRST_V=3751,FIRST_S=3751,COUNT=750,LAST_MASTER='V003750';
const prepare=require('./promotion-pipeline.js').create({schema:SCHEMA,firstV:FIRST_V,firstS:FIRST_S,count:COUNT,
 effective:()=>require('./v220-effective-entries.js').prepare(),selection:()=>require('./v220-selection.js').prepare(),
 // Duplicates are checked against Master as released at v2.10 (V000001–V003750).
 baseline:()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER),reviewRef:/^V220-REVIEW-SHEET-\d{3}#\d+$/,
 tags:['v220','expansion008','source006'],
 entrySource:'Japanese Engine v2.20 Expansion 008; selected from Source006 (JMdict frequency evidence) and promoted after owner ratification',
 sentenceSource:'Japanese Engine v2.20 Expansion 008 Core Example; owner-ratified',candidatePrefix:'V220-SEL-',
 extraEntry:e=>({
  ...(e.alternateSpelling?{alsoWritten:[e.alternateSpelling]}:{}),
  ...(e.searchSpelling?{searchSpellings:[e.searchSpelling]}:{}),
  ...(e.headwordNote?{spellingNote:e.headwordNote}:{})})});
module.exports=Object.freeze({SCHEMA,FIRST_V,FIRST_S,COUNT,LAST_MASTER,prepare});
