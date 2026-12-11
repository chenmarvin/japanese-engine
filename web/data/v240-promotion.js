'use strict';
// v2.40 F24-004: gated promotion package for the 750 owner-accepted words (V004501–V005250, S004501–S005250).
// Same gates, level labels and spelling fields as v2.20 (promotion-pipeline.js). Building the package changes nothing;
// writing it into Master needs explicit owner authorization (given 2026-12-12).
// Spellings: alternateSpelling is shown to learners as alsoWritten; searchSpelling is kept only in searchSpellings, which
// search reads and the word page does not show. The owner-reviewed headword note is kept as spellingNote.
const SCHEMA='V240-PROMOTION-1';
const FIRST_V=4501,FIRST_S=4501,COUNT=750,LAST_MASTER='V004500';
const prepare=require('./promotion-pipeline.js').create({schema:SCHEMA,firstV:FIRST_V,firstS:FIRST_S,count:COUNT,
 effective:()=>require('./v240-effective-entries.js').prepare(),selection:()=>require('./v240-selection.js').prepare(),
 // Duplicates are checked against Master as released at v2.30 (V000001–V004500).
 baseline:()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER),reviewRef:/^V240-REVIEW-SHEET-\d{3}#\d+$/,
 tags:['v240','expansion009','source006'],
 entrySource:'Japanese Engine v2.40 Expansion 009; selected from Source006 (JMdict frequency evidence) and promoted after owner ratification',
 sentenceSource:'Japanese Engine v2.40 Expansion 009 Core Example; owner-ratified',candidatePrefix:'V240-SEL-',
 extraEntry:e=>({
  ...(e.alternateSpelling?{alsoWritten:[e.alternateSpelling]}:{}),
  ...(e.searchSpelling?{searchSpellings:[e.searchSpelling]}:{}),
  ...(e.headwordNote?{spellingNote:e.headwordNote}:{})})});
module.exports=Object.freeze({SCHEMA,FIRST_V,FIRST_S,COUNT,LAST_MASTER,prepare});
