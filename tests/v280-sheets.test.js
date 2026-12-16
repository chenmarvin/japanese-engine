'use strict';
// v2.80 F28-002/003/004: the noun-class, てある and frame side tables and their owner sheets. Nothing reaches the engine
// until every row of a table is decided (effective() null); Master records are not changed.
const assert=require('assert'),fs=require('fs'),path=require('path');
const nc=require('../web/data/v280-noun-classes.js'),te=require('../web/data/v280-tearu.js'),fr=require('../web/data/v280-frames.js');
const ratification=require('../web/data/v170-owner-ratification.js'),M=require('../web/data/master-vocabulary.js');
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets');
// Frames: 11, two per pattern except てある (1) and Nと共に (one per class); every pattern has its existing Help topic.
const frames=fr.rows();assert.strictEqual(frames.length,11);
assert.deepStrictEqual([...new Set(frames.map(f=>f.patternId))],['GP000041','GP000042','GP000053','GP000054','GP000059','GP000060']);
for(const f of frames){assert(f.ja.includes('{N}')&&f.kana.includes('{K}')&&f.en.includes('{N}')&&f.zh.includes('{N}'),f.id);
 assert(require('../web/help-topics.js').getById(fr.PATTERN_HELP[f.patternId]).gpRefs.includes(f.patternId),f.id);}
// Noun classes: 138 rows over Master nouns (and 私), closed lists per class.
const rows=nc.rows(),count={};rows.forEach(r=>count[r.cls]=(count[r.cls]||0)+1);
assert.deepStrictEqual(count,{VARIES_BY:32,INFO_SOURCE:18,VIEWPOINT:32,COMPANION:22,CHANGE:10,TARGET:24});
const byId=new Map(M.entries.map(e=>[e.id,e]));
for(const r of rows){const e=byId.get(r.masterId);assert(e&&e.japanese===r.japanese&&/^(N|PRON)$/.test(e.pos),r.masterId);
 assert(r.frames.length&&r.frames.every(id=>frames.find(f=>f.id===id&&f.cls===r.cls)),r.masterId+' '+r.cls);
 assert(/^[^\s]+(によって違います|によります|によると、|にとって|と共に|に対して)/.test(nc.sample(r)),r.japanese);}
// Weather-only and events-only sources, and frames that do not fit (丁寧 toward animals, family or friends) are limited.
const fr_=(ja,cls)=>rows.find(r=>r.japanese===ja&&r.cls===cls).frames.join(' ');
assert.strictEqual(fr_('天気予報','INFO_SOURCE'),'F053-1');assert.strictEqual(fr_('噂','INFO_SOURCE'),'F053-2');
for(const w of ['動物','犬','家族','友達'])assert.strictEqual(fr_(w,'TARGET'),'F060-2',w);
// てある: 38 transitive verbs; the object comes from the Core Example unless the reason says why it is proposed.
const tr=te.rows();assert.strictEqual(tr.length,38);
for(const r of tr){assert(['CORE_EXAMPLE','PROPOSED'].includes(r.source));if(r.source==='PROPOSED')assert(/Core Example/.test(r.reason),r.verb);
 assert.strictEqual(te.sample(r).japanese,r.object+'が'+r.te+'あります');assert(te.sample(r).reading.endsWith('てあります')||te.sample(r).reading.endsWith('であります'));}
