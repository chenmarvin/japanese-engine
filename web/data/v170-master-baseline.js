'use strict';
// The approved Master Vocabulary as it was before v1.70 promotion (V000001–V001500). The v1.70 review chain
// (discovery, collision gate, AI assessments, owner sheets, snapshots, effective entries, promotion gates)
// compares against this frozen baseline, so appending the promoted v1.70 words to the live Master can never
// change a review computation or make a recorded owner decision stale. The app uses the live Master.
const live=require('./master-vocabulary.js');
const LAST=1500;
const entries=Object.freeze(live.entries.filter(e=>Number(e.id.slice(1))<=LAST));
if(entries.length!==LAST||entries[LAST-1].id!=='V001500')throw new Error('v1.70 Master baseline must be V000001–V001500');
module.exports=Object.freeze({...live,corpusId:'JE-MASTER-VOCABULARY-N4-1500',baselineFor:'v1.70 review chain',entries});
