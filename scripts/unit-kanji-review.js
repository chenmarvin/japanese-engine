'use strict';
// Owner review of the kanji forms shown in Units (UNIT-KANJI-SHEET-001 and -002; every row ACCEPT, 2026-12-26).
// Usage: node scripts/unit-kanji-review.js import <reviewDate> | confirm-sheet | import-confirm <reviewDate> | build
//   import         stores the owner's decisions (web/data/unit-kanji-decisions.json; never overwritten)
//   build          writes web/data/unit-kanji-forms.js from the stored decisions and the sense labels below
//   import-confirm stores the owner's answers on the sense labels (web/data/unit-kanji-label-decisions.json; never overwritten)
//   confirm-sheet  writes UNIT-KANJI-CONFIRM-SHEET-001 with the sense labels (never overwritten)
// A note overrides the recommendation it was written on: "recommendation: REMOVE" removes the form, "suggested_kanji: X" replaces it.
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),dir=path.join(root,'docs/reviews/owner-sheets');
const ratification=require('../web/data/v170-owner-ratification.js');
const SHEETS=['UNIT-KANJI-SHEET-001','UNIT-KANJI-SHEET-002'],CONFIRM='UNIT-KANJI-CONFIRM-SHEET-001';
const STORE=path.join(root,'web/data/unit-kanji-decisions.json'),FORMS=path.join(root,'web/data/unit-kanji-forms.js'),LABEL_STORE=path.join(root,'web/data/unit-kanji-label-decisions.json');
// Where the owner's note limits a form to part of the word's meaning, the card says so. These are Claude's drafts, as issued on the
// confirm sheet: [zh-TW, en]. labels() gives the accepted texts, with the owner's rewrites.
const LABELS=Object.freeze({
 V000077:['用於「很好地」；「常常」寫假名','for "well"; "often" is written in kana'],
 V000203:['用於「舉起」；「給」通常寫假名','for "raise"; "give" is usually written in kana'],
 V000530:['僅用於親屬；泛指中年男性時寫假名','only for relatives; a middle-aged man in general is written in kana'],
 V000532:['僅用於親屬；泛指中年女性時寫假名','only for relatives; a middle-aged woman in general is written in kana'],
 V003845:['主要用於「免費」；其他意思寫假名','mainly for "free of charge"; other meanings are written in kana'],
 V005304:['用於「收起來、結束」；「～てしまう」寫假名','for "put away" and "finish"; ～てしまう is written in kana'],
 V005611:['用於「現在」；「我回來了」寫假名','for "now"; "I\'m home" is written in kana'],
 V005861:['主要用於團體、組織的名稱；不用於高爾夫球桿','mainly in names of clubs and organizations; not for a golf club'],
 V006338:['用於祖母；泛指老太太時寫假名','for a grandmother; an old lady in general is written in kana']});
function readConfirm(){const file=path.join(dir,CONFIRM+'.csv'),[h,...rows]=ratification.parseCsv(fs.readFileSync(file,'utf8')),issued=confirmRows();
 if(h.join()!==CONFIRM_COLUMNS.join()||rows.length!==issued.length)throw new Error(CONFIRM+' has another layout');
 return rows.map((c,i)=>{const n=c[9],ref=CONFIRM+'#'+c[1];
  if(c.slice(0,8).join('\n')!==issued[i].slice(0,8).join('\n'))throw new Error(ref+' differs from the issued row');
  if(c[8]!=='ACCEPT')throw new Error(ref+' needs handling: '+c[8]);
  // "zh_tw: <text>; en: <text>. <remark>": the replacement texts, taken as written.
  const zh=/zh_tw: (.+?); en: /.exec(n),en=LABEL_EN[c[2]];if(en&&!n.includes(' en: '+en))throw new Error(ref+': the English text is not in the note');
  if(/with correction/.test(n)!==!!en)throw new Error(ref+': unhandled correction');
  return {sheetId:CONFIRM,sheetRow:+c[1],masterId:c[2],decision:c[8],draft:[c[5],c[6]],text:[zh?zh[1]:c[5],en||c[6]],ownerNote:n};});}
// Where the owner's English text ends and the remark begins cannot be read from the note, so the texts are listed here and checked against it.
const LABEL_EN={
 V000530:'For an uncle (including by marriage); use おじさん in kana when referring to a middle-aged man in general.',
 V000532:'For an aunt (including by marriage); use おばさん in kana when referring to a middle-aged woman in general.',
 V003845:"只 can mean 'free of charge' or 'only; merely'. ただ is the usual spelling in everyday usage; タダ is also common for 'free of charge'.",
 V005861:'Mainly used in the names of clubs and organizations; not for the golf club used to hit a ball.',
 V006338:"For an affectionate reference to one's grandmother; when referring to or addressing an elderly woman in general, use おばあちゃん in kana."};
