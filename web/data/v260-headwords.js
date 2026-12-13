'use strict';
// v2.60 F26-002 — "usually kana" headword review of existing Master words (AC-F26-002-01..06; OD-3 a, OD-4 a).
// Screen (AC-F26-002-01): every Master headword containing kanji is matched to its Source006 record (pair, else surface).
//  - 111 have a record whose entry carries JMdict's "uk" mark. The snapshot aggregates misc over senses, so the mark may
//    belong to a sense Master does not use (見る: the auxiliary ～てみる). Claude checked each against the Master meaning.
//  - 23 of the 111 already carry an owner-ratified spellingNote from their v2.20–v2.50 review (目, 始め, 蛙, 海苔 …);
//    those decisions stand and the words are not put on a sheet again (SETTLED).
//  - Claude's own screen of the other kanji headwords adds JUDGEMENT words that have no mark but are normally written
//    in kana.
// Proposals are AI-drafted 2026-12-13 by Claude Opus 5.5 (claude-opus-5-5): KEEP (kanji headword), KANA-FIRST (kana
// shown first, kanji as an alternate spelling) or KANA-SEARCH (kana shown; the kanji kept for search only). Nothing is
// applied before the owner decides on V260-HEADWORD-SHEET-001 onward. Under OD-4 (a) an accepted change is a ratified
// display field: the Master record (id, japanese, kana, meanings, links) never changes.
const crypto=require('crypto'),fs=require('fs'),path=require('path');
const ratification=require('./v170-owner-ratification.js');
const STORE=path.join(__dirname,'v260-owner-headword-decisions.json');
const SCHEMA='V260-OWNER-HEADWORD-DECISIONS-1',SHEET=/^V260-HEADWORD-SHEET-\d{3}$/,ROWS_PER_SHEET=31;
const PROPOSALS_ALLOWED=Object.freeze(['KEEP','KANA-FIRST','KANA-SEARCH']);
const DECISIONS=Object.freeze(['ACCEPT','KEEP','KANA-FIRST','KANA-SEARCH']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE','REVISE']);
const COLUMNS=Object.freeze(['sheet_id','row','master_id','headword','kana','pos','jlpt','meaning_en','meaning_zh_tw','source006','evidence','proposal','shown_as','claude_reason','snapshot','owner_decision','owner_note']);
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-13'});
const KANJI=/[一-鿿々]/;
const OTHER='JMdict marks another sense of this entry; for the Master meaning the kanji is the usual spelling';
// [Master id, proposal, Claude's reason]. Every screened candidate must have exactly one row (checked by screen()).
const PROPOSALS=Object.freeze([
['V000002','KEEP','The mark is on the auxiliary ～てみる (written in kana); the verb "see" is written 見る'],
['V000016','KEEP','The mark is on the auxiliary ～ていく; the verb "go" is written 行く'],
['V000019','KEEP','The mark is on the auxiliary ～てくる; the verb "come" is written 来る'],
['V000021','KEEP',OTHER],
['V000046','KEEP',OTHER],
['V000047','KEEP',OTHER],
['V000069','KEEP',OTHER],
['V000121','KEEP',OTHER],
['V000133','KEEP','わかる is also common in kana, but 分かる is the standard spelling in textbooks and news'],
['V000135','KEEP','The mark is on the auxiliary ～ておく; the verb "put" is written 置く'],
['V000165','KEEP',OTHER],
['V000181','KEEP','The mark is on suffix uses (～つける); "attach, turn on" is written 付ける'],
['V000219','KEEP',OTHER],
['V000240','KANA-FIRST','はがき is the usual spelling today (郵便はがき); 葉書 is still seen'],
['V000258','KEEP',OTHER],
['V000262','KEEP','ほか is kana in "except for" uses; the noun "other" is commonly written 他'],
['V000268','KANA-FIRST','いくら is almost always written in kana'],
['V000269','KANA-FIRST','いくつ is almost always written in kana'],
['V000272','KANA-FIRST','いろいろ is the usual spelling; 色々 is also seen'],
['V000273','KEEP','The kanji keeps いる "need" apart from いる "be" and 入る'],
['V000283','KANA-FIRST','かわいい is the usual spelling; 可愛い (ateji) is also seen'],
['V000362','KANA-FIRST','おまわりさん is usually written in kana'],
['V000415','KANA-FIRST','In the sense "near, beside" the word is usually written そば; 側 alone is first read がわ'],
['V000421','KANA-FIRST','たばこ (or タバコ) is the usual spelling; 煙草 is old-fashioned'],
['V000436','KEEP','The mark is on grammatical ～ところ; the noun "place" is written 所'],
['V000443','KANA-FIRST','つまらない is almost always written in kana'],
['V000449','KANA-FIRST','うるさい is the usual spelling; the reading of 煩 is not one learners meet'],
['V000457','KEEP',OTHER],
['V000522','KEEP','The adjective "disagreeable" is commonly written 嫌; the interjection いや (no) is kana but is a different use'],
['V000635','KEEP','As a full verb 致す is standard; the auxiliary ～いたします is often kana, and that does not change the headword'],
['V000648','KEEP',OTHER],
['V000655','KEEP',OTHER],
['V000730','KEEP','構う and 構わない are normally written in kanji'],
['V000753','KEEP',OTHER],
['V000770','KEEP',OTHER],
['V000810','KEEP',OTHER],
['V000828','KEEP','叱る is the standard spelling'],
['V000840','KEEP',OTHER],
['V000878','KEEP','The mark is on the auxiliary ～すぎる; the verb "pass, exceed" is written 過ぎる'],
['V000890','KEEP',OTHER],
['V000922','KEEP','だいたい is common in kana, but 大体 is equally standard'],
['V000963','KEEP',OTHER],
['V001049','KEEP',OTHER],
['V001084','KEEP','The verb 参る is written in kanji; the mark is on the interjection まいった'],
['V001097','KEEP','味噌 and みそ are both common; the kanji is usual on packaging and menus'],
['V001100','KEEP',OTHER],
['V001105','KEEP',OTHER],
['V001118','KEEP',OTHER],
['V001130','KANA-FIRST','やめる is usually kana (or 辞める); 止める is first read とめる (Master V000992), so kana avoids a misreading'],
['V001531','KEEP','お化け and おばけ are both common; お化け屋敷 is normally kanji'],
['V001534','KANA-FIRST','おしぼり is almost always written in kana'],
['V001539','KANA-FIRST','おふくろ is usually written in kana'],
['V001549','KEEP','成す (to form) is normal in writing; the mark is on other senses'],
['V001556','KANA-FIRST','Newspapers and official text write あふれる; 溢 is outside the standard kanji list'],
['V001572','KANA-SEARCH','執拗い is ateji: 執拗 is read しつよう. The word is written しつこい'],
['V001576','KANA-FIRST','だるい is the usual spelling; 怠 is normally read おこたる or なまける'],
['V001587','KANA-SEARCH','いかにも is written in kana; the reading いか for 如何 is rare'],
['V001595','KANA-SEARCH','さっと is written in kana; 颯と is rare'],
['V001606','KANA-FIRST','The suffix ～やすい is written in kana (読みやすい)'],
['V001607','KEEP','易しい is the standard spelling and keeps "easy" apart from 優しい'],
['V001610','KEEP',OTHER],
['V001633','KANA-FIRST','うち "home" is commonly written in kana; 家 is first read いえ (Master), so kana avoids a misreading'],
['V001730','KANA-FIRST','The prefix ご is written in kana in modern text (ご家族, ご飯)'],
['V001772','KEEP','詣る names the shrine or grave visit; the kana まいる would read as 参る'],
['V001826','KEEP',OTHER],
['V001908','KEEP',OTHER],
['V002006','KEEP','"Vicinity" is commonly written 辺り; the suffix ～あたり is kana but is a different use'],
['V002012','KEEP',OTHER],
['V002213','KEEP',OTHER],
['V002228','KEEP','Newspapers write 恐れ (official text sometimes おそれ); the kanji is standard'],
['V002391','KEEP',OTHER],
['V002409','KEEP',OTHER],
['V002800','KEEP',OTHER],
['V002803','KEEP','The mark is on the slang sense "shill" (サクラ); the tree is written 桜'],
['V002844','KEEP','なんとか is also common in kana, but 何とか is standard'],
['V002855','KEEP','Newspapers write 間もなく'],
['V002964','KEEP',OTHER],
['V003077','KEEP',OTHER],
['V003153','KEEP','印 is the usual spelling for "mark, sign"'],
['V003164','KEEP','共に is standard in writing'],
['V003240','KEEP','何でも is standard; なんでも is also common'],
['V003386','KEEP','The mark is on "change" (お釣り / つり); "fishing" is written 釣り'],
['V003443','KEEP',OTHER],
['V003555','KEEP',OTHER],
['V003613','KEEP',OTHER],
['V003618','KEEP',OTHER],
['V003631','KEEP',OTHER],
['V003651','KEEP',OTHER],
// Claude's judgement: no Source006 mark, normally written in kana.
['V001575','KANA-SEARCH','No mark in Source006, but 無い in this word is essentially never written in kanji: だらしない'],
['V001578','KANA-SEARCH','No mark in Source006, but 無い in this word is essentially never written in kanji: とんでもない'],
['V005651','KANA-FIRST','No mark in Source006, but うなずく is the usual spelling in modern text; 頷く is also seen']
].map(Object.freeze));
const JUDGEMENT=Object.freeze(['V001575','V001578','V005651']);
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
let cache=null;
function sourceIndex(){
 const recs=require('./v190-source-snapshot-006.js').records(),pair=new Map(),surf=new Map();
 for(const r of recs){const k=r.japanese+'|'+r.kana;if(!pair.has(k))pair.set(k,r);if(!surf.has(r.japanese))surf.set(r.japanese,r);}
 return e=>pair.get(e.japanese+'|'+e.kana)||surf.get(e.japanese)||null;
}
function screen(){
 if(cache)return cache;
 // The screen covers the corpus as reviewed on V260-HEADWORD-SHEET-001..003 (V000001–V005740); later words get their
 // headword decided on their own review sheet (v2.60 F26-005: とんかつ is kana-first there).
 const master=require('./master-vocabulary.js').entries.filter(e=>e.id<='V005740'),find=sourceIndex(),byId=new Map(master.map(e=>[e.id,e]));
 const kanji=master.filter(e=>KANJI.test(e.japanese)),marked=[],settled=[],unmatched=[];
 for(const e of kanji){const r=find(e);if(!r){unmatched.push(e.id);continue;}
  if(!(r.misc||[]).includes('uk'))continue;(e.spellingNote?settled:marked).push({e,r});}
 const proposals=new Map(PROPOSALS.map(p=>[p[0],p]));
 if(proposals.size!==PROPOSALS.length)throw new Error('Duplicate headword proposal');
 const cands=[...marked,...JUDGEMENT.map(id=>{const e=byId.get(id);if(!e)throw new Error('No Master '+id);return {e,r:find(e)};})];
 for(const {e} of cands)if(!proposals.has(e.id))throw new Error('No proposal for '+e.id+' '+e.japanese);
 for(const id of proposals.keys())if(!cands.some(c=>c.e.id===id))throw new Error('Proposal for an unscreened word: '+id);
 const rows=cands.sort((a,b)=>a.e.id<b.e.id?-1:1).map(({e,r})=>{const [,proposal,reason]=proposals.get(e.id);
  if(!PROPOSALS_ALLOWED.includes(proposal))throw new Error('Bad proposal '+proposal);
  const mark=r&&(r.misc||[]).includes('uk');
  return {id:e.id,headword:e.japanese,kana:e.kana,pos:e.pos,jlpt:e.jlpt,meaningEn:e.meanings.en,meaningZhTW:e.meanings['zh-TW'],
   source006:r?'Source006:'+r.entryId+' '+r.japanese+'/'+r.kana:'none',
   evidence:(mark?'uk (entry-level; may be another sense)':'no uk mark; Claude judgement')+(r?'; priority '+[...new Set([...r.kanjiPriority,...r.readingPriority])].join(','):''),
   origin:mark?'SOURCE006_UK':'JUDGEMENT',proposal,reason,drafter};});
 cache=freeze({kanjiHeadwords:kanji.length,marked:marked.length+settled.length,settled:settled.map(x=>({id:x.e.id,headword:x.e.japanese,spellingNote:x.e.spellingNote})),
  unmatched:unmatched.length,judgement:JUDGEMENT.length,rows});
 return cache;
}
const rows=()=>screen().rows;
// What the learner would see: KEEP 煙草 (kanji); KANA-FIRST たばこ (also 煙草); KANA-SEARCH しつこい (kanji for search only).
const shownAs=(r,choice)=>choice==='KEEP'?r.headword:choice==='KANA-FIRST'?r.kana+' (also written '+r.headword+')':r.kana+' (search also finds '+r.headword+')';
const snapshot=r=>crypto.createHash('sha256').update(JSON.stringify([r.id,r.headword,r.kana,r.meaningEn,r.meaningZhTW,r.proposal,r.reason])).digest('hex');
const readStore=source=>source||(fs.existsSync(STORE)?JSON.parse(fs.readFileSync(STORE,'utf8')):{schema:SCHEMA,decisions:[]});
function validate(e){
 if(!e||!SHEET.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||!/^V\d{6}$/.test(e.masterId||'')||!DECISIONS.includes(e.decision)||e.reviewerType!=='OWNER'||
  e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||typeof e.ownerNote!=='string')throw new Error('Invalid owner headword decision');
 return e;
}
function history(source){const s=readStore(source);if(s.schema!==SCHEMA||!Array.isArray(s.decisions))throw new Error('Unsupported owner headword store');return freeze(s.decisions.map(e=>validate(JSON.parse(JSON.stringify(e)))));}
function latest(source){const m=new Map();for(const e of history(source))m.set(e.masterId,e);return m;}
// A decision with a note holds until NOTE_DISPOSITIONS records the outcome: 'SHEET#row' → {kind:'NO_CHANGE'} (the decision
// stands as written) or {kind:'DISPLAY', display:'KEEP'|'KANA-FIRST'|'KANA-SEARCH', summary}.
// 2026-12-13: V260-HEADWORD-SHEET-001..003 returned, 91 ACCEPT, every row with a note. No note chooses a display other than
// Claude's proposal. 12 notes give replacement meanings and one (おしぼり) asks for one without wording (applied in web/data/v260-master-corrections.js, CORRECTED); 御's note
// asks to show it as a prefix (posDisplay in the display overlay). The other notes confirm the choice and add teaching
// guidance, kept verbatim in the store (guidance()).
const CORRECTED=Object.freeze({
 'V260-HEADWORD-SHEET-001#10':'zh-TW 放置 → 放；放置；擺放 (not "neglect")',
 'V260-HEADWORD-SHEET-001#12':'zh-TW adds 裝上 and 電器或燈等, 常寫作つける',
 'V260-HEADWORD-SHEET-001#22':'zh-TW: familiar, colloquial address (警察叔叔／警察先生)',
 'V260-HEADWORD-SHEET-001#28':'zh-TW 渡過；穿越；過（馬路、橋等）',
 'V260-HEADWORD-SHEET-001#31':'zh-TW adds 上（課） for lessons',
 'V260-HEADWORD-SHEET-002#20':'en and zh-TW: often, not only, at restaurants (Claude\'s wording to the note)',
 'V260-HEADWORD-SHEET-002#26':'en and zh-TW: physical weariness, not laziness',
 'V260-HEADWORD-SHEET-002#31':'en and zh-TW: drop the misleading "variant spelling" label',
 'V260-HEADWORD-SHEET-003#3':'shown as a prefix (no prefix POS exists; stored POS N kept for compatibility, as the note allows)',
 'V260-HEADWORD-SHEET-003#4':'zh-TW 參拜（神社、寺廟）；掃墓／祭拜祖先（依語境）; examples such as お墓に参る recorded as guidance',
 'V260-HEADWORD-SHEET-003#15':'zh-TW 設法；想辦法；好不容易（依語境）',
 'V260-HEADWORD-SHEET-003#20':'zh-TW adds 兩者都（依語境）',
 'V260-HEADWORD-SHEET-003#27':'en and zh-TW: the general word for beans and legumes'
});
const NOTE_DISPOSITIONS=Object.freeze(Object.fromEntries([[1,31],[2,31],[3,29]].flatMap(([n,count])=>Array.from({length:count},(_,k)=>{
 const ref='V260-HEADWORD-SHEET-00'+n+'#'+(k+1);
 return [ref,Object.freeze(CORRECTED[ref]?{kind:'NO_CHANGE',correction:CORRECTED[ref]}:{kind:'NO_CHANGE',summary:'Owner confirms the display choice; teaching guidance recorded'})];}))));
// Owner guidance from the notes, verbatim, for later usage notes and Help (none of it changes the display).
function guidance(source){return freeze([...latest(source).values()].filter(e=>e.ownerNote).map(e=>({ref:e.sheetId+'#'+e.sheetRow,masterId:e.masterId,note:e.ownerNote})));}
function outcome(r,d){const e=d.get(r.id);if(!e||e.snapshot!==snapshot(r))return null;
 const chosen=e.decision==='ACCEPT'?r.proposal:e.decision;
 if(!e.ownerNote)return {display:chosen};
 const x=NOTE_DISPOSITIONS[e.sheetId+'#'+e.sheetRow];if(!x)return null;
 return x.kind==='NO_CHANGE'?{display:chosen}:{display:x.display};}
function status(source){const d=latest(source),all=rows(),o=all.map(r=>outcome(r,d)),n=k=>o.filter(x=>x&&x.display===k).length;
 return {rows:all.length,decided:o.filter(Boolean).length,pending:o.filter(x=>!x).length,keep:n('KEEP'),kanaFirst:n('KANA-FIRST'),kanaSearch:n('KANA-SEARCH')};}
// Ratified display changes (KANA-FIRST / KANA-SEARCH only); null until every row is decided.
function effective(source){const d=latest(source),o=rows().map(r=>[r,outcome(r,d)]);if(o.some(([,x])=>!x))return null;
 return freeze(o.filter(([,x])=>x.display!=='KEEP').map(([r,x])=>({id:r.id,headword:r.headword,kana:r.kana,display:x.display})));}
const sheetRow=(id,r,k)=>({sheet_id:id,row:String(k+1),master_id:r.id,headword:r.headword,kana:r.kana,pos:r.pos,jlpt:r.jlpt,meaning_en:r.meaningEn,
 meaning_zh_tw:r.meaningZhTW,source006:r.source006,evidence:r.evidence,proposal:r.proposal,shown_as:shownAs(r,r.proposal),claude_reason:r.reason,
 snapshot:'sha256:'+snapshot(r),owner_decision:'',owner_note:''});
const sheetId=n=>'V260-HEADWORD-SHEET-'+String(n).padStart(3,'0');
// A follow-up sheet: rows not yet decided and not on an imported sheet.
// Display overlay for the app (OD-4 a): KANA-FIRST shows the kana with the kanji as "also written"; KANA-SEARCH shows the kana
// and keeps the kanji for search only. posDisplay labels 御 as a prefix (V260-HEADWORD-SHEET-003#3). withdrawn hides a record the
// owner withdrew (F26-005). Display entries are empty until all headword rows are decided.
const POS_DISPLAY=Object.freeze({V001730:'prefix'});
function renderBrowser(source,by='scripts/v260-headwords.js'){
 const eff=effective(source),byMaster={};
 for(const x of eff||[])byMaster[x.id]={display:x.display,kana:x.kana,kanji:x.headword};
 if(eff)for(const [id,p] of Object.entries(POS_DISPLAY))byMaster[id]={...(byMaster[id]||{}),posDisplay:p};
 // F26-005: records the owner withdrew on V260-CORRECTION-SHEET-NNN (kept in Master; hidden from learners).
 for(const c of require('./v260-corrections.js').accepted(source&&source.corrections))if(c.change==='withdraw')byMaster[c.masterId]={...(byMaster[c.masterId]||{}),withdrawn:true};
 const data={schema:'V260-HEADWORD-DISPLAY-1',byMaster};
 return "'use strict';\n// Generated by "+by+" from owner-decided v2.60 headword display choices (F26-002, OD-4 a). Do not edit.\n(function(root){const data="+JSON.stringify(data)+
  ";if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseV260HeadwordDisplay=data;})(typeof globalThis!=='undefined'?globalThis:this);\n";
}
function prepareSheet({number=1,source}={}){
 const id=sheetId(number),d=latest(source),issued=new Set(history(source).map(e=>e.masterId));
 return freeze({sheetId:id,approvalImplied:false,rows:rows().filter(r=>!outcome(r,d)&&!issued.has(r.id)).slice(0,ROWS_PER_SHEET).map((r,k)=>sheetRow(id,r,k))});
}
// Initial issue: every candidate, in Master ID order, ROWS_PER_SHEET to a sheet.
function prepareAllSheets(){const all=rows(),out=[];
 for(let i=0,n=1;i<all.length;i+=ROWS_PER_SHEET,n++){const id=sheetId(n);out.push(freeze({sheetId:id,approvalImplied:false,rows:all.slice(i,i+ROWS_PER_SHEET).map((r,k)=>sheetRow(id,r,k))}));}
 return freeze(out);}
function importSheet(csvText,{reviewDate,source}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const t=ratification.parseCsv(csvText);
 if(!t.length||t[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(rows().map(r=>[r.id,r])),prior=history(source),entries=[],seen=new Set();let id=null;
 t.slice(1).forEach((cells,k)=>{
  const line=k+2;if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V260 headword sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  const x=live.get(r.master_id);if(!x||'sha256:'+snapshot(x)!==r.snapshot)throw new Error('Sheet line '+line+': row changed since export; re-export');
  if(seen.has(r.master_id))throw new Error('Sheet line '+line+': duplicate row');seen.add(r.master_id);
  const dec=r.owner_decision.toUpperCase();if(!dec)return;
  if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT, KEEP, KANA-FIRST or KANA-SEARCH');
  if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT, KEEP, KANA-FIRST or KANA-SEARCH');
  entries.push(validate({sheetId:id,sheetRow:Number(r.row),masterId:r.master_id,decision:dec,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate,snapshot:r.snapshot.slice(7),ownerNote:r.owner_note}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
}
module.exports=Object.freeze({SCHEMA,STORE,COLUMNS,DECISIONS,PROPOSALS,JUDGEMENT,ROWS_PER_SHEET,NOTE_DISPOSITIONS,drafter,screen,rows,shownAs,snapshot,history,latest,status,effective,guidance,renderBrowser,POS_DISPLAY,prepareSheet,prepareAllSheets,importSheet});
