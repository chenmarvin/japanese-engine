const assert=require('assert');
const engine=require('../web/conjugation-engine.js');

const cases=[
  ['VTEST001','買う','V1',['買う','買います','買わない','買いません','買った','買いました','買わなかった','買いませんでした','買って']],
  ['VTEST002','書く','V1',['書く','書きます','書かない','書きません','書いた','書きました','書かなかった','書きませんでした','書いて']],
  ['VTEST003','泳ぐ','V1',['泳ぐ','泳ぎます','泳がない','泳ぎません','泳いだ','泳ぎました','泳がなかった','泳ぎませんでした','泳いで']],
  ['VTEST004','話す','V1',['話す','話します','話さない','話しません','話した','話しました','話さなかった','話しませんでした','話して']],
  ['VTEST005','待つ','V1',['待つ','待ちます','待たない','待ちません','待った','待ちました','待たなかった','待ちませんでした','待って']],
  ['VTEST006','死ぬ','V1',['死ぬ','死にます','死なない','死にません','死んだ','死にました','死ななかった','死にませんでした','死んで']],
  ['VTEST007','遊ぶ','V1',['遊ぶ','遊びます','遊ばない','遊びません','遊んだ','遊びました','遊ばなかった','遊びませんでした','遊んで']],
  ['VTEST008','飲む','V1',['飲む','飲みます','飲まない','飲みません','飲んだ','飲みました','飲まなかった','飲みませんでした','飲んで']],
  ['VTEST009','取る','V1',['取る','取ります','取らない','取りません','取った','取りました','取らなかった','取りませんでした','取って']],
  ['VTEST010','食べる','V2',['食べる','食べます','食べない','食べません','食べた','食べました','食べなかった','食べませんでした','食べて']],
  ['VTEST011','する','V3',['する','します','しない','しません','した','しました','しなかった','しませんでした','して']],
  ['VTEST012','勉強する','V3',['勉強する','勉強します','勉強しない','勉強しません','勉強した','勉強しました','勉強しなかった','勉強しませんでした','勉強して']],
  ['VTEST013','来る','V3',['来る','来ます','来ない','来ません','来た','来ました','来なかった','来ませんでした','来て']],
  ['VTEST014','行く','V1',['行く','行きます','行かない','行きません','行った','行きました','行かなかった','行きませんでした','行って']],
  ['VTEST015','ある','V1',['ある','あります','ない','ありません','あった','ありました','なかった','ありませんでした','あって']]
];

for(const [id,japanese,pos,expected] of cases){
  const v={id,japanese,pos};
  const generated=engine.generate(v);
  assert.strictEqual(generated.length,9,`${japanese}: expected 9 forms`);
  assert.deepStrictEqual(generated.map(x=>x.surface),expected,`${japanese}: surface matrix mismatch`);
  assert.deepStrictEqual(generated.map(x=>x.id),['CF001','CF002','CF003','CF004','CF005','CF006','CF007','CF008','CF009']);
  for(const form of generated){
    assert.strictEqual(form.sourceVocabularyId,id,`${japanese}/${form.id}: source ID mismatch`);
    assert.strictEqual(form.baseForm,japanese,`${japanese}/${form.id}: base form mismatch`);
    assert.strictEqual(form.pos,pos,`${japanese}/${form.id}: POS mismatch`);
  }
}

assert.throws(()=>engine.generate({id:'BAD001',japanese:'学生',pos:'N'}),/Unsupported verb input/);
assert.throws(()=>engine.generate({id:'BAD002',japanese:'見る'}),/Unsupported verb input/);
assert.throws(()=>engine.generate({japanese:'見る',pos:'V2'}),/Unsupported verb input/);

console.log(`PASS: ${cases.length} verb paradigms × 9 controlled forms = ${cases.length*9} verified surfaces; V1 endings, V2, V3, 行く, ある, traceability and invalid-input guards verified`);
