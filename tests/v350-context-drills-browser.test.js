'use strict';
// v3.50 AC-F35-001-07: Context drills in real Chrome, in the three display languages: the choice renders, answers are checked
// and recorded, Next moves on, and a reloaded page goes on from the first item not practised yet.
const assert=require('assert'),chrome=require('./helpers/chrome-page.js'),c=require('../web/context-drills.js'),g=require('../web/grammar-engine.js');
chrome(async({run,open})=>{
 const show=()=>run(`document.querySelector('.tabs button[data-view="practice"]').click();document.querySelector('#practiceContext').click()`);
 const answer=x=>run(`document.querySelector('#practiceAnswer').value=${x};document.querySelector('#practiceCheck').click()`);
 const line=()=>run("document.querySelector('#practiceContextProgress').textContent"),prompt=()=>run("document.querySelector('.practice-prompt').textContent");
 const right="practiceExercise().answer",at=()=>run('practiceIndex');
 await show();
 for(const [i,locale] of ['zh-TW','en','bi'].entries()){
  await run(`(()=>{const s=document.querySelector('#locale');s.value=${JSON.stringify(locale)};s.dispatchEvent(new Event('change',{bubbles:true}))})()`);
  assert.strictEqual(await run("document.querySelector('#practiceContext').textContent"),c.text('choice',locale));
  assert.strictEqual(await run("document.querySelectorAll('#practiceContextScope option').length"),17);
  assert.strictEqual(await at(),i,'changing the language keeps the place');assert.strictEqual(await line(),c.text('progress',locale,{done:i,total:390,correct:i}));
  assert(await run('document.documentElement.scrollWidth<=innerWidth'),'the selector fits a phone screen');
  const before=await prompt();await answer(right);
  assert.strictEqual(await line(),c.text('progress',locale,{done:i+1,total:390,correct:i+1}));
  assert.strictEqual(await run("document.querySelector('#practiceRuleExplanation').hidden"),false,'the rule explanation is shown');
  await run("document.querySelector('#practiceNext').click()");assert.strictEqual(await at(),i+1);assert.notStrictEqual(await prompt(),before);
 }
 await answer("'x'");assert.strictEqual(await line(),c.text('progress','bi',{done:4,total:390,correct:3}));
 const saved=()=>run("JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>/progress/.test(k)&&/attempts/.test(localStorage.getItem(k))))).attempts.map(a=>a.contextItemId)");
 assert.deepStrictEqual(await saved(),c.round(g).slice(0,4).map(x=>x.id));
 await open();await show();assert.strictEqual(await at(),4,'a new visit goes on');
 // One pattern: its own round; the last question is followed by the first.
 await run("(()=>{const s=document.querySelector('#practiceContextScope');s.value='GP000029';s.dispatchEvent(new Event('change'))})()");
 for(const want of [1,0]){await run("document.querySelector('#practiceNext').click()");assert.strictEqual(await at(),want);}
 // The other choices still start at their first question.
 await run("document.querySelector('#practiceGrammar').click()");assert.deepStrictEqual(await run('[practiceMode,practiceIndex]'),['grammar',0]);
 assert.strictEqual(await run("document.querySelector('#practiceContextScope')"),null);
},{width:390,height:800,mobile:true}).then(()=>console.log('PASS: v3.50 Context drills in Chrome: three languages, checking, Next, saved progress and pattern choice'),e=>{console.error(e);process.exitCode=1;});
