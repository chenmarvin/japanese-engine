'use strict';
// Expected live corpus state: 1,500 approved words until the gated v1.70 promotion batch exists, then 2,000;
// 3,000 once the gated v1.90 promotion batch exists. Tests about the live app/corpus use this; tests about history
// or the v1.70 review chain use web/data/v170-master-baseline.js, and v1.90 review tests use the v1.80 baseline.
const fs=require('fs'),path=require('path');
const data=path.join(__dirname,'..','..','web','data');
const promoted=fs.existsSync(path.join(data,'n4-batch005-v170.js'));
const promotedV190=promoted&&fs.existsSync(path.join(data,'n3-batch006-v190.js'));
const count=promotedV190?3000:promoted?2000:1500;
module.exports=Object.freeze({promoted,promotedV190,count,lastId:'V'+String(count).padStart(6,'0'),lastSentenceId:'S'+String(count).padStart(6,'0'),
 corpusId:promotedV190?'JE-MASTER-VOCABULARY-N3-3000':'JE-MASTER-VOCABULARY-N4-'+count,
 batchFiles:[...(promoted?['n4-batch005-v170.js']:[]),...(promotedV190?['n3-batch006-v190.js']:[])],
 exampleFiles:[...(promoted?['n4-batch005-v170-examples.js']:[]),...(promotedV190?['n3-batch006-v190-examples.js']:[])]});
