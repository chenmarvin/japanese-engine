const assert=require('assert'),
  fs=require('fs'),
  path=require('path'),
  vm=require('vm');

const web=path.join(__dirname,'..','web');
const html=fs.readFileSync(
  path.join(web,'index.html'),
  'utf8'
);

const nodes=new Map();

function node(selector){
  if(!nodes.has(selector))
    nodes.set(selector,{
      value:'',
      hidden:false,
      textContent:'',
      innerHTML:'',
      dataset:{},
      handlers:{},
      addEventListener(event,fn){
        this.handlers[event]=fn;
      },
      classList:{
        add(){},
        remove(){}
      }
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
    if(selector==='.card'){
      return [
        ...node('#list').innerHTML.matchAll(
          /<article class="card" data-id="([^"]+)"/g
        )
      ].map(m=>{
        if(!cards.has(m[1])){
          cards.set(m[1],{
            dataset:{id:m[1]},
            getBoundingClientRect(){
              return{top:0};
            }
          });
        }

        return cards.get(m[1]);
      });
    }

    return[];
  },

  addEventListener(){}
};

const storage=new Map();

/*
 * Mode-specific history:
 *
 * vocabulary  = 1/2 = 50%
 * morphology  = 2/2 = 100%
 * grammar     = unattempted
 *
 * Slice 5 policy therefore reinforces vocabulary for a scheduled
 * maintain review rather than expanding into grammar.
 */
storage.set(
  'japanese-engine-progress-v1',
  JSON.stringify({
    attempts:[
      {
        sequence:1,
        type:'vocabulary-recall',
        vocabularyId:'V000001',
        sentenceId:'S000001',
        formId:null,
        grammarPatternId:null,
        correct:false,
        day:1
      },
      {
        sequence:2,
        type:'vocabulary-recall',
        vocabularyId:'V000001',
        sentenceId:'S000001',
        formId:null,
        grammarPatternId:null,
        correct:true,
        day:1
      },
      {
        sequence:3,
        type:'morphology-recall',
        vocabularyId:'V000001',
        sentenceId:null,
        formId:'CF009',
        grammarPatternId:null,
        correct:true,
        day:1
      },
      {
        sequence:4,
        type:'morphology-recall',
        vocabularyId:'V000001',
        sentenceId:null,
        formId:'CF009',
        grammarPatternId:null,
        correct:true,
        day:1
      }
    ]
  })
);

/*
 * Persisted Phase 25 maintain session.
 *
 * This deliberately contains both independent rationale layers:
 *
 * selectionReason = why the vocabulary entered the session
 * reason          = why this practice mode was chosen
 */
storage.set(
  'japanese-engine-active-session-v1',
  JSON.stringify({
    planMode:'maintain',
    size:1,
    items:[
      {
        sequence:1,
        vocabularyId:'V000001',
        mode:'vocabulary',

        reason:'weakness',
        reasonAccuracy:0.5,
        reasonAttempts:2,

        selectionReason:'scheduled-review',
        selectionAccuracy:0.5,
        selectionAttempts:2
      }
    ],
    completed:0,
    correct:0,
    completedIds:[],
    baselineProgress:{
      attempts:[
        {
          sequence:1,
          type:'vocabulary-recall',
          vocabularyId:'V000001',
          sentenceId:'S000001',
          formId:null,
          grammarPatternId:null,
          correct:false,
          day:1
        },
        {
          sequence:2,
          type:'vocabulary-recall',
          vocabularyId:'V000001',
          sentenceId:'S000001',
          formId:null,
          grammarPatternId:null,
          correct:true,
          day:1
        },
        {
          sequence:3,
          type:'morphology-recall',
          vocabularyId:'V000001',
          sentenceId:null,
          formId:'CF009',
          grammarPatternId:null,
          correct:true,
          day:1
        },
        {
          sequence:4,
          type:'morphology-recall',
          vocabularyId:'V000001',
          sentenceId:null,
          formId:'CF009',
          grammarPatternId:null,
          correct:true,
          day:1
        }
      ]
    },
    startingPath:null
  })
);

