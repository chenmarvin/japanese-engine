'use strict';
// v2.30 F23-002: explanations, examples, Help topics and owner review for the 20 N3 patterns GP000049–GP000068.
const assert=require('assert'),fs=require('fs'),path=require('path');
const drafts=require('../web/data/v230-grammar-drafts.js'),review=require('../web/data/v230-grammar-review.js');
const se=require('../web/sentence-engine.js'),checks=require('../web/data/v190-draft-checks.js'),pl=require('../web/data/usage-note-pipeline.js');
const ratification=require('../web/data/v170-owner-ratification.js'),gp=require('../web/grammar-patterns.js'),pipeline=require('../web/data/grammar-review-pipeline.js');
const d=drafts.prepare();
// AC-F23-002-01/04: one explanation per pattern, Help IDs HT000108–HT000127, keys unique among Help topics.
assert.deepStrictEqual(d.patterns.map(p=>p.gpId),Array.from({length:20},(_,i)=>'GP'+String(49+i).padStart(6,'0')));
assert.deepStrictEqual(d.patterns.map(p=>p.helpId),Array.from({length:20},(_,i)=>'HT'+String(108+i).padStart(6,'0')));
const help=require('../web/help-topics.js').topics,earlierKeys=new Set(help.filter(t=>t.id<'HT000108').map(t=>t.key));
for(const p of d.patterns)assert(!earlierKeys.has(p.key),p.key);
assert.strictEqual(new Set(d.patterns.map(p=>p.key)).size,20);
// AC-F23-002-02/03 (OD-4): three examples per pattern; Core Examples (S000001–S004500) first, detected by the v2.30 rule;
// new examples SG000054 onward, detected as their pattern, kana lines matching, words linked to Master.
const ex=d.patterns.flatMap(p=>p.examples);
assert.deepStrictEqual(ex.map(x=>x.id),Array.from({length:38},(_,i)=>'SG'+String(54+i).padStart(6,'0')));
const core=pipeline.coreSentences('S004500'),opt={includeV230:true};
for(const p of d.patterns){
 assert.strictEqual(p.coreRefs.length+p.examples.length,3,p.gpId);
 for(const id of p.coreRefs)assert(se.detectGrammarPatterns(core.get(id),opt).some(x=>x.id===p.gpId),id+' '+p.gpId);
 assert(p.summaryZhTW&&p.summaryEn&&p.titleZhTW&&p.titleEn&&p.titleJa);
 // Aligned: every Japanese form in the English is in the Chinese.
 for(const t of pl.japaneseTerms(p.summaryEn))assert(p.summaryZhTW.includes(t),p.helpId+' '+t);
 for(const x of p.examples){
  assert(checks.kanaRunCheck(x.japanese,x.kana),x.id+' kana');
  assert(se.detectGrammarPatterns(x.japanese,opt).some(q=>q.id===p.gpId),x.id+' detection');
  assert(x.words.length&&x.words.every(([,id])=>/^V\d{6}$/.test(id)));assert.deepStrictEqual(x.outside,[]);
  assert(x.en&&x.zhTW&&!/[ぁ-ゖァ-ヺ]/.test(x.zhTW+x.en.replace(/\(casual\)/,'')));
 }
}
// S000936 (例えば京都のような, exemplification) is detected by the ようだ rule but not used as a ようだ example.
assert(se.detectGrammarPatterns(core.get('S000936'),opt).some(x=>x.id==='GP000050')&&!d.patterns.some(p=>p.coreRefs.includes('S000936')));
// The owner's distinctions are taught (AC-F23-002-01).
const zh=id=>d.patterns.find(p=>p.gpId===id).summaryZhTW,en=id=>d.patterns.find(p=>p.gpId===id).summaryEn;
assert(/らしい/.test(en('GP000050'))&&/hearsay そうだ/.test(en('GP000050')));
assert(/降りそうだ/.test(en('GP000051'))&&/降るそうだ/.test(en('GP000051'))&&/元気だそうだ/.test(en('GP000051')));
assert(/せずに/.test(en('GP000052'))&&/来ずに/.test(en('GP000052')));
assert(/おかげで/.test(en('GP000066'))&&/せいで/.test(en('GP000055')));
assert(/～たところだ/.test(en('GP000061'))&&/～たばかり/.test(en('GP000064')));
assert(/に対して/.test(en('GP000054'))&&/にとって/.test(en('GP000060')));
assert(/not an obligation/.test(en('GP000056'))&&/理應/.test(zh('GP000056')));
assert(/男らしい/.test(en('GP000057'))&&/静かなら静かなほど/.test(en('GP000062')));
// Items and sheets: sheet 1 = GP000049–060 (27 rows), sheet 2 = GP000061–068 (31 rows).
const items=review.items();
// Sheet 3: the seven F23-003 generation decisions.
assert.strictEqual(items.length,65);
assert.deepStrictEqual(items.filter(i=>i.kind==='GENERATION').map(i=>i.id),['GP000049-deliberateLimits','GP000049-scope','GP000052-zuNiForms','GP000061-taBakariStative','GP000063-teHoshiiScope','GP000064-answerForms','GP000064-progressiveInstant']);
assert(items.every(i=>review.SHEET_OF(i.gpId,i)===(i.kind==='GENERATION'?3:+i.gpId.slice(2)<=60?1:2)));
assert.strictEqual(items.filter(i=>i.kind==='EXPLANATION').length,20);
for(const i of items.filter(i=>i.kind==='EXAMPLE'))assert(/kana line OK; detected as GP\d{6}/.test(i.checks),i.id);
const done=new Set(review.history().map(e=>e.sheetId)),live=new Map(items.map(i=>[i.id,i]));
for(const [id,n] of [['V230-GRAMMAR-SHEET-001',27],['V230-GRAMMAR-SHEET-002',31],['V230-GRAMMAR-SHEET-003',7]]){if(done.has(id))continue;
 const t=ratification.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets',id+'.csv'),'utf8'));
 assert.deepStrictEqual(t[0],[...review.COLUMNS]);assert.strictEqual(t.length-1,n);
 for(const c of t.slice(1)){assert.strictEqual(c[review.COLUMNS.indexOf('snapshot')],'sha256:'+review.snapshot(live.get(c[2])),c[2]);
  assert.strictEqual(review.SHEET_OF(c[4],live.get(c[2])),+id.slice(-3));}}
