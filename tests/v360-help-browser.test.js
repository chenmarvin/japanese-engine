'use strict';
// v3.60 AC-F36-001: every Help topic shows at least one example; linked sentences and corpus examples show reading and translation.
const assert=require('assert'),chrome=require('./helpers/chrome-page.js');
const visit=locale=>chrome(async({run})=>run(`(()=>{
 const s=document.querySelector('#locale');s.value='${locale}';s.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('.tabs button[data-view="help"]').click();
 const S=new Map(exampleData.sentences.map(x=>[x.id,x])),plain=x=>x.replace(/[\\s\\u3000。、]/g,''),out={topics:0,empty:[],repeated:[],missing:[],wide:[],translated:0,items:0,untranslated:0,text:{}};
 for(const t of JapaneseHelpTopics.topics){
  document.querySelector('[data-help-id="'+t.id+'"]').click();out.topics++;
  const li=[...document.querySelectorAll('#helpDetail .help-examples li')],text=li.map(x=>x.querySelector('span').textContent);
  if(!li.length)out.empty.push(t.id);if(new Set(text.map(plain)).size!==text.length)out.repeated.push(t.id);
  out.items+=li.length;for(const x of li){const q=[...x.querySelectorAll('small')].map(y=>y.textContent),n=q.length;out.text[x.querySelector('span').textContent]=q;if(n===2)out.translated++;else if(!n)out.untranslated++;}
  for(const id of t.sentenceRefs){const q=S.get(id),at=text.findIndex(x=>plain(x)===plain(q.japanese)),m=[...(li[at]?li[at].querySelectorAll('small'):[])].map(x=>x.textContent);
   const want={'zh-TW':q.translations['zh-TW'],en:q.translations.en,bi:q.translations['zh-TW']+' / '+q.translations.en}['${locale}'];
   if(at<0||m[0]!==q.kana||m[1]!==want)out.missing.push(t.id+' '+id);}
  if(document.documentElement.scrollWidth>innerWidth)out.wide.push(t.id);}
 return out;})()`),{width:390,height:844,mobile:true});
(async()=>{
 const results=await Promise.all(['zh-TW','en','bi'].map(visit));
 for(const r of results){assert.strictEqual(r.topics,127);assert.deepStrictEqual([r.empty,r.repeated,r.missing,r.wide],[[],[],[],[]]);assert.strictEqual(r.translated+r.untranslated,r.items);}
 assert.deepStrictEqual(results.map(r=>[r.items,r.translated]),results.map(()=>[results[0].items,results[0].translated]));
 // v3.70: of the 234 left in Japanese only by v3.60, 90 show their accepted grammar example (F37-001) and 25 are forms, not sentences
 // (OD-4 a); the other 119 (118 different) are shown as the owner accepts them on V370-EXAMPLE-SHEET.
 const E=require('../web/data/v370-help-examples.js'),done=E.accepted().reduce((n,x)=>n+E.topicsOf(x).length,0);
 assert.strictEqual(results[0].untranslated,144-done);
 // Each accepted grammar example and Help item is shown with exactly its accepted text, in every language view.
 const G=['v210','v220','v230'].flatMap(v=>require('../web/data/'+v+'-grammar-browser.js').examples);assert.strictEqual(G.length,91);
 // SG000003 is also corpus sentence S002240, whose record (same translations) is the one shown.
 const own=G.filter(x=>x.id!=='SG000003');
 results.forEach((r,i)=>{for(const x of [...own,...E.accepted()]){const want=[x.kana,[x.zhTW,x.en,x.zhTW+' / '+x.en][i]],seen=r.text[x.shown||x.japanese];assert.deepStrictEqual(seen,want,x.id);}});
 console.log('PASS: v3.60 Help examples: 127 topics, '+results[0].items+' examples, '+results[0].translated+' with reading and translation, 3 language views at phone width');
})().catch(e=>{console.error(e);process.exitCode=1;});
