'use strict';
// v2.20 F22-005: explanations, examples and owner review for the 24 N5/N4 patterns without an explanation.
const assert=require('assert'),fs=require('fs'),path=require('path');
const drafts=require('../web/data/v220-grammar-drafts.js'),review=require('../web/data/v220-grammar-review.js');
const se=require('../web/sentence-engine.js'),checks=require('../web/data/v190-draft-checks.js'),pl=require('../web/data/usage-note-pipeline.js');
const ratification=require('../web/data/v170-owner-ratification.js'),gp=require('../web/grammar-patterns.js'),pipeline=require('../web/data/grammar-review-pipeline.js');
const d=drafts.prepare();
// AC-F22-005-01: exactly the 24 patterns that had no explanation, Help IDs HT000084–HT000107.
const TARGET=[7,8,9,10,11,12,13,15,16,17,18,19,20,22,23,26,27,28,29,30,31,32,33,34].map(n=>'GP'+String(n).padStart(6,'0'));
assert.deepStrictEqual(d.patterns.map(p=>p.gpId),TARGET);
assert.deepStrictEqual(d.patterns.map(p=>p.helpId),Array.from({length:24},(_,i)=>'HT'+String(84+i).padStart(6,'0')));
const help=require('../web/help-topics.js').topics;
// Seven of the 24 have an earlier short Help topic (kept unchanged; the sheet row names it): HT000017, HT000018 (もう/まだ),
// HT000019, HT000028 and HT000032 (ば vs たら). No other pattern has one.
const earlier=d.patterns.filter(p=>help.some(t=>t.category!=='engine-concept'&&t.id<'HT000084'&&(t.gpRefs||[]).includes(p.gpId))).map(p=>p.gpId);
// Help keys stay unique (three v2.20 keys carry a Pattern suffix because the earlier short topics use the plain key).
const earlierKeys=new Set(help.filter(t=>t.id<'HT000084').map(t=>t.key));for(const p of d.patterns)assert(!earlierKeys.has(p.key),p.key);
assert.deepStrictEqual(earlier,['GP000007','GP000008','GP000009','GP000010','GP000011','GP000022','GP000023']);
// AC-F22-005-02 (OD-6): three examples per pattern, Core Examples first, new SG examples SG000037+ for the rest.
const ex=d.patterns.flatMap(p=>p.examples);
assert.deepStrictEqual(ex.map(x=>x.id),Array.from({length:17},(_,i)=>'SG'+String(37+i).padStart(6,'0')));
const core=pipeline.coreSentences();
for(const p of d.patterns){
 assert.strictEqual(p.coreRefs.length+p.examples.length,3,p.gpId);
 assert(p.coreRefs.length===3||p.examples.length>0,p.gpId);
 // Core Examples are detected as the pattern by the existing rule.
 for(const id of p.coreRefs)assert(se.detectGrammarPatterns(core.get(id)).some(x=>x.id===p.gpId),id+' '+p.gpId);
 // AC-F22-005-01/05: aligned explanation; every Japanese form in the English is in the Chinese; no spaced として.
 assert(p.summaryZhTW&&p.summaryEn&&p.titleZhTW&&p.titleEn&&p.titleJa);
 for(const t of pl.japaneseTerms(p.summaryEn))assert(p.summaryZhTW.includes(t),p.helpId+' '+t);
 assert(!/として |と して/.test(p.summaryZhTW+p.summaryEn));
 // AC-F22-005-03: new examples are detected as their pattern, kana lines match, every word is in Master.
 for(const x of p.examples){
  assert(checks.kanaRunCheck(x.japanese,x.kana),x.id+' kana');
  assert(se.detectGrammarPatterns(x.japanese).some(q=>q.id===p.gpId),x.id+' detection');
  assert(x.words.length&&x.words.every(([,id])=>/^V\d{6}$/.test(id)));assert.deepStrictEqual(x.outside,[]);
  assert(x.en&&x.zhTW);
 }
}
// Items and the sheet: 24 explanations + 17 examples on one sheet (OD-9).
const items=review.items();
// Sheet 1: 41 explanation/example rows; sheet 2: five F22-006 generation decisions (V220-GRAMMAR-SHEET-002).
assert.strictEqual(items.length,46);
assert.deepStrictEqual(items.filter(i=>i.kind==='GENERATION').map(i=>i.id),['GP000015-volitionalLimits','GP000016-answerForms','GP000017-keigoSkip','GP000022-adjectives','GP000030-stativeSkip']);
assert(items.every(i=>review.SHEET_OF(i.gpId,i)===(i.kind==='GENERATION'?2:1)));
assert.deepStrictEqual(items.filter(i=>i.kind==='EXPLANATION').length,24);
for(const i of items.filter(i=>i.kind==='EXAMPLE'))assert(/kana line OK; detected as GP\d{6}/.test(i.checks),i.id);
for(const i of items.filter(i=>i.kind==='EXPLANATION'))assert.strictEqual(/earlier short Help topic kept unchanged/.test(i.links),earlier.includes(i.gpId),i.id);
const done=new Set(review.history().map(e=>e.sheetId)),live=new Map(items.map(i=>[i.id,i]));
for(const [id,n] of [['V220-GRAMMAR-SHEET-001',41],['V220-GRAMMAR-SHEET-002',5]]){if(done.has(id))continue;
 const t=ratification.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets',id+'.csv'),'utf8'));
 assert.deepStrictEqual(t[0],[...review.COLUMNS]);assert.strictEqual(t.length-1,n);
 for(const c of t.slice(1))assert.strictEqual(c[review.COLUMNS.indexOf('snapshot')],'sha256:'+review.snapshot(live.get(c[2])),c[2]);}
