const C=require('./helpers/current-corpus.js'); // live corpus: 1,500 before v1.70 promotion, 2,000 after
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const web=path.join(__dirname,'..','web');
const html=fs.readFileSync(path.join(web,'index.html'),'utf8');
const nodes=new Map();
function node(selector){if(!nodes.has(selector))nodes.set(selector,{value:'',hidden:false,textContent:'',innerHTML:'',dataset:{},handlers:{},addEventListener(event,fn){this.handlers[event]=fn;},classList:{add(){},remove(){}}});return nodes.get(selector);}
node('#jlpt').value='all';node('#pos').value='all';
node('#vocabPageSize').value='50';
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
assert(context.JapanesePracticeEngine,'page must load Practice Engine');assert(context.JapaneseLearningGoals,'page must load Learning Goals Engine');assert(context.JapaneseLearningRecommendations,'page must load Learning Recommendations Engine');assert(context.JapaneseAdaptiveStudyPlan,'page must load Adaptive Study Plan Engine');assert(context.JapanesePlannedSession,'page must load Planned Session Engine');assert(context.JapaneseSessionHistory,'page must load Session History Engine');assert(context.JapaneseLearningAnalytics,'page must load Learning Analytics Engine');assert(context.JapaneseStudyPlanEngine,'page must load Study Plan Engine');assert(context.JapaneseMasteryEngine,'page must load Mastery Engine');assert(context.JapaneseProgressEngine,'page must load Progress Engine');assert(context.JapaneseSessionEngine,'page must load Session Engine');assert(node('#session').innerHTML.includes('Start 10'),'Learning Session must expose a deterministic start action');node('#sessionStart').onclick();assert(storage.has('japanese-engine-active-session-v1'),'unfinished planned session must persist separately');const savedSession=JSON.parse(storage.get('japanese-engine-active-session-v1'));assert.strictEqual(savedSession.items.length,5,'persisted session must preserve adaptive plan');assert(node('#session').innerHTML.includes('1/5'),'Learning Session must execute the adaptive plan within its five-new-item limit');assert(node('#session').innerHTML.includes('V000001'),'unseen corpus must begin deterministically at V000001');assert(node('#progress').innerHTML.includes('0%'),'Progress must begin empty');assert(node('#progress').innerHTML.includes('New '+C.learnable),'Mastery must begin with the current learnable corpus as new (Master minus owner-withdrawn records)');assert(node('#progress').innerHTML.includes('Due '+C.learnable),'new vocabulary must be due for learning');assert(node('#progress').innerHTML.includes('Today: 5/20'),'daily plan must bound new material while no reviews exist');assert(node('#progress').innerHTML.includes('0 review · 5 new'),'dashboard must explain today allocation');
assert(
  node('#progress').innerHTML.includes('Session momentum: no completed sessions'),
  'dashboard must explain the no-history momentum state'
);assert(node('#progress').innerHTML.includes('0 active days · 0 day streak'),'analytics must begin empty');assert(node('#progress').innerHTML.includes('Recent: 0 attempts · 0% accuracy'),'analytics must report an empty recent window');assert(node('#progress').innerHTML.includes('Review workload: '+C.learnable+' due · 7-day peak '+C.learnable),'dashboard must expose review workload history');assert(node('#progress').innerHTML.includes('Mastery movement: +0 mastered'),'dashboard must expose mastery movement');assert(node('#progress').innerHTML.includes('N5/N4 learning goal'),'dashboard must expose the N5/N4 learning goal');assert(node('#progress').innerHTML.includes('0/'+C.learnable+' mastered · 0%/80% accuracy'),'empty progress must expose measurable readiness targets');assert(node('#progress').innerHTML.includes('Readiness: starting'),'empty learner must begin in starting readiness');assert(node('#progress').innerHTML.includes('Recommended focus'),'dashboard must expose adaptive guidance');assert(node('#progress').innerHTML.includes('V000001 · new material'),'new corpus guidance must be deterministic');assert(node('#progress').innerHTML.includes('Accuracy focus'),'daily plan guidance must reflect readiness and goal accuracy');
assert(node('#practice').innerHTML.includes('V000001'),'Practice view must begin with a traceable vocabulary record');
assert(node('#practice').innerHTML.includes('S000001'),'Practice view must expose Core Example traceability');
node('#practiceAnswer').value='たべる';node('#practiceCheck').onclick();assert.strictEqual(node('#practiceFeedback').textContent,'答對了','Practice UI must accept kana answer');assert(node('#progress').innerHTML.includes('100%'),'correct practice must update progress');assert(storage.has('japanese-engine-progress-v1'),'progress must persist separately in local storage');const persistedAfterPractice=JSON.parse(storage.get('japanese-engine-progress-v1'));assert.strictEqual(typeof persistedAfterPractice.attempts[0].day,'number','practice must persist a numeric day');const analyticsAfterPractice=context.JapaneseLearningAnalytics.summary(persistedAfterPractice,Math.floor(Date.now()/86400000));assert.strictEqual(analyticsAfterPractice.activeDays,1,'dated practice must update learning history');assert(node('#progress').innerHTML.includes('Learning history'),'dashboard must render analytics');
node('#practiceNext').onclick();assert(node('#practice').innerHTML.includes('V000002'),'Next must advance deterministically through controlled vocabulary');
node('#practiceMorphology').onclick();assert(node('#practice').innerHTML.includes('morphology-recall'),'Practice UI must expose morphology mode');assert(node('#practice').innerHTML.includes('CF009'),'verb morphology practice should reuse controlled CF009');node('#practiceAnswer').value='食べて';node('#practiceCheck').onclick();assert.strictEqual(node('#practiceFeedback').textContent,'答對了','morphology practice must use shared answer checking');
node('#practiceGrammar').onclick();assert(node('#practice').innerHTML.includes('grammar-recall'),'Practice UI must expose grammar mode');assert(node('#practice').innerHTML.includes('GP000001'),'grammar practice must expose controlled GP traceability');node('#practiceAnswer').value='食べてください';node('#practiceCheck').onclick();assert.strictEqual(node('#practiceFeedback').textContent,'答對了','grammar practice must use shared answer checking');
node('#practiceVocabulary').onclick();assert(node('#practice').innerHTML.includes('vocabulary-recall'),'learner can return to vocabulary practice');assert(node('#progress').innerHTML.includes('3'),'three checked exercises must be recorded');node('#progressReset').onclick();assert(node('#progress').innerHTML.includes('0%'),'progress reset must clear learner history without corpus mutation');
assert.strictEqual(vocabulary.length,C.count,'page must load current Master Vocabulary');
assert.strictEqual(examples.sentences.length,C.count,'page must load every current Core Example');
assert.strictEqual(examples.links.filter(l=>l.role==='primary').length,C.count,'page must load one primary link per vocabulary record');
assert.strictEqual(node('#count').textContent,C.learnable+' 個單字','rendered unfiltered browser count must be '+C.learnable+' (Master minus owner-withdrawn)');
assert(
  node('#list').innerHTML.includes('V000001'),
  'first vocabulary page must display the first entry'
);
assert(
  !node('#list').innerHTML.includes(C.lastId),
  'default first page must not render the last entry'
);
assert.strictEqual(
  node('#vocabPageSize').value,
  '50',
  'default vocabulary page size must be 50'
);
assert.strictEqual(
  document.querySelectorAll('.card').length,
  50,
  'first vocabulary page must contain 50 cards'
);
assert.strictEqual(
  typeof node('#vocabLastTop').onclick,
  'function',
  'Last pagination control must be wired'
);
node('#vocabLastTop').onclick();
assert(
  node('#list').innerHTML.includes(C.lastId),
  'latest vocabulary entry must be visible on last page'
);
assert.strictEqual(
  document.querySelectorAll('.card').length,
  C.learnable%50||50,
  'last vocabulary page must contain the remaining cards'
);
node('#vocabFirstTop').onclick();
assert(
  node('#list').innerHTML.includes('V000001'),
  'First pagination control must restore the first page'
);
assert(node('#status').innerHTML.includes(C.learnable+'/'+C.learnable+' (100%)'),'status must reflect complete current Core Example coverage');
assert(node('#status').innerHTML.includes('frozen at v0.14.0'),'status must identify the immutable N5 corpus release baseline');
assert(node('#status').innerHTML.includes('Current Master Vocabulary: '+C.learnable+'/'+C.learnable),'status must report the complete current vocabulary corpus');
assert(node('#status').innerHTML.includes('GP000001–GP000030'),'status must report the current grammar registry');
assert(node('#status').innerHTML.includes('SP000001–SP000022'),'status must report the current sentence registry');
assert(node('#status').innerHTML.includes('EP000001–EP000009'),'status must report the current expression registry');
assert(node('#status').innerHTML.includes('HT000001–HT000032'),'status must report the current Help registry');
assert(node('#status').innerHTML.includes('N4 expansion V000601–V001170'),'status must report the integrated N4 expansion');
assert(
  node('#status').innerHTML.includes('Phase 20 · Learning Expansion') &&
  node('#status').innerHTML.includes('Released · v0.40.0 learning-system integration and stabilization'),
  'status must preserve the released v0.40 Learning Expansion phase'
);
assert(
  node('#status').innerHTML.includes('Phase 21 · Learning Feedback & Progress Insight') &&
  node('#status').innerHTML.includes('Released · v0.45.0 · cross-session learning feedback and progress insight'),
  'status must identify the released v0.45 Learning Feedback & Progress Insight phase'
);

