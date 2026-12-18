'use strict';
// v2.10 F21-001 — N3 grammar pattern inventory (AC-F21-001-01 .. 05). AI-proposed by Claude Opus 5.5
// (claude-opus-5-5) on 2026-12-07. There is no official N3 grammar list (the JLPT has published none since 2010):
// the candidates are commonly taught N3-level patterns chosen by judgement, and no outside list is cited as authority.
// Each candidate is ranked by evidence the repository can show:
//   coreExamples  — Core Examples (S000001–S003750) whose Japanese matches the candidate's search pattern;
//   usageNotes    — owner-ratified usage notes (v1.80, v2.00) whose text matches it;
//   teachingNotes — v2.00 teaching notes (owner guidance recorded for v2.10) whose text matches it.
// The counts come from a plain text search and are approximate: they are evidence for ranking, not detection rules
// (F21-002 writes and tests the detection rule for each selected pattern). The owner chooses the patterns on
// V210-GRAMMAR-SELECTION-SHEET-001 (SELECT / NOT NOW / REVISE); only owner SELECT rows get GP IDs (OD-1, OD-2).
const crypto=require('crypto'),fs=require('fs'),path=require('path');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-07'});
// generation: the controlled conjugation forms a generator would consume, or null with the reason it is detection-only
// (AC-F21-002-03/04). Last column: for a generative candidate, an existing GP pattern that covers part of it (or null);
// for a detection-only candidate (generation null), the reason it cannot be generated.
// [key, patternJa, meaning en, meaning zh-TW, search pattern (RegExp source), generation, overlap]
const CANDIDATES=[
 ['youNiSuru','Vる／Vない＋ようにする','try to / make a point of (doing or not doing) ~','盡量～／設法（不）～','(?:る|ない|う|く|ぐ|す|つ|ぬ|ぶ|む)ようにし','CF001,CF003',null],
 ['youNiNaru','Vる／Vれる＋ようになる','come to (be able to) ~; reach the point where ~','變得（能）～／開始會～','(?:る|ない|う|く|ぐ|す|つ|ぬ|ぶ|む)ようにな','CF001,CF010',null],
 ['tameNiPurpose','Vる／Nの＋ために','in order to ~ / for the sake of ~','為了～','(?:る|う|く|ぐ|す|つ|ぬ|ぶ|む|の)ために','CF001',null],
 ['kotoNiNaru','Vる／Vない＋ことになる','it has been decided that ~ / it turns out that ~','（被）決定～／結果變成～','ことにな','CF001,CF003','GP000029 ～ことにする (one\'s own decision)'],
 ['teShimau','Vて＋しまう','end up doing ~ / do ~ completely (often with regret)','～完了／不小心～了','(?:て|で)しま|ちゃ(?:う|った)|じゃ(?:う|った)','CF009',null],
 ['teOku','Vて＋おく','do ~ in advance / leave ~ as it is','事先～／先～好','(?:て|で)(?:おく|おき|おい|おこ)','CF009',null],
 ['teAru','他動詞Vて＋ある','~ has been done (and the result remains)','（某人）已經～好了（結果狀態）','(?:て|で)あ(?:る|り|っ)',null,'needs transitivity, which Master does not record'],
 ['kotoGaAruSometimes','Vる／Vない＋ことがある','sometimes ~ / there are times when ~','有時會～','(?:る|ない|う|く|ぐ|す|つ|ぬ|ぶ|む)ことがあ','CF001,CF003',null],
 ['souDaAppearance','Vます-stem／A-stem＋そうだ','look like ~ / seem about to ~','看起來好像～／快要～了','(?:[いきしちにひみりぎじびえけせてねへめれげべ]|し)そう(?:だ|です|な|に)','CF002 (masu-stem)',null],
 ['souDaHearsay','普通形＋そうだ','I hear that ~ / they say ~','聽說～','(?:る|た|だ|い|ない)そう(?:だ|です)',null,'the same surface as other そう uses; detection-only until a reliable rule exists'],
 ['rashii','普通形＋らしい','it seems that ~ / apparently ~','好像～／似乎～','らしい',null,'attaches to whole clauses; also a suffix (男らしい)'],
 ['youDa','普通形＋ようだ／みたいだ','it seems / it looks like ~','好像～／似乎～','ようだ|ようです|ような|みたい',null,'attaches to whole clauses'],
 ['hazuDa','普通形＋はずだ','~ should be the case / is expected to ~','應該～','はず','CF001,CF005',null],
 ['wakeDewaNai','普通形＋わけではない','it does not mean that ~ / not necessarily ~','並不是～','わけ',null,'attaches to whole clauses'],
 ['taBakari','Vた＋ばかり','have just done ~','剛剛～','たばかり|だばかり','CF005',null],
 ['uchiNi','Vる／Vている／Vない＋うちに','while ~ / before ~ changes','趁～的時候','うちに',null,'meaning depends on the predicate (state vs negative)'],
 ['aidaNi','Vている／Nの＋間（に）','while ~ / during ~','在～的期間','(?:の|る|た|い)間(?:に|、)(?!合)',null,'間 is also an ordinary noun'],
 ['niYotte','Nによって／Nによる','by means of ~ / depending on ~ / by (an agent)','根據～／由於～／依～而','によ(?:って|り|る)',null,'noun pattern; several meanings'],
 ['niYoruTo','Nによると／Nによれば','according to ~','根據～（的說法）','によると|によれば',null,'noun pattern'],
 ['niTaishite','Nに対して','towards ~ / in contrast to ~','對於～／與～相對','に対し|に対する',null,'noun pattern'],
 ['niTotte','Nにとって','for ~ / from the standpoint of ~','對～來說','にとって',null,'noun pattern'],
 ['toTomoNi','Nと共に／Vると共に','together with ~ / as ~ changes','和～一起／隨著～','と(?:とも|共)に',null,'noun or clause pattern'],
 ['okageDe','普通形／Nの＋おかげで','thanks to ~','多虧～','おかげ',null,'attaches to clauses and nouns'],
 ['seiDe','普通形／Nの＋せいで','because of ~ (something bad)','都怪～／由於～（不好的原因）','せいで|せいだ|せいか',null,'attaches to clauses and nouns'],
 ['baHodo','Vば＋Vる＋ほど','the more ~, the more ~','越～越～','ば[^。、]{0,6}ほど','CF016,CF001',null],
 ['zuNi','Vない-stem＋ずに','without doing ~','不～（就）／沒有～而','ずに','CF003',null],
 ['saseteKudasai','使役Vて＋ください','please let me ~','請讓我～','させてくださ|せてくださ','CF012',null],
 ['niUkemi','Nに＋V（ら）れる（受身）','be ~ed by N (the passive, including the adverse passive: something unwelcome done to one)','被N～（被動，包括受害的被動）','に[^。、]{0,12}(?<!生ま|含ま|耐え)(?:られ|され|まれ|われ|かれ|たれ|ばれ)(?:た|る|ました|ます)','CF011',null],
 ['teHoshii','Vて＋ほしい','I want (someone) to ~','希望（別人）～','(?:て|で)ほし','CF009',null],
 ['tabiNi','Vる／Nの＋たびに','every time ~','每次～','たびに',null,'attaches to clauses and nouns'],
 ['saichuuNi','Vている／Nの＋最中に','in the middle of ~','正在～的時候','最中',null,'attaches to clauses and nouns'],
 ['tokoroDa','Vる／Vている／Vた＋ところだ','be about to ~ / be in the middle of ~ / have just ~','正要～／正在～／剛～','(?:る|ている|でいる|た|だ)ところ(?:だ|です)','CF001,CF009,CF005','GP000034 もう少しで～ところ (near event)'],
];
const EXCLUDED_OVERLAPS=Object.freeze({
 'について':'already GP000020 Nについて',
 'として':'already GP000027 ～として',
 'ことにする':'already GP000029 ～ことにする',
});
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
function coreSentences(){
 const web=path.join(__dirname,'..'),html=fs.readFileSync(path.join(web,'index.html'),'utf8');
 const files=[...html.matchAll(/src="(data\/[^"?]*(?:examples|core-examples-coverage)[^"?]*\.js)/g)].map(m=>m[1]);
 const out=new Map();
 for(const f of files)for(const s of require(path.join(web,f)).sentences||[])if(/^S\d{6}$/.test(s.id)&&s.id<='S003750')out.set(s.id,s.japanese); // Core Examples as at v2.10 (S000001–S003750)
 return out;
}
function usageTexts(){
 const t=[];
 for(const m of ['./v180-usage-notes.js','./v200-usage-notes.js'])for(const r of require(m).accepted())t.push(r.zhTW+'\n'+r.en);
 return t;
}
let cache=null;
function prepare(){
 if(cache)return cache;
 const core=coreSentences(),usage=usageTexts(),teaching=require('./v200-effective-entries.js').prepare().guidance.map(n=>n.note);
 const keys=new Set();
 const rows=CANDIDATES.map(([key,patternJa,en,zh,search,generation,overlap],order)=>{
  if(keys.has(key))throw new Error('Duplicate inventory key '+key);keys.add(key);
  if(!patternJa||!en||!zh)throw new Error('Candidate text missing: '+key);
  const re=new RegExp(search);
  let coreExamples=0;for(const j of core.values())if(re.test(j))coreExamples++;
  const usageNotes=usage.filter(t=>re.test(t)).length,teachingNotes=teaching.filter(t=>re.test(t)).length;
  const gen=generation&&/^CF\d{3}/.test(generation)?generation:null;
  return {key,order,patternJa,en,zhTW:zh,search,coreExamples,usageNotes,teachingNotes,evidence:coreExamples+usageNotes+teachingNotes,
   generation:gen,detectionOnlyReason:gen?null:overlap,overlap:gen?overlap:null};
 });
 // Rank: total evidence, then generative before detection-only, then inventory order.
 const ranked=[...rows].sort((a,b)=>b.evidence-a.evidence||(b.generation?1:0)-(a.generation?1:0)||a.order-b.order).map((r,i)=>({...r,rank:i+1}));
 cache=freeze({schema:'V210-GRAMMAR-INVENTORY-1',drafter,coreSentences:core.size,ratifiedUsageNotes:usage.length,teachingNotes:teaching.length,
  excludedOverlaps:EXCLUDED_OVERLAPS,candidates:ranked});
 return cache;
}
function snapshot(r){return crypto.createHash('sha256').update(JSON.stringify([r.key,r.patternJa,r.en,r.zhTW,r.generation,r.detectionOnlyReason,r.overlap])).digest('hex');}
module.exports=Object.freeze({drafter,CANDIDATES:freeze(CANDIDATES.map(c=>[...c])),EXCLUDED_OVERLAPS,prepare,snapshot});