function labels(){return Object.fromEntries(JSON.parse(fs.readFileSync(LABEL_STORE,'utf8')).decisions.map(d=>[d.masterId,d.text]));}
const HEADER=['sheet_id','row','master_id','jlpt','word','pos','meaning_zh_tw','meaning_en','current_kanji','recommendation','suggested_kanji','reason','owner_decision','owner_note'];
function decide(r){
 if(r.owner_decision!=='ACCEPT')throw new Error(r.sheet_id+'#'+r.row+' needs handling: '+r.owner_decision);
 const said=/(?:^|[;.,] ?)(?:Accept with correction; )?(?:original recommendation: KEEP; )?recommendation: (REMOVE|CHANGE)\b/.exec(r.owner_note),action=said?said[1]:r.recommendation;
 const given=/suggested_kanji: ([^\s.;(]+)/.exec(r.owner_note),form=action==='REMOVE'?'':action==='CHANGE'?(given?given[1]:r.suggested_kanji):r.current_kanji;
 if(!['KEEP','CHANGE','REMOVE'].includes(action)||(action!=='REMOVE'&&!form))throw new Error(r.sheet_id+'#'+r.row+' has no form');
 return {sheetId:r.sheet_id,sheetRow:+r.row,masterId:r.master_id,word:r.word,from:r.current_kanji,recommendation:r.recommendation,decision:r.owner_decision,action,form,ownerNote:r.owner_note};}
function readSheets(){return SHEETS.flatMap(id=>{const [h,...rows]=ratification.parseCsv(fs.readFileSync(path.join(dir,id+'.csv'),'utf8'));
 if(h.join()!==HEADER.join())throw new Error(id+' has other columns');return rows.map(c=>decide(Object.fromEntries(h.map((k,i)=>[k,c[i]]))));});}
function store(){return JSON.parse(fs.readFileSync(STORE,'utf8'));}
function formsFile(decisions){
 const final=labels();
 const kept=decisions.filter(d=>d.form).sort((a,b)=>a.masterId<b.masterId?-1:1),ids=new Set(kept.map(d=>d.masterId));
 for(const id of Object.keys(final))if(!ids.has(id))throw new Error('Label without a form: '+id);
 const q=x=>"'"+x.replace(/\\/g,'\\\\').replace(/'/g,"\\'")+"'",lines=[];
 for(let i=0;i<kept.length;i+=6)lines.push('  '+kept.slice(i,i+6).map(d=>d.masterId+':'+q(d.form)).join(','));
 return `// Generated by scripts/unit-kanji-review.js. Do not edit by hand.
// Kanji forms for words the corpus keeps in kana, shown in Units next to the kana. Display only: Master Vocabulary is unchanged.
// JMdict spellings, reviewed by the owner on UNIT-KANJI-SHEET-001 and -002 (2026-12-26). "／" separates two forms.
globalThis.JapaneseUnitKanjiForms=Object.freeze({
${lines.join(',\n')}
});
// How the form is used, where it does not fit every meaning; accepted on UNIT-KANJI-CONFIRM-SHEET-001 (2026-12-26): [zh-TW, en].
globalThis.JapaneseUnitKanjiSense=Object.freeze({
${Object.entries(final).map(([id,t])=>'  '+id+':['+t.map(q).join(',')+']').join(',\n')}
});
`;}
const CONFIRM_COLUMNS=['sheet_id','row','master_id','word','kanji','zh_tw','en','your_note_on','owner_decision','owner_note'];
function confirmRows(){const by=new Map(store().decisions.map(d=>[d.masterId,d]));
 return Object.entries(LABELS).map(([id,t],i)=>{const d=by.get(id);return [CONFIRM,String(i+1),id,d.word,d.form,...t,d.sheetId+' row '+d.sheetRow,'',''];});}
const csv=x=>/[",\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x;
if(require.main===module){const [a,date]=process.argv.slice(2);
 if(a==='import'&&/^\d{4}-\d\d-\d\d$/.test(date||'')){const decisions=readSheets();
  fs.writeFileSync(STORE,JSON.stringify({schema:'UNIT-KANJI-DECISIONS-1',reviewerType:'OWNER',reviewDate:date,decisions},null,1)+'\n',{flag:'wx'});console.log('stored '+decisions.length);}
 else if(a==='import-confirm'&&/^\d{4}-\d\d-\d\d$/.test(date||'')){const decisions=readConfirm();
  fs.writeFileSync(LABEL_STORE,JSON.stringify({schema:'UNIT-KANJI-LABEL-DECISIONS-1',reviewerType:'OWNER',reviewDate:date,decisions},null,1)+'\n',{flag:'wx'});console.log('stored '+decisions.length);}
 else if(a==='build'){fs.writeFileSync(FORMS,formsFile(store().decisions));console.log('built '+path.relative(root,FORMS));}
 else if(a==='confirm-sheet'){const f=path.join(dir,CONFIRM+'.csv');fs.writeFileSync(f,'\ufeff'+[CONFIRM_COLUMNS,...confirmRows()].map(r=>r.map(csv).join(',')).join('\r\n')+'\r\n',{flag:'wx'});console.log('wrote '+path.relative(root,f));}
 else{console.error('Usage: import <YYYY-MM-DD> | confirm-sheet | import-confirm <YYYY-MM-DD> | build');process.exitCode=2;}}
module.exports={readSheets,decide,store,formsFile,LABELS,LABEL_STORE,labels,readConfirm,FORMS,HEADER,CONFIRM,CONFIRM_COLUMNS,confirmRows};