assert(
  node('#status').innerHTML.includes('Phase 22 · Guided Learning Path') &&
  node('#status').innerHTML.includes('Released · v0.50.0 · guided learning path and learner-facing objectives'),
  'status must preserve the released v0.50 Guided Learning Path phase'
);

assert(
  node('#status').innerHTML.includes('Phase 23 · Learning Path Execution') &&
  node('#status').innerHTML.includes('Released · v0.55.0 · objective continuity and learning-path transitions'),
  'status must identify the released v0.55 Learning Path Execution phase'
);
assert.strictEqual(context.JapaneseHelpEngine.getTopic('HT000030').key,'destinationMotion','new Help must load on the same page');
assert.strictEqual(context.JapaneseHelpEngine.getTopic('HT000031').key,'niTargetVsStay','current に-target Help must load on the same page');
node('#search').value='V001000';node('#search').handlers.input();
assert.strictEqual(node('#count').textContent,'1 個單字','stable ID search must locate the latest record');
assert(node('#list').innerHTML.includes('V001000'));
const card=document.querySelectorAll('.card')[0];card.onclick();
assert(node('#detail').innerHTML.includes('S001000'),'latest vocabulary detail must display its linked Core Example');
assert(node('#detail').innerHTML.includes('S001000'));assert(node('#detail').innerHTML.includes(vocabulary[999].japanese));
node('#search').value='V000549';node('#search').handlers.input();
const requestCard=document.querySelectorAll('.card')[0];requestCard.onclick();
assert(node('#detail').innerHTML.includes('GP000012'),'Core Example must expose detected grammar analysis');
assert(node('#detail').innerHTML.includes('Nをください'),'analysis must show the controlled grammar surface');
assert(!node('#detail').innerHTML.includes('data-help-id="undefined"'),'analysis without a mapped Help topic must not create a broken Help link');
node('#search').value='V000593';node('#search').handlers.input();
const abilityCard=document.querySelectorAll('.card')[0];abilityCard.onclick();
assert(node('#detail').innerHTML.includes('SP000010'),'Core Example must expose detected sentence structure');
assert(!node('#detail').innerHTML.includes('data-help-id="undefined"'),'sentence analysis without mapped Help must remain valid');
node('#search').value='V000498';node('#search').handlers.input();
const multiCard=document.querySelectorAll('.card')[0];multiCard.onclick();
assert(node('#detail').innerHTML.includes('SP000004'),'multi-layer example must expose destination structure');
assert(node('#detail').innerHTML.includes('SP000012'),'multi-layer example must expose means/instrument structure');
assert(node('#detail').innerHTML.includes('HT000030'),'destination structure must retain Help traceability');
assert(!node('#detail').innerHTML.includes('data-help-id="undefined"'),'compositional analysis must not invent Help references');
node('#search').value='V000055';node('#search').handlers.input();
const iAdjCard=document.querySelectorAll('.card')[0];iAdjCard.onclick();
assert(node('#detail').innerHTML.includes('data-adjective-form="plainPresentNegative"'),'A-i detail must expose controlled adjective transformations');
assert(node('#detail').innerHTML.includes('高くない'),'A-i detail must generate the negative form');
assert(node('#detail').innerHTML.includes('普通形・現在否定'),'A-i detail must show a learner-facing localized form label');
assert(node('#detail').innerHTML.includes('高かった'),'A-i detail must generate the past form');
node('#search').value='V000066';node('#search').handlers.input();
const naAdjCard=document.querySelectorAll('.card')[0];naAdjCard.onclick();
assert(node('#detail').innerHTML.includes('静かな'),'A-na detail must generate the attributive form');
assert(node('#detail').innerHTML.includes('静かに'),'A-na detail must generate the adverbial form');
node('#search').value='V000030';node('#search').handlers.input();
const nounCard=document.querySelectorAll('.card')[0];nounCard.onclick();
assert(node('#detail').innerHTML.includes('data-noun-form="plainPresentAffirmative"'),'noun detail must expose controlled copula transformations');
assert(node('#detail').innerHTML.includes('学生だ'),'noun detail must generate plain present affirmative');
assert(node('#detail').innerHTML.includes('学生ではありませんでした'),'noun detail must generate polite past negative');
assert(node('#detail').innerHTML.includes('普通形・現在肯定'),'noun detail must reuse learner-facing localized form labels');
assert.strictEqual(context.JapaneseMorphologyEngine.generate(vocabulary.find(v=>v.id==='V000030')).type,'noun-copula','browser must load unified morphology routing');
const appSource=fs.readFileSync(path.join(web,'app.js'),'utf8');
assert.ok(
  appSource.includes('momentum=JapaneseSessionHistory.momentum(sessionHistory)'),
  'progress dashboard must derive Session History momentum'
);
assert.ok(
  appSource.includes('target:20,newLimit:5,momentum,scheduleResolver,observedReview:observed}'),
  'progress planner must consume the derived Session History momentum'
);
assert.ok(
  appSource.includes('target:10,newLimit:5,momentum:JapaneseSessionHistory.momentum(sessionHistory),scheduleResolver,observedReview:JapaneseLearningWeaknessAnalytics.summarize(progressState)}'),
  'planned-session creation must consume Session History momentum'
);
console.log('PASS: v0.45 browser wires Session History momentum into both adaptive planning paths');
console.log('PASS: v0.45 browser integrates Session History, Learning Continuity, Session Outcomes and Planned Learning Sessions with Adaptive Study Plan and Adaptive Guidance with Learning Goals and Readiness with expanded Learning Analytics and Study Plan Dashboard with Review Scheduling, Mastery and adaptive Learning Sessions with persistent Progress and Practice UI while preserving immutable 600-record N5 prefix within 1500 vocabulary and current reviewed core examples and reports the v0.14 immutable N5 baseline');