assert.deepStrictEqual(tr.filter(r=>r.source==='PROPOSED').map(r=>r.verb),['かける','飾る','準備する','片付ける','植える','決める','洗う','磨く','残す']);
// Issued sheets: every row's snapshot is live; together they cover every open row exactly once.
const rd=require('../web/data/v280-renderings.js');
const stores=[[fr,'V280-GRAMMAR-SHEET'],[te,'V280-TEARU-SHEET'],[nc,'V280-NOUN-CLASS-SHEET'],[rd,'V280-CONFIRM-SHEET']];
for(const [t,prefix] of stores){
 const files=fs.readdirSync(dir).filter(f=>f.startsWith(prefix+'-')&&f.endsWith('.csv')).sort(),seen=new Set();
 for(const f of files){const tab=ratification.parseCsv(fs.readFileSync(path.join(dir,f),'utf8')).filter(c=>c.length>1);
  assert.deepStrictEqual(tab[0],[...t.COLUMNS],f);for(const c of tab.slice(1)){const s=c[t.COLUMNS.indexOf('snapshot')];assert(!seen.has(s),f);seen.add(s);}}
 const store=fs.existsSync(t.STORE)?JSON.parse(fs.readFileSync(t.STORE,'utf8')):t.empty();
 if(!store.decisions.length){assert.strictEqual(seen.size,t.status().rows,prefix);assert.strictEqual(t.effective(),null,prefix+' not effective while open');}
}
assert.deepStrictEqual(fs.readdirSync(dir).filter(f=>/^V280-NOUN-CLASS-SHEET-\d{3}\.csv$/.test(f)).length,4);
// Owner decisions 2026-12-15: every row of the three tables ACCEPT with a note; each note has a disposition keyed to its row.
for(const t of [fr,te,nc]){const st=t.status();assert.deepStrictEqual([st.pending,st.dropped],[0,0]);
 for(const e of t.history())assert(e.decision==='ACCEPT'&&e.ownerNote,e.sheetId+'#'+e.sheetRow);
 const D=typeof t.DISPOSITIONS==='function'?t.DISPOSITIONS():t.DISPOSITIONS;assert.strictEqual(Object.keys(D).length,t.history().length);
 for(const e of t.history())assert.strictEqual(D[e.sheetId+'#'+e.sheetRow].key,e.key,e.sheetId+'#'+e.sheetRow);}
const F=Object.fromEntries(fr.effective().map(f=>[f.id,f]));
assert.strictEqual(F['F053-1'].zh,'根據{N}，明天會下雨。');assert.strictEqual(F['F059-1'].en,'I spent time with {N}.');assert.strictEqual(F['F060-2'].zh,'對{N}很友善。');
assert.strictEqual(F['F041-1'].en,frames.find(f=>f.id==='F041-1').en,'unchanged frames keep the draft');
const B=nc.byNoun();assert.deepStrictEqual(B.V000699.TARGET,['F060-2']);assert.deepStrictEqual(B.V000386.TARGET,['F060-2']);
assert.strictEqual(nc.sample(nc.effective().find(r=>r.masterId==='V005168')),'目上の人に対して丁寧です');
const T=te.byVerb();assert.strictEqual(T.V000181.variantOf,'V005712');assert.strictEqual(T.V000181.te,'つけて');
assert.strictEqual(te.sample(te.effective().find(r=>r.masterId==='V003604')).japanese,'新聞がひもで縛ってあります');
// Renderings (Claude's wording, V280-CONFIRM-SHEET-001/002): one row per accepted noun-class and てある row; contextual
// phrases, never a raw dictionary gloss with semicolons; agreement in the てある English.
const R=rd.rows();assert.strictEqual(R.length,38+138);
for(const r of R)for(const x of r.sentences){assert(!/;|\{|\}/.test(x.en+x.zh),r.key);assert(/^[A-Z]/.test(x.en)&&/[.]$/.test(x.en)&&/。$/.test(x.zh),r.key);}
const S=k=>rd.rows().find(r=>r.key===k).sentences.map(x=>x.en);
assert.deepStrictEqual(S('V000456:VIEWPOINT'),['It is important for me.','It is difficult for me.']);
assert.deepStrictEqual(S('V005591'),['The plates have been laid out (on purpose).']);
assert.deepStrictEqual(S('V000024:VIEWPOINT'),['It is important for my mother.','It is difficult for my mother.']);
// V280-CONFIRM-SHEET-001/002 (owner 2026-12-15): all 176 ACCEPT with notes; 18 corrections applied in the owner's wording.
{const st=rd.status();assert.deepStrictEqual([st.rows,st.pending,st.dropped],[176,0,0]);const D=rd.DISPOSITIONS();
 for(const e of rd.history())assert(e.decision==='ACCEPT'&&e.ownerNote&&D[e.sheetId+'#'+e.sheetRow].key===e.key,e.sheetId+'#'+e.sheetRow);
 assert.strictEqual(Object.values(D).filter(x=>x.kind==='REVISED').length,Object.keys(rd.FIX).length);
 const B=rd.byKey(),E=(k,i=0)=>B[k][i];
 assert.strictEqual(E('V000713').en,'Flowers have been put on display as decoration (on purpose).');
 assert.strictEqual(E('V001387').zh,'棉被已經拿出來晾曬，現在還晾著（有人特意這麼做）。');
 assert.deepStrictEqual(B['V002125:TARGET'].map(x=>x.zh),['與對方相處時很有禮貌。','與對方相處時很友善。']);
 assert.strictEqual(E('V000107:CHANGE').en,'It changes over time.');assert.strictEqual(E('V000569:VIEWPOINT',1).en,'It is difficult for me personally.');
 assert.strictEqual(E('V000550:VARIES_BY').en,R.find(r=>r.key==='V000550:VARIES_BY').sentences[0].en,'confirmed rows keep the rendering');}
