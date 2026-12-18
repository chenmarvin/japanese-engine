'use strict';
// The approved Master Vocabulary as it was before v1.70 promotion (V000001–V001500). The v1.70 review chain
// (discovery, collision gate, AI assessments, owner sheets, snapshots, effective entries, promotion gates)
// compares against this frozen baseline, so appending the promoted v1.70 words to the live Master can never
// change a review computation or make a recorded owner decision stale. The app uses the live Master.
const live=require('./master-vocabulary.js');
const LAST=1500;
// v1.90 (OD-7): ratified zh-TW meaning corrections are learner-facing in the live Master, but the review chain keeps
// the historical text it assessed, so recorded AI assessments and owner decisions stay bound to what they saw.
const zhFixes=new Map([...require('./v180-master-corrections.js').registry().values()].filter(c=>c.field==='meaningZhTW').map(c=>[c.masterId,c.from]));
const identity=(require('./v190-zh-tw-corrections.js').identityById)||{};
const entries=Object.freeze(live.entries.filter(e=>Number(e.id.slice(1))<=LAST).map(e=>{
 let x=e;
 if(zhFixes.has(e.id))x={...x,meanings:Object.freeze({...x.meanings,'zh-TW':zhFixes.get(e.id)})};
 if(identity[e.id]&&identity[e.id].field==='headword')x={...x,japanese:identity[e.id].from,baseForm:identity[e.id].from};
 return x===e?e:Object.freeze(x);
}));
if(entries.length!==LAST||entries[LAST-1].id!=='V001500')throw new Error('v1.70 Master baseline must be V000001–V001500');
module.exports=Object.freeze({...live,corpusId:'JE-MASTER-VOCABULARY-N4-1500',baselineFor:'v1.70 review chain',entries});
