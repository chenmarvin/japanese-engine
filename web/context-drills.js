(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.JapaneseContextDrills=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
// v3.50 F35-001/003: the Context drills choice of manual Practice. Scopes, the order of a round and the progress counts; the
// Grammar Engine still builds every drill from Master through the item's own variant ID. No page access here.
const ALL='ALL';
// Interface text, drafted by Claude; the owner confirms it on V350-UI-SHEET-001 before release (AC-F35-001-05).
const LABELS=Object.freeze(Object.fromEntries(Object.entries({
  choice:['情境練習','Context drills'],
  scope:['練習範圍','Practice set'],
  all:['全部句型','All patterns'],
  count:['（{n} 題）',' ({n})'],
  note:['每題都有情境說明，每一輪每題出現一次。','Each question describes a situation. Every question comes up once per round.'],
  progress:['已練習 {done}／{total} 題 · 最近一次答對 {correct} 題','Practised {done} of {total} · last answer correct {correct}']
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
// Where a round opens: the first item not practised yet, so a returning learner goes on instead of starting again.
function startIndex(items,progress){const seen=results(progress),k=items.findIndex(x=>!seen.has(x.id));return k<0?0:k;}
return Object.freeze({ALL,LABELS,text,scopes,round,progressOf,startIndex});
});
