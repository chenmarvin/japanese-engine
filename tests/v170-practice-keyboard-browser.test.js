'use strict';
// Native Tab/Enter/Space events complement the click-based HTML parser suite.
// This is a required browser check; missing Chrome is a failure, never a skip.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {spawn,spawnSync,execFileSync}=require('node:child_process');
const {once}=require('node:events');
const root=path.resolve(__dirname,'..');
const baselineCommit='54c10927f9311e32e56fbb0e643cae6133b44518';
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const deadline=Date.now()+240000;
function remaining(){assert(Date.now()<deadline,'Native keyboard regression exceeded four minutes');}
const chrome=(process.env.CHROME_BIN?[process.env.CHROME_BIN]:['google-chrome','chromium','chromium-browser'])
 .find(bin=>spawnSync(bin,['--version'],{encoding:'utf8'}).status===0);
assert(chrome,'Chrome/Chromium is required; set CHROME_BIN. Keyboard regression must not silently skip.');
assert.equal(typeof WebSocket,'function','Node 22+ native WebSocket is required');

class CDP{
 constructor(socket){this.socket=socket;this.nextId=0;this.pending=new Map();
  socket.addEventListener('message',event=>{const message=JSON.parse(event.data);const request=this.pending.get(message.id);if(!request)return;
   this.pending.delete(message.id);clearTimeout(request.timer);message.error?request.reject(new Error(JSON.stringify(message.error))):request.resolve(message.result);});
  socket.addEventListener('close',()=>{for(const request of this.pending.values()){clearTimeout(request.timer);request.reject(new Error('Chrome DevTools connection closed'));}this.pending.clear();});
 }
 static async connect(url){const socket=new WebSocket(url);await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true});});return new CDP(socket);}
 send(method,params={}){remaining();const id=++this.nextId;return new Promise((resolve,reject)=>{const timer=setTimeout(()=>{this.pending.delete(id);reject(new Error('Chrome DevTools timeout: '+method));},10000);this.pending.set(id,{resolve,reject,timer});this.socket.send(JSON.stringify({id,method,params}));});}
 async evaluate(expression){const result=await this.send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});assert(!result.exceptionDetails,JSON.stringify(result.exceptionDetails));return result.result.value;}
 async key(key){const definition=key==='Tab'?{key:'Tab',code:'Tab',windowsVirtualKeyCode:9}:key==='Enter'?{key:'Enter',code:'Enter',windowsVirtualKeyCode:13,text:'\r'}:{key:' ',code:'Space',windowsVirtualKeyCode:32,text:' '};
  await this.send('Input.dispatchKeyEvent',{type:'keyDown',...definition});
  const {text,...release}=definition;await this.send('Input.dispatchKeyEvent',{type:'keyUp',...release});
 }
 close(){this.socket.close();}
}

