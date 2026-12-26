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
  ['V005017','zh-TW','麻煩；費事','麻煩；費事；（將棋、圍棋等的）步數','V260-CORRECTION-SHEET-001#1'],
  // Owner notes on the Units kanji review (2026-12-26), verbatim.
  ['V000530','zh-TW','叔叔；伯伯；中年男性','伯父；叔叔；舅舅；姑丈；姨丈（依親屬關係而異）；中年男性','UNIT-KANJI-SHEET-001#2'],
  ['V000532','zh-TW','阿姨；伯母；中年女性','姑姑；阿姨；伯母；嬸嬸；舅媽（依親屬關係而異）；中年女性','UNIT-KANJI-SHEET-001#1'],
  ['V000636','en','receive (humble)','to receive; to eat or drink (humble)','UNIT-KANJI-SHEET-002#34'],
  ['V001048','en','awful','awful; terrible; severe; cruel; excessive','UNIT-KANJI-SHEET-002#60'],
  ['V001080','en','extent','extent; degree; approximately; about','UNIT-KANJI-SHEET-002#62'],
  ['V001081','en','mostly','almost; nearly; mostly; for the most part','UNIT-KANJI-SHEET-002#63'],
  ['V004932','en','as expected; after all; also','as expected; after all; still; all the same','UNIT-KANJI-SHEET-002#87'],
  ['V005069','en','forever; for as long as one likes','forever; indefinitely; for as long as something continues','UNIT-KANJI-SHEET-002#89'],
  ['V005482','en','as it is; unchanged; right away','as it is; unchanged; without alteration; directly (without an intervening step)','UNIT-KANJI-SHEET-001#53'],
  ['V005589','en','moreover; furthermore; and yet','moreover; furthermore; what\'s more; on top of that','UNIT-KANJI-SHEET-001#57'],
  ['V005648','en','to trip; to stumble; to fail','to trip; to stumble; to run into difficulty; to suffer a setback','UNIT-KANJI-SHEET-002#132'],
  ['V005707','en','going to the trouble of; expressly; on purpose','specially; expressly; to go to the trouble of doing something','UNIT-KANJI-SHEET-002#149'],
  ['V005735','zh-TW','撞上；碰撞；朝……投擲（使其撞上）','使……撞上；把……撞向；朝……投擲（使其碰撞）','UNIT-KANJI-SHEET-001#88'],
  ['V006205','en','dolphin (written 海豚)','dolphin','UNIT-KANJI-SHEET-002#159'],
  ['V006284','en','owl (written 梟)','owl','UNIT-KANJI-SHEET-002#168'],
  ['V006292','en','garlic (written 大蒜)','garlic','UNIT-KANJI-SHEET-002#169']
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
