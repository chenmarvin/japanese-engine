(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.JapaneseContextDrills=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
// v3.50 F35-001/003: the Context drills choice of manual Practice. Scopes, the order of a round and the progress counts; the
// Grammar Engine still builds every drill from Master through the item's own variant ID. No page access here.
const ALL='ALL';
// Interface text, accepted by the owner on V350-UI-SHEET-001 (2026-12-26), corrections verbatim (AC-F35-001-05).
const LABELS=Object.freeze(Object.fromEntries(Object.entries({
  choice:['情境練習','Context drills'],
  scope:['練習範圍','Practice set'],
  all:['全部句型','All patterns'],
  count:['（{n} 題）',' ({n})'],
  note:["每題都附有情境說明，每輪每題只出現一次。","Each question includes a situational context and appears exactly once per round."],
  progress:["已練習 {done}／{total} 題 · {correct} 題最近一次作答正確","Practised {done} of {total} · {correct} correct on their latest attempt"]
}).map(([k,[zh,en]])=>[k,Object.freeze({zh,en})])));
function text(key,locale,values={}){const l=LABELS[key];if(!l)throw new Error('Unknown context drill label: '+key);
  const fill=s=>s.replace(/\{(\w+)\}/g,(_,k)=>{if(!(k in values))throw new Error('Missing value '+k+' for '+key);return String(values[k]);});
  return locale==='en'?fill(l.en):locale==='bi'?fill(l.zh)+' / '+fill(l.en):fill(l.zh);}
const itemsOf=grammar=>(grammar&&grammar.CONTEXT_ITEMS)||[];
// Every pattern with accepted items, in pattern order, after the entry for all of them.
function scopes(grammar){const counts=new Map();for(const x of itemsOf(grammar))counts.set(x.patternId,(counts.get(x.patternId)||0)+1);
  return Object.freeze([Object.freeze({id:ALL,count:itemsOf(grammar).length}),...[...counts].sort((a,b)=>a[0]<b[0]?-1:1).map(([id,count])=>Object.freeze({id,count}))]);}
// One round: each item of the scope once, always in the same order. Patterns are spread evenly over the round (the k-th of n
// items sits at (k+½)/n), and an item whose word was just shown waits until another word has been shown, where one is left.
function round(grammar,scope=ALL){const items=itemsOf(grammar).filter(x=>scope===ALL||x.patternId===scope);if(!items.length)throw new Error('No context items for '+scope);
  const sizes=new Map(),rank=new Map();for(const x of items)sizes.set(x.patternId,(sizes.get(x.patternId)||0)+1);
  const waiting=items.map(x=>{const k=rank.get(x.patternId)||0;rank.set(x.patternId,k+1);return{x,at:(k+.5)/sizes.get(x.patternId)};})
    .sort((a,b)=>a.at-b.at||(a.x.id<b.x.id?-1:1)).map(y=>y.x),out=[];
  while(waiting.length){const last=out[out.length-1],k=last?waiting.findIndex(x=>x.masterId!==last.masterId):0;out.push(waiting.splice(k<0?0:k,1)[0]);}
  return Object.freeze(out);}
// The last recorded result of each item (true or false). Attempts without an item ID (before v3.50) are not counted.
function results(progress){const m=new Map();for(const a of progress&&Array.isArray(progress.attempts)?progress.attempts:[])if(a&&a.contextItemId)m.set(a.contextItemId,a.correct===true);return m;}
function progressOf(items,progress){const seen=results(progress);let done=0,correct=0;for(const x of items)if(seen.has(x.id)){done++;if(seen.get(x.id))correct++;}return Object.freeze({done,correct,total:items.length});}
// The items answered in the current round (owner, V350-UI-SHEET-001#8), read from the attempts and kept apart from the
// cumulative counts above. A round ends when every item of the set has been answered; answering its last item again is a
// retry and does not open the next round.
function answeredInRound(items,progress){const ids=new Set(items.map(x=>x.id));let done=new Set(),last=null,rounds=0;
  for(const a of progress&&Array.isArray(progress.attempts)?progress.attempts:[]){const id=a&&a.contextItemId;if(!id||!ids.has(id))continue;
    if(!(rounds&&!done.size&&id===last))done.add(id);last=id;if(done.size===ids.size){done=new Set();rounds++;}}
  return done;}
// Where a visit opens: the first item not answered in the current round; a new round opens at the first item.
function startIndex(items,progress){const done=answeredInRound(items,progress);return items.findIndex(x=>!done.has(x.id));}
// Next: the following item not answered in this round, then the ones passed over. After the answer that ends a round, the new
// round opens at the first item, or at the second if the first was the one just answered.
function nextIndex(items,progress,index,answered){const n=items.length,done=answeredInRound(items,progress);if(answered&&!done.size)return index===0?1%n:0;
  for(let k=1;k<n;k++){const i=(index+k)%n;if(!done.has(items[i].id))return i;}return(index+1)%n;}
return Object.freeze({ALL,LABELS,text,scopes,round,progressOf,startIndex,nextIndex});
});
