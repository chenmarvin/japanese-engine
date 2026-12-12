'use strict';
// v1.80 — owner-ratified corrections to released Master records (RG-02).
const assert=require('assert');
const c=require('../web/data/v180-master-corrections.js');
const master=new Map(require('../web/data/master-vocabulary.js').entries.map(e=>[e.id,e]));
const ex=require('../web/data/n4-batch005-v170-examples.js');
const reg=[...c.registry().values()];
// 23 POS (V3 → N, sheet 001), 1 kana (交代, owner note on usage sheet 003), 1 example kana (私見, sheet 002),
// 170 zh-TW meanings (v1.90 OD-7, V190-CORRECTION-SHEET-001–005).
// v2.40 F24-006: the V004167 デモ meaning rewords count once V240-CORRECTION-SHEET-001 is accepted.
const rewords=reg.filter(x=>c.REWORD[x.field]).map(x=>x.masterId+'|'+x.field);
assert(rewords.every(k=>['V004167|meaningEnReword','V004167|meaningZhTWReword'].includes(k)),'only the デモ rewords');
assert.deepStrictEqual(reg.filter(x=>!c.REWORD[x.field]).reduce((m,x)=>(m[x.field]=(m[x.field]||0)+1,m),{}),{pos:23,kana:1,exampleKana:1,meaningZhTW:170,romaji:1});
for(const x of reg){
 if(x.field==='exampleKana'){
  const l=ex.links.find(k=>k.vocabularyId===x.masterId),s=ex.sentences.find(k=>k.id===l.sentenceId);
  assert.strictEqual(s.kana,x.to,x.masterId+' example kana applied');
 }else if(c.REWORD[x.field])assert.strictEqual(master.get(x.masterId).meanings[c.REWORD[x.field]],x.to,x.masterId+' '+x.field+' applied');
 else if(x.field==='meaningZhTW')assert.strictEqual(master.get(x.masterId).meanings['zh-TW'],x.to,x.masterId+' zh-TW applied');
 else assert.strictEqual(master.get(x.masterId)[x.field],x.to,x.masterId+' '+x.field+' applied');
}
// Sheet 002: punctuation-only; the Japanese sentence and every other field are untouched.
const shiken=reg.find(x=>x.field==='exampleKana');
assert.strictEqual(shiken.masterId,'V001784');assert.strictEqual(shiken.ref,'V180-CORRECTION-SHEET-002#1');
assert.strictEqual(shiken.from.replace(/ /g,''),shiken.to.replace(/[ 、]/g,''));
const l=ex.links.find(k=>k.vocabularyId==='V001784'),s=ex.sentences.find(k=>k.id===l.sentenceId);
assert.strictEqual(s.id,'S001784');assert.strictEqual(s.japanese,'これは私見ですが、改善が必要です。');
assert.strictEqual(master.get('V001784').kana,'しけん');
// expected() refuses a historical value that disagrees with the ratified "from".
assert.throws(()=>c.expected('V001784','exampleKana','これは しけんです。'),/expects exampleKana/);
assert.strictEqual(c.expected('V001784','exampleKana',shiken.from),shiken.to);
// Import refuses re-import and ambiguous answers.
const fs=require('fs'),path=require('path');
assert.throws(()=>c.importSheet(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V180-CORRECTION-SHEET-002.csv'),'utf8'),{reviewDate:'2026-12-04'}),/already imported/);
console.log('PASS: master corrections — '+reg.length+' ratified corrections (23 POS, 1 kana, 1 example kana, 170 zh-TW, 1 romaji'+(rewords.length?', '+rewords.length+' meaning rewords':'')+') applied and traceable');
