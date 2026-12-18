'use strict';
// v3.00 F30-001/005/006: the context items for GP000050, 056, 057 and 065 (V300-CONTEXT-SHEET-001 to 004), the HT000115
// contrast (V300-HELP-SHEET-001) and usage notes UN000721–UN000755 from the v2.90 owner notes (V300-USAGE-SHEET-001).
// Nothing reaches the Grammar Engine, Help or the learner here.
const assert=require('assert'),fs=require('fs'),path=require('path');
const cx=require('../web/data/v300-context-items.js'),help=require('../web/data/v300-help.js');
const usage=require('../web/data/v300-usage-notes.js'),drafts=require('../web/data/v300-usage-note-drafts.js'),pl=require('../web/data/usage-note-pipeline.js');
const R=require('../web/data/v170-owner-ratification.js'),M=require('../web/data/master-vocabulary.js'),C=require('./helpers/current-corpus.js');
const ce=require('../web/conjugation-engine.js'),ae=require('../web/adjective-engine.js'),gp=require('../web/grammar-patterns.js');
const byId=new Map(M.entries.map(e=>[e.id,e]));
// F30-001: 25 items per pattern (AC-F30-001-03), each a released Master word in a form its engine produces.
const items=cx.rows();assert.strictEqual(items.length,100);
const P=['GP000050','GP000056','GP000057','GP000065'];
for(const p of P){assert.strictEqual(items.filter(r=>r.patternId===p).length,25,p);assert.strictEqual(gp.getById(p).generation,'generative',p+' is generated from the accepted items (F30-002, tests/v300-generators.test.js)');}
assert.strictEqual(new Set(items.map(r=>r.id)).size,100);
for(const r of items){
 const v=byId.get(r.masterId);assert(v&&v.id<='V006412',r.id);assert(cx.FORMS.includes(r.form),r.id);
 assert(r.ctxJa&&r.ctxEn&&r.ctxZh&&r.en&&r.zh&&r.reason,r.id);assert(/[。？]$/.test(r.ctxJa),r.id+' context is a full sentence');
 assert(r.japanese.startsWith(r.preJa)&&r.reading.startsWith(r.preKana),r.id);
 assert(r.japanese.endsWith(cx.ENDING[r.patternId][0]),r.id);
 // The clause comes from the engine that owns the form (requirements §7): rebuild it independently.
 const mid=r.japanese.slice(r.preJa.length,-cx.ENDING[r.patternId][0].length);
 if(['V1','V2','V3'].includes(v.pos)){const id={NONPAST:'CF001',PAST:'CF005',NEGATIVE:'CF003',PAST_NEGATIVE:'CF007',TE_IRU:'CF009'}[r.form];
  const f=ce.generate(v).find(x=>x.id===id);assert(f&&f.applicability!=='not-applicable',r.id);assert.strictEqual(mid,f.surface+(r.form==='TE_IRU'?'いる':''),r.id);}
 else if(v.pos==='A-i'||v.pos==='A-na'){const forms=ae.generate(v).map(x=>x.surface);assert(forms.includes(mid)||(v.pos==='A-na'&&r.patternId==='GP000057'&&mid===v.japanese),r.id+' '+mid);}
 else {assert.strictEqual(v.pos,'N',r.id);assert(mid.startsWith(v.japanese),r.id);}
 // Durations in digits (owner, V220 sheets); no hearsay そうだ inside a らしい context.
 assert(!/[一二三四五六七八九十]+分/.test(r.ctxJa+r.japanese),r.id+' write durations in digits');
 if(r.patternId==='GP000057')assert(!/そうです/.test(r.ctxJa),r.id);
}
// ようだ items also accept みたいです; nouns and na-adjectives attach to みたい directly.
assert.strictEqual(items.find(r=>r.id==='C050-01').alt.japanese,'田中さんは留守みたいです');
assert.strictEqual(items.find(r=>r.id==='C050-07').alt.japanese,'鈴木さんは野菜が嫌いみたいです');
assert(items.filter(r=>r.patternId!=='GP000050').every(r=>!r.alt));
// Attachment: noun + の (ようだ, はずだ), bare (らしい), という (わけではない, as HT000124 says); na-adjective stem before らしい.
assert.deepStrictEqual(['C050-16','C056-04','C057-22','C065-20','C057-07','C065-01'].map(id=>items.find(r=>r.id===id).japanese),
 ['今日、図書館は休みのようです','銀行は休みのはずです','あの店は今日休みらしいです','病気というわけではありません','あの店のケーキは有名らしいです','嫌いなわけではありません']);
