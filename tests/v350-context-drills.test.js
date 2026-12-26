'use strict';
// v3.50 F35-001 (Context drills: scopes, rounds, the drills themselves) and F35-003 (item-level progress), without the page.
const assert=require('assert'),g=require('../web/grammar-engine.js'),c=require('../web/context-drills.js'),pe=require('../web/practice-engine.js');
const pats=require('../web/grammar-patterns.js'),pr=require('../web/progress-engine.js'),re=require('../web/rule-explanation.js');
const limits=require('../web/data/v230-verb-limits-browser.js').limits,byId=new Map(require('../web/data/master-vocabulary.js').entries.map(v=>[v.id,v]));
// The list is exactly the accepted v3.00, v3.20 and v3.30 items.
const expected=[...g.V300_IDS.flatMap(id=>g.V300_VARIANTS[id]),...g.V320_IDS.flatMap(id=>g.V320_VARIANTS[id])].sort();
assert.strictEqual(expected.length,390);assert.deepStrictEqual(g.CONTEXT_ITEMS.map(x=>x.id).sort(),expected);
const scopes=c.scopes(g);assert.strictEqual(scopes.length,17);assert.deepStrictEqual(scopes[0],{id:'ALL',count:390});
assert.strictEqual(scopes.slice(1).reduce((n,x)=>n+x.count,0),390);
for(const s of scopes){
 const r=c.round(g,s.id);assert.strictEqual(new Set(r.map(x=>x.id)).size,s.count,s.id+': each item once');assert.strictEqual(r.length,s.count);
 assert.deepStrictEqual(c.round(g,s.id),r,'the same round every time');
 r.forEach((x,i)=>{if(i)assert.notStrictEqual(x.masterId,r[i-1].masterId,s.id+': a word is not repeated at once');if(s.id!=='ALL')assert.strictEqual(x.patternId,s.id);});}
assert.throws(()=>c.round(g,'GP000001'),/No context items/);
// "All patterns" mixes patterns from the start: every pattern with 14 or more items is met in the first tenth or so.
const first=new Set(c.round(g).slice(0,40).map(x=>x.patternId));for(const s of scopes.slice(1))if(s.count>=14)assert(first.has(s.id),s.id);
// Every item in both languages: its own variant, the situation and meaning in the prompt, an accepted answer, a rule explanation.
let state=pr.empty();
for(const item of c.round(g)){
 const v=byId.get(item.masterId),made=g.apply(v,item.patternId,{limits,variant:item.id});
 for(const locale of ['zh-TW','en']){const x=pe.createGrammarRecall(v,g,pats,item.patternId,locale,{limits,variant:item.id});
  assert.strictEqual(x.contextItemId,item.id);assert.strictEqual(x.grammarVariant,item.id);assert.strictEqual(x.answer,made.surface);
  for(const part of [made.contextJa,made.hintJa,locale==='en'?made.translationEn:made.translationZhTW,locale==='en'?made.instructionEn:made.instructionZhTW])if(part)assert(x.prompt.includes(part),item.id+' '+part);
  assert(pe.check(x,x.answer).correct);assert.strictEqual(re.resolve(x,v).status,'applicable',item.id);
  if(locale==='en')state=pr.record(state,x,{correct:item.id!=='V330P001',day:1});}}
