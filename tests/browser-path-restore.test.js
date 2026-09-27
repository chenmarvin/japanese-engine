const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');

const web=path.join(__dirname,'..','web');
const html=fs.readFileSync(path.join(web,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)];

assert(scripts.length>0,'page must contain scripts');

const storage=new Map();

function loadBrowser(){
  const nodes=new Map();

  function node(selector){
    if(!nodes.has(selector)){
      nodes.set(selector,{
        value:'',
        hidden:false,
        textContent:'',
        innerHTML:'',
        dataset:{},
        handlers:{},
        addEventListener(event,fn){this.handlers[event]=fn;},
        classList:{add(){},remove(){}}
      });
    }
    return nodes.get(selector);
  }

  node('#jlpt').value='all';
  node('#pos').value='all';

  const cards=new Map();

  const document={
    documentElement:{lang:''},
    querySelector:node,
    querySelectorAll(selector){
      if(selector==='.card'){
        return [...node('#list').innerHTML.matchAll(
          /<article class="card" data-id="([^"]+)"/g
        )].map(m=>{
          if(!cards.has(m[1])){
            cards.set(m[1],{
              dataset:{id:m[1]},
              getBoundingClientRect(){return{top:0};}
            });
          }
          return cards.get(m[1]);
        });
      }
      return[];
    },
    addEventListener(){}
  };

  const localStorage={
    getItem:k=>storage.has(k)?storage.get(k):null,
    setItem:(k,v)=>storage.set(k,v),
    removeItem:k=>storage.delete(k)
  };

  const context=vm.createContext({
    document,
    localStorage,
    Date,
    window:{scrollTo(){}}
  });

  context.globalThis=context;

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

  return {context,node};
}

/*
 * First browser lifetime:
 * create an active session whose starting Guided Learning Path
 * is persisted with the session.
 */
const first=loadBrowser();

assert(
  first.node('#session').innerHTML.includes('Start 10'),
  'initial browser must expose session start'
);

first.node('#sessionStart').onclick();

assert(
  storage.has('japanese-engine-active-session-v1'),
  'active session must persist before reload'
);

const saved=JSON.parse(
  storage.get('japanese-engine-active-session-v1')
);

assert(saved.startingPath,'persisted session must contain startingPath');
assert.strictEqual(saved.startingPath.focus,'accuracy');
assert.strictEqual(saved.startingPath.transition,'initial');
assert.strictEqual(
  saved.startingPath.objective,
  'Improve answer accuracy'
);

/*
 * Second browser lifetime:
 * same localStorage, fresh JS context.
 *
 * loadSession() must restore startingPath, and renderProgress()
 * must use that restored path as continuity evidence rather than
 * treating the learning path as a new initial objective.
 */
const restored=loadBrowser();

assert(
  restored.node('#session').innerHTML.includes('1/5'),
  'reloaded browser must resume the persisted active session'
);

assert(
  restored.node('#progress').innerHTML.includes(
    'Stage: starting · Improve answer accuracy'
  ),
  'reloaded Progress must preserve the active objective'
);

assert(
  restored.node('#progress').innerHTML.includes(
    'Path transition: continue'
  ),
  'reloaded Progress must derive continuity from restored session startingPath'
);

const restoredSaved=JSON.parse(
  storage.get('japanese-engine-active-session-v1')
);

assert.strictEqual(restoredSaved.startingPath.focus,'accuracy');
assert.strictEqual(restoredSaved.startingPath.transition,'initial');
assert.strictEqual(
  restoredSaved.startingPath.objective,
  'Improve answer accuracy'
);

console.log(
  'PASS: browser reload restores active-session Guided Learning Path continuity in Progress'
);
