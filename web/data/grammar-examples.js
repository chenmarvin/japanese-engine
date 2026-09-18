(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports) module.exports=data;
  else root.JapaneseGrammarExamples=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source='Japanese Engine controlled v0.4 grammar examples; authored for the Engine and subject to content review.';
  const sentences=[
    {id:'S000201',japanese:'本を読んでください。',kana:'ほんを よんでください。',translations:{'zh-TW':'請讀這本書。',en:'Please read the book.'},grammarLinks:[{grammarPatternId:'GP000001',vocabularyId:'V000009',surfaceForm:'読んでください',variant:'default'}]},
    {id:'S000202',japanese:'今、水を飲んでいます。',kana:'いま、みずを のんでいます。',translations:{'zh-TW':'現在正在喝水。',en:'I am drinking water now.'},grammarLinks:[{grammarPatternId:'GP000002',vocabularyId:'V000005',surfaceForm:'飲んでいます',variant:'polite'}]},
    {id:'S000203',japanese:'日本へ行きたいです。',kana:'にほんへ いきたいです。',translations:{'zh-TW':'我想去日本。',en:'I want to go to Japan.'},grammarLinks:[{grammarPatternId:'GP000003',vocabularyId:'V000016',surfaceForm:'行きたいです',variant:'polite'}]},
    {id:'S000204',japanese:'水を飲んでもいいです。',kana:'みずを のんでもいいです。',translations:{'zh-TW':'可以喝水。',en:'It is okay to drink water.'},grammarLinks:[{grammarPatternId:'GP000004',vocabularyId:'V000005',surfaceForm:'飲んでもいいです',variant:'default'}]},
    {id:'S000205',japanese:'ここで泳いではいけません。',kana:'ここで およいではいけません。',translations:{'zh-TW':'這裡不可以游泳。',en:'You must not swim here.'},grammarLinks:[{grammarPatternId:'GP000005',vocabularyId:'V000015',surfaceForm:'泳いではいけません',variant:'default'}]},
    {id:'S000206',japanese:'明日早く起きなければなりません。',kana:'あした はやく おきなければなりません。',translations:{'zh-TW':'明天必須早起。',en:'I have to get up early tomorrow.'},grammarLinks:[{grammarPatternId:'GP000006',vocabularyId:'V000003',surfaceForm:'起きなければなりません',variant:'default'}]}
  ].map(s=>Object.freeze({...s,jlpt:'N5',status:'New',source,confidence:'High',grammarLinks:Object.freeze(s.grammarLinks.map(Object.freeze))}));
  return Object.freeze({schemaVersion:'0.4',sentences:Object.freeze(sentences)});
});