assert.ok(
  appSource.includes("item.reason==='coverage'"),
  'session UI must recognize coverage rationale'
);

assert.ok(
  appSource.includes("item.reason==='weakness'"),
  'session UI must recognize weakness rationale'
);

assert.ok(
  appSource.includes("sessionReason(item)"),
  'session UI must render the Planned Session rationale'
);

console.log(
  'PASS: v0.45 browser exposes Planned Session adaptive rationale'
);

assert.ok(
  appSource.includes('JapaneseSessionHistory.feedback(sessionHistory)'),
  'completed-session UI must consume Session History feedback'
);

assert.ok(
  appSource.includes("feedback.direction==='first'"),
  'completed-session UI must distinguish the first completed session'
);

assert.ok(
  appSource.includes('Compared with previous session: '),
  'completed-session UI must expose cross-session accuracy movement'
);

assert.ok(
  appSource.includes('feedback.delta*100'),
  'completed-session UI must render accuracy movement in percentage points'
);

console.log(
  'PASS: v0.45 browser exposes completed-session feedback and cross-session accuracy movement'
);

assert.ok(
  appSource.includes(
    'learningSession.baselineProgress?JapaneseMasteryEngine.movement(vocab,learningSession.baselineProgress,progressState,sum.completedIds,Date.now()):null'
  ),
  'completed session must derive mastery movement only when a persisted baseline is available'
);

