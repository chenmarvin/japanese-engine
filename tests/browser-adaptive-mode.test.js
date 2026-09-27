const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const web=path.join(__dirname,'..','web');
const html=fs.readFileSync(path.join(web,'index.html'),'utf8');

const nodes=new Map();
function node(selector){
  if(!nodes.has(selector))nodes.set(selector,{
    value:'',hidden:false,textContent:'',innerHTML:'',dataset:{},handlers:{},
    addEventListener(event,fn){this.handlers[event]=fn;},
    classList:{add(){},remove(){}}
  });
  return nodes.get(selector);
}
node('#jlpt').value='all';
node('#pos').value='all';

const cards=new Map();
const document={
  documentElement:{lang:''},
  querySelector:node,
  querySelectorAll(selector){
    if(selector==='.card')
      return [...node('#list').innerHTML.matchAll(/<article class="card" data-id="([^"]+)"/g)].map(m=>{
        if(!cards.has(m[1]))
          cards.set(m[1],{
            dataset:{id:m[1]},
            getBoundingClientRect(){return{top:0};}
          });
        return cards.get(m[1]);
      });
    return[];
  },
  addEventListener(){}
};

const storage=new Map();

storage.set(
  'japanese-engine-progress-v1',
  JSON.stringify({
    attempts:[
      {sequence:1,type:'vocabulary-recall',vocabularyId:'V000001',sentenceId:'S000001',formId:null,grammarPatternId:null,correct:true,day:1},
      {sequence:2,type:'morphology-recall',vocabularyId:'V000001',sentenceId:null,formId:'CF009',grammarPatternId:null,correct:false,day:1},
      {sequence:3,type:'grammar-recall',vocabularyId:'V000001',sentenceId:null,formId:'CF001',grammarPatternId:'GP000001',correct:true,day:1}
    ]
  })
);

const localStorage={
  getItem:k=>storage.has(k)?storage.get(k):null,
  setItem:(k,v)=>storage.set(k,v),
  removeItem:k=>storage.delete(k)
};

const context=vm.createContext({
  document,localStorage,Date,window:{scrollTo(){}}
});
context.globalThis=context;

const scripts=[
  ...html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)
];
assert(scripts.length>0,'page must contain scripts');

for(const [,src,inline] of scripts){
  if(src){
    const file=src.split('?')[0];
    vm.runInContext(
      fs.readFileSync(path.join(web,file),'utf8'),
      context,
      {filename:file}
    );
  }else{
    vm.runInContext(inline,context,{filename:'index.html:inline'});
  }
}

assert(
  node('#session').innerHTML.includes('Start 10'),
  'browser must expose planned-session start'
);

node('#sessionStart').onclick();

const session=JSON.parse(
  storage.get('japanese-engine-active-session-v1')
);

const target=session.items.find(
  x=>x.vocabularyId==='V000001'
);

assert(target,'adaptive plan must include weak V000001');
assert.strictEqual(
  target.mode,
  'morphology',
  'browser-created planned session must target V000001 weakest historical practice mode'
);

const restored=context.JapanesePlannedSession.restore(
  context.JapaneseMasterVocabulary.entries,
  JSON.parse(JSON.stringify(session))
);

assert.strictEqual(
  restored.items.find(x=>x.vocabularyId==='V000001').mode,
  'morphology',
  'restored session must preserve the originally planned adaptive mode'
);

/*
 * Phase 24 / v0.60 Slice 3
 *
 * The browser must retain and expose why vocabulary was selected by the
 * adaptive study plan, separately from why its practice mode was selected.
 */
assert.strictEqual(
  target.selectionReason,
  'accuracy-weakness',
  'browser-created session must retain adaptive vocabulary-selection rationale'
);

assert.strictEqual(
  restored.items.find(x=>x.vocabularyId==='V000001').selectionReason,
  'accuracy-weakness',
  'restored browser session must retain adaptive vocabulary-selection rationale'
);

assert(
  node('#session').innerHTML.includes('Why selected: accuracy weakness'),
  'active session must show the learner why this vocabulary was selected'
);

assert(
  node('#session').innerHTML.includes('Why practice:'),
  'active session must keep practice-mode rationale distinct from vocabulary-selection rationale'
);

console.log(
  'PASS: browser uses persisted Progress history to select and preserve weakest-item adaptive practice mode'
);

console.log(
  'PASS: v0.60 browser exposes adaptive vocabulary-selection rationale separately from practice-mode rationale'
);