// Every form and part of speech is exercised.
for(const f of cx.FORMS)assert(items.some(r=>r.form===f),f);
for(const pos of ['V1','V2','V3','A-i','A-na','N'])assert(items.some(r=>r.pos===pos),pos);
// The engine refuses forms a word does not have.
assert.throws(()=>cx.clause(byId.get('V000058'),'GP000050','TE_IRU'),/ている needs a verb/);
// F30-006: three topics already state their contrast; only HT000115 gets one (わけだ), appended.
assert.deepStrictEqual(help.rows().map(r=>r.topicId+':'+r.field),['HT000115:summaryEn','HT000115:summaryZhTW']);
for(const r of help.rows()){assert(r.to.startsWith(r.from),r.field);assert(/わけだ/.test(r.to));}
const H=require('../web/help-topics.js').topics,topic=id=>H.find(t=>t.id===id);
assert(/天使のようです/.test(topic('HT000109').summaryEn)&&/男らしい/.test(topic('HT000116').summaryEn)&&/行かないわけではない/.test(topic('HT000124').summaryEn));
assert(/わけだ/.test(topic('HT000115').summaryEn),'live once accepted (F30-006, with the GP000056 generator)');
// F30-005: the pool is the F28-006 screen over the v2.90 sheets plus the GUIDANCE review notes; every note is accounted for.
const p=usage.prepare();
assert.deepStrictEqual([p.guidanceNotes,p.covered,p.notDrafted,p.undrafted,p.records.length],[131,46,85,0,35]);
assert.deepStrictEqual([p.records[0].usageId,p.records.at(-1).usageId],['UN000721','UN000755']);
for(const r of p.notDraftedReasons)assert(r.reason.length>40,r.ref);
for(const [k,v] of Object.entries(drafts.NOT_DRAFTED))assert(drafts.REASONS[v.split(':')[0]],k);
for(const r of p.records){assert(r.sourceNoteKeys.every(k=>/^V290-/.test(k)),r.usageId);for(const t of pl.japaneseTerms(r.en))assert(r.zhTW.includes(t),r.usageId+' '+t);}
assert(p.unresolvedPartners.length===12&&p.unresolvedPartners.every(x=>/\(0\)$/.test(x)),'partners outside Master only');
const rec=w=>p.records.find(r=>r.headword===w);
assert(/ご覧ください/.test(rec('ご覧になる').en)&&rec('ご覧になる').sourceNoteKeys.includes('V290-VERB-LIMITS-SHEET-001#22'),'ご覧ください guidance drafted');
assert(/消費期限/.test(rec('賞味期限').en)&&/柿/.test(rec('かき').en)&&/リコーダー/.test(rec('レコーダー').en)&&/噛む/.test(rec('かむ').en));
assert.deepStrictEqual(rec('ううん').linkedMasterIds,['V000661']);
// The 21 recorded GUIDANCE notes are all in the pool.
const G=require('../web/data/v290-owner-note-revisions.js').GUIDANCE_PATTERN,rev=JSON.parse(fs.readFileSync(path.join(__dirname,'..','web','data','v290-owner-review-decisions.json'),'utf8')).decisions;
const guide=rev.filter(e=>e.ownerNote&&G.test(e.ownerNote)).map(e=>e.sheetId+'#'+e.sheetRow);assert.strictEqual(guide.length,21);
const inPool=new Set([...p.records.flatMap(r=>r.sourceNoteKeys),...p.notDraftedReasons.map(r=>r.ref)]);for(const k of guide)assert(inPool.has(k),k);
// Issued sheets carry the live snapshots; nothing is decided yet.
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets'),read=f=>R.parseCsv(fs.readFileSync(path.join(dir,f),'utf8')).filter(c=>c.length>1);
const sheets={'V300-CONTEXT-SHEET-001.csv':[cx,25,'C050-01'],'V300-CONTEXT-SHEET-002.csv':[cx,25,'C056-01'],'V300-CONTEXT-SHEET-003.csv':[cx,25,'C057-01'],
 'V300-CONTEXT-SHEET-004.csv':[cx,25,'C065-01'],'V300-HELP-SHEET-001.csv':[help,2,'HT000115']};