assert.ok(
  appSource.includes(
    "masteryMovement?masteryMovement.changed+' changed · '+masteryMovement.unchanged+' unchanged':'comparison unavailable'"
  ),
  'completed-session UI must expose mastery movement without inventing a legacy baseline'
);

console.log(
  'PASS: v0.45 browser exposes mastery movement from persisted session baseline'
);

assert.ok(
  appSource.includes(
    "!JapanesePlannedSession.summary(learningSession).complete||learningSession.historyRecorded!==true"
  ),
  'completed session must remain persisted until its history outcome is recorded'
);

assert.ok(
  appSource.includes(
    "learningSession=Object.freeze({...learningSession,historyRecorded:true});saveSession();renderProgress()"
  ),
  'completed session must be cleared only after historyRecorded becomes true'
);

console.log(
  'PASS: v0.45 browser preserves completed session until durable history recording'
);

assert(
  node('#progress').innerHTML.includes('Guided Learning Path'),
  'Progress must expose the Guided Learning Path'
);

assert(
  node('#progress').innerHTML.includes('Stage: starting · Improve answer accuracy'),
  'Progress Guided Learning Path must identify the active accuracy objective'
);

assert(
  node('#progress').innerHTML.includes("Today's path: 0 review · 5 new · 5 planned"),
  'Progress Guided Learning Path must expose the adaptive session composition'
);

assert(
  node('#progress').innerHTML.includes('Objective progress: 0%'),
  'Progress Guided Learning Path must expose progress toward the active accuracy objective'
);

assert(
  node('#progress').innerHTML.includes('Path transition: continue'),
  'Progress Guided Learning Path must preserve the active session objective continuity'
);

console.log(
  'PASS: browser exposes Guided Learning Path from existing goal, recommendation and adaptive-plan signals'
);
