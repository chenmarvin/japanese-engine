'use strict';
// v3.10 F31-001/002/003/007: the rule table for the six engine-built patterns (V310-RULE-SHEET-001), the noun lists
// (V310-NOUN-SHEET-001), the context items (V310-CONTEXT-SHEET-001 to 005) and the Help contrasts (V310-HELP-SHEET-001).
// Nothing reaches the Grammar Engine, Help or the learner here.
const assert=require('assert'),fs=require('fs'),path=require('path');
const rules=require('../web/data/v310-rules.js'),nouns=require('../web/data/v310-noun-lists.js'),cx=require('../web/data/v310-context-items.js'),help=require('../web/data/v310-help.js');
const R=require('../web/data/v170-owner-ratification.js'),M=require('../web/data/master-vocabulary.js');
const ce=require('../web/conjugation-engine.js'),ae=require('../web/adjective-engine.js'),gp=require('../web/grammar-patterns.js');
const byId=new Map(M.entries.map(e=>[e.id,e])),byWord=w=>M.entries.find(e=>e.japanese===w);
// F31-001: the six patterns, one row per pattern × group, plus the level row; every except headword is in its group.
assert.deepStrictEqual([...rules.IDS],['GP000007','GP000008','GP000009','GP000018','GP000019','GP000028']);
const rs=rules.rows();assert.strictEqual(rs.length,40);assert.strictEqual(new Set(rs.map(r=>r.key)).size,40);
assert.strictEqual(rs[0].key,'ALL:LEVEL');
for(const r of rs.slice(1)){assert(rules.IDS.includes(r.patternId)&&rules.GROUPS.includes(r.group),r.key);assert(['ALLOW','EXCLUDE'].includes(r.decision),r.key);assert(r.reason.length>30,r.key);
 for(const w of r.except)assert(M.entries.some(v=>v.japanese===w&&rules.groupOf(v)===r.group),r.key+' except '+w);}
for(const id of rules.IDS)assert.notStrictEqual(gp.getById(id).generation,'generative',id+' is generated only after the sheet is accepted');
// Outputs come from the engines: rebuild them independently.
const out=(w,id)=>rules.build(byWord(w),id);
assert.deepStrictEqual(['GP000007','GP000008','GP000009','GP000018','GP000019','GP000028'].map(id=>out('食べる',id).surface),
 ['あまり食べません','もう食べました','まだ食べていません','そんなに食べない','なかなか食べない','食べると思います']);
assert.strictEqual(out('食べる','GP000008').surface,'もう'+ce.generate(byWord('食べる')).find(f=>f.id==='CF006').surface);
assert.strictEqual(out('高い','GP000007').surface,'あまり'+ae.generate(byWord('高い')).find(f=>f.key==='politePresentNegative').surface);
assert.strictEqual(out('静か','GP000028').surface,'静かだと思います','no doubled だ');
assert(out('先生','GP000028') instanceof Error,'bare nouns are excluded (GP000028:N)');
// Refusals: excluded groups, excepted words, words without an object, and N3 words under the level row.
for(const [w,id,re] of [['知る','GP000008',/./],['知る','GP000009',/./],['死ぬ','GP000008',/./],['問う','GP000007',/N5 and N4/]])assert(out(w,id) instanceof Error,w+' '+id);
assert(rules.build(byId.get('V006511'),'GP000007') instanceof Error,'澄ます (no object) refused');
for(const r of rs.slice(1)){const s=rules.samples(r);if(r.decision==='ALLOW')assert(s.length>=3,r.key+' has samples');}
// F31-002: 25–30 nouns per pattern, each a released Master noun; renderings fill the frame.
const ns=nouns.rows();
for(const p of ['GP000012','GP000020','GP000027']){const n=ns.filter(r=>r.patternId===p).length;assert(n>=25&&n<=30,p+' '+n);}
assert.strictEqual(new Set(ns.map(r=>r.patternId+r.masterId)).size,ns.length,'no noun twice in a list');
for(const r of ns){const v=byId.get(r.masterId);assert(v&&v.pos==='N'&&v.japanese===r.headword&&v.id<='V006557',r.id);assert(r.japanese.includes(v.japanese)&&r.reading.includes(v.kana),r.id);
 assert(!/\{\}/.test(r.en+r.zh)&&r.en.includes(r.enNoun)&&r.zh.includes(r.zhNoun),r.id);}
