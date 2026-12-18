'use strict';
// Master as released at v1.80.0: V000001–V002000 with their current (ratified-correction) text. v1.80 usage-note
// linking and v1.90 review checks are bound to this list, so promoting the v1.90 words (V002001–V003000) never
// changes a ratified usage note or a recorded v1.90 review result. The app uses the live Master.
const live=require('./master-vocabulary.js');
const LAST=2000;
const entries=Object.freeze(live.entries.filter(e=>Number(e.id.slice(1))<=LAST));
if(entries.length!==LAST||entries[LAST-1].id!=='V002000')throw new Error('v1.80 Master baseline must be V000001–V002000');
module.exports=Object.freeze({corpusId:'JE-MASTER-VOCABULARY-N4-2000',baselineFor:'v1.80 usage notes and v1.90 review',entries});
