(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseExampleBatch020=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){const source='Japanese Engine controlled N5 Batch 020 core examples; authored for the Engine and subject to content review.';const raw=[
["カップ","カップで水を飲みます。","カップで みずを のみます。","用杯子喝水。","I drink water from a cup."],
["角","角を右に曲がります。","かどを みぎに まがります。","在轉角向右轉。","Turn right at the corner."],
["かばん","かばんは机の下にあります。","かばんは つくえの したに あります。","包包在桌子下面。","The bag is under the desk."],
["かぶり","帽子をかぶります。","ぼうしを かぶります。","戴帽子。","I wear a hat."],
["カレー","カレーを食べます。","カレーを たべます。","吃咖哩。","I eat curry."],
["カレンダー","カレンダーを見ます。","カレンダーを みます。","看日曆。","I look at the calendar."],
["黄色","これは黄色です。","これは きいろです。","這是黃色。","This is yellow."]
];return{schemaVersion:'0.1',batchId:'N5-B020',sentences:raw.map((x,i)=>({id:`S${String(i+539).padStart(6,'0')}`,jlpt:'N5',japanese:x[1],kana:x[2],translations:{'zh-TW':x[3],en:x[4]},tags:['n5','batch020'],status:'New',source,confidence:'High',grammarLinks:[]})),links:raw.map((x,i)=>({sentenceId:`S${String(i+539).padStart(6,'0')}`,vocabularyId:`V${String(i+539).padStart(6,'0')}`,role:'primary',surfaceForm:x[0]}))};});
