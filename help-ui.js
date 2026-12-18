(function(){
  const engine=globalThis.JapaneseHelpEngine;
  if(!engine) throw new Error('JapaneseHelpEngine is required');
  let selectedId='HT000001';
  let detailOrigin=null;
  const locale=()=>document.querySelector('#locale')?.value||'zh-TW';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function title(t){const l=locale();return l==='en'?t.titleEn:l==='bi'?`${t.titleZhTW} / ${t.titleEn}`:t.titleZhTW;}
  function summary(t){const l=locale();return l==='en'?esc(t.summaryEn):l==='bi'?`${esc(t.summaryZhTW)}<hr>${esc(t.summaryEn)}`:esc(t.summaryZhTW);}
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
    document.querySelector('#helpDetail').innerHTML=`<div class="chips"><span class="chip">${selected.id}</span><span class="chip">${selected.jlpt}</span><span class="chip">${esc(selected.category)}</span></div><h2>${esc(title(selected))}</h2><p class="jp help-ja">${esc(selected.titleJa)}</p><div class="help-summary">${summary(selected)}</div>${selected.examples?.length?`<h3>${l==='en'?'Examples':'例 / Examples'}</h3><ul>${selected.examples.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${refs.length?`<h3>${l==='en'?'Related Engine IDs':'相關 Engine IDs'}</h3><div class="chips">${refs.map(x=>`<span class="chip">${x}</span>`).join('')}</div>`:''}`;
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
