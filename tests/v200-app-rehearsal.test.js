'use strict';
// v2.00 F20-006 app checks on a rehearsed promotion (nothing is written to Master), F20-004 gates, F20-005 display.
const assert=require('assert'),crypto=require('crypto'),fs=require('fs'),path=require('path'),vm=require('vm');
const h=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
// AC-F20-007-02: the v1.90 promotion package is unchanged through the shared code.
assert.strictEqual(h(require('../web/data/v190-promotion.js').prepare()),'a46b0cc33e141151155d794e8ac4eb282fe1a01e1b78254ea1bb091c85e3df22');
// F20-004 gates: every word owner-accepted, confirmed, unblocked, not in Master; IDs V003001–V003750 in selection order.
const pkg=require('../web/data/v200-promotion.js').prepare();
assert.strictEqual(pkg.allReady,true,JSON.stringify(pkg.blockerCounts));
assert.strictEqual(pkg.firstId,'V003001');assert.strictEqual(pkg.lastId,'V003750');
assert.deepStrictEqual(pkg.levels,{N3:713,N5:10,N4:27});
assert.strictEqual(pkg.promotionPerformed,false);
const current=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V003000');
const rehearsed=[...current,...pkg.records.map(r=>r.entry)];
assert.strictEqual(rehearsed.length,3750);
assert.strictEqual(new Set(rehearsed.map(e=>e.id)).size,3750,'IDs are unique');
const key=(s,k)=>s+'|'+k,keys=new Set(current.flatMap(e=>[key(e.japanese,e.kana),...(e.alsoWritten||[]).map(a=>key(typeof a==='string'?a:a.spelling,e.kana))]));
for(const r of pkg.records)assert(!keys.has(key(r.entry.japanese,r.entry.kana)),r.entry.japanese+' duplicates Master');
for(const r of pkg.records){assert.strictEqual(r.link.vocabularyId,r.entry.id);assert.strictEqual(r.link.sentenceId,'S'+r.entry.id.slice(1));}
// AC-F20-006-01: the N3 (provisional) filter lists every N3-provisional word; gap words appear under N5/N4.
const filter=(list,j)=>list.filter(v=>j==='all'||v.jlpt===j||(j==='N3P'&&v.curriculumLevel==='N3-provisional'));
assert.strictEqual(filter(rehearsed,'N3P').length,filter(current,'N3P').length+713);
for(const e of pkg.records.map(r=>r.entry).filter(e=>e.curriculumLevel!=='N3-provisional'))assert(filter(rehearsed,e.jlpt).includes(e),e.japanese+' under '+e.jlpt);
assert.strictEqual(['N5','N4','N3'].reduce((n,j)=>n+filter(rehearsed,j).length,0),3750);
const app=fs.readFileSync(path.join(__dirname,'..','web','app.js'),'utf8'),i=app.indexOf('function levelChips'),j=app.indexOf('function lexicalPanel');
const chips=new Function('locale',app.slice(i,j)+';return levelChips;')('bi');
assert.strictEqual(chips(pkg.records.find(r=>r.entry.japanese==='牛').entry),'<span class="chip curriculum-level">N5（暫定）/ N5 (provisional)</span>');
assert.strictEqual(chips(pkg.records.find(r=>r.entry.japanese==='論理').entry),'<span class="chip curriculum-level">N3（暫定）/ N3 (provisional)</span>');
// AC-F20-006-03: conjugation practice — every new verb and adjective generates its forms.
const morph=require('../web/morphology-engine.js');
const conj=pkg.records.map(r=>r.entry).filter(e=>/^(V[123]|A-i|A-na)$/.test(e.pos));
for(const e of conj){const g=morph.generate(e);assert(g.forms&&g.forms.length>=12,e.japanese+' conjugates');assert(g.forms.every(f=>f.surface&&f.reading),e.japanese+' forms have surface and reading');}
assert.strictEqual(conj.length,74);
// AC-F20-006-04 / F20-005: all ratified usage notes reach the word page and Help search (v1.80 + v2.00 merged in order).
const usage=require('../web/data/v200-usage-notes.js');
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','v200-usage-notes-browser.js'),'utf8'),usage.renderBrowser(undefined,'scripts/v200-usage-notes.js'),'run node scripts/v200-usage-notes.js browser');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8'),at=s=>html.indexOf(s);
assert(at('data/v180-usage-notes-browser.js')>0&&at('data/v180-usage-notes-browser.js')<at('data/v200-usage-notes-browser.js')&&at('data/v200-usage-notes-browser.js')<at('src="app.js'));
const ctx={};ctx.globalThis=ctx;vm.createContext(ctx);
for(const f of ['v180-usage-notes-browser.js','v200-usage-notes-browser.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..','web','data',f),'utf8'),ctx);
const notes=ctx.JapaneseUsageNotes;
assert.strictEqual(notes.count,108+245);
for(const n of Object.values(notes.notes))assert(current.some(e=>e.id===n.masterId),n.usageId+' is on a Master word');
const search=require('../web/usage-note-search.js'),name=id=>(current.find(e=>e.id===id)||{}).japanese;
assert.deepStrictEqual(search.search(notes,'送る',name).map(n=>n.usageId),['UN000335'],'a v2.00 contrast note is found by its linked word');
assert(search.search(notes,'vending',name).some(n=>n.headword==='販売'));
assert(search.search(notes,'答える',name).some(n=>n.headword==='応える'),'v1.80 notes still found');
assert(notes.byMaster.V000676.includes('UN000335'),'the linked word page shows the note');
console.log('PASS: v2.00 app rehearsal — 750 ready (V003001–V003750), N3 filter +713, '+conj.length+' verbs/adjectives conjugate, '+notes.count+' usage notes on word pages and in Help search');
