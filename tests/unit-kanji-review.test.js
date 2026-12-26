'use strict';
// Kanji forms in Units after the owner review (UNIT-KANJI-SHEET-001 and -002): decisions, generated data, meanings, and the real page.
const assert=require('assert'),fs=require('fs'),path=require('path'),chrome=require('./helpers/chrome-page.js');
const s=require('../scripts/unit-kanji-review.js'),d=s.store().decisions,corr=require('../web/data/v260-master-corrections.js');
const master=new Map(require('../web/data/master-vocabulary.js').entries.map(e=>[e.id,e]));
assert.deepStrictEqual(d,s.readSheets(),'the stored decisions are the returned sheets');
const count=a=>d.filter(x=>x.action===a).length;
assert.deepStrictEqual([d.length,new Set(d.map(x=>x.masterId)).size,count('KEEP'),count('CHANGE'),count('REMOVE')],[270,270,106,3,161]);
assert.strictEqual(fs.readFileSync(s.FORMS,'utf8'),s.formsFile(d),'the forms file is generated from the decisions');
require('../web/data/unit-kanji-forms.js');const forms=globalThis.JapaneseUnitKanjiForms;
assert.strictEqual(Object.keys(forms).length,109);
assert.deepStrictEqual([forms.V000530,forms.V000532,forms.V004637],['叔父さん／伯父さん','叔母さん／伯母さん','餡子']);
// Every note that gives a replacement meaning is applied verbatim, and nothing else is.
const rows=corr.rows.filter(r=>r.ref.startsWith('UNIT-KANJI-SHEET-')),noted=d.filter(x=>/meaning_(en|zh_tw): /.test(x.ownerNote));
assert.strictEqual(rows.length,16);assert.deepStrictEqual(rows.map(r=>r.masterId).sort(),noted.map(x=>x.masterId).sort());
for(const r of rows){const x=d.find(y=>y.masterId===r.masterId);assert.strictEqual(r.ref,x.sheetId+'#'+x.sheetRow);
 assert(x.ownerNote.includes('meaning_'+(r.lang==='en'?'en':'zh_tw')+': '+r.to+'.'),r.ref+' is the owner\'s text');
 assert.strictEqual(corr.apply(master.get(r.masterId)).meanings[r.lang],r.to);}
// The usage hints: the owner's answers, with five rewrites, are what the page gets.
const answers=JSON.parse(fs.readFileSync(s.LABEL_STORE,'utf8')).decisions,labels=s.labels();
assert.deepStrictEqual(answers,s.readConfirm());assert.deepStrictEqual({...globalThis.JapaneseUnitKanjiSense},labels);
assert.deepStrictEqual(answers.filter(x=>x.text.join()!==x.draft.join()).map(x=>x.sheetRow),[3,4,5,8,9]);
assert.strictEqual(labels.V000532[0],'僅用於姑姑、阿姨等親屬稱謂（含姻親）；泛指中年女性時，通常寫成「おばさん」。');
assert.strictEqual(labels.V005861[0],'主要用於團體、組織的名稱；不用於高爾夫球桿');
// On real cards: words marked hard today are practised by typing the Japanese for the meaning.
const TYPED=[['V000532','伯母さん','right'],['V000532','叔母さん','right'],['V000532','叔母さん／伯母さん','wrong'],['V000574','直ぐに','wrong'],['V000574','すぐに','right'],['V004637','餡子','right'],['V005304','仕舞う','right'],['V003845','只','right']];
(async()=>{
 const removed=d.filter(x=>x.action==='REMOVE').map(x=>x.masterId);
 const page=await chrome(async({run,open})=>{
  const first=await run(`({forms:Object.keys(JapaneseUnitKanjiForms).length,meaning:vocab.find(v=>v.id==='V006292').meanings.en,
   none:${JSON.stringify(removed)}.filter(id=>{const v=vocab.find(x=>x.id===id);return /[\u4E00-\u9FFF]/.test(headword(v)+v.japanese+alternateSpellings(v).map(a=>a.spelling).join(''))})})`);
  const cards=[];
  for(const [id,text] of TYPED){
   await run(`(()=>{const E=JapaneseUnitStudyEngine,s=E.empty(),day=E.dayOf(new Date());E.openDay(s,E.buildUnits(vocab),day);E.learn(s,'${id}',day);E.noteHard(s,'${id}');s.settings.mode='type';s.settings.direction='zh-ja';localStorage.clear();localStorage.setItem('japanese-engine-unit-study-v1',JSON.stringify(s));})()`);
   await open();
   cards.push(await run(`(()=>{const s=document.querySelector('#locale');s.value='bi';s.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('.tabs button[data-view="units"]').click();
    const root=document.querySelector('#units'),click=a=>root.querySelector('[data-act="'+a+'"]').click();
    root.querySelector('[data-act="start"][data-part="hard"]').click();
    const asked=root.textContent;root.querySelector('#usType').value='${text}';click('check');
    const card=root.querySelector('.us-card'),m=card.querySelector('.us-msg'),k=card.querySelector('.us-kanji [lang=ja]');
    return {result:m.classList.contains('ok')?'right':'wrong',kanji:k?k.textContent:'',asked,after:card.textContent};})()`));}
  return {first,cards};});
 assert.deepStrictEqual(page.first,{forms:109,meaning:'garlic',none:[]});
 page.cards.forEach((c,i)=>{const [id,text,want]=TYPED[i],label=labels[id],name=id+' '+text;
  assert.strictEqual(c.result,want,name);assert.strictEqual(c.kanji,forms[id]||'',name);
  if(!forms[id])assert(c.after.includes('沒有常用的漢字寫法'),name);
  if(label)for(const t of label){assert(!c.asked.includes(t),name+': the question must not show the hint');assert(c.after.includes(t),name+': the answer shows the hint');}});
 console.log('PASS: Units kanji review: 270 decisions (106 keep, 3 change, 161 remove), 9 usage hints, 16 meaning corrections, 8 typed cards');
})().catch(e=>{console.error(e);process.exitCode=1;});
