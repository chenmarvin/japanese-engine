'use strict';
// v3.50 AC-F35-001-05: V350-UI-SHEET-001, the owner's check of the Context drills interface text, with screenshots.
// Usage: node scripts/v350-ui-sheet.js sheet | screenshots   (the sheet is never overwritten; screenshots are)
// The sheet was issued with Claude's drafts and returned 2026-12-26; the texts here are the accepted ones.
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),dir=path.join(root,'docs/reviews/owner-sheets');
const c=require('../web/context-drills.js'),ID='V350-UI-SHEET-001';
const VALUES={count:{n:141},progress:{done:37,total:141,correct:30}};
const WHERE={choice:'Button: the fourth choice in Practice',scope:'Label of the selector',all:'First entry of the selector (all 390 items)',count:'After each entry of the selector (example: 141 items)',
 note:'Line under the selector',progress:'Progress line (example: 37 of 141 practised, 30 last answered correctly)'};
const GUIDE=['練習動詞與形容詞的變化及文法；「情境練習」透過具體情境練習文法句型。搭配單元學習效果更佳。','Practise verb and adjective forms and grammar. Use Context drills to practise grammar patterns in specific situations. These exercises work best alongside the Units.'];
const START=['每輪順序固定；進入時從第一題還沒練習過的題目開始，全部練習過後再從第一題開始。','The order of a round is fixed. It opens at the first question not practised yet, and at question 1 once all have been practised.'];
const COLUMNS=['sheet_id','row','item_id','kind','where','zh_tw','en','bilingual','owner_decision','owner_note'];
function rows(){
 const guide=fs.readFileSync(path.join(root,'web/usage-guide.js'),'utf8');for(const x of GUIDE)if(!guide.includes(x))throw new Error('The guide text differs from the sheet: '+x);
 const list=[...Object.keys(c.LABELS).map(k=>[k,'LABEL',WHERE[k],c.text(k,'zh-TW',VALUES[k]),c.text(k,'en',VALUES[k]).trim(),k==='count'?'(as in Chinese)':c.text(k,'bi',VALUES[k])]),
  ['guide-practice','LABEL','How to use tab: the Practice row (changed)',...GUIDE,GUIDE.join(' / ')],
  ['round-start','BEHAVIOUR','Not shown on screen: where a round opens',...START,'']];
 return list.map((r,i)=>[ID,String(i+1),...r,'','']);}
const csv=x=>/[",\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x;
function sheet(){const file=path.join(dir,ID+'.csv');fs.writeFileSync(file,'\ufeff'+[COLUMNS,...rows()].map(r=>r.map(csv).join(',')).join('\r\n')+'\r\n',{flag:'wx'});return path.relative(root,file);}
async function screenshots(){
 const chrome=require('../tests/helpers/chrome-page.js'),out=path.join(dir,ID);fs.mkdirSync(out,{recursive:true});
 const take=(name,locale,size)=>chrome(async({run,shot})=>{
  await run(`(()=>{const s=document.querySelector('#locale');s.value='${locale}';s.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('.tabs button[data-view="practice"]').click();document.querySelector('#practiceContext').click();
   const p=document.querySelector('#practiceContextScope');p.value='GP000045';p.dispatchEvent(new Event('change'));document.querySelector('#practiceAnswer').value=practiceExercise().answer;document.querySelector('#practiceCheck').click();scrollTo(0,0)})()`);
  await shot(path.join(out,name+'.png'));
  return run('[document.documentElement.scrollWidth,innerWidth]');},size);
 const names=[['zh-TW','zh-TW',{}],['en','en',{}],['bilingual','bi',{}],['bilingual-phone','bi',{width:390,height:1000,mobile:true}]];
 return Promise.all(names.map(async([n,l,s])=>n+' '+(await take(n,l,s)).join('/')));}
if(require.main===module){const a=process.argv[2];(async()=>console.log(a==='sheet'?sheet():a==='screenshots'?(await screenshots()).join('\n'):(process.exitCode=2,'Usage: sheet | screenshots')))().catch(e=>{console.error(e);process.exitCode=1;});}
module.exports={rows,COLUMNS,ID};
