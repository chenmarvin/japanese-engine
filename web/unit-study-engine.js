(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.JapaneseUnitStudyEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
// Unit study plan: units of 10 words, a growing review gap per word, a morning and an evening session, and a daily
// number of new words that follows the review score and the review load. Pure functions over a plain JSON state;
// the UI (unit-study-ui.js) owns storage and the clock. Its state is separate from the v1 practice progress.

const VERSION=1,UNIT_SIZE=10;
// Scheduled reviews fall 1, 3, 7, 14, 30, 60, 120 and 240 days after the word is learned; STEPS are the waits between them,
// counted from the day a review is really done, so a late review never makes the next one come early.
const OFFSETS=Object.freeze([1,3,7,14,30,60,120,240]);
const STEPS=Object.freeze(OFFSETS.map((d,i)=>d-(i?OFFSETS[i-1]:0)));
const LEVELS=Object.freeze(['N5','N4','N3']);
const KNOWN_STAGE=6,KNOWN_CHECK_DAYS=30;
const PACE=Object.freeze({
  step:5,min:5,max:30,
  minAnswers:30,      // review answers needed before the score changes anything
  windowDays:7,       // the score covers the last 7 days
  pauseBelow:.8,raiseFrom:.9,
  raiseAfterDays:7,   // days at one pace before it may go up
  raiseAnswers:100,   // and enough answers for the score to be trusted
  raiseLoad:.8,       // and only while the day stays under this share of the daily limit
  maxPauseDays:2,
  settleDays:5        // after a lower pace, give it this long before pausing again
});
const DEFAULTS=Object.freeze({target:15,auto:true,maxDaily:200,mode:'flash',direction:'zh-ja',kataHint:true,maxTarget:20,sentenceRate:.55});
// Speeds offered for example sentences; the second row maps the first test version's speeds to the slower ones.
const SENTENCE_RATES=Object.freeze([.45,.55,.75,1]),OLD_RATES=Object.freeze({.5:.45,.65:.55,.8:.75});

// ---------- dates: local calendar day, turning over at 04:00 so late-night study counts for the day before ----------
function dayOf(date){
  const d=new Date(date.getTime()-4*3600000);
  return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
}
function isMorning(date){const h=date.getHours();return h>=4&&h<14;}

// ---------- units ----------
function levelOf(v){return v.curriculumLevel==='N3-provisional'?'N3':v.jlpt;}
function buildUnits(vocabulary){
  const units=[],unitOf=Object.create(null);
  for(const level of LEVELS){
    const ids=vocabulary.filter(v=>levelOf(v)===level).map(v=>v.id).sort();
    for(let i=0;i<ids.length;i+=UNIT_SIZE){
      const unit=Object.freeze({number:units.length+1,level,ids:Object.freeze(ids.slice(i,i+UNIT_SIZE))});
      units.push(unit);
      for(const id of unit.ids)unitOf[id]=unit.number;
    }
  }
  return Object.freeze({units:Object.freeze(units),unitOf,order:Object.freeze(units.flatMap(u=>u.ids))});
}

// ---------- state ----------
// words[id]={s:stage,d:due day|null,f:first day,a:review answers,c:correct}, k:1 when marked as already known
function empty(){return {version:VERSION,settings:{...DEFAULTS},words:{},log:{},pace:{since:null,paused:0,lowered:0},plan:null};}
function normalize(raw){
  const base=empty();
  if(!raw||typeof raw!=='object'||raw.version!==VERSION)return base;
  const words={};
  for(const [id,w] of Object.entries(raw.words||{})){
    if(!/^V\d{6}$/.test(id)||!w||!Number.isInteger(w.s)||w.s<0||w.s>STEPS.length)continue;
    if(w.d!==null&&!Number.isInteger(w.d))continue;
    words[id]={s:w.s,d:w.d,f:Number.isInteger(w.f)?w.f:0,a:w.a|0,c:w.c|0,...(w.k?{k:1}:{})};
  }
  const s={...base.settings,...(raw.settings||{})};
  s.target=clampTarget(s.target,PACE.max);
  s.maxTarget=clampTarget(s.maxTarget,PACE.max);
  s.maxDaily=Math.max(30,Math.min(600,Number(s.maxDaily)||DEFAULTS.maxDaily));
  s.auto=s.auto!==false;
  s.mode=s.mode==='type'?'type':'flash';
  s.direction=['zh-ja','ja-zh','mix'].includes(s.direction)?s.direction:'zh-ja';
  s.kataHint=s.kataHint!==false;
  s.sentenceRate=OLD_RATES[Number(s.sentenceRate)]||Number(s.sentenceRate);
  if(!SENTENCE_RATES.includes(s.sentenceRate))s.sentenceRate=DEFAULTS.sentenceRate;
  const plan=raw.plan&&Number.isInteger(raw.plan.day)&&['reviews','newAm','newPm','learned'].every(k=>Array.isArray(raw.plan[k]))?raw.plan:null;
  return {version:VERSION,settings:s,words,log:raw.log&&typeof raw.log==='object'?raw.log:{},
    pace:{since:Number.isInteger(raw.pace&&raw.pace.since)?raw.pace.since:null,paused:(raw.pace&&raw.pace.paused)|0,lowered:(raw.pace&&raw.pace.lowered)|0},plan};
}
function clampTarget(n,max){return Math.max(PACE.min,Math.min(max,Math.round((Number(n)||DEFAULTS.target)/PACE.step)*PACE.step));}
function logOf(state,day){return state.log[day]||(state.log[day]={r:0,c:0,n:0});}

// ---------- one word ----------
function learn(state,id,day){
  if(state.words[id])return state.words[id];
  logOf(state,day).n++;
  if(state.plan&&state.plan.day===day&&!state.plan.learned.includes(id))state.plan.learned.push(id);
  return state.words[id]={s:0,d:day+STEPS[0],f:day,a:0,c:0};
}
function markKnown(state,id,day){
  return state.words[id]={s:KNOWN_STAGE,d:day+KNOWN_CHECK_DAYS,f:day,a:0,c:0,k:1};
}
function unmarkKnown(state,id){if(state.words[id]&&state.words[id].k)delete state.words[id];}
// grade: 'again' = missed, back to tomorrow; 'slow' = correct with effort, same gap again; 'good' = next gap.
function review(state,id,grade,day){
  const w=state.words[id];
  if(!w||w.d===null||w.d>day)throw new Error('word is not due: '+id);
  const log=logOf(state,day);
  w.a++;log.r++;
  if(grade==='again'){w.s=0;w.d=day+STEPS[0];delete w.k;}
  else{
    w.c++;log.c++;
    if(grade==='good')w.s++;
    w.d=w.s>=STEPS.length?null:day+STEPS[w.s];
  }
  return w;
}
// Offsets above assume stage s waits STEPS[s]; an on-time word is therefore seen on days 1, 3, 7, 14, 30, 60, 120, 240.
function isDone(w){return !!w&&w.d===null;}
function dueIds(state,day,known){
  return Object.keys(state.words).filter(id=>state.words[id].d!==null&&state.words[id].d<=day&&(!known||known[id]!==undefined))
    // weakest first, then the most overdue
    .sort((a,b)=>state.words[a].s-state.words[b].s||state.words[a].d-state.words[b].d||(a<b?-1:1));
}

// ---------- how many new words today ----------
function score(state,day){
  let r=0,c=0;
  for(let d=day-PACE.windowDays;d<day;d++){const x=state.log[d];if(x){r+=x.r;c+=x.c;}}
  return {answers:r,rate:r?c/r:null};
}
// Returns today's number of new words with the reason, and any change to the standing target. Does not modify state.
function decidePace(state,day,dueCount){
  const s=state.settings,sc=score(state,day);
  let target=s.target,since=state.pace.since===null?day:state.pace.since,paused=0,lowered=0,reason='steady',base=null;
  if(s.auto&&sc.answers>=PACE.minAnswers){
    if(sc.rate<PACE.pauseBelow){
      const settling=state.pace.paused===0&&state.pace.lowered&&day-since<PACE.settleDays;
      if(settling)lowered=1;
      else if(state.pace.paused<PACE.maxPauseDays&&dueCount>0){paused=state.pace.paused+1;base=0;reason='paused';}
      else{target=clampTarget(target-PACE.step,PACE.max);since=day;lowered=1;reason='lowered';}
    }else if(sc.rate>=PACE.raiseFrom&&sc.answers>=PACE.raiseAnswers&&day-since>=PACE.raiseAfterDays&&target<s.maxTarget&&dueCount+target+PACE.step<=s.maxDaily*PACE.raiseLoad){
      target+=PACE.step;since=day;reason='raised';
    }
  }
  let count=base===null?target:base;
  if(s.auto&&count>0){
    const room=Math.max(0,Math.floor((s.maxDaily-dueCount)/PACE.step)*PACE.step);
    if(room<count){count=room;reason='load';}
  }
  return {count,target,since,paused,lowered,reason,score:sc,due:dueCount};
}

// ---------- the day plan ----------
// Fixed once per day, so finishing the morning never adds to the evening. Morning: half the reviews and a full unit's
// worth of new words; evening: the other half, the remaining new words and a retest of the words learned earlier today.
function openDay(state,catalog,day){
  if(state.plan&&state.plan.day===day)return state.plan;
  const due=dueIds(state,day,catalog.unitOf),pace=decidePace(state,day,due.length);
  state.settings.target=pace.target;
  state.pace={since:pace.since,paused:pace.paused,lowered:pace.lowered};
  const fresh=nextNew(state,catalog,pace.count);
  const am=fresh.length<=UNIT_SIZE?fresh.length:Math.max(UNIT_SIZE,Math.ceil(fresh.length/2/PACE.step)*PACE.step);
  // After a break, one day never asks for more than the daily limit; the rest stays due for the next days.
  const reviews=due.slice(0,state.settings.maxDaily);
  state.plan={day,reviews,amReviews:Math.ceil(reviews.length/2),newAm:fresh.slice(0,am),newPm:fresh.slice(am),learned:[],retested:[],
    reason:pace.reason,due:due.length,rate:pace.score.rate,answers:pace.score.answers};
  // Keep the log to what the score and the history chart need.
  for(const d of Object.keys(state.log))if(Number(d)<day-400)delete state.log[d];
  return state.plan;
}
function nextNew(state,catalog,count,skip=[]){
  const out=[],s=new Set(skip);
  for(const id of catalog.order){if(out.length>=count)break;if(!state.words[id]&&!s.has(id))out.push(id);}
  return out;
}
// Marking a planned word as known pulls in the next unseen word, so the day still brings the planned number of new words.
function replaceKnown(state,catalog,id){
  const p=state.plan;if(!p)return null;
  for(const key of ['newAm','newPm']){
    const i=p[key].indexOf(id);if(i<0)continue;
    const next=nextNew(state,catalog,1,[...p.newAm,...p.newPm])[0];
    if(next)p[key].splice(i,1,next);else p[key].splice(i,1);
    return next||null;
  }
  return null;
}
function pendingReviews(state,ids,day){return ids.filter(id=>{const w=state.words[id];return w&&w.d!==null&&w.d<=day;});}
function sessionWork(state,part){
  const p=state.plan,day=p.day;
  if(part==='am')return {reviews:pendingReviews(state,p.reviews.slice(0,p.amReviews),day),fresh:p.newAm.filter(id=>!state.words[id]),retest:[]};
  // The evening also picks up reviews the morning missed. A missed morning's new words are skipped, not piled on.
  return {reviews:pendingReviews(state,p.reviews,day),fresh:p.newPm.filter(id=>!state.words[id]),
    retest:p.learned.filter(id=>p.newAm.includes(id)&&!(p.retested||[]).includes(id))};
}

// ---------- extra practice ----------
// Today's difficult words (missed or slow). Practising them again is free: it never touches the score or a review date.
function noteHard(state,id){const p=state.plan;if(!Array.isArray(p.hard))p.hard=[];if(!p.hard.includes(id))p.hard.push(id);}
function hardWords(state){const p=state.plan;return Array.isArray(p.hard)?p.hard.filter(id=>state.words[id]&&!(state.words[id].k&&!state.words[id].a)):[];}
// Extra new words once the day's work is finished: once a day until there is a score, twice with a good one.
const EXTRA=Object.freeze({words:5,maxPerDay:2,maxBeforeScore:1,minRate:.85});
function sessionSize(state,part){const w=sessionWork(state,part);return w.reviews.length+w.fresh.length+w.retest.length;}
function extraOffer(state,catalog){
  const p=state.plan,used=p.extra|0,sc=score(state,p.day),scored=sc.answers>=PACE.minAnswers;
  const tomorrow=dueIds(state,p.day+1,catalog.unitOf).length+EXTRA.words+state.settings.target;
  const reason=sessionSize(state,'am')||sessionSize(state,'pm')?'unfinished':!nextNew(state,catalog,1).length?'none':
    scored&&sc.rate<EXTRA.minRate?'score':used>=(scored?EXTRA.maxPerDay:EXTRA.maxBeforeScore)?'limit':tomorrow>state.settings.maxDaily?'load':null;
  return {ok:reason===null,reason,used,rate:sc.rate};
}
// Adds the words to the evening, so stopping part-way keeps the rest there.
function addExtra(state,catalog){
  if(!extraOffer(state,catalog).ok)return [];
  const p=state.plan,ids=nextNew(state,catalog,EXTRA.words);
  p.newPm.push(...ids);p.extra=(p.extra|0)+1;
  return ids;
}
// The evening retest needs a gap after the morning's new words to be worth doing.
const RETEST_GAP_HOURS=3;
function retestTooSoon(state,now){
  const at=Number(state.plan.amAt)||0;
  return sessionWork(state,'pm').retest.length>0&&at>0&&now>=at&&now-at<RETEST_GAP_HOURS*3600000;
}

// Cards the learner may look back at, newest first, one per word. Looking back must not give away an answer, so it leaves out
// the word on screen, words not yet tested after their first look, and words that return within the next few cards.
const LOOK_AHEAD=5;
function lookBack(queue,i){
  const now=queue[i],out=[],seen=new Set([now.id]);
  if(now.t!=='learn')queue.slice(i+1).forEach((c,k)=>{if(k<LOOK_AHEAD||c.t==='quiz'||(c.t==='retry'&&c.from==='quiz'))seen.add(c.id);});
  for(let k=i-1;k>=0;k--)if(!seen.has(queue[k].id)){seen.add(queue[k].id);out.push(k);}
  return out;
}

// ---------- overview ----------
function overview(state,catalog,day){
  const levels={};
  for(const l of LEVELS)levels[l]={total:0,started:0,known:0,done:0};
  let started=0,known=0,done=0,strong=0;
  for(const u of catalog.units)for(const id of u.ids){
    const w=state.words[id],l=levels[u.level];l.total++;
    if(!w)continue;
    started++;l.started++;
    if(w.k){known++;l.known++;}
    if(isDone(w)){done++;l.done++;}
    if((w.s>=6&&w.a>0)||isDone(w))strong++;
  }
  const forecast=[];
  for(let i=0;i<7;i++)forecast.push(0);
  for(const [id,w] of Object.entries(state.words)){if(catalog.unitOf[id]===undefined||w.d===null)continue;const i=Math.max(0,w.d-day);if(i<7)forecast[i]++;}
  return {total:catalog.order.length,started,known,done,strong,unseen:catalog.order.length-started,due:forecast[0],forecast,levels};
}
function unitStatus(state,unit){
  const ws=unit.ids.map(id=>state.words[id]).filter(Boolean);
  if(!ws.length)return 'new';
  if(ws.length<unit.ids.length)return 'started';
  return ws.every(w=>w.s>=6)?'strong':'learning';
}

return Object.freeze({VERSION,UNIT_SIZE,OFFSETS,STEPS,LEVELS,PACE,DEFAULTS,KNOWN_CHECK_DAYS,dayOf,isMorning,levelOf,buildUnits,empty,normalize,clampTarget,
  learn,markKnown,unmarkKnown,review,isDone,dueIds,score,decidePace,openDay,nextNew,replaceKnown,sessionWork,EXTRA,RETEST_GAP_HOURS,noteHard,hardWords,extraOffer,addExtra,retestTooSoon,lookBack,overview,unitStatus});
});
