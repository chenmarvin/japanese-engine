const assert=require('assert'),evidence=require('../web/particle-evidence.js'),engine=require('../web/sentence-engine.js');
function roles(text){return evidence.analyze(text).map(x=>`${x.particle}:${x.role}`);}
assert.ok(roles('駅で水を買います。').includes('で:action-location-or-means'));
assert.ok(roles('電車で学校へ行きます。').includes('で:action-location-or-means'));
assert.ok(!roles('この本は高いです。でも、好きです。').includes('で:action-location-or-means'),'discourse でも is not location/means で');
assert.ok(roles('友達と学校へ行きます。').includes('と:companion'));
assert.ok(roles('「いただきます」と言います。').includes('と:quotation'));
assert.ok(!roles('「いただきます」と言います。').includes('と:companion'),'quotation と is not companion と');
assert.ok(!roles('先生、ありがとうございます。').some(x=>x.startsWith('と:')),'lexical ありがとうございます contains no particle と');
assert.ok(!roles('この本はとても高いです。').some(x=>x.startsWith('と:')),'lexical とても contains no particle と');
assert.ok(!engine.detectStructuralPatterns('この本は高いです。でも、好きです。').some(x=>x.id==='SP000005'));
assert.ok(!engine.detectStructuralPatterns('「いただきます」と言います。').some(x=>x.id==='SP000006'));
assert.ok(!engine.detectStructuralPatterns('先生、ありがとうございます。').some(x=>x.id==='SP000006'));
const a=engine.analyze({id:'S9',japanese:'友達と学校へ行きます。'});assert.ok(a.particleEvidence.some(x=>x.particle==='と'&&x.role==='companion'));
console.log('PASS: controlled particle evidence distinguishes で location/means, と companion/quotation, and lexical/discourse lookalikes');