function fixture(directory,name,ui){
 const html=fs.readFileSync(path.join(root,'web/index.html'),'utf8');
 const match=html.match(/<section\b[^>]*\bid="v170Preview"[^>]*>[\s\S]*?<\/section>/);assert(match,'Production preview section missing');
 const scripts=['v170-browser-drafts.js','help-topics.js','help-engine.js'].map(file=>fs.readFileSync(path.join(root,'web',file),'utf8')).concat(ui);
 const setup=`window.keyboardProof={storageWrites:0,trustedKeydowns:0,untrustedKeydowns:0};
 Storage.prototype.setItem=()=>{window.keyboardProof.storageWrites++;throw Error('Draft practice must not write storage')};
 document.addEventListener('keydown',e=>{window.keyboardProof[e.isTrusted?'trustedKeydowns':'untrustedKeydowns']++});
 window.originalDraftJSON=JSON.stringify(JapaneseV170BrowserDrafts);
 JapaneseV170StudyUI.mount(document);`;
 const wrap=source=>'<script>'+source.replace(/<\/script/gi,'<\\/script')+'</script>';
 const file=path.join(directory,name+'.html');fs.writeFileSync(file,'<!doctype html><meta charset="utf-8"><title>Native draft keyboard regression</title>'+match[0].replace(/\shidden(?=[\s>])/,'')+
  '<select id="locale"><option value="en">English</option><option value="zh-TW">Chinese</option><option value="bi">Both</option></select>'+scripts.concat(setup).map(wrap).join(''));return pathToFileURL(file).href;
}
async function navigate(cdp,url,locale){await cdp.send('Page.navigate',{url});let lastError;for(let i=0;i<100;i++){
 let ready=false;try{ready=await cdp.evaluate(`location.href===${JSON.stringify(url)} && document.readyState==='complete' && typeof window.keyboardProof==='object' && !!document.querySelector('#v170QuizBatch')`);}catch(error){lastError=error;}
 if(ready)break;await delay(25);assert(i<99,'Practice fixture did not load: '+(lastError?.message||url));}
 await cdp.evaluate(`(()=>{const locale=document.querySelector('#locale');locale.value=${JSON.stringify(locale)};locale.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('#v170QuizBatch').focus();return true})()`);
}
async function state(cdp,index){return cdp.evaluate(`(()=>{const $=s=>document.querySelector(s),ui=JapaneseV170StudyUI;const q=ui.buildQuestion(${index},$('#locale').value);return {focusId:document.activeElement.id,answerFocus:document.activeElement.dataset.draftAnswer,batch:$('#v170QuizBatch').value,prompt:$('#v170QuizPrompt')?.textContent,slot:q.options.indexOf(q.correct),expectedPrompt:q.prompt,score:$('#v170QuizScore').textContent,answers:document.querySelectorAll('[data-draft-answer]').length,feedback:$('#v170QuizFeedback').innerHTML,proof:window.keyboardProof,unchanged:window.originalDraftJSON===JSON.stringify(JapaneseV170BrowserDrafts)}})()`);}
async function focusNext(cdp){for(let i=0;i<16;i++){await cdp.key('Tab');if(await cdp.evaluate("document.activeElement.id==='v170QuizNext'"))return;}assert.fail('Next must be reachable through native Tab, including contextual Help controls');}
async function answer(cdp,index,activation){let current=await state(cdp,index);for(let i=0;i<=current.slot;i++)await cdp.key('Tab');
 assert.equal((await state(cdp,index)).answerFocus,String(current.slot),'Native Tab must reach the intended answer');
 await cdp.key(activation);const answered=await state(cdp,index);await cdp.key(activation);assert.equal((await state(cdp,index)).score,answered.score,'Duplicate keyboard activation must not record another answer');
 await focusNext(cdp);await cdp.key('Enter');return {answered,after:await state(cdp,index)};
}

