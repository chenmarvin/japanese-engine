'use strict';

const assert=require('assert');

const State=require(
  '../web/vocabulary-browsing-state.js'
);

const defaults=State.DEFAULT_STATE;

assert.deepStrictEqual(
  State.normalize(null),
  defaults
);

assert.deepStrictEqual(
  State.normalize([]),
  defaults
);

assert.deepStrictEqual(
  State.normalize({version:2,page:9}),
  defaults
);

const valid={
  version:1,
  page:15,
  pageSize:100,
  search:'日本語',
  pos:'N',
  jlpt:'N4'
};

assert.deepStrictEqual(
  State.normalize(valid),
  valid
);

assert.strictEqual(
  State.normalize({...valid,page:0}).page,
  1
);

assert.strictEqual(
  State.normalize({...valid,page:-5}).page,
  1
);

assert.strictEqual(
  State.normalize({...valid,page:1.5}).page,
  1
);

assert.strictEqual(
  State.normalize({...valid,page:Infinity}).page,
  1
);

assert.strictEqual(
  State.normalize({...valid,page:'15'}).page,
  1
);

assert.strictEqual(
  State.normalize({...valid,pageSize:75}).pageSize,
  50
);

for(const size of [25,50,100]){
  assert.strictEqual(
    State.normalize({...valid,pageSize:size}).pageSize,
    size
  );
}

assert.strictEqual(
  State.normalize({...valid,search:'a'.repeat(300)})
    .search.length,
  200
);

assert.strictEqual(
  State.normalize({...valid,search:null}).search,
  ''
);

assert.strictEqual(
  State.normalize({...valid,pos:null}).pos,
  'all'
);

assert.strictEqual(
  State.normalize({...valid,jlpt:null}).jlpt,
  'all'
);

const memory=new Map();

const storage={
  getItem:key=>memory.has(key)?memory.get(key):null,
  setItem:(key,value)=>memory.set(key,value)
};

assert.deepStrictEqual(
  State.load(storage),
  defaults
);

assert.strictEqual(
  State.save(storage,valid),
  true
);

assert.deepStrictEqual(
  State.load(storage),
  valid
);

assert.strictEqual(
  memory.has(State.STORAGE_KEY),
  true
);

memory.set(State.STORAGE_KEY,'{broken-json');

assert.deepStrictEqual(
  State.load(storage),
  defaults
);

memory.set(
  State.STORAGE_KEY,
  JSON.stringify({version:999,page:20})
);

assert.deepStrictEqual(
  State.load(storage),
  defaults
);

const blocked={
  getItem(){throw new Error('storage blocked')},
  setItem(){throw new Error('storage blocked')}
};

assert.deepStrictEqual(
  State.load(blocked),
  defaults
);

assert.strictEqual(
  State.save(blocked,valid),
  false
);

assert.deepStrictEqual(
  State.load(null),
  defaults
);

assert.strictEqual(
  State.save(null,valid),
  false
);

console.log(
  'PASS: vocabulary browsing state normalization, '+
  'versioning, persistence, and storage failure guards'
);
