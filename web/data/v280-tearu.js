'use strict';
// v2.80 F28-003 (OD-4 (a)): the てある result-state flag. A row says that a transitive verb names a deliberate action that
// leaves a visible result, so 「Nが Vてあります」 (F042-1) is a natural drill, and it names the object noun N. The object
// comes from the verb's ratified Core Example where that sentence has it as the を-object (source CORE_EXAMPLE);
// otherwise Claude proposes one (source PROPOSED) and the reason says why. Verbs are VOLITIONAL on an owner sheet or in the
// v2.70 screen (the screen was AI evidence; accepting a row here is the owner's decision for that verb). AI-drafted by
// Claude (claude-opus-5-5), 2026-12-15; decided on V280-TEARU-SHEET-NNN. Accepted rows join the verb-limit data as a v2.80
// block (AC-F28-003-03); effective() is null until every row is decided.
const path=require('path');
const table=require('./v280-sheet-table.js'),frames=require('./v280-frames.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-15'});
const CE='CORE_EXAMPLE',PR='PROPOSED';
// [verb ID, verb, object ID, object, source, reason]
const ROWS=Object.freeze([
 ['V000125','開ける','V000149','窓',CE,'窓が開けてあります: the model sentence for てある.'],
 ['V000136','閉める','V000149','窓',CE,'窓が閉めてあります.'],
 ['V000007','書く','V000171','名前',CE,'名前が書いてあります (on a form or a bag).'],
 ['V000135','置く','V000537','かぎ',CE,'かぎが置いてあります (left where someone will find it).'],
 ['V000247','貼る','V000174','写真',CE,'写真が貼ってあります (on the wall).'],
 ['V000538','かける','V000321','絵',PR,'The Core Example is 電話をかける, which leaves no visible state; the "hang" sense does: 壁に絵がかけてあります.'],
 ['V005591','並べる','V000372','お皿',CE,'お皿が並べてあります (the table is set).'],
 ['V000713','飾る','V000049','花',PR,'The Core Example has no object; 花が飾ってあります is the usual sentence.'],
 ['V000179','入れる','V000043','水',CE,'水が入れてあります (in the fridge or a bottle).'],
 ['V000855','準備する','V000141','料理',PR,'The Core Example object is the phrase 必要な物; 料理が準備してあります is a clear single noun.'],
 ['V000182','消す','V000307','電気',CE,'電気が消してあります (someone turned it off).'],
 ['V005712','つける','V000307','電気',CE,'電気がつけてあります (left on deliberately).'],
 ['V000181','付ける','V000307','電気',CE,'電気が付けてあります; same sentence with the kanji spelling of this entry.'],
 ['V000720','片付ける','V000042','部屋',PR,'The Core Example has no object; 部屋が片付けてあります.'],
 ['V000962','包む','V001068','プレゼント',CE,'プレゼントが包んであります.'],
 ['V000645','植える','V000340','木',PR,'The Core Example has no object; 木が植えてあります (in the garden).'],
 ['V000992','止める','V000038','自転車',CE,'自転車が止めてあります (parked).'],
 ['V000755','決める','V001144','予定',PR,'The Core Example has no object; 予定が決めてあります (already arranged).'],
 ['V001833','冷やす','V004012','ジュース',CE,'ジュースが冷やしてあります (ready to drink).'],
 ['V001003','塗る','V000729','壁',CE,'壁が塗ってあります (painted).'],
 ['V000137','洗う','V000372','お皿',PR,'The Core Example is 手を洗う, which leaves no lasting state; お皿が洗ってあります does.'],
 ['V001387','干す','V001063','布団',CE,'布団が干してあります.'],
 ['V005580','敷く','V001063','布団',CE,'布団が敷いてあります (ready for bed).'],
 ['V000130','作る','V000217','晩ご飯',CE,'晩ご飯が作ってあります (ready).'],
 ['V001355','隠す','V000429','手紙',CE,'手紙が隠してあります.'],
 ['V000138','切る','V000145','野菜',CE,'野菜が切ってあります (prepared).'],
 ['V001121','焼く','V000048','魚',CE,'魚が焼いてあります.'],
 ['V005689','炊く','V000044','ご飯',CE,'ご飯が炊いてあります.'],
 ['V001248','温める','V000141','料理',CE,'料理が温めてあります.'],
 ['V005646','茹でる','V000144','卵',CE,'卵が茹でてあります.'],
 ['V005600','磨く','V000119','靴',PR,'The Core Example is 歯を磨く, which is not a state left for others; 靴が磨いてあります is.'],
 ['V000996','直す','V000117','時計',CE,'時計が直してあります (repaired).'],
 ['V005489','揃える','V000119','靴',CE,'靴が揃えてあります (lined up at the entrance).'],
 ['V001800','結ぶ','V005442','ひも',CE,'ひもが結んであります.'],
 ['V003604','縛る','V000301','新聞',CE,'新聞がひもで縛ってあります (the example has 古新聞).'],
 ['V001782','留める','V000328','紙',CE,'紙がクリップで留めてあります.'],
 ['V001193','書き直す','V000392','作文',CE,'作文が書き直してあります.'],
 ['V002808','残す','V004496','メモ',PR,'The Core Example is about leftover food; メモが残してあります (a note left for someone) is the result-state use.']
].map(Object.freeze));
let cache=null;
function rows(){
 if(cache)return cache;
 const M=new Map(require('./master-vocabulary.js').entries.map(e=>[e.id,e])),cj=require('../conjugation-engine.js'),ex=coreExamples();
 cache=Object.freeze(ROWS.map(([vid,verb,oid,obj,source,reason])=>{
  const v=M.get(vid),o=M.get(oid);if(!v||v.japanese!==verb||!/^V[123]$/.test(v.pos))throw new Error('Not a Master verb: '+vid+' '+verb);
  if(!o||o.japanese!==obj||o.pos!=='N')throw new Error('Not a Master noun: '+oid+' '+obj);
  const s=ex(vid),inCe=!!s&&s.japanese.includes(obj);if((source===CE)!==inCe)throw new Error('Object source mismatch for '+verb+': '+source);
  const te=cj.generate(v).find(f=>f.id==='CF009');
  return Object.freeze({masterId:vid,verb,kana:v.kana,objectId:oid,object:obj,objectKana:o.kana,source,coreExample:s?s.japanese:'',te:te.surface,teKana:te.reading,reason,drafter});}));
 return cache;
}
// Primary Core Example of a Master word, from the example files the app loads.
function coreExamples(){
 const fs=require('fs'),html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
 const S=new Map(),P=new Map();
 for(const m of html.matchAll(/src="(data\/[^"?]*(?:examples|core-examples-coverage)[^"?]*\.js)/g)){const d=require(path.join(__dirname,'..',m[1]));
  for(const s of d.sentences||[])S.set(s.id,s);for(const l of d.links||[])if(l.role==='primary')P.set(l.vocabularyId,l.sentenceId);}
 return id=>S.get(P.get(id));
}
const sample=r=>frames.fill(frames.rows().find(f=>f.id==='F042-1'),{ja:r.object,kana:r.objectKana,v:r.te,vk:r.teKana,pre:r.pre,preKana:r.preKana,mid:r.mid,midKana:r.midKana});
// Owner decisions 2026-12-15 on V280-TEARU-SHEET-001: all 38 ACCEPT with notes; every verb and object kept. The notes that
// change the drill: 付ける shows the lighting spelling つけて and is a spelling variant of つける (row 12), so its sentence is
// not drilled twice; and where the owner gave a fuller sentence as the clearer one, its context is added (pre: before the
// noun; mid: between が and the verb). Claude's application of these is confirmed on V280-CONFIRM-SHEET-001.
const ctx=(pre,preKana,mid,midKana,note)=>({kind:'REVISED',row:Object.freeze({pre,preKana,mid,midKana}),note});
const CHANGED=Object.freeze({
 V000181:{kind:'REVISED',row:Object.freeze({te:'つけて',teKana:'つけて',variantOf:'V005712'}),note:'#13: lighting sense displayed つけて; spelling variant of つける (V005712), not drilled twice; both Master IDs kept.'},
 V000135:ctx('机の上に','つくえのうえに','','','#4: 机の上にかぎが置いてあります.'),
 V000538:ctx('壁に','かべに','','','#6: 壁に絵がかけてあります for fuller context; kana headword kept.'),
 V000179:ctx('ボトルに','ボトルに','','','#9: ボトルに水が入れてあります (water needs its container).'),
 V000645:ctx('庭に','にわに','','','#16: 庭に木が植えてあります.'),
 V001003:ctx('','','白く','しろく','#20: 壁が白く塗ってあります is the more complete example and matches the Core Example.'),
 V001800:ctx('靴の','くつの','','','#34: 靴のひもが結んであります is clearer.'),
 V003604:ctx('','','ひもで','ひもで','#35: 新聞がひもで縛ってあります is the clearer sample.'),
 V001782:ctx('','','クリップで','クリップで','#36: 紙がクリップで留めてあります gives a clear result.')});
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=table.inSheetOrder(rows(),r=>r.masterId,[['V280-TEARU-SHEET-001',0,38]],CHANGED));
const sheet=table.create({name:'tearu',schema:'V280-OWNER-TEARU-DECISIONS-1',sheetPrefix:'V280-TEARU-SHEET',store:path.join(__dirname,'v280-owner-tearu-decisions.json'),
 key:r=>r.masterId,snap:r=>[r.verb,r.kana,r.objectId,r.object],rows,dispositions:DISPOSITIONS,
 columns:[['master_id',r=>r.masterId],['verb',r=>r.verb],['kana',r=>r.kana],['object',r=>r.object],['object_id',r=>r.objectId],['object_source',r=>r.source],
  ['core_example',r=>r.coreExample],['sample',r=>sample(r).japanese],['claude_reason',r=>r.reason]]});
// Verb Master ID → {objectId, object, objectKana}; null while any row is open.
function byVerb(source){const eff=sheet.effective(source);if(!eff)return null;return Object.freeze(Object.fromEntries(eff.map(r=>[r.masterId,Object.freeze({objectId:r.objectId,object:r.object,objectKana:r.objectKana,te:r.te,teKana:r.teKana,
 pre:r.pre||'',preKana:r.preKana||'',mid:r.mid||'',midKana:r.midKana||'',variantOf:r.variantOf||null})])));}
module.exports=Object.freeze({...sheet,ROWS,CHANGED,DISPOSITIONS,drafter,rows,sample,byVerb});
