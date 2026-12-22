'use strict';
// v3.00 F30-004 (AC-F30-004-04): verb-limit rows for the 20 verbs promoted in v3.00 (V300-VERB-LIMITS-SHEET-001), as
// v2.50–v2.90. Until every row is accepted, the limited patterns refuse the 20 verbs, the browser limits table is unchanged,
// and the rows' groups do not reach the base-pattern table. Synthetic decisions are built in memory only, never written to a
// store. Also the 色とりどり safeguard (owner note, V300-REVIEW-SHEET 2026-12-18): drills must not force 色とりどりな.
const assert=require('assert'),fs=require('fs'),path=require('path');
const vl=require('../web/data/v300-verb-limits.js'),ratification=require('../web/data/v170-owner-ratification.js');
const g=require('../web/grammar-engine.js'),M=require('../web/data/master-vocabulary.js').entries;
const root=path.join(__dirname,'..'),sheets=path.join(root,'docs','reviews','owner-sheets');
const rows=vl.rows();
// Exactly the verbs among V006413–V006557, keyed by Master ID, headword and reading as in Master.
const verbs=M.filter(e=>e.id>='V006413'&&e.id<='V006557'&&['V1','V2','V3'].includes(e.pos));
assert.strictEqual(verbs.length,20);
assert.deepStrictEqual(rows.map(r=>r.masterId+' '+r.verb+' '+r.kana),verbs.map(e=>e.id+' '+e.japanese+' '+e.kana));
const groups={};for(const r of rows)groups[r.group]=(groups[r.group]||0)+1;
assert.deepStrictEqual(groups,{NONVOL:6,VOLITIONAL:14});
for(const r of rows)assert(r.reason.length>60,r.verb);
const flags=r=>[r.tameNi,r.youNiSuru,r.youNiSuruNegative,r.passive,r.deliberate,r.tabiNi,r.saichuuNi,r.uchiNi].map(x=>x[0]).join('');
const by=Object.fromEntries(rows.map(r=>[r.verb,r.group+' '+flags(r)]));
assert.deepStrictEqual([by['積み重ねる'],by['逃す'],by['澄ます'],by['とかす']],['VOLITIONAL AAAAAAAA','NONVOL EEAEEAEE','VOLITIONAL EEEEEEEE','VOLITIONAL EEEEEEEE']);
// Every NONVOL row excludes the intention and trial patterns (the group defaults).
for(const r of rows.filter(r=>r.group!=='VOLITIONAL'))assert.deepStrictEqual([r.tameNi,r.youNiSuru,r.deliberate],['EXCLUDE','EXCLUDE','EXCLUDE'],r.verb);
// とかす (comb) is kept apart from its homophone 溶かす (V004750); the reasons say so.
assert(/溶かす \(V004750\)/.test(rows.find(r=>r.verb==='とかす').reason));assert.strictEqual(M.find(e=>e.id==='V004750').japanese,'溶かす');
const store=fs.existsSync(vl.STORE)?JSON.parse(fs.readFileSync(vl.STORE,'utf8')):{schema:vl.SCHEMA,decisions:[]};
const limits=require('../web/data/v230-verb-limits-browser.js');
if(!store.decisions.length){
 assert.deepStrictEqual(vl.status(),{listed:20,confirmed:0,pending:20,open:true});assert.strictEqual(vl.effective(),null);
 // The issued sheet lists the 20 rows with live snapshots.
 const t=ratification.parseCsv(fs.readFileSync(path.join(sheets,'V300-VERB-LIMITS-SHEET-001.csv'),'utf8')).filter(c=>c.length>1);
 assert.deepStrictEqual(t[0],[...vl.COLUMNS]);assert.strictEqual(t.length,21);
 for(const c of t.slice(1))assert.strictEqual(c[vl.COLUMNS.indexOf('snapshot')],'sha256:'+vl.snapshot(rows.find(r=>r.masterId===c[2])));
 // Not merged: no limits row, so every limited pattern refuses them; the base-pattern table does not list them.
 assert(!limits.v300Confirmed);
 for(const v of verbs){assert(!limits.limits[v.id]);assert(!g.BASE_CLASS_EXCLUDE[v.id]);
  for(const id of ['GP000037','GP000049',...g.V250_IDS])assert.throws(()=>g.apply(v,id,{limits:limits.limits}),/verb-limit review|listed/,v.japanese+' '+id);}
 const cls=require('../web/data/v270-base-patterns.js').classes();
 assert(verbs.every(v=>!cls.has(v.id)),'draft groups do not reach the base table');
}
// Live (2026-12-18): V300-VERB-LIMITS-SHEET-001 returned, 20 ACCEPT with notes; groups as drafted; merged with the dispositions.
if(store.decisions.length){
 assert.deepStrictEqual(vl.status(),{listed:20,confirmed:20,pending:0,open:false});assert.strictEqual(store.decisions.length,20);
 assert(store.decisions.every(d=>d.decision==='ACCEPT'&&d.ownerNote&&d.sheetId==='V300-VERB-LIMITS-SHEET-001'));
 const E=vl.effective(),id=x=>verbs.find(v=>v.japanese===x).id;
 assert(limits.v300Confirmed);for(const v of verbs)assert.deepStrictEqual({...limits.limits[v.id]},{...E[v.id]},v.japanese);
 assert(/v230-verb-limits-browser\.js\?v=(3000|3100)/.test(fs.readFileSync(path.join(root,'web','index.html'),'utf8')),'cache key bumped');
 // Conditional ALLOWs ("only with … context; otherwise retain EXCLUDE for automatic drills") are CONTEXT: never generated.
 const ctx=Object.fromEntries(verbs.map(v=>[v.japanese,Object.entries(E[v.id]).filter(([,x])=>x==='CONTEXT').map(([k])=>k)]).filter(([,l])=>l.length));
 assert.deepStrictEqual(ctx,{'抱き合う':['tabiNi','saichuuNi'],'走り回る':['youNiSuru','deliberate','causativeRequest','tabiNi'],'読み返す':['youNiSuruNegative'],
  '吹き飛ぶ':['youNiSuru','tabiNi'],'挟まる':['tabiNi'],'吐き出す':['youNiSuruNegative','tabiNi','saichuuNi','uchiNi'],'詰め込む':['youNiSuru','tabiNi','uchiNi'],
  '上回る':['tameNi','youNiSuru','tabiNi'],'助け合う':['tameNi','youNiSuru','uchiNi'],'送り返す':['youNiSuruNegative','tabiNi','saichuuNi','uchiNi'],'ゆする':['youNiSuru','tabiNi','saichuuNi']});
 // No flag of 抱き合う, 助け合う, 澄ます or とかす is generated; reason corrections are in the owner's words.
 for(const x of ['抱き合う','助け合う','澄ます','とかす'])assert(!Object.values(E[id(x)]).includes('ALLOW'),x);
 const reason=x=>rows.find(r=>r.verb===x).reason;
 assert(/二人は抱き合うたびに安心した/.test(reason('抱き合う'))&&!/会うたびに/.test(reason('抱き合う')));
 assert(/後でメールを読み返すために、下書きを保存した/.test(reason('読み返す')));assert(/聞き取られる is the V1 passive \(not the same form\)/.test(reason('聞き取る')));
 // Generated and refused with the live table.
 const ap=(x,p)=>g.apply(verbs.find(v=>v.japanese===x),p,{limits:limits.limits}).surface;
 assert.deepStrictEqual([ap('逃す','GP000067'),ap('積み重ねる','GP000068'),ap('ゆする','GP000058'),ap('生き残る','GP000037')],['逃すたびに','積み重ねている最中に','ゆすっているうちに','生き残るために']);
 for(const [x,p] of [['上回る','GP000037'],['抱き合う','GP000067'],['ゆする','GP000068'],['助け合う','GP000058']])assert.throws(()=>ap(x,p),x+' '+p);
 // The accepted NONVOL class rule reaches the six NONVOL verbs' base drills.
 // Owner decision 2026-12-18: 澄ます and とかす get no base drills (as かむ); Morphology still forms them.
 for(const x of ['澄ます','とかす']){assert.deepStrictEqual(g.applyAll(verbs.find(v=>v.japanese===x)),[],x);assert.deepStrictEqual([...g.BASE_CLASS_EXCLUDE[id(x)]],['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006'],x);}
 assert(require('../web/conjugation-engine.js').generate(verbs.find(v=>v.japanese==='とかす')).some(f=>f.surface==='とかして'));
 for(const x of ['見慣れる','逃す','吹き飛ぶ','挟まる','上回る','焦がす'])assert.deepStrictEqual([...g.BASE_CLASS_EXCLUDE[id(x)]],['GP000001','GP000003','GP000004','GP000005','GP000006'],x);
}
// Synthetic: all 20 ACCEPTed without notes → effective rows in the engine's shape; import guards hold.
const sheet=vl.prepareSheet({number:99,source:{schema:vl.SCHEMA,decisions:[]}});
const csv=ratification.toCsv({...sheet,rows:sheet.rows.map(r=>({...r,owner_decision:'ACCEPT'}))},vl.COLUMNS);
const imp=vl.importSheet(csv,{reviewDate:'2026-12-18',source:{schema:vl.SCHEMA,decisions:[]}});
const acc={schema:vl.SCHEMA,decisions:imp.entries};
const eff=vl.effective(acc);assert.deepStrictEqual(Object.keys(eff),rows.map(r=>r.masterId));
const ng=verbs.find(v=>v.japanese==='逃す').id;
assert.deepStrictEqual(eff[ng],{tameNi:'EXCLUDE',youNiSuru:'EXCLUDE',youNiSuruNegative:'ALLOW',passive:'EXCLUDE',deliberate:'EXCLUDE',causativeRequest:'EXCLUDE',tabiNi:'ALLOW',saichuuNi:'EXCLUDE',uchiNi:'EXCLUDE'});
assert.throws(()=>vl.importSheet(csv.replace(/,ACCEPT,/,',ok,'),{reviewDate:'2026-12-18',source:{schema:vl.SCHEMA,decisions:[]}}),/ambiguous/);
assert.throws(()=>vl.importSheet(csv,{reviewDate:'2026-12-18',source:acc}),/already imported/);
assert.throws(()=>vl.importSheet(csv.replace('V300-VERB-LIMITS-SHEET-099','V290-VERB-LIMITS-SHEET-099'),{reviewDate:'2026-12-18',source:{schema:vl.SCHEMA,decisions:[]}}),/Not a V300/);
// With the synthetic table, the accepted flags drive the engine: 逃すたびに, not 逃すために.
{const L={...limits.limits,...eff},v=verbs.find(x=>x.id===ng);
 assert.throws(()=>g.apply(v,'GP000037',{limits:L}));assert(g.apply(v,'GP000067',{limits:L}).surface.startsWith('逃す'));}