(async()=>{const directory=fs.mkdtempSync(path.join(os.tmpdir(),'v170-native-keyboard-'));let process,cdp;
 try{
  const profile=path.join(directory,'chrome-profile');let stderr='';
  process=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','pipe']});
  process.stderr.on('data',chunk=>{stderr=(stderr+chunk.toString()).slice(-8000);});let launchError;process.on('error',error=>{launchError=error;});
  const portFile=path.join(profile,'DevToolsActivePort');for(let i=0;!fs.existsSync(portFile);i++){assert(!launchError,launchError?.message);assert(process.exitCode===null,'Chrome exited before startup: '+stderr);assert(i<150,'Chrome DevTools startup timed out: '+stderr);await delay(100);}
  const port=Number(fs.readFileSync(portFile,'utf8').split('\n')[0]);assert(Number.isInteger(port)&&port>0,'Invalid Chrome DevTools port');
  const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();const target=targets.find(t=>t.type==='page');assert(target?.webSocketDebuggerUrl,'Chrome page target missing');cdp=await CDP.connect(target.webSocketDebuggerUrl);await cdp.send('Page.enable');
  const oldUI=execFileSync('git',['show',baselineCommit+':web/v170-study-ui.js'],{cwd:root,encoding:'utf8'});
  await navigate(cdp,fixture(directory,'baseline',oldUI),'en');const old=await answer(cdp,0,'Enter');assert.notEqual(old.after.focusId,'v170QuizPrompt','Recorded old UI must reproduce lost prompt focus after native keyboard Next');
  const url=fixture(directory,'current',fs.readFileSync(path.join(root,'web/v170-study-ui.js'),'utf8'));
  const report={baselineCommit,baselineFocusRegressionReproduced:true,locales:['en','zh-TW','bi'],batchesPerLocale:20,firstPassAnswers:0,duplicateActivationsIgnored:0,nextPromptFocusChecks:0,completedBatches:0,nextBatchKeyboardActivations:0,restartKeyboardActivations:0,trustedKeydowns:0,untrustedKeydowns:0,storageWrites:0,newLinguisticAssessments:0,editorialDecisionsApplied:0};
  for(const locale of report.locales){await navigate(cdp,url+'?locale='+locale,locale);assert.deepEqual(await cdp.evaluate('({entries:JapaneseV170BrowserDrafts.records.length,batches:JapaneseV170StudyUI.reviewBatches().length})'),{entries:500,batches:20});for(let batch=0;batch<20;batch++){
   const initial=await state(cdp,batch*25);assert.equal(initial.batch,String(batch*25));assert.equal(initial.focusId,batch===0?'v170QuizBatch':'v170QuizPrompt','Batch navigation must retain keyboard focus');
   for(let offset=0;offset<25;offset++){const index=batch*25+offset;const before=await state(cdp,index);assert.equal(before.prompt,before.expectedPrompt,'Question must follow selected batch');
    const result=await answer(cdp,index,index%2?'Space':'Enter');assert(result.answered.score.startsWith((offset+1)+' / '+(offset+1)+' '),'Keyboard answer must record exactly one correct attempt');assert.equal(result.after.focusId,'v170QuizPrompt','Native keyboard Next must focus the new prompt');assert.equal(result.after.feedback,'','Native keyboard Next must clear feedback');report.firstPassAnswers++;report.duplicateActivationsIgnored++;report.nextPromptFocusChecks++;
   }
   const complete=await state(cdp,batch*25);assert.equal(complete.answers,0);assert(complete.unchanged,'Keyboard practice must preserve draft data');report.completedBatches++;
   await cdp.key('Tab');assert.equal((await state(cdp,batch*25)).focusId,'v170QuizRestart','Restart must be first reachable completion control');
   if(batch<19){await cdp.key('Tab');assert.equal((await state(cdp,batch*25)).focusId,'v170QuizNextBatch');await cdp.key('Space');report.nextBatchKeyboardActivations++;}
   else{await cdp.key('Enter');const restarted=await state(cdp,batch*25);assert.equal(restarted.focusId,'v170QuizPrompt');assert(restarted.score.startsWith('0 / 0 '));report.restartKeyboardActivations++;}
  }
  const end=await state(cdp,475);assert(end.unchanged,'Restart must preserve draft data');assert.equal(end.proof.storageWrites,0);assert.equal(end.proof.untrustedKeydowns,0);assert(end.proof.trustedKeydowns>0);report.trustedKeydowns+=end.proof.trustedKeydowns;console.log('V170_PRACTICE_KEYBOARD_LOCALE '+JSON.stringify({locale,completedBatches:20,answers:500}));}
  assert.equal(report.firstPassAnswers,1500);assert.equal(report.completedBatches,60);assert.equal(report.nextBatchKeyboardActivations,57);assert.equal(report.restartKeyboardActivations,3);
  console.log('V170_PRACTICE_KEYBOARD_BROWSER_SUMMARY '+JSON.stringify(report));
 }finally{cdp?.close();if(process&&process.exitCode===null){process.kill('SIGTERM');await Promise.race([once(process,'exit'),delay(3000)]);if(process.exitCode===null)process.kill('SIGKILL');}fs.rmSync(directory,{recursive:true,force:true});}
})().catch(error=>{console.error(error);process.exitCode=1;});