const localStorage={
  getItem:k=>
    storage.has(k)
      ? storage.get(k)
      : null,

  setItem:(k,v)=>
    storage.set(k,v),

  removeItem:k=>
    storage.delete(k)
};

const context=vm.createContext({
  document,
  localStorage,
  Date,
  window:{
    scrollTo(){}
  }
});

context.globalThis=context;

const scripts=[
  ...html.matchAll(
    /<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g
  )
];

assert(
  scripts.length>0,
  'page must contain scripts'
);

for(const [,src,inline] of scripts){
  if(src){
    const file=src.split('?')[0];

    vm.runInContext(
      fs.readFileSync(
        path.join(web,file),
        'utf8'
      ),
      context,
      {filename:file}
    );
  }else{
    vm.runInContext(
      inline,
      context,
      {filename:'index.html:inline'}
    );
  }
}

/*
 * Browser startup must restore the persisted session rather than
 * replacing it with a fresh plan.
 */
const persisted=JSON.parse(
  storage.get(
    'japanese-engine-active-session-v1'
  )
);

assert.strictEqual(
  persisted.planMode,
  'maintain',
  'persisted browser session must retain maintain objective'
);

assert.strictEqual(
  persisted.items[0].mode,
  'vocabulary',
  'persisted maintain review must retain adaptive vocabulary mode'
);

assert.strictEqual(
  persisted.items[0].selectionReason,
  'scheduled-review',
  'persisted session must retain vocabulary-selection rationale'
);

assert.strictEqual(
  persisted.items[0].reason,
  'weakness',
  'persisted session must retain practice-mode rationale'
);

/*
 * Most important Phase 25 browser contract:
 *
 * The two rationale layers must be visible simultaneously and must
 * remain semantically independent.
 */
const rendered=node('#session').innerHTML;

assert(
  rendered.includes(
    'Why selected: scheduled review'
  ),
  'browser must explain that the vocabulary was selected because review is due'
);

assert(
  rendered.includes(
    'Why practice: weakest demonstrated mode · 50% · 2 attempts'
  ),
  'browser must explain that vocabulary practice was chosen from mode-specific weakness evidence'
);

assert(
  rendered.indexOf(
    'Why selected: scheduled review'
  ) <
  rendered.indexOf(
    'Why practice: weakest demonstrated mode'
  ),
  'browser must present vocabulary-selection rationale separately before practice-mode rationale'
);

assert(
  rendered.includes(
    '<span class="chip">vocabulary</span>'
  ),
  'browser must visibly expose the restored adaptive practice mode'
);

assert(
  rendered.includes(
    '<span class="chip">V000001</span>'
  ),
  'browser must preserve vocabulary traceability'
);

/*
 * Confirm restoration itself preserved the complete adaptive rationale.
 */
const restored=
  context.JapanesePlannedSession.restore(
    context.JapaneseMasterVocabulary.entries,
    JSON.parse(
      storage.get(
        'japanese-engine-active-session-v1'
      )
    )
  );

const item=restored.items[0];

assert.deepStrictEqual(
  JSON.parse(JSON.stringify({
    planMode:restored.planMode,
    vocabularyId:item.vocabularyId,
    mode:item.mode,
    reason:item.reason,
    reasonAccuracy:item.reasonAccuracy,
    reasonAttempts:item.reasonAttempts,
    selectionReason:item.selectionReason,
    selectionAccuracy:item.selectionAccuracy,
    selectionAttempts:item.selectionAttempts
  })),
  {
    planMode:'maintain',
    vocabularyId:'V000001',
    mode:'vocabulary',
    reason:'weakness',
    reasonAccuracy:0.5,
    reasonAttempts:2,
    selectionReason:'scheduled-review',
    selectionAccuracy:0.5,
    selectionAttempts:2
  },
  'browser restoration must preserve both adaptive rationale layers exactly'
);

console.log(
  'PASS: browser restores maintain scheduled review with independent vocabulary-selection and practice-mode rationale'
);

console.log(
  'PASS: browser shows scheduled-review selection separately from 50% weakest-mode reinforcement rationale'
);
