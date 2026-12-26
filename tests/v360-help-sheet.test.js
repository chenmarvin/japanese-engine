'use strict';
// v3.60 F36-003/004: the drafted additions and V360-HELP-SHEET-001.
const assert=require('assert'),fs=require('fs'),path=require('path'),h=require('../web/data/v360-help.js'),r=require('../web/data/v170-owner-ratification.js');
assert.strictEqual(h.rows().length,10);
const by={};for(const x of h.ROWS){(by[x.topicId]=by[x.topicId]||[]).push(x.field);assert(x.to.startsWith(x.from)&&x.to.length>x.from.length);}
assert.deepStrictEqual(Object.keys(by).sort(),['HT000011','HT000073','HT000075','HT000080','HT000093']);
for(const f of Object.values(by))assert.deepStrictEqual(f,['summaryEn','summaryZhTW'],'both languages');
const [head,...rows]=r.parseCsv(fs.readFileSync(path.join(__dirname,'../docs/reviews/owner-sheets/V360-HELP-SHEET-001.csv'),'utf8'));
assert.deepStrictEqual(head,[...h.COLUMNS]);
assert.deepStrictEqual(rows.map(x=>x[head.indexOf('snapshot')]),h.ROWS.map(x=>'sha256:'+h.snapshot(x)),'the sheet holds the current drafts');
// Nothing is live before the owner accepts it.
if(h.status().pending){const T=require('../web/help-topics.js');for(const x of h.ROWS)assert(!T.getById(x.topicId)[x.field].includes(x.to));}
console.log('PASS: v3.60 Help sheet: 10 rows on 5 topics; '+h.status().pending+' pending');
