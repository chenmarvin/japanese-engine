(function(){
  const engine=globalThis.JapaneseHelpEngine;
  if(!engine) throw new Error('JapaneseHelpEngine is required');
  let selectedId='HT000001';
  let detailOrigin=null;
  const locale=()=>document.querySelector('#locale')?.value||'zh-TW';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function title(t){const l=locale();return l==='en'?t.titleEn:l==='bi'?`${t.titleZhTW} / ${t.titleEn}`:t.titleZhTW;}
  function summary(t){const l=locale();return l==='en'?esc(t.summaryEn):l==='bi'?`${esc(t.summaryZhTW)}<hr>${esc(t.summaryEn)}`:esc(t.summaryZhTW);}
  // v3.60 F36-001/002: a topic's examples, then its linked corpus sentences. A corpus sentence is read by ID and shows its reading
  // and translation; an example that is itself a corpus sentence shows them too, and is not repeated below.
  const corpus=(globalThis.JapaneseExampleSentences||{sentences:[]}).sentences,plain=s=>s.replace(/[\s\u3000。、]/g,'');
  const sentenceById=new Map(corpus.map(s=>[s.id,s])),sentenceByText=new Map(corpus.map(s=>[plain(s.japanese),s]));
  // v3.70 F37-001/002: other examples with an accepted reading and translation, unless the corpus has the sentence: the grammar example
  // sentences SG000001–SG000091 (v2.10–v2.30) and the Help example items HX… (V370-EXAMPLE-SHEET). `shown` is an accepted new wording.
  for(const e of [...['JapaneseV210Grammar','JapaneseV220Grammar','JapaneseV230Grammar'].flatMap(k=>(globalThis[k]&&globalThis[k].examples)||[]),...((globalThis.JapaneseV370HelpExamples||{}).items||[])]){
    const k=plain(e.japanese);if(!sentenceByText.has(k))sentenceByText.set(k,{id:e.id,shown:e.shown,kana:e.kana,translations:{'zh-TW':e.zhTW,en:e.en}});
  }
  function exampleItems(t){
    const list=(t.examples||[]).map(x=>{const s=sentenceByText.get(plain(x));return {japanese:(s&&s.shown)||x,sentence:s};}),seen=new Set(list.map(x=>plain(x.japanese)));
    for(const id of t.sentenceRefs||[]){const s=sentenceById.get(id);if(s&&!seen.has(plain(s.japanese))){seen.add(plain(s.japanese));list.push({japanese:s.japanese,sentence:s});}}
    return list;
  }
  function examplesHtml(t,l){
    const list=exampleItems(t);if(!list.length)return '';
    const meaning=s=>l==='en'?s.translations.en:l==='bi'?s.translations['zh-TW']+' / '+s.translations.en:s.translations['zh-TW'];
    return `<h3>${l==='en'?'Examples':'例 / Examples'}</h3><ul class="help-examples">${list.map(({japanese,sentence:s})=>`<li><span lang="ja">${esc(japanese)}</span>${s?`<small lang="ja">${esc(s.kana)}</small><small>${esc(meaning(s))}</small>`:''}</li>`).join('')}</ul>`;
  }
  function setActiveTab(view){document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('active',b.dataset.view===view));}
  function showHelp(topicId,trigger){
    if(!document.querySelector('#v170Preview')?.hidden){
      detailOrigin={view:'v170Preview',scrollY:window.scrollY,draftFocus:trigger?{
        element:trigger,helpId:trigger.dataset.helpId,
        selectionId:trigger.closest?.('[data-draft-selection-id]')?.dataset?.draftSelectionId||null,
        fromFeedback:!!trigger.closest?.('#v170QuizFeedback')
      }:null};
    }else if(!document.querySelector('#detailView').hidden){
      detailOrigin={view:'detail',scrollY:window.scrollY};
    }else if(!document.querySelector('#practiceView').hidden){
      detailOrigin={view:'practice',scrollY:window.scrollY};
    }
    if(topicId&&engine.getTopic(topicId)) selectedId=topicId;
    document.querySelector('#helpBack').hidden=!detailOrigin;
    document.querySelector('#vocabView').hidden=true;document.querySelector('#detailView').hidden=true;document.querySelector('#statusView').hidden=true;document.querySelector('#practiceView').hidden=true;if(document.querySelector('#v170Preview'))document.querySelector('#v170Preview').hidden=true;document.querySelector('#helpView').hidden=false;
    setActiveTab('help');renderHelp();window.scrollTo(0,0);
  }
  // v1.80: owner-accepted usage notes matching the search; each opens its word's detail page.
  function usageResults(q,l){
    const S=globalThis.JapaneseUsageNoteSearch,data=globalThis.JapaneseUsageNotes;if(!q||!S||!data)return '';
    const vocab=(globalThis.JapaneseMasterVocabulary&&globalThis.JapaneseMasterVocabulary.entries)||[];
    const name=id=>{const w=vocab.find(x=>x.id===id);return w?w.japanese:'';};
    const hits=S.search(data,q,name);if(!hits.length)return '';
    const head=l==='en'?'Usage notes':l==='bi'?'用法說明 / Usage notes':'用法說明';
    return `<div class="help-usage-notes"><strong>${head}</strong>${hits.map(n=>`<button class="help-usage-note" data-usage-word="${n.masterId}" data-usage-id="${n.usageId}"><strong>${esc(n.headword)}</strong><small>${n.usageId} · ${esc(l==='en'?n.en:n.zhTW)}</small></button>`).join('')}</div>`;
  }
  function renderHelp(){
    const l=locale(),q=document.querySelector('#helpSearch').value.trim(),rows=engine.search(q),selected=engine.getTopic(selectedId)||rows[0]||engine.topics[0];
    document.querySelector('#helpTitle').textContent=l==='en'?'Japanese Learning Help / Reference':l==='bi'?'日語學習 Help / Reference / Japanese Learning Help':'日語學習 Help / Reference';
    document.querySelector('#helpIntro').textContent=l==='en'?'Traceable explanations of conjugation, grammar, exceptions, readings, and common contrasts.':l==='bi'?'動詞變化、文法、例外、讀音與常見混淆的可追溯學習參考。 / Traceable explanations of conjugation, grammar, exceptions, readings, and common contrasts.':'從動詞變化、文法、例外、讀音與常見混淆建立可追溯的日語學習參考。';
    document.querySelector('#helpCount').textContent=`${rows.length} ${l==='en'?'topics':'topics / 主題'}`;
    document.querySelector('#helpList').innerHTML=rows.map(t=>`<button class="help-topic${t.id===selected.id?' selected':''}" data-help-id="${t.id}"><strong>${esc(title(t))}</strong><small>${t.id} · ${t.jlpt} · ${esc(t.category)}</small></button>`).join('')+usageResults(q,l);
    const refs=[...(selected.cfRefs||[]),...(selected.gpRefs||[]),...(selected.spRefs||[]),...(selected.epRefs||[])];
    document.querySelector('#helpDetail').innerHTML=`<div class="chips"><span class="chip">${selected.id}</span><span class="chip">${selected.jlpt}</span><span class="chip">${esc(selected.category)}</span></div><h2>${esc(title(selected))}</h2><p class="jp help-ja">${esc(selected.titleJa)}</p><div class="help-summary">${summary(selected)}</div>${examplesHtml(selected,l)}${refs.length?`<h3>${l==='en'?'Related Engine IDs':'相關 Engine IDs'}</h3><div class="chips">${refs.map(x=>`<span class="chip">${x}</span>`).join('')}</div>`:''}`;
  }
  document.querySelector('#helpSearch').addEventListener('input',renderHelp);
  document.querySelector('#locale').addEventListener('change',()=>{if(!document.querySelector('#helpView').hidden)renderHelp();});
  document.addEventListener('click',e=>{
    const usage=e.target.closest&&e.target.closest('[data-usage-word]');
    if(usage&&typeof globalThis.showDetail==='function'){document.querySelector('#helpView').hidden=true;globalThis.showDetail(usage.dataset.usageWord);return;}
    const tab=e.target.closest('.tabs button[data-view]');if(tab){
      detailOrigin=null;
      document.querySelector('#helpBack').hidden=true;
      if(tab.dataset.view==='help')showHelp(selectedId);
      else document.querySelector('#helpView').hidden=true;
      return;
    }
    const topic=e.target.closest('[data-help-id]');if(topic){
      selectedId=topic.dataset.helpId;
      document.querySelector('#helpSearch').value='';
      showHelp(selectedId,topic);
      return;
    }
    const form=e.target.closest('[data-form-id]');if(form){const hits=engine.getTopicsForConjugation(form.dataset.formId);if(hits.length)showHelp(hits.find(t=>t.category==='conjugation')?.id||hits[0].id);return;}
    const grammar=e.target.closest('[data-grammar-id]');if(grammar){const hits=engine.getTopicsForGrammar(grammar.dataset.grammarId);if(hits.length)showHelp(hits.find(t=>t.category==='grammar')?.id||hits[0].id);}
  });
  function restoreDraftFocus(origin){
    const preview=document.querySelector('#v170Preview'),saved=origin.draftFocus;
    let target=saved.element;
    if(!target?.isConnected||!preview.contains?.(target)){
      target=Array.from(preview.querySelectorAll?.('[data-help-id]')||[]).find(button=>
        button.dataset.helpId===saved.helpId&&(saved.fromFeedback
          ?!!button.closest?.('#v170QuizFeedback')
          :button.closest?.('[data-draft-selection-id]')?.dataset?.draftSelectionId===saved.selectionId));
    }
    if(!target)target=document.querySelector(saved.fromFeedback?'#v170QuizPrompt':'#v170PreviewSearch');
    if(typeof target?.focus==='function')target.focus({preventScroll:true});
  }
  document.querySelector('#helpBack').onclick=()=>{
    if(!detailOrigin)return;
    const origin=detailOrigin;
    detailOrigin=null;
    document.querySelector('#helpBack').hidden=true;
    document.querySelector('#helpView').hidden=true;
    document.querySelector(origin.view==='practice'?'#practiceView':origin.view==='v170Preview'?'#v170Preview':'#detailView').hidden=false;
    document.querySelectorAll('.tabs button').forEach(
      b=>b.classList.toggle('active',b.dataset.view===(origin.view==='practice'?'practice':origin.view==='v170Preview'?'v170Preview':'vocab'))
    );
    window.scrollTo(0,origin.scrollY);
    if(origin.view==='v170Preview'&&origin.draftFocus)restoreDraftFocus(origin);
  };
  renderHelp();
})();
