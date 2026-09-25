const assert=require('assert'),m=require('../web/mastery-engine.js');const vocab=['V000001','V000002','V000003'].map(id=>({id})),D=86400000;
let p={attempts:[]};assert.deepStrictEqual(m.summary(vocab,p,0),{new:3,learning:0,review:0,mastered:0,due:3,total:3});
p={attempts:[{vocabularyId:'V000001',correct:true,day:0},{vocabularyId:'V000001',correct:true,day:1},{vocabularyId:'V000002',correct:false,day:2}]};let x=m.item(p,'V000001',2*D);assert.strictEqual(x.state,'review');assert.strictEqual(x.level,2);assert.strictEqual(x.dueDay,4);assert.strictEqual(m.item(p,'V000002',2*D).state,'learning');assert.deepStrictEqual(m.due(vocab,p,2*D).map(x=>x.vocabularyId),['V000002','V000003']);assert.strictEqual(m.due(vocab,p,4*D)[0].vocabularyId,'V000002');
p={attempts:Array.from({length:5},(_,i)=>({vocabularyId:'V000001',correct:true,day:i}))};assert.strictEqual(m.item(p,'V000001',5*D).state,'mastered');p.attempts.push({vocabularyId:'V000001',correct:false,day:5});x=m.item(p,'V000001',5*D);assert.strictEqual(x.level,3);assert.strictEqual(x.state,'review');assert.strictEqual(x.dueDay,12);
console.log('PASS: Mastery Engine derives new/learning/review/mastered states, due reviews and error-sensitive intervals without corpus mutation');

const movementVocab=[
  {id:'VN'},
  {id:'VL'},
  {id:'VR'},
  {id:'VM'},
  {id:'VU'}
];

const beforeMovement={
  attempts:[
    {vocabularyId:'VL',correct:true,day:0},
    {vocabularyId:'VR',correct:true,day:0},
    {vocabularyId:'VR',correct:true,day:1},
    ...Array.from(
      {length:5},
      (_,i)=>({vocabularyId:'VM',correct:true,day:i})
    ),
    {vocabularyId:'VU',correct:true,day:0}
  ]
};

const afterMovement={
  attempts:[
    ...beforeMovement.attempts,
    {vocabularyId:'VN',correct:true,day:5},
    {vocabularyId:'VL',correct:true,day:5},
    {vocabularyId:'VR',correct:true,day:5},
    {vocabularyId:'VR',correct:true,day:5},
    {vocabularyId:'VR',correct:true,day:5},
    {vocabularyId:'VM',correct:false,day:5},
    {vocabularyId:'VU',correct:false,day:5}
  ]
};

const beforeSnapshot=JSON.stringify(beforeMovement);
const afterSnapshot=JSON.stringify(afterMovement);

const movement=m.movement(
  movementVocab,
  beforeMovement,
  afterMovement,
  ['VN','VL','VR','VM','VU','VN'],
  5*D
);

assert.strictEqual(JSON.stringify(beforeMovement),beforeSnapshot);
assert.strictEqual(JSON.stringify(afterMovement),afterSnapshot);

assert.deepStrictEqual(
  movement,
  {
    changed:4,
    unchanged:1,
    total:5,
    transitions:{
      'new>learning':1,
      'learning>review':1,
      'review>mastered':1,
      'mastered>review':1
    }
  }
);

assert(Object.isFrozen(movement));
assert(Object.isFrozen(movement.transitions));

assert.throws(
  ()=>m.movement(movementVocab,beforeMovement,afterMovement,['VX'],5*D),
  /unknown vocabulary VX/
);

assert.throws(
  ()=>m.movement(movementVocab,beforeMovement,afterMovement,null,5*D),
  /vocabulary ids required/
);

console.log(
  'PASS: Mastery Engine derives immutable forward, backward and unchanged mastery movement from explicit progress states'
);