// Help: nothing is learner-facing before owner acceptance; the browser file carries accepted content only.
const st=review.status(),browser=require('../web/data/v230-grammar-browser.js');
assert.strictEqual(help.length,71+require('../web/data/v210-grammar-browser.js').topics.length+require('../web/data/v220-grammar-browser.js').topics.length+browser.topics.length);
assert.deepStrictEqual(browser,JSON.parse(JSON.stringify(review.browserData())));
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(html.indexOf('data/v230-grammar-browser.js')>-1&&html.indexOf('data/v230-grammar-browser.js')<html.indexOf('help-topics.js'));
// Synthetic import: ACCEPT all, REJECT one, a note without disposition waits.
const empty={schema:review.SCHEMA,decisions:[]};
const tab=ratification.parseCsv(ratification.toCsv(review.prepareSheet({number:99,part:1,source:empty}),review.COLUMNS)),col=c=>review.COLUMNS.indexOf(c);
const fill=f=>{const t=tab.map(r=>[...r]);f(t);return ratification.toCsv({rows:t.slice(1).map(r=>Object.fromEntries(review.COLUMNS.map((c,i)=>[c,r[i]])))},review.COLUMNS);};
const row=id=>tab.findIndex(r=>r[2]===id);
const all=review.importSheet(fill(t=>{for(const r of t.slice(1))r[col('owner_decision')]='ACCEPT';
 t[row('SG000054')][col('owner_decision')]='REJECT';t[row('SG000054')][col('owner_note')]='Owner: no.';
 t[row('HT000109')][col('owner_note')]='Owner: accept, but change X.';}),{reviewDate:'2026-12-11',source:empty});
