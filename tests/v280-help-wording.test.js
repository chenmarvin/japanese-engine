'use strict';
// v2.80 F28-001: the owner approved (2026-12-15, "Both") changing 「例如非意志動詞（例如X）」 to 「例如部分非意志動詞（如X）」 in
// HT000012, HT000013 and HT000015, the wording the owner gave for HT000010 on V270-HELP-SHEET-002. Only zh-TW changes.
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const hr=require('../web/data/v270-help-revisions.js'),help=require('../web/help-topics.js');
assert.deepStrictEqual(hr.LATER_DECISIONS.map(x=>x.ref+' '+x.topic),['OWNER-2026-12-15:F28-001 HT000012','OWNER-2026-12-15:F28-001 HT000013','OWNER-2026-12-15:F28-001 HT000015']);
const acc=new Map(hr.accepted().map(r=>[r.id,r]));
// The sheet-only text (accepted outcome before the later decision) differs from the live text exactly by the approved phrase.
for(const [id,v] of [['HT000012','晴れる'],['HT000013','壊れる'],['HT000015','晴れる']]){
 const live=acc.get(id).summaryZhTW;
 assert(live.includes('例如部分非意志動詞（如'+v+'）'),id);assert(!live.includes('例如非意志動詞（例如'),id);
 const x=hr.LATER_DECISIONS.find(d=>d.topic===id);assert.strictEqual(live.replace(x.zh[0][1],x.zh[0][0]).length,live.length-x.zh[0][1].length+x.zh[0][0].length);
 assert.strictEqual(help.getById(id).summaryZhTW,live,id+' live in Help');}
// English unchanged; the other three topics unchanged; HT000010 is the model wording.
const before=Object.fromEntries(Object.entries(hr.OWNER_REPLACEMENTS).map(([k,x])=>[x.topic,x]));
for(const id of ['HT000010','HT000011','HT000014'])assert(!hr.LATER_DECISIONS.some(x=>x.topic===id));
assert(acc.get('HT000010').summaryZhTW.includes('例如部分非意志動詞（如晴れる，'));
for(const r of hr.accepted())assert(!/例如非意志動詞（例如/.test(r.summaryZhTW),r.id);
for(const id of ['HT000012','HT000013','HT000015'])assert(/non-volitional verbs \(e\.g\., /.test(acc.get(id).summaryEn),id);
// The overlay file is current and its cache key moved.
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','v270-help-browser.js'),'utf8'),hr.renderBrowser(JSON.parse(fs.readFileSync(hr.STORE,'utf8'))));
assert(/data\/v270-help-browser\.js\?v=2801/.test(fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8')));
console.log('PASS: v2.80 F28-001 — HT000012/013/015 use the owner-approved wording 例如部分非意志動詞（如X）; English unchanged');
