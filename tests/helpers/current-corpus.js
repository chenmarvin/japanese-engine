'use strict';
// Expected live corpus state: 1,500 approved words until the gated v1.70 promotion batch exists, then 2,000;
// 3,000 once the gated v1.90 promotion batch exists; 3,750 once the gated v2.00 batch exists; 4,500 once the gated v2.20 batch exists; 5,250 once the gated v2.40 batch exists; 5,740 once the gated v2.50 batch exists; 5,744 once the gated v2.60 batch exists; 5,994 once the gated v2.70 batch exists; 6,144 once the gated v2.80 batch exists; 6,412 once the gated v2.90 batch exists; 6,557 once the gated v3.00 batch exists; 6,843 once the gated v3.10 batch exists. Tests about the live app/corpus use this; tests about history
// or the v1.70 review chain use web/data/v170-master-baseline.js, and v1.90 review tests use the v1.80 baseline.
const fs=require('fs'),path=require('path');
const data=path.join(__dirname,'..','..','web','data');
const promoted=fs.existsSync(path.join(data,'n4-batch005-v170.js'));
const promotedV190=promoted&&fs.existsSync(path.join(data,'n3-batch006-v190.js'));
const promotedV200=promotedV190&&fs.existsSync(path.join(data,'n3-batch007-v200.js'));
const promotedV220=promotedV200&&fs.existsSync(path.join(data,'n3-batch008-v220.js'));
const promotedV240=promotedV220&&fs.existsSync(path.join(data,'n3-batch009-v240.js'));
const promotedV250=promotedV240&&fs.existsSync(path.join(data,'n3-batch010-v250.js'));
const promotedV260=promotedV250&&fs.existsSync(path.join(data,'n3-batch011-v260.js'));
const promotedV270=promotedV260&&fs.existsSync(path.join(data,'n3-batch012-v270.js'));
const promotedV280=promotedV270&&fs.existsSync(path.join(data,'n3-batch013-v280.js'));
const promotedV290=promotedV280&&fs.existsSync(path.join(data,'n3-batch014-v290.js'));
const promotedV300=promotedV290&&fs.existsSync(path.join(data,'n3-batch015-v300.js'));
const promotedV310=promotedV300&&fs.existsSync(path.join(data,'n3-batch016-v310.js'));
const count=promotedV310?6843:promotedV300?6557:promotedV290?6412:promotedV280?6144:promotedV270?5994:promotedV260?5744:promotedV250?5740:promotedV240?5250:promotedV220?4500:promotedV200?3750:promotedV190?3000:promoted?2000:1500;
// v2.60 F26-005: records the owner withdrew stay in Master (count) but the app does not offer them (learnable).
const withdrawn=Object.entries((require(path.join(data,'v260-headword-display-browser.js')).byMaster)||{}).filter(([,x])=>x.withdrawn).map(([id])=>id).sort();
const learnable=count-withdrawn.filter(id=>id<='V'+String(count).padStart(6,'0')).length;
module.exports=Object.freeze({withdrawn,learnable,promoted,promotedV190,promotedV200,promotedV220,promotedV240,promotedV250,promotedV260,promotedV270,promotedV280,promotedV290,promotedV300,promotedV310,count,lastId:'V'+String(count).padStart(6,'0'),lastSentenceId:'S'+String(count).padStart(6,'0'),
 corpusId:promotedV310?'JE-MASTER-VOCABULARY-N3-6843':promotedV300?'JE-MASTER-VOCABULARY-N3-6557':promotedV290?'JE-MASTER-VOCABULARY-N3-6412':promotedV280?'JE-MASTER-VOCABULARY-N3-6144':promotedV270?'JE-MASTER-VOCABULARY-N3-5994':promotedV260?'JE-MASTER-VOCABULARY-N3-5744':promotedV250?'JE-MASTER-VOCABULARY-N3-5740':promotedV240?'JE-MASTER-VOCABULARY-N3-5250':promotedV220?'JE-MASTER-VOCABULARY-N3-4500':promotedV200?'JE-MASTER-VOCABULARY-N3-3750':promotedV190?'JE-MASTER-VOCABULARY-N3-3000':'JE-MASTER-VOCABULARY-N4-'+count,
 batchFiles:[...(promoted?['n4-batch005-v170.js']:[]),...(promotedV190?['n3-batch006-v190.js']:[]),...(promotedV200?['n3-batch007-v200.js']:[]),...(promotedV220?['n3-batch008-v220.js']:[]),...(promotedV240?['n3-batch009-v240.js']:[]),...(promotedV250?['n3-batch010-v250.js']:[]),...(promotedV260?['n3-batch011-v260.js']:[]),...(promotedV270?['n3-batch012-v270.js']:[]),...(promotedV280?['n3-batch013-v280.js']:[]),...(promotedV290?['n3-batch014-v290.js']:[]),...(promotedV300?['n3-batch015-v300.js']:[]),...(promotedV310?['n3-batch016-v310.js']:[])],
 exampleFiles:[...(promoted?['n4-batch005-v170-examples.js']:[]),...(promotedV190?['n3-batch006-v190-examples.js']:[]),...(promotedV200?['n3-batch007-v200-examples.js']:[]),...(promotedV220?['n3-batch008-v220-examples.js']:[]),...(promotedV240?['n3-batch009-v240-examples.js']:[]),...(promotedV250?['n3-batch010-v250-examples.js']:[]),...(promotedV260?['n3-batch011-v260-examples.js']:[]),...(promotedV270?['n3-batch012-v270-examples.js']:[]),...(promotedV280?['n3-batch013-v280-examples.js']:[]),...(promotedV290?['n3-batch014-v290-examples.js']:[]),...(promotedV300?['n3-batch015-v300-examples.js']:[]),...(promotedV310?['n3-batch016-v310-examples.js']:[])]});