const ironic=g.apply(byId.get(g.CONTEXT_ITEMS.find(x=>x.id==='V320C040').masterId),'GP000055',{limits,variant:'V320C040'});assert(ironic.instructionEn&&ironic.instructionZhTW,'the ironic おかげで item keeps its label');
// Progress: the ID is recorded, the last answer counts, and other or older attempts are neither changed nor counted.
assert.deepStrictEqual(c.progressOf(c.round(g),state),{done:390,correct:389,total:390});
const own=c.round(g,'GP000045');assert.deepStrictEqual(c.progressOf(own,null),{done:0,correct:0,total:141});assert.strictEqual(c.startIndex(own,null),0);
const answer=(s,item,correct)=>pr.record(s,pe.createGrammarRecall(byId.get(item.masterId),g,pats,item.patternId,'en',{limits,variant:item.id}),{correct,day:2});
let s=answer(answer(answer(pr.empty(),own[0],true),own[1],true),own[0],false);
assert.deepStrictEqual(c.progressOf(own,s),{done:2,correct:1,total:141});assert.strictEqual(c.startIndex(own,s),2);assert.strictEqual(c.startIndex(c.round(g),state),0,'a finished round starts again');
const ordinary=pr.record(null,pe.createGrammarRecall(byId.get('V000001'),g,pats,'GP000001','en'),{correct:true,day:3}).attempts[0];
assert(!('contextItemId' in ordinary),'only present for a context item');
const old=JSON.parse(JSON.stringify({attempts:[ordinary]}));assert.deepStrictEqual(c.progressOf(own,old),{done:0,correct:0,total:141});
const next=answer(old,own[0],true);assert.deepStrictEqual(next.attempts[0],old.attempts[0]);assert.strictEqual(next.attempts[1].contextItemId,own[0].id);
// The new field changes no analytics, mastery or summary output (AC-F35-003-03).
const bare={attempts:state.attempts.map(({contextItemId,...a})=>a)},same=f=>assert.deepStrictEqual(f(state),f(bare));
same(x=>pr.summary(x));same(x=>require('../web/learning-analytics.js').summary(x,2));same(x=>require('../web/learning-weakness-analytics.js').summarize(x));
same(x=>require('../web/mastery-engine.js').summary([...byId.values()],x,2*86400000));
// Rounds (owner, V350-UI-SHEET-001#8): a later round resumes too, whatever the cumulative counts say.
{const set=c.round(g,'GP000049');assert.strictEqual(set.length,3);
 // Runs the page's rule: open, then a list of 'a' (answer), 'w' (wrong answer), 'n' (Next), 'v' (leave and come back).
 const play=(items,steps)=>{let p=pr.empty(),i=c.startIndex(items,p),answered=false;const seen=[i];
  for(const x of steps){if(x==='a'||x==='w'){p=answer(p,items[i],x==='a');answered=true;}else{i=x==='n'?c.nextIndex(items,p,i,answered):c.startIndex(items,p);answered=false;seen.push(i);}}
  return{seen:seen.join(''),progress:c.progressOf(items,p)};};
 assert.strictEqual(play(set,'anananananan').seen,'0120120','round after round in the same order');
 assert.strictEqual(play(set,'ananananv').seen,'012011','the second round resumes at its own place');
 assert.deepStrictEqual(play(set,'anananan').progress,{done:3,correct:3,total:3},'the counts stay cumulative');
 assert.strictEqual(play(set,'nananan').seen,'01201','a question passed over comes back before the round ends');
 assert.strictEqual(play(set,'anwanan').seen,'0120','a wrong answer and its retry are one question');
 assert.strictEqual(play(set,'ananwanan').seen,'01201','a retry of the last question does not open the next round');
 assert.strictEqual(play(set,'ananav').seen,'0120','coming back after a finished round opens at question 1');
 assert.strictEqual(play(set,'nnnn').seen,'01201','Next alone still moves on');
 const two=c.round(g,'GP000029');assert.strictEqual(play(two,'nananananan').seen,'0101010','question 1 answered last is not shown twice in a row, and Next is never stuck');
 // Two rounds of 15 questions with a new visit after each answer: every question once per round, in order.
 const all=c.round(g);let p=pr.empty(),order=[];for(let k=0;k<30;k++){const i=c.startIndex(own.slice(0,15),p);order.push(i);p=answer(p,own[i],true);}
 assert.deepStrictEqual(order,[...Array(15).keys(),...Array(15).keys()]);
 let i=c.startIndex(all,state);assert.strictEqual(i,0);i=c.nextIndex(all,answer(state,all[0],true),0,true);assert.strictEqual(i,1);
}
// The owner's texts, verbatim, from the returned sheet.
{const d=new Map(require('../web/data/v350-owner-ui-decisions.json').decisions.map(x=>[x.itemId,x])),guide=require('fs').readFileSync(require('path').join(__dirname,'../web/usage-guide.js'),'utf8');
 assert.strictEqual(d.size,8);assert([...d.values()].every(x=>x.decision==='ACCEPT'));
 const v={done:37,total:141,correct:30};for(const k of ['note','progress'])for(const [l,f] of [['zh-TW','zh_tw'],['en','en'],['bi','bilingual']])assert(d.get(k).ownerNote.includes(f+': '+c.text(k,l,v)),k+' '+l);
 const [,zh,en]=/zh_tw: (.*?); en: (.*?); bilingual: /.exec(d.get('guide-practice').ownerNote);assert(guide.includes(zh)&&guide.includes(en));}
for(const k of Object.keys(c.LABELS))for(const l of ['zh-TW','en','bi'])assert(!/[{}]/.test(c.text(k,l,{n:1,done:1,total:2,correct:1})));
assert.throws(()=>c.text('progress','en'),/Missing value/);
console.log('PASS: v3.50 Context drills: 390 items in 17 practice sets, one fixed round each; item-level progress leaves other results unchanged');