// Synthetic decisions through the real importer: ACCEPT keeps, REJECT drops, ACCEPT with a note holds the table open,
// ambiguous answers and re-imports are refused.
{const s=nc.prepareSheet({number:99,source:nc.empty()}),dec=(r,i)=>({...r,owner_decision:i===0?'REJECT':'ACCEPT'});
 const imp=nc.importSheet(nc.toCsv({...s,rows:s.rows.map((r,i)=>dec(r,i))}),{reviewDate:'2026-12-15',source:nc.empty()}),st={schema:nc.SCHEMA,decisions:imp.entries};
 assert.strictEqual(nc.effective(st).length,137);const b=nc.byNoun(st);assert(!b.V000550||!b.V000550.VARIES_BY,'rejected row dropped');
 assert.deepStrictEqual(b.V000111,{VIEWPOINT:['F054-1','F054-2'],COMPANION:['F059-1'],TARGET:['F060-1','F060-2']});
 const noted=nc.importSheet(nc.toCsv({...s,rows:s.rows.map((r,i)=>({...r,owner_decision:'ACCEPT',owner_note:i===3?'note':''}))}),{reviewDate:'2026-12-15',source:nc.empty()});
 assert.strictEqual(nc.effective({schema:nc.SCHEMA,decisions:noted.entries}),null,'a note holds the table until disposed');
 assert.throws(()=>nc.importSheet(nc.toCsv({...s,rows:s.rows.map(r=>({...r,owner_decision:'OK'}))}),{reviewDate:'2026-12-15',source:nc.empty()}),/ambiguous/);
 assert.throws(()=>nc.importSheet(nc.toCsv({...s,rows:s.rows.map(r=>({...r,owner_decision:'ACCEPT'}))}),{reviewDate:'2026-12-15',source:st}),/already imported/);
 const t=te.prepareSheet({number:99,source:te.empty()}),ti=te.importSheet(te.toCsv({...t,rows:t.rows.map(r=>({...r,owner_decision:'ACCEPT'}))}),{reviewDate:'2026-12-15',source:te.empty()});
 assert.deepStrictEqual({...te.byVerb({schema:te.SCHEMA,decisions:ti.entries}).V000125},{objectId:'V000149',object:'窓',objectKana:'まど',te:'開けて',teKana:'あけて',pre:'',preKana:'',mid:'',midKana:'',variantOf:null});}
// The side tables leave Master untouched: its size changes only by promotion (v2.80: 150 words, tests/v280-promotion.test.js).
const C=require('./helpers/current-corpus.js');assert.strictEqual(M.entries.length,C.count);assert.strictEqual(M.corpusId,C.corpusId);
console.log('v2.80 side tables: '+frames.length+' frames, '+rows.length+' noun-class rows, '+tr.length+' てある rows accepted; '+R.length+' renderings accepted');