// An ACCEPT with a note holds the row until its note is disposed.
const noted=vl.importSheet(ratification.toCsv({...sheet,rows:sheet.rows.map(r=>({...r,owner_decision:'ACCEPT',owner_note:'note'}))},vl.COLUMNS),{reviewDate:'2026-12-18',source:{schema:vl.SCHEMA,decisions:[]}});
assert.strictEqual(vl.effective({schema:vl.SCHEMA,decisions:noted.entries}),null);
// 色とりどり (V006546): the attributive form is restricted with the の note, ～とき is not generated or allocated; other な-adjectives
// and the earlier の-preferring words keep their behaviour.
const aj=require('../web/adjective-engine.js'),ps=require('../web/planned-session.js'),w=j=>M.find(e=>e.japanese===j&&e.pos==='A-na');
const iro=w('色とりどり');assert.strictEqual(iro.id,'V006546');assert.deepStrictEqual([...g.NO_NA_TOKI],['色とりどり']);
const af=aj.generate(iro).find(f=>f.formDefinitionId==='AF009');
assert.deepStrictEqual([af.applicability,af.noteEn,af.noteZhTW],['restricted','Before a noun, 色とりどりの is the usual form.','修飾名詞時一般用「色とりどりの」。']);
assert.throws(()=>g.apply(iro,'GP000025'),/usually takes の/);
assert.deepStrictEqual(['GP000021','GP000024'].map(id=>g.apply(iro,id).surface),['色とりどりになる','色とりどりなので']);
assert.deepStrictEqual([g.apply(w('静か'),'GP000025').surface,g.apply(w('夢中'),'GP000025').surface],['静かなとき','夢中なとき']);
{const ids=[];for(let i=1;i<=70;i++)if(i!==25)ids.push('GP'+String(i).padStart(6,'0'));
 const pick=v=>{const attempts=[];let n=0;for(let r=0;r<3;r++)for(const id of ids)attempts.push({sequence:++n,type:'grammar-recall',vocabularyId:v.id,grammarPatternId:id,correct:r%2===0,day:r});
  return ['mastery','accuracy','maintain'].flatMap(mode=>ps.create(M,{mode,vocabularyIds:[v.id]},{attempts}).items.filter(i=>i.mode==='grammar').map(i=>i.grammarPatternId));};
 assert(pick(w('静か')).includes('GP000025'),'least-practised ～とき is allocated to 静か');
 assert(pick(iro).length&&!pick(iro).includes('GP000025'),'～とき is never allocated to 色とりどり');}
console.log('PASS: v3.00 verb limits: '+rows.length+' rows '+JSON.stringify(groups)+'; '+JSON.stringify(vl.status(store))+'; 色とりどり attributive safeguard');
