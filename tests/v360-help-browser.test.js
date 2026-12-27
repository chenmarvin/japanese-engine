'use strict';
// v3.60 AC-F36-001: every Help topic shows at least one example; linked sentences and corpus examples show reading and translation.
const assert=require('assert'),chrome=require('./helpers/chrome-page.js');
const visit=locale=>chrome(async({run})=>run(`(()=>{
 const s=document.querySelector('#locale');s.value='${locale}';s.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('.tabs button[data-view="help"]').click();
 const S=new Map(exampleData.sentences.map(x=>[x.id,x])),plain=x=>x.replace(/[\\s\\u3000。、]/g,''),out={topics:0,empty:[],repeated:[],missing:[],wide:[],translated:0,items:0,untranslated:0};
 for(const t of JapaneseHelpTopics.topics){
  document.querySelector('[data-help-id="'+t.id+'"]').click();out.topics++;
  const li=[...document.querySelectorAll('#helpDetail .help-examples li')],text=li.map(x=>x.querySelector('span').textContent);
  if(!li.length)out.empty.push(t.id);if(new Set(text.map(plain)).size!==text.length)out.repeated.push(t.id);
  out.items+=li.length;for(const x of li){const n=x.querySelectorAll('small').length;if(n===2)out.translated++;else if(!n)out.untranslated++;}
  for(const id of t.sentenceRefs){const q=S.get(id),at=text.findIndex(x=>plain(x)===plain(q.japanese)),m=[...(li[at]?li[at].querySelectorAll('small'):[])].map(x=>x.textContent);
   const want={'zh-TW':q.translations['zh-TW'],en:q.translations.en,bi:q.translations['zh-TW']+' / '+q.translations.en}['${locale}'];
   if(at<0||m[0]!==q.kana||m[1]!==want)out.missing.push(t.id+' '+id);}
  if(document.documentElement.scrollWidth>innerWidth)out.wide.push(t.id);}
 return out;})()`),{width:390,height:844,mobile:true});
(async()=>{
 const results=await Promise.all(['zh-TW','en','bi'].map(visit));
 for(const r of results){assert.strictEqual(r.topics,127);assert.deepStrictEqual([r.empty,r.repeated,r.missing,r.wide],[[],[],[],[]]);assert.strictEqual(r.translated+r.untranslated,r.items);}
 assert.deepStrictEqual(results.map(r=>[r.items,r.translated]),results.map(()=>[results[0].items,results[0].translated]));
 // 258 examples; the 234 without a corpus sentence stay in Japanese only (OD-2 a).
 assert.strictEqual(results[0].untranslated,234);
 console.log('PASS: v3.60 Help examples: 127 topics, '+results[0].items+' examples, '+results[0].translated+' with reading and translation, 3 language views at phone width');
})().catch(e=>{console.error(e);process.exitCode=1;});
