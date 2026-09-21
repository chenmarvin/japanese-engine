(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseExampleBatch022=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){const source='Japanese Engine controlled N5 Batch 022 core examples.';const raw=[
['コピーする','この紙をコピーする。','この かみを コピーする。','影印這張紙。','I copy this paper.'],
['これ','これは私の辞書です。','これは わたしの じしょです。','這是我的字典。','This is my dictionary.'],
['こんな','こんな本が好きです。','こんな ほんが すきです。','我喜歡這樣的書。','I like this kind of book.'],
['さあ','さあ、行きましょう。','さあ、いきましょう。','那麼，走吧。','Well, let us go.'],
['四','答えは四です。','こたえは しです。','答案是四。','The answer is four.'],
['しかし','しかし、今日は忙しいです。','しかし、きょうは いそがしいです。','但是，今天很忙。','However, I am busy today.'],
['辞書','辞書を使います。','じしょを つかいます。','使用字典。','I use a dictionary.'],
['七','答えは七です。','こたえは しちです。','答案是七。','The answer is seven.'],
['自分','自分の名前を書きます。','じぶんの なまえを かきます。','寫自己的名字。','I write my own name.'],
['じゃ','じゃ、また明日。','じゃ、また あした。','那麼，明天見。','Well then, see you tomorrow.'],
['十','答えは十です。','こたえは じゅうです。','答案是十。','The answer is ten.'],
['授業','授業は九時に始まります。','じゅぎょうは くじに はじまります。','課程九點開始。','Class starts at nine.']
];return{schemaVersion:'0.1',batchId:'N5-B022',sentences:raw.map((x,i)=>({id:'S'+String(561+i).padStart(6,'0'),jlpt:'N5',japanese:x[1],kana:x[2],translations:{'zh-TW':x[3],en:x[4]},tags:['n5','batch022'],status:'New',source,confidence:'High',grammarLinks:[]})),links:raw.map((x,i)=>({sentenceId:'S'+String(561+i).padStart(6,'0'),vocabularyId:'V'+String(561+i).padStart(6,'0'),role:'primary',surfaceForm:x[0]}))};});
