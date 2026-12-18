// v2.60: owner-ratified meaning corrections to released Master records (RG-02). Each correction gives the
// owner's replacement text from an explicit note on a v2.60 sheet (precedent: v1.80 交代, an explicit owner note on
// another sheet authorizes a correction). Like the headword display (OD-4 a), they are a ratified overlay: web/app.js
// applies them to the records learners see, and the canonical batch records stay as released, so the immutable
// baselines and earlier review snapshots do not move. A correction applies only when the record still has the
// recorded from-value, so a stale one fails loudly. Hand-maintained data; every row cites its sheet row.
(function(root,data){if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseV260MasterCorrections=data;})(typeof globalThis!=='undefined'?globalThis:this,(function(){
 // [masterId, meaning language, from, to, ref]
 const ROWS=[
  ['V000135','zh-TW','放置','放；放置；擺放','V260-HEADWORD-SHEET-001#10'],
  ['V000181','zh-TW','打開（電器）；附上','附上；裝上；打開（電器或燈等，常寫作つける）','V260-HEADWORD-SHEET-001#12'],
  ['V000362','zh-TW','警察先生；警察','警察叔叔／警察先生（親切、口語稱呼）','V260-HEADWORD-SHEET-001#22'],
  ['V000457','zh-TW','渡過；穿過','渡過；穿越；過（馬路、橋等）','V260-HEADWORD-SHEET-001#28'],
  ['V000648','zh-TW','接受；參加（考試等）','接受；上（課）；參加（考試）','V260-HEADWORD-SHEET-001#31'],
  // Owner note without wording ("not exclusively a restaurant item"); Claude's wording to the note.
  ['V001534','en','moistened hand towel served at a restaurant','moistened hand towel (often provided at restaurants)','V260-HEADWORD-SHEET-002#20'],
  ['V001534','zh-TW','濕毛巾；餐前擦手巾','濕毛巾；擦手巾（餐廳常提供）','V260-HEADWORD-SHEET-002#20'],
  ['V001576','en','sluggish; weary','feel sluggish; physically weary; feel lethargic','V260-HEADWORD-SHEET-002#26'],
  ['V001576','zh-TW','倦怠的；無精打采的','身體倦怠；感到疲倦無力','V260-HEADWORD-SHEET-002#26'],
  ['V001607','en','easy; simple (variant spelling)','easy; simple','V260-HEADWORD-SHEET-002#31'],
  ['V001607','zh-TW','簡單；容易（異體寫法）','簡單的；容易的','V260-HEADWORD-SHEET-002#31'],
  ['V001772','zh-TW','參拜；拜訪（神社、寺廟、墳墓）','參拜（神社、寺廟）；掃墓／祭拜祖先（依語境）','V260-HEADWORD-SHEET-003#4'],
  ['V002844','zh-TW','設法；總算；好不容易','設法；想辦法；好不容易（依語境）','V260-HEADWORD-SHEET-003#15'],
  ['V003164','zh-TW','一起；共同','一起；共同；兩者都（依語境）','V260-HEADWORD-SHEET-003#20'],
  ['V003631','en','bean; pea; soybean','bean; legume (including peas and soybeans)','V260-HEADWORD-SHEET-003#27'],
  ['V003631','zh-TW','豆子','豆子；豆類','V260-HEADWORD-SHEET-003#27'],
  // F26-005 (AC-F26-005-01): accepted on the correction sheet.
  ['V005017','zh-TW','麻煩；費事','麻煩；費事；（將棋、圍棋等的）步數','V260-CORRECTION-SHEET-001#1']
 ];
 const rows=Object.freeze(ROWS.map(([masterId,lang,from,to,ref])=>Object.freeze({masterId,lang,from,to,ref})));
 const byId={};for(const r of rows)(byId[r.masterId]=byId[r.masterId]||[]).push(r);
 // The corrected record, or the record itself when no correction applies.
 function apply(e){const cs=byId[e.id];if(!cs)return e;const meanings={...e.meanings};
  for(const c of cs){if(meanings[c.lang]!==c.from)throw new Error('Correction '+c.ref+' expects '+c.lang+' '+c.from+' for '+e.id);meanings[c.lang]=c.to;}
  return Object.freeze({...e,meanings:Object.freeze(meanings)});}
 // The record as it was before these corrections (review sheets snapshot the reviewed text).
 function original(e){const cs=byId[e.id];if(!cs)return e;const meanings={...e.meanings};for(const c of cs)if(meanings[c.lang]===c.to)meanings[c.lang]=c.from;
  return Object.freeze({...e,meanings:Object.freeze(meanings)});}
 return Object.freeze({schema:'V260-MASTER-CORRECTIONS-1',rows,apply,original});
})());
