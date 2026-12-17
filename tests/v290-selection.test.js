'use strict';
// v2.90 F29-004: the rest of spec1 ∪ gai1: every remaining candidate judged, every S5/S4/S3 selected (AC-F29-004-01..02).
const assert=require('assert'),fs=require('fs'),path=require('path');
const s=require('../web/data/v290-selection.js'),sel=s.prepare();
const M=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V006144');
// AC-01: the 1,340 candidates after the last v2.80 judged position, none spelled like Master V000001–V006144.
const c=s.candidates();assert.strictEqual(c.candidates.length,1340);assert.strictEqual(c.removed.length,0);
assert.strictEqual(require('../web/data/v280-selection.js').prepare().lastJudged,s.AFTER);
const spell=new Set(M.flatMap(e=>[e.japanese,...(e.alsoWritten||[]),...(e.searchSpellings||[])]));
assert.ok(c.candidates.every(x=>!spell.has(x.japanese)));
// No earlier owner decision names a pick.
const stores=fs.readdirSync(path.join(__dirname,'..','web','data')).filter(f=>/owner.*decisions\.json$/.test(f)&&!/^v290-/.test(f))
 .map(f=>fs.readFileSync(path.join(__dirname,'..','web','data',f),'utf8')).join('\n');
// (A store may hold the pick's kana as another word's reading, e.g. 柿 かき; only a headword counts.)
const named=new Set([...stores.matchAll(/"headword":\s*"([^"]+)"/g)].map(m=>m[1]));
for(const p of sel.selected)assert.ok(!named.has(p.headword)&&!named.has(p.sourceSpelling),p.headword);
// AC-02: every candidate judged (OD-5 a, no cap); 272 selected, a 20.3% yield.
assert.strictEqual(sel.judgedCount,1340);assert.strictEqual(sel.lastJudged,c.candidates.at(-1).order);assert.strictEqual(sel.target,null);
assert.strictEqual(sel.selectedCount,272);assert.strictEqual(sel.yield,20.3);assert.strictEqual(sel.selected.length+sel.skipped.length,1340);
assert.deepStrictEqual(sel.levels,{N3:249,N4:17,N5:6});
assert.deepStrictEqual(sel.skipCounts,{H:574,P:78,D:9,X:163,C:186,N:10,J:31,M:17});
assert.deepStrictEqual(sel.headwordRules,{SOURCE006:221,KANA_HEADWORD_OD3:51});
assert.ok(sel.selected.every(p=>!spell.has(p.headword)&&!spell.has(p.sourceSpelling)));
const pick=h=>sel.selected.find(p=>p.headword===h);
for(const h of ['女の人','男の人','はじめまして','行ってきます','いってらっしゃい','よろしくお願いします'])assert.strictEqual(pick(h).proposedLevel,'N5',h);
assert.strictEqual(pick('あんた').searchSpelling,'貴方');assert.strictEqual(pick('あんた').alternateSpelling,null);
assert.strictEqual(pick('いるか').alternateSpelling,'海豚');assert.strictEqual(pick('チャーハン').sourceSpelling,'炒飯');
// v2.70 precedent: language names and cuisine compounds are C; existing Master words are M; grammar phrases are X.
const code=h=>sel.skipped.find(x=>x.headword===h).code;
for(const h of ['中国語','韓国語','中華料理','音楽家'])assert.strictEqual(code(h),'C',h);
for(const h of ['お店','お客','その内に'])assert.strictEqual(code(h),'M',h);
for(const h of ['為に','なければならない','事にする'])assert.strictEqual(code(h),'X',h);
assert.strictEqual(code('大阪'),'P');
assert.ok(!sel.promotionAllowed&&!sel.learnerFacing&&!sel.reviewPerformed);
console.log('PASS: v2.90 selection: all 1,340 remaining spec1 ∪ gai1 candidates judged; 272 selected (20.3%); nothing learner-facing');
