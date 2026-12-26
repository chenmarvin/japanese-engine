'use strict';
// v3.50 AC-F35-002-02: for the patterns without context items, a full pass is byte-identical to v3.40.0. Three registered tests
// share the patterns, so the parallel runner can run them side by side.
const assert=require('assert'),h=require('./pattern-practice-pass.js'),pins=require('../fixtures/v350-ordinary-practice-pass.json').hashes;
module.exports=(part,parts)=>{
 assert.deepStrictEqual(Object.keys(pins).sort(),h.PATTERNS,'every pattern is pinned');
 const ids=h.PATTERNS.filter(id=>!h.itemsOf(id).length).filter((_,i)=>i%parts===part);assert(ids.length>0);
 for(const id of ids){const r=h.fullPass(id);assert.strictEqual(r.hash,pins[id],id+': ordinary drills changed');assert.strictEqual(r.extra.length,0,id);}
 console.log('PASS: v3.50 ordinary pattern practice, part '+(part+1)+' of '+parts+': '+ids.length+' patterns unchanged over a full pass');
};