const acc={schema:review.SCHEMA,decisions:all.entries},bd=review.browserData(acc);
// Every item now has a disposition from the real sheets (2026-12-11), so the synthetic HT000109 note counts as disposed
// (NO_CHANGE); the eleven explanations whose wording Claude completed stay held until V230-GRAMMAR-CONFIRM-SHEET-001.
assert.strictEqual(review.accepted(acc,new Set()).length,27-1);
assert.strictEqual(review.status(acc).notesAwaitingDisposition,0);
// V230-GRAMMAR-CONFIRM-SHEET-001 (2026-12-11) confirmed eight; HT000110, 111 and 119 were reworded from its replies and
// confirmed on V230-GRAMMAR-CONFIRM-SHEET-002 (2026-12-11), so none is held.
assert(['HT000110','HT000111','HT000119'].every(id=>bd.topics.some(t=>t.id===id)));
assert.strictEqual(bd.topics.length,12);

assert(bd.topics.every(t=>t.jlpt==='N3'&&t.curriculumLevel==='N3-provisional'&&t.aiDrafted&&t.gpRefs.length===1));
// Held topics are checked through the drafts: HT000108 links two Core sentences (its SG000054 was rejected above); HT000110 links three.
const dp=id=>require('../web/data/v230-grammar-drafts.js').prepare().patterns.find(p=>p.helpId===id);
assert.deepStrictEqual(dp('HT000108').coreRefs,['S002636','S003014']);assert(!bd.examples.some(x=>x.id==='SG000054'));
assert.deepStrictEqual(dp('HT000110').coreRefs,['S000810','S001295','S002117']);
const t112=bd.topics.find(t=>t.id==='HT000112');assert(t112&&t112.sentenceRefs.length>0);
assert.throws(()=>review.importSheet(fill(t=>{t[1][col('owner_decision')]='OK';}),{reviewDate:'2026-12-11',source:empty}),/ambiguous/);
assert.throws(()=>review.importSheet(fill(t=>{for(const r of t.slice(1))r[0]='V220-GRAMMAR-SHEET-001';}),{reviewDate:'2026-12-11',source:empty}),/Not a V230 grammar sheet/);
// Real sheets 001–003 (2026-12-11): all 65 ACCEPT with notes; 11 explanations await confirmation of Claude's wording.
assert.deepStrictEqual({decided:st.decided,stale:st.stale,waiting:st.notesAwaitingDisposition,learnerFacing:st.learnerFacing},{decided:65,stale:0,waiting:0,learnerFacing:65});
assert.deepStrictEqual(st.awaitingConfirmation,[]);
// Sheet 002 wording is live: だ only in the affirmative non-past; する the only ずに exception; のに対して clause forms.
const tb=id=>browser.topics.find(t=>t.id===id);
assert(/雨だったそうです/.test(tb('HT000110').summaryZhTW)&&/reported clause before it can be negative or past/.test(tb('HT000110').summaryEn));
assert(/来ない→来ずに（こずに）/.test(tb('HT000111').summaryZhTW)&&/the one exception is する/.test(tb('HT000111').summaryEn));
assert(/であるのに対して/.test(tb('HT000119').summaryZhTW)&&/静かではないのに対して/.test(tb('HT000119').summaryEn));
// HT000122: the owner's replacement phrases from the confirmation reply, applied verbatim over the confirmed wording.
const t122=browser.topics.find(t=>t.id==='HT000122');assert(/主語常用「が」/.test(t122.summaryZhTW)&&/its subject is often marked with が/.test(t122.summaryEn));
const live2=review.accepted();assert.strictEqual(live2.find(i=>i.id==='SG000085').content.en,'It was my fault that everyone was inconvenienced.');
assert.strictEqual(live2.find(i=>i.id==='SG000090').content.en,'The power went out right in the middle of cooking.');
assert.strictEqual(browser.topics.length,20);
console.log('v2.30 grammar review: 20 explanations (HT000108–127), 38 SG examples (SG000054–091); '+st.decided+' decided, '+st.learnerFacing+' learner-facing');
