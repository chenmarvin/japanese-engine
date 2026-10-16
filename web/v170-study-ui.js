(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('./v170-browser-drafts.js'):root.JapaneseV170BrowserDrafts,typeof module==='object'&&module.exports?require('./help-engine.js'):root.JapaneseHelpEngine);if(typeof module==='object'&&module.exports)module.exports=api;root.JapaneseV170StudyUI=api;})(typeof globalThis!=='undefined'?globalThis:this,function(drafts,help){'use strict';
if(!drafts||!help)throw new Error('Draft and Help data required');
const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mappings={
'ずらす':['transitivityShift','stateGaAndActionWo'],'ずれる':['transitivityShift','dictionaryFormNominalization'],
'ばれる':['lexicalPassiveMeaning'],'やばい':['colloquialYabai'],'怠い':['adjectiveOrthography'],
'決する':['suruIrregularCompounds'],'接する':['suruIrregularCompounds'],'属する':['suruIrregularCompounds'],
'お絞り':['honorificO'],'お客様':['honorificO'],'お化け':['honorificO'],
'あやふや':['naAdjectiveAttributiveN4Examples'],'明白':['naAdjectiveAttributiveN4Examples'],
'ヘトヘト':['onomatopoeicAdverbs'],'サボる':['colloquialVerbs']};
function topicsFor(r){return (mappings[r.canonicalHeadword]||[]).map(k=>help.getTopic(k)).filter(Boolean);}
function filter(query){const q=String(query||'').trim().toLowerCase();return drafts.records.filter(r=>!q||[r.selectionId,r.canonicalHeadword,r.romaji,r.meanings.en,r.meanings['zh-TW'],r.coreExampleJapanese].some(x=>String(x||'').toLowerCase().includes(q)));}
function renderRow(r,locale='zh-TW'){
const zh=locale!=='en',en=locale!=='zh-TW';const topics=topicsFor(r);
return '<article class="panel"><h3>'+escapeHtml(r.canonicalHeadword)+' <small>'+escapeHtml(r.romaji)+'</small></h3><p>'+escapeHtml(zh?r.meanings['zh-TW']:r.meanings.en)+(locale==='bi'?' / '+escapeHtml(r.meanings.en):'')+'</p><p lang="ja">'+escapeHtml(r.coreExampleJapanese)+'</p><p>'+escapeHtml(r.coreExampleKana)+'</p><p>'+escapeHtml(zh?r.coreExampleTranslations['zh-TW']:r.coreExampleTranslations.en)+(locale==='bi'?' / '+escapeHtml(r.coreExampleTranslations.en):'')+'</p><p>'+topics.map(t=>'<button type="button" data-help-id="'+escapeHtml(t.id)+'">'+escapeHtml(zh?t.titleZhTW:t.titleEn)+'</button>').join(' ')+'</p><small>Draft / 草稿 — not approved; excluded from Master Vocabulary and progress</small></article>';
}
function mount(doc){const root=doc.querySelector('#v170Preview');if(!root)return false;const search=doc.querySelector('#v170PreviewSearch'),count=doc.querySelector('#v170PreviewCount'),list=doc.querySelector('#v170PreviewList'),locale=doc.querySelector('#locale');let limit=10;function render(){const rows=filter(search.value);count.textContent=rows.length+' / '+drafts.records.length+' drafts (not approved)';list.innerHTML=rows.slice(0,limit).map(r=>renderRow(r,locale.value)).join('');doc.querySelector('#v170PreviewMore').hidden=rows.length<=limit;}search.addEventListener('input',()=>{limit=10;render();});locale.addEventListener('change',render);doc.querySelector('#v170PreviewMore').addEventListener('click',()=>{limit+=10;render();});render();return true;}
return Object.freeze({filter,topicsFor,renderRow,mount});});
