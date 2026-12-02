'use strict';
// Ten priority cases: original five unchanged, five additions bound to live records.
const assert=require('assert');
const ext=require('../web/data/v170-extended-priority-cases.js');
const records=require('../web/data/v170-ai-editorial-packet.js').prepare().records;
const docket=require('../web/data/v170-ai-priority-docket.js');
const result=ext.validate(records);
assert.deepStrictEqual({...result},{priorityCases:10,original:5,added:5,newAssessments:0,editorialDecisionsApplied:0,promotionPerformed:false});
assert.strictEqual(new Set(ext.ALL).size,10);
const docketIds=(docket.prepare?docket.prepare():docket).selectionIds;
if(docketIds)assert.deepStrictEqual([...docketIds],[...ext.ORIGINAL]);
assert(ext.CASES.every(c=>Object.isFrozen(c)&&c.editorialDecision==='PENDING'&&c.selectionReason&&c.openQuestion));
const changed=JSON.parse(JSON.stringify(records));changed.find(r=>r.selectionId===ext.CASES[0].selectionId).linguisticRisks=[];
assert.throws(()=>ext.validate(changed),/no longer matches/);
console.log('PASS: ten priority cases (5 original + 5 added) bound to live records; selection only, no decisions');
