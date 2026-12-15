'use strict';
// v2.70 F27-003: candidate order, rule pre-screen and the 250-word AI selection (AC-F27-003-01..02).
const assert=require('assert');
const cand=require('../web/data/v270-candidates.js').prepare(),sel=require('../web/data/v270-selection.js').prepare();
const M=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V005744');
assert.strictEqual(cand.counts.group,4940);
assert.strictEqual(cand.counts.group,cand.counts.masterSpelling+cand.counts.masterEntry+cand.counts.masterKanaWritten+cand.counts.numeral+cand.counts.function+cand.counts.fragment+cand.counts.compound+cand.counts.candidates);
assert.strictEqual(cand.excluded.length+cand.prescreened.length+cand.candidates.length,4940);
// Pre-screen removals stay listed with their rule (AC-F27-003-02).
const rule=w=>(cand.prescreened.find(p=>p.japanese===w)||{}).rule;
assert.strictEqual(rule('何人'),'NUMERAL');assert.strictEqual(rule('のに'),'FUNCTION');assert.strictEqual(rule('卒業後'),'COMPOUND');assert.strictEqual(rule('科学的'),'COMPOUND');assert.strictEqual(rule('ね'),'FRAGMENT');
assert.ok(cand.candidates.some(c=>c.japanese==='だけど'),'conjunctions are not pre-screened');
cand.candidates.forEach((c,i)=>{assert.strictEqual(c.order,i+1);if(i)assert.ok(c.position>cand.candidates[i-1].position,'rank order');});
const spell=new Set(M.flatMap(e=>[e.japanese,...(e.alsoWritten||[]),...(e.searchSpellings||[])]));
assert.ok(cand.candidates.every(c=>!spell.has(c.japanese)),'no candidate is spelled like a Master word');
// Selection: contiguous judgement from candidate 1, exactly 250 picks, none in Master.
assert.strictEqual(sel.selectedCount,250);assert.strictEqual(sel.judgedCount,sel.lastJudged);
assert.strictEqual(sel.selected.length+sel.skipped.length,sel.lastJudged);
assert.strictEqual(sel.selected.at(-1).candidateOrder,sel.lastJudged,'judging stops at the 250th pick');
assert.ok(sel.selected.every(p=>!spell.has(p.headword)&&!spell.has(p.sourceSpelling)));
assert.deepStrictEqual(sel.levels,{N3:235,N5:3,N4:12});
const kimchi=sel.selected.find(p=>p.kana==='キムチ');assert.strictEqual(kimchi.headword,'キムチ');assert.strictEqual(kimchi.searchSpelling,'沈菜');assert.strictEqual(kimchi.alternateSpelling,null);
const ebi=sel.selected.find(p=>p.kana==='えび');assert.strictEqual(ebi.headword,'えび');assert.strictEqual(ebi.alternateSpelling,'海老');
assert.strictEqual(sel.skipped.find(s=>s.headword==='チョコ').code,'M');
assert.ok(!sel.promotionAllowed&&!sel.learnerFacing&&!cand.promotionAllowed);
// Drafts (AC-F27-003-03): one AI draft per pick, none blocked; each issued sheet matches a fresh build in every column
// except the owner's (owner_decision, owner_note), so the owner reviewed exactly what the drafts say.
const drafts=require('../web/data/v270-drafts.js'),sheets=require('../web/data/v270-review-sheets.js'),fs=require('fs'),path=require('path');
const R=require('../web/data/v170-owner-ratification.js');
assert.strictEqual(drafts.prepare().draftedCount,250);assert.strictEqual(drafts.checks().blocked,0);
assert.ok(drafts.prepare().drafts.every(d=>d.aiDrafted&&d.drafter.model==='claude-opus-5-5'));
assert.strictEqual(sheets.MAX_SHEETS,7);
const strip=t=>{const rows=R.parseCsv(t).filter(r=>r.length>1);assert.deepStrictEqual(rows[0].slice(-2),['owner_decision','owner_note']);return rows.slice(1).map(r=>r.slice(0,-2));};
let sheetRows=0;
for(let n=1;n<=7;n++){const sh=sheets.buildSheet(n),file=path.join(__dirname,'..','docs','reviews','owner-sheets',sh.sheetId+'.csv');
 const issued=strip(fs.readFileSync(file,'utf8'));assert.deepStrictEqual(issued,strip(sheets.toCsv(sh)),sh.sheetId+' matches the drafts');sheetRows+=issued.length;}
assert.strictEqual(sheetRows,250);
console.log('PASS: v2.70 candidates '+cand.counts.candidates+' after '+(cand.excluded.length)+' Master exclusions and '+cand.prescreened.length+' pre-screen removals; 250 selected through candidate '+sel.lastJudged+'; 250 drafts, 0 blocked, 7 review sheets match');