assert(!ns.some(r=>r.headword==='薬'),'no health items');
assert(ns.filter(r=>r.patternId!=='GP000027').every(r=>['N5','N4'].includes(r.jlpt)),'N5/N4 nouns for GP000012 and 020');
// F31-003: 20 items per pattern; the clause is rebuilt from the engine that owns the form.
const items=cx.rows();assert.strictEqual(items.length,100);assert.strictEqual(new Set(items.map(r=>r.id)).size,100);
for(const p of Object.keys(cx.SHAPE))assert.strictEqual(items.filter(r=>r.patternId===p).length,20,p);
for(const r of items){
 const v=byId.get(r.masterId),[head,headKana,link,bareLink]=cx.SHAPE[r.patternId];assert(v&&v.id<='V006557',r.id);
 assert(r.ctxJa&&r.ctxEn&&r.ctxZh&&r.en&&r.zh&&r.reason,r.id);assert(/[。？]$/.test(r.ctxJa),r.id+' context is a full sentence');
 assert(r.japanese.startsWith(head+r.preJa)&&r.japanese.endsWith(r.postJa)&&r.reading.startsWith(headKana+r.preKana),r.id);
 const mid=r.japanese.slice((head+r.preJa).length,r.japanese.length-r.postJa.length),bare=(v.pos==='A-na'||v.pos==='N')&&r.form==='NONPAST',l=bare?bareLink:link;
 assert(mid.endsWith(l),r.id);const c=mid.slice(0,-l.length);
 if(/^V[123]$/.test(v.pos)){const id={NONPAST:'CF001',PAST:'CF005',NEGATIVE:'CF003',PAST_NEGATIVE:'CF007',TE_IRU:'CF009'}[r.form];
  assert.strictEqual(c,ce.generate(v).find(f=>f.id===id).surface+(r.form==='TE_IRU'?'いる':''),r.id);}
 else if(bare)assert.strictEqual(c,v.japanese,r.id);
 else if(v.pos==='A-i'||v.pos==='A-na')assert(ae.generate(v).some(f=>f.surface===c),r.id+' '+c);
 else assert(c.startsWith(v.japanese),r.id);
 assert(!/[一二三四五六七八九十]+分/.test(r.ctxJa+r.japanese),r.id+' write durations in digits');
 if(r.patternId==='GP000032')assert(/(とは限りません|わけではありません|必要はありません)$/.test(r.japanese),r.id+' no absolute claim');
 if(r.patternId==='GP000034')assert(r.form==='NONPAST'&&/^V[123]$/.test(v.pos),r.id+' dictionary form, as HT000107 says');
}
for(const p of ['GP000010','GP000013','GP000032','GP000033'])for(const pos of ['V','A-i','A-na','N'])assert(items.some(r=>r.patternId===p&&r.pos.startsWith(pos)),p+' '+pos);
assert.throws(()=>cx.clause(byWord('寒い'),'GP000010','TE_IRU'),/ている needs a verb/);
assert.throws(()=>cx.clause(byWord('遅れる'),'GP000034','PAST'),/dictionary form/);
// F31-007: three topics get an appended contrast; the others already state theirs.
assert.deepStrictEqual(help.rows().map(r=>r.topicId+':'+r.field),['HT000018:summaryEn','HT000018:summaryZhTW','HT000084:summaryEn','HT000084:summaryZhTW','HT000095:summaryEn','HT000095:summaryZhTW']);
for(const r of help.rows())assert(r.to.startsWith(r.from)&&r.to.length>r.from.length,r.topicId);
const H=require('../web/help-topics.js'),T=id=>H.getById(id);
assert(/と思っている/.test(T('HT000101').summaryEn)&&/あまり/.test(T('HT000094').summaryEn)&&/ませんでした/.test(T('HT000086').summaryEn)&&/てください/.test(T('HT000089').summaryEn));
// Issued sheets carry the live snapshots.
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets'),read=f=>R.parseCsv(fs.readFileSync(path.join(dir,f),'utf8')).filter(c=>c.length>1);
const sheets={'V310-CONFIRM-SHEET-001.csv':[require('../web/data/v310-confirm.js'),5,'V310F001'],'V310-RULE-SHEET-001.csv':[rules,40,'ALL'],'V310-NOUN-SHEET-001.csv':[nouns,87,'V310N001'],'V310-HELP-SHEET-001.csv':[help,6,'HT000018']};
for(let i=1;i<=5;i++)sheets['V310-CONTEXT-SHEET-00'+i+'.csv']=[cx,20,'V310C'+String(i*20-19).padStart(3,'0')];
for(const [file,[t,n,first]] of Object.entries(sheets)){const c=read(file);assert.strictEqual(c[0].join(','),t.COLUMNS.join(','),file);assert.strictEqual(c.length-1,n,file);assert.strictEqual(c[1][2],first,file);
 const live=new Set(t.rows().map(r=>'sha256:'+t.snapshot(r)));for(const row of c.slice(1))assert(live.has(row[t.COLUMNS.indexOf('snapshot')]),file+' row '+row[1]);}