for(const [file,[t,n,first]] of Object.entries(sheets)){const c=read(file);assert.strictEqual(c[0].join(','),t.COLUMNS.join(','),file);assert.strictEqual(c.length-1,n,file);assert.strictEqual(c[1][2],first,file);
 const live=new Set(t.rows().map(r=>'sha256:'+t.snapshot(r)));for(const row of c.slice(1))assert(live.has(row[t.COLUMNS.indexOf('snapshot')]),file+' row '+row[1]);}
for(const t of [cx,help])if(!t.history().length){assert.strictEqual(t.status().decided,0);assert.strictEqual(t.effective(),null);}
const store=JSON.parse(fs.readFileSync(usage.STORE,'utf8'));
if(!store.decisions.length){
 assert.strictEqual(usage.accepted().length,0);const t=read('V300-USAGE-SHEET-001.csv');
 assert.deepStrictEqual(t[0],[...usage.COLUMNS]);assert.deepStrictEqual(t.slice(1).map(c=>c[2]),p.records.map(r=>r.usageId));
 for(const c of t.slice(1))assert.strictEqual(c[usage.COLUMNS.indexOf('snapshot')],'sha256:'+usage.snapshot(p.records.find(r=>r.usageId===c[2])));
}
// Import rules through the real importer, on a simulated sheet (stores untouched): null until every row is decided.
const s=cx.prepareSheet({number:99,source:cx.empty(),size:25,part:0});
assert.throws(()=>cx.importSheet(cx.toCsv({...s,rows:s.rows.map(r=>({...r,owner_decision:'REVISE'}))}),{reviewDate:'2026-12-18',source:cx.empty()}),/REVISE needs owner_note/);
const ok=cx.importSheet(cx.toCsv({...s,rows:s.rows.map(r=>({...r,owner_decision:'ACCEPT'}))}),{reviewDate:'2026-12-18',source:cx.empty()});
assert.strictEqual(ok.entries.length,25);assert.strictEqual(cx.effective({schema:cx.SCHEMA,decisions:ok.entries}),null,'null until every row is decided');
// Master is untouched (promotion is F30-004). The Grammar Engine, page and Help read only the generated bundles, never the
// sheet modules or decision stores (wiring: tests/v300-generators.test.js).
assert.strictEqual(M.entries.length,C.count);
for(const f of ['grammar-engine.js','index.html','help-topics.js']){const src=fs.readFileSync(path.join(__dirname,'..','web',f),'utf8');
 assert(!/v300-(context-items|help|usage-notes|owner-[a-z-]+)\.js(on)?['"?]/.test(src),f);assert(/v300-[a-z-]+-browser\.js/.test(src),f);}
// Owner decisions 2026-12-18: all six sheets returned, every row ACCEPT with a note (137 rows).
for(const t of [cx,help]){const h=t.history();assert(h.length&&h.every(e=>e.decision==='ACCEPT'&&e.ownerNote&&e.reviewDate==='2026-12-18'));}
assert.strictEqual(cx.history().length,100);assert.strictEqual(help.history().length,2);
const eff=cx.effective();assert.strictEqual(eff.length,100,'every context item decided and kept');
assert.strictEqual(Object.keys(cx.CHANGED).length,25);
const E=id=>eff.find(r=>r.id===id);
// Corrections that change the words before the clause are rebuilt from the same word and form.
assert.deepStrictEqual([E('C056-11').japanese,E('C056-11').reading,E('C056-11').masterId,E('C056-11').form],['値段はもう下がったはずです','ねだんはもうさがったはずです','V000810','PAST']);
assert.deepStrictEqual([E('C065-17').japanese,E('C065-17').reading],['朝に強いわけではありません','あさにつよいわけではありません']);
assert.strictEqual(E('C050-19').en,'It seems he did poorly on the test.');assert(/「本日休業」/.test(E('C057-22').ctxJa));
for(const r of eff){assert(/[。？」]$/.test(r.ctxJa),r.id);if(r.patternId==='GP000057')assert(!/そうです/.test(r.ctxJa),r.id);
 const v=byId.get(r.masterId),b=cx.build(r,new Map([[v.id,v]]));assert.strictEqual(b.japanese,r.japanese,r.id);assert.strictEqual(b.reading,r.reading,r.id);}
assert(/N＋という＋わけではない/.test(cx.PROMPT_PATTERN.GP000065)&&!cx.PROMPT_PATTERN.GP000050);
// Help: the owner's wording, verbatim.
const rv=help.revisions();assert.strictEqual(rv.length,1);assert(/These are typical uses, not a strict before-versus-after-confirmation rule\.$/.test(rv[0].summaryEn));
assert(/並不是以是否已確認為絕對界線。$/.test(rv[0].summaryZhTW)&&!/根據已有的根據/.test(rv[0].summaryZhTW));
// Usage: 35 ACCEPT; 32 learner-facing; the three notes Claude completed wait on V300-USAGE-CONFIRM-SHEET-001.
assert.strictEqual(store.decisions.length,35);assert.strictEqual(usage.accepted().length,35);
const uc=require('../web/data/v300-usage-confirm.js'),held=uc.held();assert.deepStrictEqual([...held],[],'V300-USAGE-CONFIRM-SHEET-001: all 3 ACCEPT (2026-12-18)');
assert(uc.history().length===3&&uc.history().every(e=>e.decision==='ACCEPT'&&e.ownerNote&&e.reviewDate==='2026-12-18'));
const live=new Map(usage.accepted().map(n=>[n.usageId,n]));assert.strictEqual(live.size,35);
// UN000734: accepted with the owner's Chinese correction (verbatim); the English is the confirmed proposal. The ACCEPT keeps
// matching the proposal shown on the sheet (CONFIRMED_PROPOSAL).
{const cp=require('../web/data/v300-usage-note-revisions.js').CONFIRMED_PROPOSAL.UN000734,n=live.get('UN000734');
 assert(/在正式用語中，「宅急便」宜用於特指大和運輸的服務/.test(n.zhTW)&&!/才適合/.test(n.zhTW));assert.strictEqual(n.en,cp.en);assert(/才適合/.test(cp.zhTW));}
assert(/過去/.test(live.get('UN000725').zhTW)&&/your own/.test(live.get('UN000747').en));
assert(/sound length as well as intonation/.test(live.get('UN000741').en)&&/unopened/.test(live.get('UN000732').en)&&/起こす/.test(live.get('UN000744').en));
assert.strictEqual(live.get('UN000755').en,rec('雷').en,'UN000755: Chinese only');assert(/雷電現象/.test(live.get('UN000755').zhTW));
assert.strictEqual(read('V300-USAGE-CONFIRM-SHEET-001.csv').length-1,3);
console.log('PASS: v3.00 sheets: 100 context items (25 per clause pattern, engine-built clauses), 2 Help rows, 35 usage notes from 131 pool notes; owner decisions imported (137 ACCEPT, plus 3 on V300-USAGE-CONFIRM-SHEET-001); no note held');
