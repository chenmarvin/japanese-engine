'use strict';

const assert=require('assert');
const pagination=require('../web/vocabulary-pagination.js');

const rows=Array.from(
  {length:1500},
  (_,i)=>`V${String(i+1).padStart(6,'0')}`
);

function verify(page,size,expectedStart,expectedEnd){
  const result=pagination.paginate(rows,page,size);

  assert.strictEqual(result.page,page);
  assert.strictEqual(result.pageSize,size);
  assert.strictEqual(result.start,expectedStart);
  assert.strictEqual(result.end,expectedEnd);
  assert.strictEqual(
    result.rows.length,
    expectedEnd-expectedStart+1
  );

  assert.strictEqual(
    result.rows[0],
    rows[expectedStart-1]
  );

  assert.strictEqual(
    result.rows.at(-1),
    rows[expectedEnd-1]
  );
}

verify(1,50,1,50);
verify(15,50,701,750);
verify(30,50,1451,1500);

verify(1,25,1,25);
verify(60,25,1476,1500);

verify(1,100,1,100);
verify(15,100,1401,1500);

const first=pagination.paginate(rows,1,50);
assert.strictEqual(first.pageCount,30);
assert.strictEqual(first.hasPrevious,false);
assert.strictEqual(first.hasNext,true);

const last=pagination.paginate(rows,30,50);
assert.strictEqual(last.hasPrevious,true);
assert.strictEqual(last.hasNext,false);

const low=pagination.paginate(rows,-10,50);
assert.strictEqual(low.page,1);

const high=pagination.paginate(rows,999,50);
assert.strictEqual(high.page,30);

const invalid=pagination.paginate(rows,1,75);
assert.strictEqual(invalid.pageSize,50);

const empty=pagination.paginate([],10,50);
assert.strictEqual(empty.total,0);
assert.strictEqual(empty.pageCount,1);
assert.strictEqual(empty.page,1);
assert.strictEqual(empty.start,0);
assert.strictEqual(empty.end,0);
assert.deepStrictEqual(empty.rows,[]);

const partial=pagination.paginate(
  rows.slice(0,73),2,50
);

assert.strictEqual(partial.start,51);
assert.strictEqual(partial.end,73);
assert.strictEqual(partial.rows.length,23);

assert.throws(
  ()=>pagination.paginate(null,1,50),
  TypeError
);

console.log(
  'PASS: Vocabulary pagination 25/50/100, '+
  'middle/last pages, boundaries and empty results'
);
