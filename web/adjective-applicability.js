(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.JapaneseAdjectiveApplicability=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  // Teaching applicability of adjective forms (v1.80 F8-001). Notes are aligned ja / zh-TW / en.
  const STATES=Object.freeze({APPLICABLE:'applicable',RESTRICTED:'restricted',NOT_APPLICABLE:'not-applicable'});
  // な-adjectives that normally take の before a noun. v3.00 (owner note, V300-REVIEW-SHEET 2026-12-18): 色とりどり
  // (色とりどりの花); drills must not force 色とりどりな.
  const NO_ATTRIBUTIVE=Object.freeze(['最高','最低','当然','本気','夢中','過多','不足','寝不足','機嫌','色とりどり']);
  const OVERRIDES=Object.freeze({
    '同じ':Object.freeze({
      AF009:['applicable','「同じ」は名詞の前で「な」をつけません（同じ本）。','「同じ」修飾名詞時不加「な」（同じ本）。','同じ modifies a noun directly, without な (同じ本).'],
      AF010:['restricted','副詞的には「同じように」が一般的です。','作副詞用時一般說「同じように」。','As an adverb, 同じように is the usual form.']
    })
  });
  function noAttributive(w){return [NO_ATTRIBUTIVE.includes(w)?'restricted':'applicable',
    '名詞の前では「'+w+'の」が一般的です。','修飾名詞時一般用「'+w+'の」。','Before a noun, '+w+'の is the usual form.'];}
  function evaluate(entry,formId){
    if(!entry||!entry.baseForm||!formId)throw new Error('Unsupported applicability input');
    const w=entry.japanese||entry.baseForm;
    const o=OVERRIDES[w]&&OVERRIDES[w][formId];
    let r=o||null,source='lexical-override';
    if(!r&&formId==='AF009'&&entry.pos==='A-na'&&NO_ATTRIBUTIVE.includes(w))r=noAttributive(w);
    // Owner decision OD-5: conditional forms are taught at N4; restricted for N5 words.
    if(!r&&formId==='AF012'&&entry.jlpt==='N5'){r=['restricted','条件形はN4の学習内容です。','條件形屬於N4學習內容。','Conditional forms are taught at N4.'];source='level-n5';}
    if(!r)return Object.freeze({state:STATES.APPLICABLE,noteJa:'',noteZhTW:'',noteEn:'',source:'class-default'});
    return Object.freeze({state:r[0],noteJa:r[1],noteZhTW:r[2],noteEn:r[3],source});
  }
  return Object.freeze({STATES,NO_ATTRIBUTIVE,evaluate});
});
