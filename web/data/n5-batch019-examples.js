(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseExampleBatch019=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){const source='Japanese Engine controlled N5 Batch 019 core examples; authored for the Engine and subject to content review.';const raw=[
["お酒","父はお酒を飲みます。","ちちは おさけを のみます。","父親喝酒。","My father drinks alcohol."],
["おじいさん","おじいさんは元気です。","おじいさんは げんきです。","爺爺很有精神。","Grandfather is well."],
["おじさん","あの人は私のおじさんです。","あの ひとは わたしの おじさんです。","那個人是我的叔叔。","That man is my uncle."],
["おばあさん","おばあさんは家にいます。","おばあさんは いえに います。","奶奶在家。","Grandmother is at home."],
["おばさん","あの人は私のおばさんです。","あの ひとは わたしの おばさんです。","那個人是我的阿姨。","That woman is my aunt."],
["お風呂","毎晩お風呂に入ります。","まいばん おふろに はいります。","每天晚上洗澡。","I take a bath every evening."],
["お弁当","お弁当を食べます。","おべんとうを たべます。","吃便當。","I eat a boxed lunch."],
["覚え","漢字を覚えます。","かんじを おぼえます。","記住漢字。","I memorize kanji."],
["かかり","駅まで十分かかります。","えきまで じゅっぷん かかります。","到車站要花十分鐘。","It takes ten minutes to the station."],
["かぎ","かぎは机の上にあります。","かぎは つくえの うえに あります。","鑰匙在桌上。","The key is on the desk."],
["かけ","電話をかけます。","でんわを かけます。","打電話。","I make a phone call."]
];return{schemaVersion:'0.1',batchId:'N5-B019',sentences:raw.map((x,i)=>({id:`S${String(i+528).padStart(6,'0')}`,jlpt:'N5',japanese:x[1],kana:x[2],translations:{'zh-TW':x[3],en:x[4]},tags:['n5','batch019'],status:'New',source,confidence:'High',grammarLinks:[]})),links:raw.map((x,i)=>({sentenceId:`S${String(i+528).padStart(6,'0')}`,vocabularyId:`V${String(i+528).padStart(6,'0')}`,role:'primary',surfaceForm:x[0]}))};});
