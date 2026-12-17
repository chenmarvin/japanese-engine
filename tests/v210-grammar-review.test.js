'use strict';
// v2.10 F21-003: grammar drafts (explanations, SG examples, labels, generation decisions) and their owner review.
const assert=require('assert'),fs=require('fs'),path=require('path');
const drafts=require('../web/data/v210-grammar-drafts.js'),review=require('../web/data/v210-grammar-review.js');
const se=require('../web/sentence-engine.js'),checks=require('../web/data/v190-draft-checks.js'),pl=require('../web/data/usage-note-pipeline.js');
const ratification=require('../web/data/v170-owner-ratification.js'),gp=require('../web/grammar-patterns.js'),sel=require('../web/data/v210-grammar-selection.js');
const d=drafts.prepare();
// One explanation per selected pattern, Help IDs from HT000072, three examples each with IDs SG000001+ (OD-3).
assert.deepStrictEqual(d.patterns.map(p=>p.gpId),sel.selected().map(s=>s.gpId));
assert.deepStrictEqual(d.patterns.map(p=>p.helpId),Array.from({length:12},(_,i)=>'HT'+String(72+i).padStart(6,'0')));
const ex=d.patterns.flatMap(p=>p.examples);
assert.deepStrictEqual(ex.map(x=>x.id),Array.from({length:36},(_,i)=>'SG'+String(i+1).padStart(6,'0')));
assert(d.patterns.every(p=>p.examples.length===3));
const n3=j=>se.detectGrammarPatterns(j,{includeV210:true}).map(p=>p.id).filter(id=>+id.slice(2)>=37);
for(const p of d.patterns){
 // AC-F21-003-01/05: aligned explanation; every Japanese form in the English is in the Chinese; no spaced として.
 assert(p.summaryZhTW&&p.summaryEn&&p.titleZhTW&&p.titleEn&&p.titleJa);
 for(const t of pl.japaneseTerms(p.summaryEn))assert(p.summaryZhTW.includes(t),p.helpId+' '+t);
 assert(!/として |と して/.test(p.summaryZhTW+p.summaryEn));
 // Detection-only patterns say so; generative ones do not.
 // v2.80 F28-004: these v2.10 drafts are a frozen record and keep the old sentence for GP000041/042; the live HT000076/077
 // text comes from V280-HELP-SHEET-001 (checked by tests/v280-generators.test.js).
 // v2.90 F29-002: the same for GP000043, whose live HT000078 text comes from V290-HELP-SHEET-001 (tests/v290-generators.test.js).
 if(['GP000041','GP000042','GP000043'].includes(p.gpId))assert(/not generated for practice/.test(p.summaryEn),p.gpId);
 else assert.strictEqual(/not generated for practice/.test(p.summaryEn),gp.getById(p.gpId).generation==='detection-only',p.gpId);
 // Linked Core Examples are detected as the pattern.
 for(const id of p.coreRefs)assert(review.items().find(i=>i.id===p.helpId).links.includes(id));
 // AC-F21-003-02/03: examples detected as their pattern (and no other N3 pattern), kana line matches, Master-linked.
 for(const x of p.examples){
  assert(checks.kanaRunCheck(x.japanese,x.kana),x.id+' kana');
  assert.deepStrictEqual(n3(x.japanese),[p.gpId],x.id+' detection');
  assert(x.words.length&&x.words.every(([,id])=>/^V\d{6}$/.test(id)));assert.deepStrictEqual(x.outside,[]);
  assert(x.en&&x.zhTW);
 }
}
const core=new Map();for(const m of fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8').matchAll(/src="(data\/[^"?]*(?:examples|core-examples-coverage)[^"?]*\.js)/g))
 for(const s of require(path.join(__dirname,'..','web',m[1])).sentences||[])core.set(s.id,s.japanese);
for(const p of d.patterns)for(const id of p.coreRefs)assert(n3(core.get(id)).includes(p.gpId),id+' '+p.gpId);
// Examples for limited patterns use verbs the owner-confirmed limits allow.
const lim=require('../web/data/v210-verb-limits.js').effective(),M=require('../web/data/master-vocabulary.js').entries;
const field={GP000037:'tameNi',GP000038:'passive'};
for(const p of d.patterns.filter(p=>field[p.gpId]))for(const x of p.examples)for(const [,id] of x.words){const r=lim[id];if(r)assert.strictEqual(r[field[p.gpId]],'ALLOW',x.id+' '+id);}
// Items and sheets: 12 explanations + 36 examples + 2 labels + 1 generation decision, split 25 / 26.
const items=review.items();
assert.strictEqual(items.length,51);
assert.deepStrictEqual(items.filter(i=>i.kind==='LABEL').map(i=>i.id),['GP000040-labelEn','GP000043-labelEn']);
// The registry carries the effective label: the text put to the owner, or the owner's revision once accepted.
const accNow=new Map(review.accepted(undefined,new Set()).map(i=>[i.id,i])); // effective content, confirmation holds aside
for(const l of items.filter(i=>i.kind==='LABEL'))assert.strictEqual(gp.getById(l.gpId).labelEn,(accNow.get(l.id)||l).content.proposed,l.id);
// Owner-revised content (v210-grammar-revisions.js) passes the same checks as the drafts.
const M2=new Map(require('../web/data/master-vocabulary.js').entries.map(e=>[e.id,e]));
for(const r of require('../web/data/v210-grammar-revisions.js').REVISIONS){
 assert(items.some(i=>i.id===r[0]),r[0]);assert(['TEXT_REVISED','NO_CHANGE'].includes(r[1]));
 if(r[1]==='NO_CHANGE'){assert.deepStrictEqual(r[3],{});continue;}
 const c=accNow.get(r[0]).content,kind=accNow.get(r[0]).kind,gpId=accNow.get(r[0]).gpId;
 if(kind==='EXPLANATION'){for(const t of pl.japaneseTerms(c.summaryEn))assert(c.summaryZhTW.includes(t),r[0]+' '+t);
  if(['GP000041','GP000042','GP000043'].includes(gpId))assert(/not generated for practice/.test(c.summaryEn),r[0]);
  else assert.strictEqual(/not generated for practice/.test(c.summaryEn),gp.getById(gpId).generation==='detection-only',r[0]);}
 if(kind==='EXAMPLE'){assert(checks.kanaRunCheck(c.japanese,c.kana),r[0]+' kana');assert.deepStrictEqual(n3(c.japanese),[gpId],r[0]+' detection');
  // Every linked word (refreshed with the Japanese, or the draft's) is a Master entry whose stem is in the sentence.
  const x=ex.find(e=>e.id===r[0]);if(r[3].words)assert(r[3].japanese,r[0]+' words without new Japanese');
  for(const [w,id] of r[3].words||x.words){assert.strictEqual(M2.get(id).japanese,w,r[0]+' '+w);assert(c.japanese.includes(w.replace(/[ぁ-ゖ]+$/,'')),r[0]+' '+w);}}
}
assert.deepStrictEqual([1,2].map(n=>items.filter(i=>review.SHEET_OF(i.gpId)===n).length),[25,26]);
const done=new Set(review.history().map(e=>e.sheetId));
for(const n of [1,2]){const id='V210-GRAMMAR-SHEET-'+String(n).padStart(3,'0');if(done.has(id))continue;
 const t=ratification.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets',id+'.csv'),'utf8'));
 assert.deepStrictEqual(t[0],[...review.COLUMNS]);const live=new Map(items.map(i=>[i.id,i]));
 for(const c of t.slice(1))assert.strictEqual(c[review.COLUMNS.indexOf('snapshot')],'sha256:'+review.snapshot(live.get(c[2])),c[2]);}
// AC-F21-003-07: only ACCEPT is learner-facing; ACCEPT with a note waits for a disposition; the browser file and Help
// carry accepted content only.
const st=review.status(),browser=require('../web/data/v210-grammar-browser.js');
assert.deepStrictEqual(browser,JSON.parse(JSON.stringify(review.browserData())));
assert.strictEqual(require('../web/help-topics.js').topics.length,71+browser.topics.length+require('../web/data/v220-grammar-browser.js').topics.length+require('../web/data/v230-grammar-browser.js').topics.length);
const empty={schema:review.SCHEMA,decisions:[]};
const csv=ratification.toCsv(review.prepareSheet({number:99,part:1,source:empty}),review.COLUMNS),tab=ratification.parseCsv(csv),col=c=>review.COLUMNS.indexOf(c);
const fill=f=>{const t=tab.map(r=>[...r]);f(t);return ratification.toCsv({rows:t.slice(1).map(r=>Object.fromEntries(review.COLUMNS.map((c,i)=>[c,r[i]])))},review.COLUMNS);};
const all=review.importSheet(fill(t=>{for(const r of t.slice(1))r[col('owner_decision')]='ACCEPT';t[2][col('owner_note')]='Owner: Accept; fine.';t[3][col('owner_decision')]='REJECT';t[3][col('owner_note')]='Owner: no.';}),{reviewDate:'2026-12-07',source:empty});
const acc={schema:review.SCHEMA,decisions:all.entries},bd=review.browserData(acc);
// Every item now has a disposition for its note (sheets 001–002 returned 2026-12-08), so only the REJECT drops out;
// an ACCEPT whose note has no disposition was held back before then (status().notesAwaitingDisposition).
assert(review.items().every(i=>require('../web/data/v210-grammar-revisions.js').REVISIONS.some(r=>r[0]===i.id)));
assert.strictEqual(review.accepted(acc).length,25-1);
assert.strictEqual(bd.topics.length,6);assert(bd.topics.every(t=>t.jlpt==='N3'&&t.aiDrafted&&t.gpRefs.length===1));
assert.strictEqual(bd.topics[0].examples.length,3-[tab[3][2]].filter(id=>/^SG/.test(id)&&d.patterns[0].examples.some(x=>x.id===id)).length);
assert.throws(()=>review.importSheet(fill(t=>{t[1][col('owner_decision')]='OK';}),{reviewDate:'2026-12-07',source:empty}),/ambiguous/);
assert.throws(()=>review.importSheet(fill(t=>{t[1][col('owner_decision')]='REVISE';}),{reviewDate:'2026-12-07',source:empty}),/owner_note/);
// Wording Claude completed from a note waits for V210-GRAMMAR-CONFIRM-SHEET: held items are not learner-facing until an
// owner ACCEPT on the current wording; REVISE needs a reply; ambiguous answers are refused.
const confirm=require('../web/data/v210-grammar-confirm.js'),revs=require('../web/data/v210-grammar-revisions.js');
assert.deepStrictEqual(confirm.items().map(i=>i.itemId),Object.keys(revs.CONFIRM));
for(const i of confirm.items()){const r=revs.REVISIONS.find(x=>x[0]===i.itemId);assert.strictEqual(r[1],'TEXT_REVISED');assert.strictEqual(i.en,r[3].summaryEn);}
const held=confirm.held();for(const id of held)assert(!review.accepted().some(i=>i.id===id),id+' held');
assert.strictEqual(review.accepted().length,51-held.size);
const cEmpty={schema:confirm.SCHEMA,decisions:[]},cTab=ratification.parseCsv(ratification.toCsv(confirm.prepareSheet({number:99,source:cEmpty}),confirm.COLUMNS));
const cFill=f=>{const t=cTab.map(r=>[...r]);f(t);return ratification.toCsv({rows:t.slice(1).map(r=>Object.fromEntries(confirm.COLUMNS.map((c,i)=>[c,r[i]])))},confirm.COLUMNS);},cc=c=>confirm.COLUMNS.indexOf(c);
const cAll=confirm.importSheet(cFill(t=>{for(const r of t.slice(1))r[cc('owner_decision')]='ACCEPT';t[1][cc('owner_decision')]='REVISE';t[1][cc('owner_note_reply')]='Owner: change X.';}),{reviewDate:'2026-12-08',source:cEmpty});
assert.deepStrictEqual([...confirm.held({schema:confirm.SCHEMA,decisions:cAll.entries})],[cTab[1][2]]);
assert.strictEqual(review.accepted(undefined,confirm.held({schema:confirm.SCHEMA,decisions:cAll.entries})).length,50);
assert.throws(()=>confirm.importSheet(cFill(t=>{t[1][cc('owner_decision')]='OK';}),{reviewDate:'2026-12-08',source:cEmpty}),/ambiguous/);
assert.throws(()=>confirm.importSheet(cFill(t=>{t[1][cc('owner_decision')]='REVISE';}),{reviewDate:'2026-12-08',source:cEmpty}),/owner_note_reply/);
console.log('v2.10 grammar review: 12 explanations, 36 SG examples, 2 labels, 1 generation decision; '+st.decided+' decided, '+st.learnerFacing+' learner-facing');
