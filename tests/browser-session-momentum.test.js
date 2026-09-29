const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const web=path.join(__dirname,'..','web');
const html=fs.readFileSync(path.join(web,'index.html'),'utf8');
const nodes=new Map();
function node(selector){if(!nodes.has(selector))nodes.set(selector,{value:'',hidden:false,textContent:'',innerHTML:'',dataset:{},handlers:{},addEventListener(event,fn){this.handlers[event]=fn;},classList:{add(){},remove(){}}});return nodes.get(selector);}
node('#jlpt').value='all';node('#pos').value='all';
const cards=new Map();
const document={documentElement:{lang:''},querySelector:node,querySelectorAll(selector){
  if(selector==='.card')return [...node('#list').innerHTML.matchAll(/<article class="card" data-id="([^"]+)"/g)].map(m=>{
    if(!cards.has(m[1]))cards.set(m[1],{dataset:{id:m[1]},getBoundingClientRect(){return{top:0};}});
    return cards.get(m[1]);
  });
  return[];
},addEventListener(){}};
const storage=new Map(),localStorage={getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};const context=vm.createContext({document,localStorage,Date,window:{scrollTo(){}}});context.globalThis=context;
const scripts=[...html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)];
assert(scripts.length>0,'page must contain scripts');
for(const [,src,inline] of scripts){
  if(src){const file=src.split('?')[0];vm.runInContext(fs.readFileSync(path.join(web,file),'utf8'),context,{filename:file});}
  else vm.runInContext(inline,context,{filename:'index.html:inline'});
}
const vocabulary=context.JapaneseMasterVocabulary.entries,examples=context.JapaneseExampleSentences;

assert(node('#session').innerHTML.includes('Start 10'));

node('#sessionStart').onclick();

const first=JSON.parse(storage.get('japanese-engine-active-session-v1'));
assert.strictEqual(first.items.length,5);
const firstIds=first.items.map(x=>x.vocabularyId);

for(let i=0;i<first.items.length;i++){
  const opportunities=first.items[i].opportunitiesRequired||1;
  for(let opportunity=0;opportunity<opportunities;opportunity++){
    node('#sessionAnswer').value='__definitely_wrong__';
    node('#sessionCheck').onclick();
    node('#sessionNext').onclick();
  }
}

assert(node('#session').innerHTML.includes('Session complete'));
assert(
  node('#session').innerHTML.includes('Next plan: struggling momentum · new-material factor 40%'),
  'completed struggling session must explain its effect on the next plan'
);

assert(
  node('#session').innerHTML.includes('Guided Learning Path'),
  'completed session must expose the updated Guided Learning Path'
);
assert(
  node('#session').innerHTML.includes('Path transition: continue'),
  'first struggling session must continue the existing accuracy objective'
);

assert(
  node('#session').innerHTML.includes('Session trend: first'),
  'first completed session must establish the Guided Learning Path feedback baseline'
);
assert(
  node('#session').innerHTML.includes('Next objective: Improve answer accuracy'),
  'completed struggling session must expose the next learning objective'
);
assert(
  node('#session').innerHTML.includes('Next path: 5 review · 2 new · 7 planned'),
  'completed struggling session must expose 5 due reviews plus at most 2 new items'
);

assert(
  node('#session').innerHTML.includes('Objective progress: 0%'),
  'completed session must expose progress toward the next accuracy objective'
);
assert(
  node('#progress').innerHTML.includes('Session momentum: 0% · struggling · new-material factor 40%'),
  'Progress dashboard must refresh immediately after completed-session history is recorded'
);

assert(
  node('#progress').innerHTML.includes('Path transition: continue'),
  'Progress Guided Learning Path must preserve the completed session objective continuity'
);

assert(storage.has('japanese-engine-session-history-v1'));

const history=JSON.parse(storage.get('japanese-engine-session-history-v1'));
assert.strictEqual(history.sessions.length,1);
assert.strictEqual(history.sessions[0].completed,5);
assert.strictEqual(history.sessions[0].correct,0);
assert.strictEqual(history.sessions[0].accuracy,0);

const momentum=context.JapaneseSessionHistory.momentum(history);
assert.strictEqual(momentum.level,'struggling');
assert.strictEqual(momentum.newLimitFactor,.4);

node('#sessionStart').onclick();

assert(node('#session').innerHTML.includes('Start 10'));

const pendingPath=JSON.parse(
  storage.get('japanese-engine-pending-path-v1')
);

assert.strictEqual(pendingPath.focus,'accuracy');
assert.strictEqual(pendingPath.transition,'continue');
assert.strictEqual(
  pendingPath.objective,
  'Improve answer accuracy'
);

node('#sessionStart').onclick();

assert.strictEqual(
  storage.has('japanese-engine-pending-path-v1'),
  false,
  'pending path must be consumed when the next session starts'
);

const next=JSON.parse(
  storage.get('japanese-engine-active-session-v1')
);

assert.strictEqual(next.startingPath.focus,'accuracy');
assert.strictEqual(next.startingPath.transition,'continue');
assert.strictEqual(
  next.startingPath.objective,
  'Improve answer accuracy'
);
const seen=new Set(firstIds);
const unseen=next.items.filter(x=>!seen.has(x.vocabularyId));

assert(
  unseen.length<=2,
  'struggling momentum must limit the next plan to at most two unseen items'
);

console.log(
  'PASS: completed struggling session persists history and limits next adaptive plan to at most 2 new items'
);
