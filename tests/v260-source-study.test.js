'use strict';
// v2.60 F26-006 — vocabulary source study (AC-F26-006-01 .. 04).
const assert=require('assert'),fs=require('fs'),path=require('path');
const study=require('../web/data/v260-source-study.js');
const cand=require('../web/data/v220-candidates.js').prepare();
const p=study.prepare();
// The unused group: ranked non-ichi1 candidates from position 6,110 after the v2.20 exclusions. Adding it left the
// v2.20 candidate order and counts unchanged.
assert.strictEqual(cand.unused.length,cand.counts.notInOrdering);
assert.strictEqual(cand.unused.length,9811);
assert.strictEqual(cand.counts.pool,4289);
for(const u of cand.unused)assert(!u.priority.includes('ichi1')&&u.position>=6110,u.japanese);
for(let i=1;i<cand.unused.length;i++)assert(cand.unused[i].position>cand.unused[i-1].position,'rank order');
// AC-01: a fixed every-10th sample, each word judged once with a v2.20 code; yield with a 95 % interval by mark.
assert.strictEqual(p.step,10);assert.strictEqual(p.population,9811);assert.strictEqual(p.items.length,982);
assert.deepStrictEqual(p.items.map(i=>i.entryId+i.japanese),cand.unused.filter((_,i)=>i%10===0).map(u=>u.entryId+u.japanese));
assert.deepStrictEqual(Object.keys(study.CODES),['S5','S4','S3','H','J','P','D','C','N','M','X']);
assert.deepStrictEqual(p.overall.codes,{S5:1,S4:4,S3:96,H:560,J:137,P:31,D:18,C:52,N:8,M:9,X:66});
assert.strictEqual(p.overall.selected,101);
assert.deepStrictEqual(p.overall.ci95,{low:0.0854,high:0.1234});
assert.deepStrictEqual(p.overall.estimate,{population:9811,selected:1009,low:838,high:1211});
const marks=Object.fromEntries(Object.entries(p.byMark).map(([m,v])=>[m,[v.n,v.selected]]));
assert.deepStrictEqual(marks,{news1:[327,19],news2:[166,18],spec1:[161,31],spec2:[157,12],gai1:[337,39]});
for(const v of Object.values(p.byMark)){
 assert(v.ci95.low<=v.yield&&v.yield<=v.ci95.high);
 assert.strictEqual(Object.values(v.codes).reduce((a,b)=>a+b,0),v.n);
}
const w=study.wilson(0,10);assert.strictEqual(w.low,0);assert(w.high>0.27&&w.high<0.28);
// Words already in the live Master (other spellings or the polite prefix) are M, never a selection.
const sel=new Set(p.selected.map(s=>s.japanese));
for(const x of ['訊く','お酢','お年寄り','お久しぶり','愛す'])assert(!sel.has(x),x);
// Bound to V000001–V005744, the Master the study screened; v2.70 later promoted some selected words (話し方 …).
const master=new Set(require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V005744').map(e=>e.japanese));
for(const s of p.selected)assert(!master.has(s.japanese),s.japanese+' is a Master headword');
// AC-03 / AC-04: report only, AI-drafted, not owner decisions.
assert.strictEqual(p.selectionPerformed,false);assert.strictEqual(p.draftingPerformed,false);
assert.strictEqual(p.promotionAllowed,false);assert.strictEqual(p.learnerFacing,false);
assert.strictEqual(p.aiDrafted,true);assert.strictEqual(p.ownerDecision,false);
assert.strictEqual(p.drafter.model,'claude-opus-5-5');
const root=path.join(__dirname,'..','docs','studies');
const report=fs.readFileSync(path.join(root,'v260-vocabulary-source-study.md'),'utf8');
assert(report.includes('AI-drafted'));
assert(report.includes((p.overall.yield*100).toFixed(1)+'%'));
for(const v of Object.values(p.byMark))assert(report.includes((v.yield*100).toFixed(1)+'%'),'mark yield in report');
// The judgements are in the report's data file, row for row.
const csv=fs.readFileSync(path.join(root,'v260-vocabulary-source-study-judgements.csv'),'utf8').trim().split('\n');
assert.strictEqual(csv.length,983);
csv.slice(1).forEach((l,i)=>{const f=l.split(',');assert.strictEqual(f[3],p.items[i].entryId);assert.strictEqual(f[8],p.items[i].code);});
console.log('v2.60 source study: 982 judged, yield '+(p.overall.yield*100).toFixed(1)+'%');
