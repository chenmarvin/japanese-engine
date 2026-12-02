'use strict';
// Expected live corpus state: 1,500 approved words until the gated v1.70 promotion batch exists, then 2,000.
// Tests about the live app/corpus use this; tests about history or the v1.70 review chain use
// web/data/v170-master-baseline.js instead.
const fs=require('fs'),path=require('path');
const data=path.join(__dirname,'..','..','web','data');
const promoted=fs.existsSync(path.join(data,'n4-batch005-v170.js'));
const count=promoted?2000:1500;
module.exports=Object.freeze({promoted,count,lastId:'V'+String(count).padStart(6,'0'),lastSentenceId:'S'+String(count).padStart(6,'0'),
 corpusId:'JE-MASTER-VOCABULARY-N4-'+count,
 batchFiles:promoted?['n4-batch005-v170.js']:[],exampleFiles:promoted?['n4-batch005-v170-examples.js']:[]});