// AC-F22-005-07: only ACCEPT is learner-facing; the browser file carries accepted content only.
// Owner notes (V220-GRAMMAR-SHEET-001, 2026-12-09): every item has a disposition; revised content passes the draft checks.
const revs=require('../web/data/v220-grammar-revisions.js'),M2=new Map(require('../web/data/master-vocabulary.js').entries.map(e=>[e.id,e]));
assert.deepStrictEqual(revs.REVISIONS.map(r=>r[0]).sort(),items.map(i=>i.id).sort());
// V220-GRAMMAR-SHEET-002 (2026-12-09): all five generation decisions ACCEPT with corrections; revised texts await confirmation.
for(const i of items.filter(i=>i.kind==='GENERATION')){const r=revs.REVISIONS.find(x=>x[0]===i.id);assert.strictEqual(r[1],'TEXT_REVISED');assert(r[3].text&&i.id in revs.CONFIRM,i.id);}
const accNow=new Map(review.accepted(undefined,new Set()).map(i=>[i.id,i]));
for(const r of revs.REVISIONS){
 assert(['TEXT_REVISED','NO_CHANGE'].includes(r[1]));if(r[1]==='NO_CHANGE'){assert.deepStrictEqual(r[3],{});continue;}
 const a=accNow.get(r[0]),c=a.content;
 if(a.kind==='EXPLANATION'){for(const t of pl.japaneseTerms(c.summaryEn))assert(c.summaryZhTW.includes(t),r[0]+' '+t);assert(!/として |と して/.test(c.summaryZhTW+c.summaryEn),r[0]);}
 if(a.kind==='EXAMPLE'){assert(checks.kanaRunCheck(c.japanese,c.kana),r[0]+' kana');assert(se.detectGrammarPatterns(c.japanese).some(q=>q.id===a.gpId),r[0]+' detection');
  const x=ex.find(e=>e.id===r[0]);if(r[3].words)assert(r[3].japanese,r[0]+' words without new Japanese');
  for(const [w,id] of r[3].words||x.words){assert.strictEqual(M2.get(id).japanese,w,r[0]+' '+w);assert(c.japanese.includes(w.replace(/[ぁ-ゖ]+$/,'')),r[0]+' '+w);}}
}
// The HT000107 note renames GP000034 in the registry; the explanation title matches.
assert.strictEqual(gp.getById('GP000034').patternJa,'もう少しで／あと少しで～ところ');
assert.strictEqual(accNow.get('HT000107').content.titleJa,gp.getById('GP000034').patternJa);
// Wording Claude completed from a note waits for V220-GRAMMAR-CONFIRM-SHEET.
const confirm=require('../web/data/v220-grammar-confirm.js');
assert.deepStrictEqual(confirm.items().map(i=>i.itemId),Object.keys(revs.CONFIRM));
for(const i of confirm.items()){const r=revs.REVISIONS.find(x=>x[0]===i.itemId);assert.strictEqual(r[1],'TEXT_REVISED');assert.strictEqual(i.en,r[3].summaryEn||r[3].text);assert(i.ownerNote);}
const held=confirm.held();for(const id of held)assert(!review.accepted().some(i=>i.id===id),id+' held');
assert.strictEqual(review.accepted().length,46-held.size);
const cEmpty={schema:confirm.SCHEMA,decisions:[]},cTab=ratification.parseCsv(ratification.toCsv(confirm.prepareSheet({number:99,source:cEmpty}),confirm.COLUMNS));
const cFill=f=>{const t=cTab.map(r=>[...r]);f(t);return ratification.toCsv({rows:t.slice(1).map(r=>Object.fromEntries(confirm.COLUMNS.map((c,i)=>[c,r[i]])))},confirm.COLUMNS);},cc=c=>confirm.COLUMNS.indexOf(c);
const cAll=confirm.importSheet(cFill(t=>{for(const r of t.slice(1))r[cc('owner_decision')]='ACCEPT';t[1][cc('owner_decision')]='REVISE';t[1][cc('owner_note_reply')]='Owner: change X.';}),{reviewDate:'2026-12-09',source:cEmpty});
assert.deepStrictEqual([...confirm.held({schema:confirm.SCHEMA,decisions:cAll.entries})],[cTab[1][2]]);
assert.throws(()=>confirm.importSheet(cFill(t=>{t[1][cc('owner_decision')]='OK';}),{reviewDate:'2026-12-09',source:cEmpty}),/ambiguous/);
for(const id of [...held].filter(id=>!new Set(confirm.history().map(e=>e.itemId)).has(id))){
 const t=ratification.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V220-GRAMMAR-CONFIRM-SHEET-002.csv'),'utf8'));
 assert(t.slice(1).some(r=>r[2]===id),id+' on the open confirmation sheet');}