// Owner decisions 2026-12-21: all 233 rows ACCEPT with notes; every note has a disposition, and corrections are applied verbatim.
for(const [t,n] of [[rules,40],[nouns,87],[cx,100],[help,6]])assert.deepStrictEqual(t.status(),{rows:n,decided:n,pending:0,kept:n,dropped:0});
const er=rules.effective(),rule=k=>er.find(r=>r.key===k);
assert.deepStrictEqual(rule('GP000019:NONVOL').except,['ある','要る','違う','異なる','死ぬ','知る','遅れる','怒る','疲れる','困る','心配する','驚く','喜ぶ']);
for(const r of er)for(const w of r.except)assert(M.entries.some(v=>v.japanese===w&&rules.groupOf(v)===r.group),r.key+' except '+w);
const ob=(w,id)=>rules.build(byWord(w),id,er);
for(const [w,id] of [['できる','GP000008'],['できる','GP000009'],['見る','GP000019'],['遅れる','GP000019'],['怒る','GP000019']])assert(ob(w,id) instanceof Error,w+' '+id);
assert.deepStrictEqual([ob('終わる','GP000019').surface,ob('食べる','GP000019').surface,ob('終わる','GP000008').surface],['なかなか終わらない','なかなか食べない','もう終わりました']);
const en=nouns.effective(),nb=id=>en.find(r=>r.id===id);
assert.deepStrictEqual([nb('V310N081').japanese,nb('V310N081').reading,nb('V310N081').en],['ボランティアとして活動しています','ボランティアとしてかつどうしています','I do volunteer work.']);
assert.deepStrictEqual([nb('V310N004').en,nb('V310N068').zh,nb('V310N072').zh],['Excuse me, may I have some black tea?','我以公司總裁的身分工作。','我以部門主管的身分工作。']);
const ec=cx.effective(),cb=id=>ec.find(r=>r.id===id);
for(const [id,[ja,kana]] of Object.entries(cx.OWNER_SENTENCE))assert.deepStrictEqual([cb(id).japanese,cb(id).reading],[ja,kana],id+' owner sentence');
assert.strictEqual(cb('V310C035').ctxJa,'同僚が部屋で泣いています。');assert.strictEqual(cb('V310C090').ctxZh,'我好不容易趕上了末班公車。');
assert.strictEqual(Object.keys(cx.CHANGED).length,25,'24 corrections + the C027 reason revision');
assert.deepStrictEqual(Object.keys(cx.PROMPT_TARGET),Object.keys(cx.SHAPE));
const hr=help.revisions();assert.deepStrictEqual(hr.map(r=>r.id),['HT000018','HT000084','HT000095']);
assert(/不再～/.test(hr[0].summaryZhTW)&&/demonstrated or expected in context/.test(hr[1].summaryEn)&&/does not necessarily mean deliberately refusing/.test(hr[2].summaryEn));
assert(/They form a useful completion-state contrast\. The other two combinations/.test(hr[0].summaryEn),'row 1 accepted as drafted');
// V310-CONFIRM-SHEET-001: what Claude completed from the notes waits for the owner.
const cf=require('../web/data/v310-confirm.js');
assert.deepStrictEqual(cf.rows().map(r=>r.kind),['CURATED_ITEM','CURATED_ITEM','RULE_EXCEPTIONS','PROMPT_LINE','PROMPT_LINE']);
for(const w of cf.RARITY)assert(M.entries.some(v=>v.japanese===w&&rules.groupOf(v)==='VOLITIONAL'&&['N5','N4'].includes(v.jlpt)),w);
// Owner decisions 2026-12-21: all 5 ACCEPT; #1 and #4 owner wording; #3 approved, 買う left out of the bare pool per the note.
assert.deepStrictEqual(cf.status(),{rows:5,decided:5,pending:0,kept:5,dropped:0});
const acc5=cf.accepted();
assert.deepStrictEqual(acc5.curated.map(c=>[c.patternId,c.japanese,c.en]),[['GP000008','晩ご飯はもうできました','Dinner is ready now.'],['GP000009','晩ご飯はまだできていません','Dinner isn\'t ready yet.']]);
assert.strictEqual(acc5.promptLine.GP000013.target,'どうして～んですか');assert(/ask that person directly/.test(acc5.promptLine.GP000013.en));
assert.strictEqual(acc5.promptLine.GP000034.target,'もう少しで～ところでした');
const gr=rules.generatorRules(),gb=(w,id)=>rules.build(byWord(w),id,gr);
for(const w of [...cf.RARITY,'買う','見る'])assert(gb(w,'GP000019') instanceof Error,w+' not in the bare なかなか pool');
for(const w of ['寝る','来る','食べる'])assert(!(gb(w,'GP000019') instanceof Error),w+' keeps its delay reading');
for(const w of ['会う','買う'])assert(!(gb(w,'GP000008') instanceof Error),w+': the なかなか exceptions apply to GP000019 only');
assert(gb('できる','GP000008') instanceof Error,'generic できる exclusion stays');
// Import rules through the real importer, on a simulated sheet (stores untouched).
const s=cx.prepareSheet({number:99,source:cx.empty(),size:20,part:0});
assert.throws(()=>cx.importSheet(cx.toCsv({...s,rows:s.rows.map(r=>({...r,owner_decision:'REVISE'}))}),{reviewDate:'2026-12-21',source:cx.empty()}),/REVISE needs owner_note/);
const acc=cx.importSheet(cx.toCsv({...s,rows:s.rows.map(r=>({...r,owner_decision:'ACCEPT'}))}),{reviewDate:'2026-12-21',source:cx.empty()});
assert.strictEqual(acc.entries.length,20);assert.strictEqual(cx.effective({...cx.empty(),decisions:acc.entries}),null,'null until all 100 are decided');
// The importer picks the table from the sheet_id, not from other cells (the confirmation sheet names V310-RULE-SHEET-001).
const sh=require('../scripts/v310-sheets.js');
for(const f of Object.keys(sheets))assert.strictEqual(sh.tableFor(fs.readFileSync(path.join(dir,f),'utf8')),f.replace(/-\d{3}\.csv$/,''),f);
console.log('v3.10 sheets: rules '+rs.length+', nouns '+ns.length+', context items '+items.length+', Help rows '+help.rows().length);
