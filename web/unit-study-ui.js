// Unit study UI. Uses the display helpers of app.js (vocab, headword, posLabel, posOf, exampleData) and keeps its own
// state under STUDY_KEY; the existing practice progress is never written here except by an explicit backup restore.
(function(){
'use strict';
const E=globalThis.JapaneseUnitStudyEngine,root=document.querySelector('#units');
// The simplified page stubs in older tests have no event support; the tab needs a real page.
if(!E||!root||typeof root.addEventListener!=='function'||typeof addEventListener!=='function')return;
const STUDY_KEY='japanese-engine-unit-study-v1',KEY_PREFIX='japanese-engine-';
const byId=new Map(vocab.map(v=>[v.id,v])),catalog=E.buildUnits(vocab);
const sentences=new Map(exampleData.sentences.map(s=>[s.id,s])),exampleOf=new Map();
for(const l of exampleData.links)if(l.role==='primary'&&!exampleOf.has(l.vocabularyId))exampleOf.set(l.vocabularyId,sentences.get(l.sentenceId));
const esc=x=>JapaneseSearchNormalization.highlightSearchMatch(x,'');
const norm=x=>JapaneseSearchNormalization.normalizeSearchText(String(x).replace(/[\s　]+/g,'').replace(/[。！？!?～~]+/g,''));
const lang=()=>document.querySelector('#locale').value||'zh-TW';
const T=(zh,en)=>lang()==='en'?en:lang()==='bi'?zh+' / '+en:zh;
const mean=v=>T(v.meanings['zh-TW'],v.meanings.en);
const hira=x=>String(x).replace(/[\u30A1-\u30F6]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const today=()=>E.dayOf(new Date());

// ---------- storage ----------
let saveFailed=false;
function load(){try{const raw=localStorage.getItem(STUDY_KEY);return E.normalize(raw?JSON.parse(raw):null);}catch(_){return E.empty();}}
function save(){try{localStorage.setItem(STUDY_KEY,JSON.stringify(state));saveFailed=false;}catch(_){saveFailed=true;}}
let state=load(),screen='home',run=null,openUnit=null,openLevel='N5',notice='',restoreText=null;
addEventListener('storage',e=>{if(e.key===STUDY_KEY&&!run){state=load();if(!document.querySelector('#unitsView').hidden)render();}});

// ---------- helpers ----------
const button=(act,label,cls='',attrs='')=>`<button type="button" class="us-btn ${cls}" data-act="${act}" ${attrs}>${label}</button>`;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function speak(text,rate=.9){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';u.rate=rate;speechSynthesis.speak(u);}catch(_){}}
const canSpeak=typeof speechSynthesis!=='undefined';
// Every word shows its kanji and its kana. A word normally written in kana gets its kanji on a second line, or a note that it has none.
const HAS_KANJI=/[\u4E00-\u9FFF々]/,extraKanji=globalThis.JapaneseUnitKanjiForms||{},kanjiSense=globalThis.JapaneseUnitKanjiSense||{};
function kanjiOf(v){
  if(HAS_KANJI.test(headword(v)))return '';
  return extraKanji[v.id]||[v.japanese,...alternateSpellings(v).map(a=>a.spelling)].find(x=>HAS_KANJI.test(x))||'';
}
function kanjiLine(v,cls){
  if(HAS_KANJI.test(headword(v)))return '';
  const k=kanjiOf(v);
  return k?`<span class="${cls}"><span class="us-tag">${T('漢字','Kanji')}</span> <span lang="ja">${esc(k)}</span></span>`:`<span class="us-nokanji">${T('沒有常用的漢字寫法','No common kanji form')}</span>`;
}
// Some kanji forms fit only part of the word's meaning. Shown only on cards that already show the meaning.
function senseLine(v){const s=kanjiSense[v.id];return s&&kanjiOf(v)?`<p class="us-nokanji">${esc(T(s[0],s[1]))}</p>`:'';}
function reading(v){
  const h=headword(v),kata=state.settings.kataHint&&/[\u30A1-\u30F6]/.test(v.kana)?hira(v.kana):'';
  return (h===v.kana?'':`<p class="us-kana" lang="ja">${esc(v.kana)}</p>`)+(kata?`<p class="us-kana" lang="ja">${esc(kata)}</p>`:'')+(HAS_KANJI.test(h)?'':`<p>${kanjiLine(v,'us-kanji')}</p>`);
}
function example(v){
  const s=exampleOf.get(v.id);if(!s)return '';
  const kana=state.settings.kataHint?hira(s.kana):s.kana;
  return `<div class="us-example"><p class="ja" lang="ja">${esc(s.japanese)}</p><p class="muted" lang="ja">${esc(kana)}</p><p>${esc(T(s.translations['zh-TW'],s.translations.en))}</p></div>`;
}
const sound=(v,withSentence)=>!canSpeak?'':`<div class="us-row" style="justify-content:center">${button('say','🔊 '+T('單字','Word'),'','data-id="'+v.id+'"')}${withSentence&&exampleOf.has(v.id)?button('sayex','🔊 '+T('例句','Sentence'),'','data-id="'+v.id+'"'):''}</div>`;
const chips=v=>`<div class="chips" style="justify-content:center;margin:0"><span class="chip">${T('單元','Unit')} ${catalog.unitOf[v.id]}</span><span class="chip">${E.levelOf(v)}</span><span class="chip">${esc(posLabel(posOf(v)))}</span></div>`;
const full=v=>`<p class="us-word" lang="ja">${esc(headword(v))}</p>${reading(v)}${senseLine(v)}<p class="muted">${esc(v.romaji)}</p><p class="us-big">${esc(mean(v))}</p>${sound(v,true)}${example(v)}`;

// ---------- session ----------
// Cards: review (counts for the schedule), learn (first look), quiz and final (same-session recall), retest (evening),
// retry (a missed card again; never counts).
function start(part){
  E.openDay(state,catalog,today());save();
  if(part==='extra'){E.addExtra(state,catalog);save();part='pm';}
  const hard=part==='hard',w=hard?{reviews:[],retest:[],fresh:[]}:E.sessionWork(state,part);
  const queue=hard?shuffle(E.hardWords(state)).map(id=>({t:'extra',id})):[...shuffle([...w.reviews.map(id=>({t:'review',id})),...w.retest.map(id=>({t:'retest',id}))])];
  for(let i=0;i<w.fresh.length;i+=5){
    const g=w.fresh.slice(i,i+5);
    queue.push(...g.map(id=>({t:'learn',id})),...shuffle(g).map(id=>({t:'quiz',id})));
  }
  queue.push(...shuffle(w.fresh).map(id=>({t:'final',id})));
  if(!queue.length)return;
  run={part,queue,i:0,shown:false,hint:false,typed:'',result:null,msg:'',r:0,c:0,learned:0,x:0,xc:0,undo:null,look:null,dirs:{}};
  screen='session';render();
}
const card=()=>run.queue[run.i];
function direction(c){
  const d=state.settings.direction;
  if(d!=='mix')return d;
  return run.dirs[c.id+c.t]||(run.dirs[c.id+c.t]=Math.random()<.5?'zh-ja':'ja-zh');
}
const typing=c=>state.settings.mode==='type'&&c.t!=='learn'&&direction(c)==='zh-ja';
function snapshot(){run.undo={state:JSON.stringify(state),queue:run.queue.slice(),i:run.i,r:run.r,c:run.c,x:run.x,xc:run.xc,learned:run.learned};}
function advance(){run.i++;Object.assign(run,{look:null,shown:false,hint:false,typed:'',result:null,msg:''});if(run.i>=run.queue.length){screen='done';}render();}
function answer(grade){
  const c=card();
  // The day can turn over (04:00) in the middle of a session: the session keeps its own day.
  const day=state.plan.day;
  snapshot();
  if(c.t==='review'){E.review(state,c.id,grade,day);run.r++;if(grade!=='again')run.c++;}
  else if(c.t==='quiz'||(c.t==='retry'&&c.from==='quiz')){if(grade!=='again'&&!state.words[c.id]){E.learn(state,c.id,day);run.learned++;}}
  else if(c.t==='retest'){(state.plan.retested||(state.plan.retested=[])).push(c.id);}
  else if(c.t==='extra'){run.x++;if(grade!=='again')run.xc++;}
  if(grade!=='good'&&run.part!=='hard')E.noteHard(state,c.id);
  if(run.part==='am')state.plan.amAt=Date.now();
  if(grade==='again')run.queue.splice(Math.min(run.queue.length,run.i+5),0,{t:'retry',id:c.id,from:c.from||c.t});
  save();advance();
}
function skip(){
  if(run.shown||run.i+1>=run.queue.length)return;
  const [c]=run.queue.splice(run.i,1);
  // Stay ahead of the next group of new words when there are other test cards left before it.
  const learn=run.queue.findIndex((x,i)=>i>run.i&&x.t==='learn');
  run.queue.splice(Math.min(run.queue.length,run.i+5,run.queue[run.i].t!=='learn'&&learn>0?learn:Infinity),0,c);
  Object.assign(run,{hint:false,typed:'',result:null,msg:''});render();
}
// The choice on a new-word page is not an answer: it can be changed by going back to that page, so there is nothing to undo.
function known(){
  const id=card().id;
  E.markKnown(state,id,state.plan.day);
  const next=E.replaceKnown(state,catalog,id);
  if(next)run.queue=run.queue.map((c,i)=>i>=run.i&&c.id===id?{...c,id:next}:c);
  else run.queue=run.queue.filter((c,i)=>i<run.i||c.id!==id);
  run.queue.splice(run.i,0,{t:'known',id});run.i++;run.undo=null;
  save();
  if(run.i>=run.queue.length)screen='done';
  render();
}
// From an earlier page: "not yet" becomes "I know it". Its tests go to the next new word, which is shown next.
function changeToKnown(){
  const k=E.lookBack(run.queue,run.i)[run.look],id=run.queue[k].id;
  E.markKnown(state,id,state.plan.day);
  const next=E.replaceKnown(state,catalog,id);
  run.queue[k]={t:'known',id};
  if(next){run.queue=run.queue.map((c,i)=>i>run.i&&c.id===id?{...c,id:next}:c);run.queue.splice(run.i+1,0,{t:'learn',id:next});}
  else run.queue=run.queue.filter((c,i)=>i<=run.i||c.id!==id);
  run.undo=null;save();
}
// From an earlier page: "I know it" becomes "not yet". The word joins this session's tests.
function changeToLearn(){
  const k=E.lookBack(run.queue,run.i)[run.look],id=run.queue[k].id;
  E.unmarkKnown(state,id);
  (run.part==='am'?state.plan.newAm:state.plan.newPm).push(id);
  run.queue[k]={t:'learn',id};
  let at=run.queue.findIndex((c,i)=>i>run.i&&c.t==='quiz');
  if(at<0)at=Math.min(run.queue.length,run.i+3);
  run.queue.splice(at,0,{t:'quiz',id});run.queue.push({t:'final',id});
  run.undo=null;save();
}
function undo(){
  if(!run||!run.undo)return;const u=run.undo;
  state=E.normalize(JSON.parse(u.state));Object.assign(run,{queue:u.queue,i:u.i,r:u.r,c:u.c,x:u.x,xc:u.xc,learned:u.learned,undo:null,look:null,shown:false,hint:false,typed:'',result:null,msg:''});
  screen='session';save();render();
}
let sameMeaning=null;
function otherWord(v,text){
  if(!sameMeaning){sameMeaning=new Map();for(const x of vocab)for(const m of x.meanings['zh-TW'].split(/[；;，、（(]/)){const k=m.trim();if(k)(sameMeaning.get(k)||sameMeaning.set(k,[]).get(k)).push(x);}}
  for(const m of v.meanings['zh-TW'].split(/[；;，、（(]/))for(const x of sameMeaning.get(m.trim())||[])
    if(x.id!==v.id&&[x.japanese,x.kana].some(a=>norm(a)===text))return x;
  return null;
}
function check(){
  const input=root.querySelector('#usType');run.typed=input?input.value:run.typed;
  const v=byId.get(card().id),text=norm(run.typed);if(!text)return;
  if([v.japanese,v.kana,headword(v),...kanjiOf(v).split('／'),...alternateSpellings(v).map(a=>a.spelling)].some(a=>a&&norm(a)===text))run.result='right';
  else{
    const other=otherWord(v,text);
    if(other){run.msg=T('這個字意思也對，但這題要的是另一個字，再試一次。','That word has the same meaning, but this card wants a different one. Try again.');run.hint=true;return render();}
    run.result='wrong';
  }
  run.shown=true;render();
}
// Looking back only shows earlier cards again; it never changes an answer or a date.
function look(step){
  const n=E.lookBack(run.queue,run.i).length,input=root.querySelector('#usType');if(input)run.typed=input.value;
  const to=(run.look===null?-1:run.look)+step;
  if(to>=n)return;
  run.look=to<0?null:to;render();
}
// One row on every new-word page, new or revisited: back, the two choices, forward. The current choice is the dark one.
// Forward without choosing keeps the word in the lesson, the same as "not yet".
const part=x=>`<span class="us-part">${x}</span>`;
const frame=(back,middle,next,cls='',note='')=>`<div class="us-actions us-page">${button('back','←<br>'+T('上一張','Back'),'',back?'':'disabled')}${middle}${button('forward','→<br>'+T('下一張','Next')+(note?`<small>${note}</small>`:''),cls,next?'':'disabled')}</div>`;
function pageRow(back,choice){
  const learn=choice==='learn';
  return frame(back,choice?button('known',part(T('已經會了','I know it'))+`<small>${part(T('今天不學，','Skip today, '))}${part(T(E.KNOWN_CHECK_DAYS+' 天後確認','check in '+E.KNOWN_CHECK_DAYS+' days'))}</small>`,learn?'':'primary',`aria-pressed="${!learn}"`)+button('next',part(T('還不會，','Not yet, '))+part(T('我要學','teach me'))+`<small>${T('等一下會考你','You will be tested soon')}</small>`,learn?'primary':'',`aria-pressed="${learn}"`):'',true,choice?'':'primary');
}
const pageTop=status=>`<div class="us-top"><span class="muted" aria-live="polite">${status}</span>${button('home',T('結束','Stop'))}</div>`;
const ask=()=>`<p class="us-ask">${T('這個字你會嗎？','Do you know this word?')}</p>`;
function lookChoice(c){const w=state.words[c.id];return c.t==='learn'&&!w?'learn':c.t==='known'&&w&&w.k?'known':'';}
function lookHtml(){
  const cards=E.lookBack(run.queue,run.i),c=run.queue[cards[run.look]],v=byId.get(c.id),choice=lookChoice(c);
  return pageTop(T('回頭看','Looking back'))+`<div class="panel us-card us-look">${chips(v)}${full(v)}</div>${choice?ask():''}${pageRow(run.look+1<cards.length,choice)}${run.look?`<div class="us-nav">${button('return',T('直接回到目前的卡片','Return to the current card'))}</div>`:''}`;
}
// Every choice moves one page forward; on an earlier page it first changes the choice if it is a different one.
function choose(want){
  if(run.look===null)return want==='known'?known():acts.forward();
  const c=run.queue[E.lookBack(run.queue,run.i)[run.look]],to=run.look-1;
  if(lookChoice(c)!==want)(want==='known'?changeToKnown:changeToLearn)();
  run.look=to<0||card().t!=='learn'?null:to;render();
}
const navHtml=()=>card().t==='learn'?'':`<div class="us-nav">${button('undo','↺ '+T('取消上個答案','Undo last answer'),'',run.undo?'':'disabled')}</div>`;
function sessionHtml(){return run.look===null?cardHtml()+navHtml():lookHtml();}
function cardHtml(){
  const c=card(),v=byId.get(c.id),left=run.queue.length-run.i;
  const kind={review:T('複習','Review'),learn:T('新單字','New word'),quiz:T('剛學的，想得起來嗎？','Just learned: recall it'),final:T('本節最後檢查','End-of-session check'),retest:T('今天早上的新單字','This morning\'s new word'),retry:T('再試一次','Try again'),extra:T('難字練習，不計分','Extra practice, not scored')}[c.t];
  const status=`${kind} · ${T('還有','')} ${left} ${T('張','left')}`,top=pageTop(status),back=E.lookBack(run.queue,run.i).length>0;
  // Next on a test card skips it for now: it comes back a few cards later. Once the answer is showing, it has to be graded.
  const row=middle=>frame(back,middle,!run.shown&&run.i+1<run.queue.length,'',run.shown?'':T('先跳過','Skip for now'));
  if(c.t==='learn')return pageTop(status)+`<div class="panel us-card">${chips(v)}${full(v)}</div>${ask()}${pageRow(E.lookBack(run.queue,run.i).length>0,'learn')}`;
  const toJa=direction(c)==='zh-ja';
  const hint=run.hint?`<p class="us-kana" lang="ja">${esc(v.kana.slice(0,1))}${'○'.repeat(Math.max(0,[...v.kana].length-1))}</p>`:'';
  const front=toJa?`<p class="us-prompt">${esc(mean(v))}</p>${hint}`:`<p class="us-word" lang="ja">${esc(headword(v))}</p>`;
  if(!run.shown){
    if(typing(c))return top+`<div class="panel us-card">${chips(v)}${front}<label class="muted" for="usType">${T('輸入日文（漢字或假名）','Type the Japanese (kanji or kana)')}</label><input id="usType" class="us-type" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(run.typed)}"><p class="us-msg" role="status">${run.msg}</p></div>${row(button('hint',T('提示','Hint'))+button('giveup',T('不知道','I don\'t know'))+button('check',T('檢查','Check'),'primary'))}`;
    return top+`<div class="panel us-card">${chips(v)}${front}</div>${row((toJa?button('hint',T('提示','Hint')):'')+button('show',T('看答案','Show answer'),'primary'))}`;
  }
  const gap=g=>{const w=state.words[c.id];if(c.t!=='review'||!w)return `<small>${g==='again'?T('等一下再考一次','Tested again soon'):T('繼續','Continue')}</small>`;const s=g==='again'?0:g==='slow'?w.s:w.s+1;return `<small>${s>=E.STEPS.length?T('完成','finished'):T(E.STEPS[s]+' 天後',E.STEPS[s]+(E.STEPS[s]===1?' day':' days'))}</small>`;};
  const msg=run.result==='right'?`<p class="us-msg ok" role="status">${T('答對了','Correct')}</p>`:run.result==='wrong'?`<p class="us-msg no" role="status">${T('你的答案','Your answer')}: ${esc(run.typed)}</p>`:'';
  const graded=c.t==='review';
  let acts;
  if(run.result==='wrong')acts=button('again',T('下一題','Next')+gap('again'),'primary')+button('good',T('只是打錯字','Just a typo')+gap('good'));
  else acts=button('again',T('忘了','Forgot')+gap('again'),'us-again')+(graded?button('slow',T('想很久','Slow')+gap('slow')):'')+button('good',T('記得','Got it')+gap('good'),'primary');
  return top+`<div class="panel us-card">${chips(v)}${msg}${full(v)}</div>${row(acts)}`;
}
function doneHtml(){
  const n=E.hardWords(state).length,again=n?button('start',T('再練習今天的難字','Practise today\'s difficult words')+` (${n})`,'','data-part="hard"'):'';
  if(run.part==='hard')return `<div class="panel us-card"><p class="us-big">${T('難字練習完成','Extra practice finished')}</p><p>${T('第一次就記得','Remembered first time')}: ${run.xc} / ${run.x}</p><p class="muted">${T('這些答案不影響正確率和複習日期。','These answers do not change your score or review dates.')}</p></div><div class="us-actions">${again}${button('home',T('回到總覽','Back to overview'),'primary')}</div>`;
  const rate=run.r?Math.round(run.c/run.r*100)+'%':'—';
  return `<div class="panel us-card"><p class="us-big">${T('這一節完成了','Session finished')}</p><p>${T('複習','Reviews')}: ${run.r} · ${T('記得','remembered')}: ${rate}</p><p>${T('新學的單字','New words learned')}: ${run.learned}</p>${run.part==='am'?`<p class="muted">${T('晚上再回來：會再考一次今天早上的新單字。','Come back this evening: this morning\'s new words are tested once more.')}</p>`:''}</div><div class="us-actions">${button('undo','↺ '+T('取消上個答案','Undo last answer'),'',run.undo?'':'disabled')}${again}${button('home',T('回到總覽','Back to overview'),'primary')}</div>`;
}

// ---------- overview ----------
let soon=false;
function extraHtml(){
  const n=E.hardWords(state).length,o=E.extraOffer(state,catalog),rate=o.rate===null?'':Math.round(o.rate*100)+'%';
  if(!n&&(o.reason==='unfinished'||o.reason==='none'))return '';
  const why={limit:T('今天的額外新單字已經學完了，明天再繼續。','You have used today\'s extra new words. Carry on tomorrow.'),
    score:T(`最近的複習正確率是 ${rate}，達到 85% 才能多學新單字。先把學過的記牢。`,`Your recent review score is ${rate}. Extra new words open at 85%, so make the ones you have stick first.`),
    load:T('明天的複習已經很多，今天先不要再加新單字。','Tomorrow already has many reviews, so no extra new words today.')}[o.reason];
  return `<div class="panel us-panel"><h2>${T('想多練習？','Want more practice?')}</h2><div class="us-row">${n?button('start',T('再練習今天的難字','Practise today\'s difficult words')+` (${n})`,'','data-part="hard"'):''}${o.ok?button('start',T('多學 '+E.EXTRA.words+' 個新單字','Learn '+E.EXTRA.words+' more new words'),'','data-part="extra"'):''}</div>${n?`<p class="muted">${T('難字練習不影響正確率和複習日期，想練幾次都可以。','Practising difficult words does not change your score or review dates. Do it as often as you like.')}</p>`:''}${o.ok?`<p class="muted">${T('每多學一個新單字，之後最多會有 8 次複習。','Each extra word brings up to 8 reviews later.')}</p>`:''}${why?`<p class="muted">${why}</p>`:''}</div>`;
}
const soonHtml=()=>`<div class="panel us-panel" role="alert"><h2>${T('要不要晚一點再做？','Do this a little later?')}</h2><p>${T(`早上的新單字才學不到 ${E.RETEST_GAP_HOURS} 小時。隔久一點再考，記憶效果更好。`,`You learned this morning's words less than ${E.RETEST_GAP_HOURS} hours ago. A longer gap before the retest helps you remember them.`)}</p><div class="us-row">${button('later',T('晚一點再做','Later'),'primary')}${button('startnow',T('還是現在開始','Start now anyway'))}</div></div>`;
function reasonText(p){
  const n=p.newAm.length+p.newPm.length,rate=p.rate===null?'':Math.round(p.rate*100)+'%';
  return {
    paused:T(`最近 7 天的複習正確率是 ${rate}，低於 80%，所以今天先不加新單字，只複習。`,`Your review score over the last 7 days is ${rate}, below 80%, so today is review only.`),
    lowered:T(`最近 7 天的複習正確率是 ${rate}，所以每天的新單字減為 ${state.settings.target} 個。`,`Your review score over the last 7 days is ${rate}, so the pace is now ${state.settings.target} new words a day.`),
    raised:T(`複習正確率 ${rate}，表現穩定，每天的新單字增加為 ${state.settings.target} 個。`,`Your review score is a steady ${rate}, so the pace is now ${state.settings.target} new words a day.`),
    load:T(`今天到期的複習有 ${p.due} 個，所以新單字減為 ${n} 個。`,`${p.due} reviews are due today, so new words are cut to ${n}.`),
    steady:p.rate===null||p.answers<E.PACE.minAnswers?T(`每天 ${state.settings.target} 個新單字。累積 ${E.PACE.minAnswers} 次複習後，會依正確率自動調整。`,`${state.settings.target} new words a day. The pace adjusts to your score after ${E.PACE.minAnswers} reviews.`)
      :T(`最近 7 天的複習正確率是 ${rate}，維持每天 ${state.settings.target} 個新單字。`,`Your review score over the last 7 days is ${rate}; the pace stays at ${state.settings.target} new words a day.`)
  }[p.reason];
}
function homeHtml(){
  E.openDay(state,catalog,today());
  const p=state.plan,o=E.overview(state,catalog,p.day),am=E.sessionWork(state,'am'),pm=E.sessionWork(state,'pm'),morning=E.isMorning(new Date());
  // During the morning, show only the evening's own half; what the morning leaves over moves there afterwards.
  if(morning){const mine=new Set(am.reviews);pm.reviews=pm.reviews.filter(id=>!mine.has(id));}
  const box=(part,title,w,isNow)=>{
    const n=w.reviews.length+w.fresh.length+w.retest.length;
    return `<div class="panel us-session"><h2>${title}${isNow?`<span class="us-now">${T('現在','now')}</span>`:''}</h2><p>${T('複習','Reviews')}: <strong>${w.reviews.length}</strong></p><p>${T('新單字','New words')}: <strong>${w.fresh.length}</strong></p>${part==='pm'?`<p>${T('早上新單字再考一次','Retest of this morning\'s words')}: <strong>${w.retest.length}</strong></p>`:''}${button('start',n?T('開始','Start'):T('完成','Done'),isNow&&n?'primary':'',`data-part="${part}" aria-label="${title} ${n?T('開始','Start'):T('完成','Done')}" ${n?'':'disabled'}`)}</div>`;};
  const names=lang()==='en'?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['日','一','二','三','四','五','六'],wd=(new Date(p.day*86400000)).getUTCDay();
  const target=state.settings.target,basic=o.levels.N5.total+o.levels.N4.total-o.levels.N5.started-o.levels.N4.started;
  const when=n=>{const d=new Date((p.day+Math.ceil(n/target))*86400000);return d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0');};
  return (saveFailed?`<div class="panel us-panel" role="alert">${T('瀏覽器無法儲存進度，請先不要在這裡學習。','This browser is not saving progress. Do not study here yet.')}</div>`:'')
  +(notice?`<div class="panel us-panel" role="status">${notice}</div>`:'')
  +(o.started?'':`<div class="panel us-panel"><h2>${T('第一次使用？','New here?')}</h2><p>${T('先花兩分鐘看使用說明，了解每天怎麼做最有效。','Take two minutes to read how to use the app and what to do each day.')}</p>${button('guide',T('看使用說明','Read how to use it'))}</div>`)
  +`<div class="panel us-panel"><p style="margin:0">${reasonText(p)}</p></div>
  ${soon?soonHtml():''}<div class="us-sessions">${box('am',T('早上','Morning'),am,morning)}${box('pm',T('晚上','Evening'),pm,!morning)}</div>${extraHtml()}
  <div class="panel us-panel"><h2>${T('未來 7 天到期的複習','Reviews due in the next 7 days')}</h2><div class="us-week">${o.forecast.map((n,i)=>`<div><small>${i?names[(wd+i)%7]:T('今天','Today')}</small><strong>${n}</strong></div>`).join('')}</div></div>
  <div class="panel us-panel"><h2>${T('學過的單字','Words started')}: ${o.started} / ${o.total}</h2><div class="us-levels">${E.LEVELS.map(l=>{const x=o.levels[l];return `<div class="us-level"><strong>${l}</strong><div class="us-bar"><span style="width:${(x.started/x.total*100).toFixed(2)}%"></span></div><span>${x.started} / ${x.total}</span></div>`;}).join('')}</div>
  <p class="muted">${T('其中已知','Marked as known')}: ${o.known} · ${T('記得 60 天以上','Remembered for 60+ days')}: ${o.strong} · ${T('全部複習完成','All reviews finished')}: ${o.done}</p>
  <p>${basic>0?`${T('以每天 '+target+' 個計算，N5 和 N4 約在','At '+target+' a day you would have started all N5 and N4 words by about')} <strong>${when(basic)}</strong>${T(' 學完一輪；',' and ')}`:''}${T('全部單字約在','all words by about')} <strong>${when(o.unseen)}</strong>${T('。','.')}</p></div>
  <div class="us-row">${button('units',T('單元列表','All units'))}${button('settings',T('設定與備份','Settings and backup'))}${o.started?button('guide',T('使用說明','How to use')):''}</div>`;
}
function unitsHtml(){
  const list=catalog.units.filter(u=>u.level===openLevel),u=openUnit&&catalog.units[openUnit-1];
  const names={new:T('未開始','not started'),started:T('已開始','started'),learning:T('學習中','learning'),strong:T('熟練','strong')};
  return `<div class="us-top">${button('home',T('回到總覽','Back'))}<div class="us-row">${E.LEVELS.map(l=>button('level',l,l===openLevel?'primary':'',`data-level="${l}" aria-pressed="${l===openLevel}"`)).join('')}</div></div>`
  +(u?`<div class="panel us-panel" id="usUnit"><h2>${T('單元','Unit')} ${u.number} · ${u.level}</h2><table class="us-words">${u.ids.map(id=>{const v=byId.get(id),w=state.words[id];const st=!w?button('mark',T('我會','I know it'),'',`data-id="${id}" aria-label="${esc(headword(v))}: ${T('我會','I know it')}"`):w.k?button('unmark',T('取消「我會」','Undo known'),'',`data-id="${id}"`):`<span class="muted">${E.isDone(w)?T('完成','Finished'):w.d<=today()?T('今天複習','Due today'):T((w.d-today())+' 天後複習','Review in '+(w.d-today())+' d')}</span>`;
    return `<tr><td lang="ja"><span class="jp">${esc(headword(v))}</span>${headword(v)===v.kana?'':`<br><span class="muted">${esc(v.kana)}</span>`}${HAS_KANJI.test(headword(v))?'':'<br>'+kanjiLine(v,'us-kanji-small')}</td><td>${esc(mean(v))}</td><td style="text-align:right">${st}</td></tr>`;}).join('')}</table>
    ${u.ids.some(id=>!state.words[id])?`<div class="us-row" style="margin-top:12px">${button('markall',T('這個單元我都會','I know this whole unit'))}</div>`:''}</div>`:`<p class="muted">${T('點一個單元看裡面的單字。已經會的單字可以先標記，30 天後會再確認一次。','Open a unit to see its words. Mark the ones you already know; each is checked once more after 30 days.')}</p>`)
  +`<div class="panel us-unitgrid">${list.map(x=>{const st=E.unitStatus(state,x);return `<button type="button" class="us-unit ${st}" data-act="unit" data-n="${x.number}" aria-pressed="${openUnit===x.number}" aria-label="${T('單元','Unit')} ${x.number}: ${names[st]}">${x.number}</button>`;}).join('')}</div>`;
}
function settingsHtml(){
  const s=state.settings,opt=(v,l,cur)=>`<option value="${v}"${String(v)===String(cur)?' selected':''}>${l}</option>`,check=(k,l)=>`<label>${l}<input type="checkbox" data-set="${k}"${s[k]?' checked':''}></label>`,sel=(k,l,o)=>`<label>${l}<select data-set="${k}">${o.map(x=>opt(x[0],x[1],s[k])).join('')}</select></label>`;
  return `<div class="us-top">${button('home',T('回到總覽','Back'))}</div>${notice?`<div class="panel us-panel" role="status">${notice}</div>`:''}
  <div class="panel us-panel"><h2>${T('設定','Settings')}</h2><div class="us-settings">
  ${sel('target',T('每天的新單字','New words a day'),[5,10,15,20,25,30].map(n=>[n,n]))}
  ${check('auto',T('依正確率和複習量自動調整','Adjust automatically to my score and review load'))}
  ${sel('maxTarget',T('自動增加的上限','Automatic increase stops at'),[10,15,20,25,30].map(n=>[n,n]))}
  ${sel('maxDaily',T('每天總量上限（複習加新單字）','Daily limit (reviews plus new words)'),[60,90,120,150,200,250,300].map(n=>[n,n]))}
  ${sel('mode',T('作答方式','How to answer'),[['flash',T('看答案後自己評分','Reveal, then grade myself')],['type',T('輸入日文','Type the Japanese')]])}
  ${sel('direction',T('題目方向','Card direction'),[['zh-ja',T('中文 → 日文','Meaning → Japanese')],['ja-zh',T('日文 → 中文','Japanese → meaning')],['mix',T('混合','Mixed')]])}
  ${sel('sentenceRate',T('例句朗讀速度','Example sentence speed'),[[.45,T('很慢','Very slow')],[.55,T('慢','Slow')],[.75,T('稍慢','A little slow')],[1,T('正常','Normal')]])}
  ${check('kataHint',T('片假名旁顯示平假名','Show hiragana for katakana'))}
  </div><p class="muted">${T('每天的新單字從明天開始變更；今天已排好的不變。','A new daily number starts tomorrow; today\'s plan stays as it is.')}</p></div>
  <div class="panel us-panel us-backup"><h2>${T('備份','Backup')}</h2><p>${T('進度只存在這個瀏覽器。備份包含單元學習，以及這個 App 原有的練習進度。','Progress is stored only in this browser. A backup holds unit study and the app\'s existing practice progress.')}</p>
  <div class="us-row">${button('download',T('下載備份','Download backup'),'primary')}${button('copy',T('複製備份文字','Copy backup text'))}<label class="us-btn" style="cursor:pointer">${T('從檔案還原','Restore from a file')}<input type="file" id="usFile" accept=".json,application/json,text/plain" style="position:absolute;width:1px;height:1px;opacity:0"></label></div>
  <textarea id="usText" aria-label="${T('備份文字','Backup text')}" placeholder="${T('或在這裡貼上備份文字','Or paste backup text here')}"></textarea>
  <div class="us-row" style="margin-top:8px">${button('restore',T('用貼上的文字還原','Restore from pasted text'))}</div>
  ${restoreText?`<p role="alert"><strong>${T('還原會取代這個瀏覽器目前的進度。','Restoring replaces the progress now in this browser.')}</strong></p><div class="us-row">${button('confirmrestore',T('確定還原','Restore now'),'primary')}${button('cancelrestore',T('取消','Cancel'))}</div>`:''}</div>`;
}

// ---------- backup ----------
function backup(){
  save();const data={};
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(KEY_PREFIX))data[k]=localStorage.getItem(k);}
  return JSON.stringify({app:'japanese-engine',kind:'backup',savedAt:new Date().toISOString(),data});
}
function readBackup(text){
  try{const b=JSON.parse(text);if(b.app!=='japanese-engine'||b.kind!=='backup'||!b.data||typeof b.data!=='object')return null;
    const rows=Object.entries(b.data).filter(([k,v])=>k.startsWith(KEY_PREFIX)&&typeof v==='string');
    for(const [k,v] of rows)if(k===STUDY_KEY||/progress|history|session/.test(k))JSON.parse(v);
    return rows.length?rows:null;
  }catch(_){return null;}
}
function offerRestore(text){restoreText=readBackup(text)?text:null;notice=restoreText?'':T('這不是這個 App 的備份，沒有做任何變更。','That is not a backup from this app. Nothing was changed.');render();}
function restore(){
  const rows=readBackup(restoreText),before=[];
  try{
    for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k.startsWith(KEY_PREFIX)){before.push([k,localStorage.getItem(k)]);localStorage.removeItem(k);}}
    for(const [k,v] of rows)localStorage.setItem(k,v);
    location.reload();
  }catch(_){
    for(const [k] of rows)localStorage.removeItem(k);
    for(const [k,v] of before)localStorage.setItem(k,v);
    restoreText=null;notice=T('還原失敗，原本的進度沒有改變。','Restore failed. Your earlier progress is unchanged.');render();
  }
}

// ---------- render and events ----------
function render(){
  document.querySelector('#unitsTitle').textContent=T('單元學習','Unit Study');
  root.innerHTML=screen==='session'?sessionHtml():screen==='done'?doneHtml():screen==='units'?unitsHtml():screen==='settings'?settingsHtml():homeHtml();
  if(screen==='session'){const f=root.querySelector('#usType')||root.querySelector('.us-actions .primary');if(f)f.focus({preventScroll:true});}
}
const go=s=>{soon=false;screen=s;run=null;notice='';restoreText=null;state=load();render();save();scrollTo(0,0);};
const acts={
  start:b=>{notice='';if(b.dataset.part==='pm'&&E.retestTooSoon(state,Date.now())){soon=true;render();const w=root.querySelector('[role=alert]');if(w)w.scrollIntoView({block:'nearest'});return;}soon=false;start(b.dataset.part);scrollTo(0,0);},startnow:()=>{soon=false;start('pm');scrollTo(0,0);},later:()=>{soon=false;render();},home:()=>go('home'),units:()=>go('units'),settings:()=>go('settings'),guide:()=>document.querySelector('.tabs button[data-view="guide"]').click(),
  next:()=>choose('learn'),known:()=>choose('known'),undo,back:()=>look(1),forward:()=>{if(run.look!==null)return look(-1);if(card().t==='learn'){run.undo=null;advance();}else skip();},return:()=>{run.look=null;render();},hint:()=>{run.hint=true;const i=root.querySelector('#usType');if(i)run.typed=i.value;render();},
  show:()=>{run.shown=true;render();},check,giveup:()=>{run.shown=true;run.typed='—';run.result='wrong';render();},
  again:()=>answer('again'),slow:()=>answer('slow'),good:()=>answer('good'),
  say:b=>{const v=byId.get(b.dataset.id);speak(v.kana);},sayex:b=>speak(exampleOf.get(b.dataset.id).japanese,state.settings.sentenceRate),
  level:b=>{openLevel=b.dataset.level;openUnit=null;render();},
  unit:b=>{openUnit=Number(b.dataset.n);render();root.querySelector('#usUnit').scrollIntoView({block:'nearest'});},
  mark:b=>{E.markKnown(state,b.dataset.id,today());E.replaceKnown(state,catalog,b.dataset.id);save();render();},
  unmark:b=>{E.unmarkKnown(state,b.dataset.id);save();render();},
  markall:()=>{for(const id of catalog.units[openUnit-1].ids)if(!state.words[id]){E.markKnown(state,id,today());E.replaceKnown(state,catalog,id);}save();render();},
  download:()=>{const a=document.createElement('a'),d=new Date();a.href=URL.createObjectURL(new Blob([backup()],{type:'application/json'}));a.download='japanese-engine-backup-'+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);},
  copy:()=>{const t=root.querySelector('#usText');t.value=backup();t.select();let ok=false;try{ok=document.execCommand('copy');}catch(_){}
    if(navigator.clipboard)navigator.clipboard.writeText(t.value).catch(()=>{});void ok;},
  restore:()=>offerRestore(root.querySelector('#usText').value),confirmrestore:restore,cancelrestore:()=>{restoreText=null;render();}
};
root.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled)acts[b.dataset.act](b);});
root.addEventListener('change',e=>{
  if(e.target.id==='usFile'){const f=e.target.files[0];if(f)f.text().then(offerRestore);return;}
  const k=e.target.dataset.set;if(!k)return;
  const val=e.target.type==='checkbox'?e.target.checked:e.target.value;
  state.settings[k]=val;if(k==='target')state.pace={since:today(),paused:0,lowered:0};
  state=E.normalize(state);save();
});
document.addEventListener('keydown',e=>{
  if(screen!=='session'||!run||document.querySelector('#unitsView').hidden||e.isComposing||e.keyCode===229||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.target.id==='usType'){if(e.key==='Enter'){e.preventDefault();check();}return;}
  if(/^(SELECT|INPUT|TEXTAREA)$/.test(e.target.tagName))return;
  if(e.key==='ArrowLeft'){e.preventDefault();return look(1);}
  if(e.key==='ArrowRight'){e.preventDefault();return acts.forward();}
  if(run.look!==null)return;
  const c=card(),key={'1':'again','2':'slow','3':'good'}[e.key];
  if(run.shown&&key){if(key==='slow'&&(c.t!=='review'||run.result==='wrong'))return;e.preventDefault();acts[key]();}
});
document.querySelectorAll('.tabs button[data-view]').forEach(b=>b.addEventListener('click',()=>{
  const on=b.dataset.view==='units';document.querySelector('#unitsView').hidden=!on;
  if(on&&!run)go('home');else if(on)render();
}));
document.querySelector('#locale').addEventListener('change',()=>{if(!document.querySelector('#unitsView').hidden)render();});
})();