// Owner text from confirmation-sheet replies is applied over the confirmed wording only after confirmation, and passes
// the same checks; the confirmation snapshot stays bound to the confirmed wording.
for(const [id,f] of Object.entries(revs.AFTER_CONFIRM||{})){
 assert(id in revs.CONFIRM,id);const conf=confirm.items().find(i=>i.itemId===id);
 const live=review.accepted().find(i=>i.id===id);if(!live){assert(held.has(id));continue;}
 if('text' in f){assert.strictEqual(live.content.text,f.text);assert.notStrictEqual(f.text,conf.en,id);continue;} // GENERATION rows: English text
 assert.strictEqual(live.content.summaryEn,f.summaryEn);assert(f.summaryEn.length>conf.en.length&&f.summaryZhTW.length>conf.zhTW.length,id);
 for(const t of pl.japaneseTerms(f.summaryEn))assert(f.summaryZhTW.includes(t),id+' '+t);
}
// Help: accepted v2.20 topics follow the v2.10 topics; earlier topics are unchanged.
const st=review.status(),browser=require('../web/data/v220-grammar-browser.js');
const allTopics=require('../web/help-topics.js').topics;
assert.strictEqual(allTopics.length,71+require('../web/data/v210-grammar-browser.js').topics.length+browser.topics.length+require('../web/data/v230-grammar-browser.js').topics.length);
assert.deepStrictEqual(browser.topics.map(t=>t.id),d.patterns.map(p=>p.helpId).filter(id=>review.accepted().some(i=>i.id===id)));
assert.deepStrictEqual(browser,JSON.parse(JSON.stringify(review.browserData())));
const empty={schema:review.SCHEMA,decisions:[]};
const tab=ratification.parseCsv(ratification.toCsv(review.prepareSheet({number:99,part:1,source:empty}),review.COLUMNS)),col=c=>review.COLUMNS.indexOf(c);
const fill=f=>{const t=tab.map(r=>[...r]);f(t);return ratification.toCsv({rows:t.slice(1).map(r=>Object.fromEntries(review.COLUMNS.map((c,i)=>[c,r[i]])))},review.COLUMNS);};
const row=id=>tab.findIndex(r=>r[2]===id);
const all=review.importSheet(fill(t=>{for(const r of t.slice(1))r[col('owner_decision')]='ACCEPT';
 t[row('SG000037')][col('owner_decision')]='REJECT';t[row('SG000037')][col('owner_note')]='Owner: no.';
 t[row('HT000085')][col('owner_note')]='Owner: accept, but change X.';}),{reviewDate:'2026-12-09',source:empty});
const acc={schema:review.SCHEMA,decisions:all.entries},bd=review.browserData(acc);
// The REJECT drops out. Every note now has a disposition (sheet 001 returned 2026-12-09), so the ACCEPT with a note
// stays; explanations held for confirmation drop out of the browser data until confirmed.
assert.strictEqual(review.accepted(acc,new Set()).length,41-1);
assert.strictEqual(review.status(acc).notesAwaitingDisposition,0);
assert.strictEqual(bd.topics.length,24-[...require('../web/data/v220-grammar-confirm.js').held()].filter(id=>/^HT/.test(id)).length);
assert(bd.topics.every(t=>['N5','N4'].includes(t.jlpt)&&t.jlpt===gp.getById(t.gpRefs[0]).jlpt&&!('curriculumLevel' in t)&&t.aiDrafted));
assert.strictEqual(bd.topics.find(t=>t.id==='HT000086').examples.length,0);
assert.deepStrictEqual(bd.topics.find(t=>t.id==='HT000086').sentenceRefs,['S000082','S002811']);
assert.throws(()=>review.importSheet(fill(t=>{t[1][col('owner_decision')]='OK';}),{reviewDate:'2026-12-09',source:empty}),/ambiguous/);
assert.throws(()=>review.importSheet(fill(t=>{t[1][col('owner_decision')]='REVISE';}),{reviewDate:'2026-12-09',source:empty}),/owner_note/);
assert.throws(()=>review.importSheet(fill(t=>{t[1][col('sheet_id')]='V210-GRAMMAR-SHEET-001';for(const r of t.slice(1))r[0]='V210-GRAMMAR-SHEET-001';}),{reviewDate:'2026-12-09',source:empty}),/Not a V220 grammar sheet/);
console.log('v2.20 grammar review: 24 explanations, 17 SG examples; '+st.decided+' decided, '+st.learnerFacing+' learner-facing');
