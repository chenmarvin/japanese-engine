'use strict';
// v3.50 F35-004 — usage notes from the teaching points in the v3.30 owner notes (AC-F35-004-01/02; OD-4 a).
const assert=require('assert'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const usage=require('../web/data/v350-usage-notes.js'),drafts=require('../web/data/v350-usage-note-drafts.js'),pl=require('../web/data/usage-note-pipeline.js');
const ratification=require('../web/data/v170-owner-ratification.js'),p=usage.prepare();
// Every one of the 166 notes: 16 behind the 9 drafts, 150 with a reason.
assert.deepStrictEqual([p.guidanceNotes,p.covered,p.notDrafted,p.accounted,p.records.length],[166,16,150,166,9]);
assert.deepStrictEqual([p.records[0].usageId,p.records.at(-1).usageId],['UN000817','UN000825'],'IDs continue after UN000816');
assert.deepStrictEqual(p.unresolvedPartners,[],'every listed partner word links to one Master entry');
const earlier=new Set(),ids=new Set();
for(const v of ['180','200','210','230','250','260','270','280','290','300','310','320','330'])for(const n of Object.values(require('../web/data/v'+v+'-usage-notes-browser.js').notes)){earlier.add(n.masterId);ids.add(n.usageId);}
const items=require('../web/data/v330-pair-items.js').effective();
for(const r of p.records){
 assert(!earlier.has(r.masterId)&&!ids.has(r.usageId),r.usageId+': earlier notes are not changed');
 for(const t of pl.japaneseTerms(r.en))assert(r.zhTW.includes(t),r.usageId+' '+t);
 assert(!/\b(must|always|never)\b/i.test(r.en),'usage is described as typical, not as a rule: '+r.usageId);
 assert(!/\b(he|she|his|her|him)\b/i.test(r.en)&&!/(?<!其)他(?!動詞)|她/.test(r.zhTW),'no gendered pronouns: '+r.usageId);
 assert(!/most common|最常/i.test(r.en+r.zhTW),'no "most common" rankings: '+r.usageId);
 assert(items.some(x=>r.zhTW.includes(x.japanese+'」（'+x.zh.replace(/。$/,'')+'）')),r.usageId+': an accepted example with its accepted Chinese');
}
const by=new Map(p.records.map(r=>[r.headword,r]));
for(const [a,b] of [['ばれる','見つかる'],['焼ける','焦げる'],['接する','触れる'],['解ける','ほどく']])assert.deepStrictEqual([...by.get(a).partnerWords],[b]);
for(const r of p.notDraftedReasons)assert(Object.values(drafts.REASONS).some(x=>r.reason.startsWith(x)),r.ref);
// The grammar points are exactly the ones listed for the later Help check.
const list=fs.readFileSync(path.join(root,'docs/reviews/v350-grammar-points.md'),'utf8');
assert.deepStrictEqual([...list.matchAll(/^\| (V330-\S+) \|/gm)].map(m=>m[1]).sort(),Object.keys(drafts.NOT_DRAFTED).filter(k=>/^GRAMMAR/.test(drafts.NOT_DRAFTED[k])).sort());
// The issued sheet matches the drafts; nothing is learner-facing before the owner ACCEPTs.
const t=ratification.parseCsv(fs.readFileSync(path.join(root,'docs/reviews/owner-sheets/V350-USAGE-SHEET-001.csv'),'utf8'));
assert.deepStrictEqual(t[0],[...usage.COLUMNS]);assert.deepStrictEqual(t.slice(1).map(c=>c[2]),p.records.map(r=>r.usageId));
for(const c of t.slice(1))assert.strictEqual(c[usage.COLUMNS.indexOf('snapshot')],'sha256:'+usage.snapshot(p.records.find(r=>r.usageId===c[2])));
if(!JSON.parse(fs.readFileSync(usage.STORE,'utf8')).decisions.length){assert.strictEqual(usage.accepted().length,0,'nothing live before the owner decides');
 assert(!/v350-usage/.test(fs.readFileSync(path.join(root,'web/index.html'),'utf8')),'the page does not load the drafts');}
console.log('PASS: v3.50 usage notes: 9 drafts (UN000817–UN000825) from the 166 v3.30 owner notes (16 drafted, 150 with reasons); V350-USAGE-SHEET-001 issued');
// 2026-12-26: V350-USAGE-SHEET-001 returned, all 9 ACCEPT with notes; four carry the owner's texts, verbatim.
{const st=JSON.parse(fs.readFileSync(usage.STORE,'utf8')).decisions;assert.strictEqual(st.length,9);assert(st.every(e=>e.decision==='ACCEPT'&&e.ownerNote));
 const note=Object.fromEntries(st.map(e=>[e.usageId,e.ownerNote])),live=new Map(usage.accepted().map(n=>[n.usageId,n])),draft=new Map(p.records.map(r=>[r.usageId,r]));
 assert.deepStrictEqual(usage.REVISIONS.map(r=>r[0]),p.records.map(r=>r.usageId),'every owner note has a disposition');
 for(const [id,kind,,zh,en] of usage.REVISIONS){const n=live.get(id);assert.strictEqual(n.zhTW,zh||draft.get(id).zhTW);assert.strictEqual(n.en,en||draft.get(id).en);
  if(kind==='TEXT_REVISED')assert(note[id].includes('usage_zh_tw: '+zh+'; usage_en: '+en),'verbatim '+id);else{assert.strictEqual(kind,'NO_CHANGE');assert(!/usage_(en|zh)/.test(note[id]),id);}}
 assert.deepStrictEqual(usage.REVISIONS.filter(r=>r[1]==='TEXT_REVISED').map(r=>r[0]),['UN000818','UN000821','UN000824','UN000825']);
 assert.deepStrictEqual(Object.keys(require('../web/data/v350-usage-notes-browser.js').notes).sort(),[...live.keys()].sort());
 assert(fs.readFileSync(path.join(root,'web/index.html'),'utf8').includes('data/v330-usage-notes-browser.js?v=3300"></script><script src="data/v350-usage-notes-browser.js?v=3500"></script>'));
 console.log('PASS: V350-USAGE-SHEET-001 returned: 9 ACCEPT, 4 in the owner\'s wording; 9 notes live');}
