(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('./v170-browser-drafts.js'):root.JapaneseV170BrowserDrafts,typeof module==='object'&&module.exports?require('./help-engine.js'):root.JapaneseHelpEngine,typeof module==='object'&&module.exports?require('./data/v170-owner-revisions.js'):root.JapaneseV170OwnerRevisions,typeof module==='object'&&module.exports?require('./data/v170-owner-note-revisions.js'):root.JapaneseV170OwnerNoteRevisions,typeof module==='object'&&module.exports?require('./data/v170-owner-identity-overlay.js'):root.JapaneseV170OwnerIdentityOverlay);if(typeof module==='object'&&module.exports)module.exports=api;root.JapaneseV170StudyUI=api;})(typeof globalThis!=='undefined'?globalThis:this,function(baseDrafts,help,ownerRevisions,ownerNoteRevisions,ownerIdentity){'use strict';
if(!baseDrafts||!help)throw new Error('Draft and Help data required');
// Owner-applied revisions (owner REVISE: apply AI proposal) overlay the AI-assessed draft text shown to learners.
const revisionById=(ownerRevisions&&ownerRevisions.byId)||{};
// Binding owner notes (2026-12-02) then overlay glosses, examples and translations on top of that.
const noteById=(ownerNoteRevisions&&ownerNoteRevisions.byId)||{};
const NOTE_FIELDS={en:['meanings','en'],zh:['meanings','zh-TW'],ja:['coreExampleJapanese'],ka:['coreExampleKana'],xen:['coreExampleTranslations','en'],xzh:['coreExampleTranslations','zh-TW']};
function applyNote(r,n){if(!n)return r;const out={...r,meanings:{...r.meanings},coreExampleTranslations:{...r.coreExampleTranslations}};for(const k of Object.keys(n.changes)){const f=NOTE_FIELDS[k];if(!f)continue;if(f[1])out[f[0]][f[1]]=n.changes[k];else out[f[0]]=n.changes[k];}Object.freeze(out.meanings);Object.freeze(out.coreExampleTranslations);out.ownerNoteRevised=true;return Object.freeze(out);}
// Owner-accepted identity changes (V170-IDENTITY-SHEET): kana-first display, respelling, replacement word or dropped slot.
const identityById=(ownerIdentity&&ownerIdentity.byId)||{};
function applyIdentity(r,v){if(!v)return r;const kanaChanged=v.kana&&v.kana!==v.originalKana;return Object.freeze({...r,canonicalHeadword:v.headword,baseForm:v.headword,romaji:v.romaji,...(kanaChanged?{correctedKana:v.kana}:{}),meanings:Object.freeze({...v.meanings}),coreExampleJapanese:v.coreExampleJapanese,coreExampleKana:v.coreExampleKana,coreExampleTranslations:Object.freeze({...v.coreExampleTranslations}),ownerIdentity:Object.freeze({type:v.type,status:v.status,originalHeadword:v.originalHeadword,alsoWritten:Object.freeze([...(v.alsoWritten||[])])})});}
const drafts=Object.freeze({...baseDrafts,records:Object.freeze(baseDrafts.records.map(r=>{const v=revisionById[r.selectionId];const revised=v?Object.freeze({...r,meanings:Object.freeze({...v.meanings}),coreExampleTranslations:Object.freeze({...v.coreExampleTranslations}),ownerRevised:true}):r;return applyIdentity(applyNote(revised,noteById[r.selectionId]),identityById[r.selectionId]);}))});
const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const practiceCopy=Object.freeze({
 en:Object.freeze({title:'Practice preview (progress not recorded)',chooseBatch:'Choose batch',batch:'Batch',needsReview:'Needs review',restart:'Restart',nextBatch:'Next batch',next:'Next',correct:'Correct',review:'Review',toReview:'to review',sessionOnly:'session only',drafts:'drafts (not approved)',boundary:'Draft — not approved; excluded from Master Vocabulary and progress',notRecorded:'Not recorded'}),
 'zh-TW':Object.freeze({title:'草稿練習（不記錄進度）',chooseBatch:'選擇批次',batch:'批次',needsReview:'待複習',restart:'重新開始',nextBatch:'下一批',next:'下一題',correct:'正確',review:'再複習',toReview:'待複習',sessionOnly:'僅本次練習',drafts:'草稿（未核准）',boundary:'草稿 — 未核准；不納入 Master Vocabulary 與學習進度',notRecorded:'不記錄'})
});
const localizedText=(locale,en,zh)=>locale==='en'?en:locale==='bi'?zh+' / '+en:zh;
function practiceLabel(key,locale){return localizedText(locale,practiceCopy.en[key],practiceCopy['zh-TW'][key]);}
function scoreText(stats,locale){return stats.correct+' / '+stats.attempts+' '+practiceLabel('correct',locale).toLowerCase()+' · '+stats.unresolved+' '+practiceLabel('toReview',locale)+' — '+practiceLabel('sessionOnly',locale);}
function completionText(stats,size,locale){return localizedText(locale,'Review complete — '+stats.correct+' / '+stats.attempts+' correct across '+size+' words','複習完成 — '+size+' 詞，'+stats.correct+' / '+stats.attempts+' 次作答正確');}

const mappings={
'ずらす':['transitivityShift','stateGaAndActionWo'],'ずれる':['transitivityShift','dictionaryFormNominalization'],
'ばれる':['lexicalPassiveMeaning'],'やばい':['colloquialYabai'],'怠い':['adjectiveOrthography'],
'決する':['suruIrregularCompounds'],'接する':['suruIrregularCompounds'],'属する':['suruIrregularCompounds'],
'お絞り':['honorificO'],'お客様':['honorificO'],'お化け':['honorificO'],
'あやふや':['naAdjectiveAttributiveN4Examples'],'明白':['naAdjectiveAttributiveN4Examples'],
'ヘトヘト':['onomatopoeicAdverbs'],'サボる':['colloquialVerbs']};
function topicsFor(r){return (mappings[r.canonicalHeadword]||[]).map(k=>help.getTopic(k)).filter(Boolean);}
// Normalize only the search index; retain original script in all displayed/source evidence.
const searchKey=value=>String(value||'').normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
function readingFor(record){
 const sourceKana=drafts.sourceReadings?.[record.selectionId];
 if(typeof sourceKana!=='string'||!sourceKana.trim())throw new Error('Missing original source reading '+record.selectionId);
 return Object.freeze({sourceKana,draftKana:record.correctedKana||sourceKana,amended:!!record.correctedKana&&record.correctedKana!==sourceKana});
}
function renderReading(reading,locale='zh-TW'){
 const text=(en,zh)=>locale==='en'?en:locale==='bi'?zh+' / '+en:zh;
 return '<p class="draft-reading">'+text('Draft reading','草稿讀音')+': <span lang="ja">'+escapeHtml(reading.draftKana)+'</span>'+
  (reading.amended?' · '+text('Original source reading','原始來源讀音')+': <span lang="ja">'+escapeHtml(reading.sourceKana)+'</span>':'')+'</p>';
}
function filter(query){const q=searchKey(query).trim();return drafts.records.filter(r=>{const reading=readingFor(r);return !q||[r.selectionId,r.canonicalHeadword,r.romaji,reading.sourceKana,reading.draftKana,r.meanings.en,r.meanings['zh-TW'],r.coreExampleJapanese,r.coreExampleKana].some(x=>searchKey(x).includes(q));});}
const riskLabels=Object.freeze({
 MEANING_REQUIRES_REVIEW:Object.freeze({en:'meaning and translation need verification','zh-TW':'詞義與翻譯尚待核對'}),
 EXAMPLE_READING_REQUIRES_REVIEW:Object.freeze({en:'example reading needs verification','zh-TW':'例句讀音尚待核對'}),
 SOURCE_READING_CONFLICT:Object.freeze({en:'source reading needs verification','zh-TW':'來源讀音存在衝突，尚待核對'}),
 NONSTANDARD_ORTHOGRAPHY:Object.freeze({en:'nonstandard spelling needs verification','zh-TW':'非標準表記尚待核對'}),
 HEADWORD_SURFACE_REQUIRES_INSPECTION:Object.freeze({en:'headword form in the example needs verification','zh-TW':'例句中的詞形尚待核對'})
});
function identityNotice(record){
 const v=record.ownerIdentity;if(!v)return null;
 if(v.status==='DROPPED')return {en:'Removed from the 2,000 by owner decision; kept here for traceability.',zh:'已依擁有者決定移出 2,000 詞；保留於此以供追溯。'};
 if(v.type==='REPLACE_WORD')return {en:'Owner replaced this entry (source entry: '+v.originalHeadword+').',zh:'擁有者已將此條目改為此詞（來源條目：'+v.originalHeadword+'）。'};
 if(v.alsoWritten.length)return {en:'Also written: '+v.alsoWritten.join(', ')+'.',zh:'其他寫法：'+v.alsoWritten.join('、')+'。'};
 return {en:'Owner normalised this entry (source: '+v.originalHeadword+').',zh:'擁有者已規範此條目（來源：'+v.originalHeadword+'）。'};
}
function reviewNotice(record,locale='zh-TW'){
 const reasons=record.linguisticRisks||[];
 const idn=identityNotice(record);
 const en='Linguistic review pending'+(reasons.length?': '+reasons.map(reason=>riskLabels[reason]?.en||'unresolved language issue').join('; '):'')+'.';
 const zh='語言內容尚待審核'+(reasons.length?'：'+reasons.map(reason=>riskLabels[reason]?.['zh-TW']||'語言內容疑點尚待核對').join('；'):'')+'。';
 const en2=idn?idn.en+' '+en:en,zh2=idn?idn.zh+zh:zh;
 return locale==='en'?en2:locale==='bi'?zh2+' / '+en2:zh2;
}
const aiLabels=Object.freeze({
 AI_RECOMMEND_ACCEPT:['AI recommends accepting this draft.','AI 建議接受這份草稿。'],
 AI_RECOMMEND_CORRECT:['AI recommends correcting this draft.','AI 建議修正這份草稿。'],
 DEFER_FOR_EVIDENCE:['AI recommends waiting for more evidence.','AI 建議等待更多證據。'],
 REJECT_CANDIDATE:['AI does not recommend this candidate for the expansion.','AI 不建議將此候選詞納入擴充。']
});
function aiReviewNotice(record,locale='zh-TW'){
 const scope=drafts.aiRecommendationScope,value=drafts.aiRecommendations?.[record.selectionId];
 const available=scope?.reviewerType==='AI'&&scope.reviewerId==='GPT-6'&&scope.assessmentScope==='FULL_ENTRY_AI_ASSESSMENT'&&
  scope.entries===500&&scope.editorialDecision==='PENDING'&&scope.appliedProposalsIncluded===false&&scope.candidateVersionReassessmentsIncluded===false&&Object.hasOwn(aiLabels,value);
 const label=available?aiLabels[value]:['AI recommendation unavailable.','AI 建議尚未提供。'];
 const en=label[0]+' Editorial review is still pending.',zh=label[1]+'正式審核仍待完成。';
 return locale==='en'?en:locale==='bi'?zh+' / '+en:zh;
}
function renderRow(r,locale='zh-TW'){
const zh=locale!=='en',en=locale!=='zh-TW';const topics=topicsFor(r);
return '<article class="panel" data-draft-selection-id="'+escapeHtml(r.selectionId)+'"><p class="draft-review-notice">'+escapeHtml(reviewNotice(r,locale))+'</p><p class="draft-ai-notice">'+escapeHtml(aiReviewNotice(r,locale))+'</p><h3>'+escapeHtml(r.canonicalHeadword)+' <small>'+escapeHtml(r.romaji)+'</small></h3>'+renderReading(readingFor(r),locale)+'<p>'+escapeHtml(zh?r.meanings['zh-TW']:r.meanings.en)+(locale==='bi'?' / '+escapeHtml(r.meanings.en):'')+'</p><p lang="ja">'+escapeHtml(r.coreExampleJapanese)+'</p><p>'+escapeHtml(r.coreExampleKana)+'</p><p>'+escapeHtml(zh?r.coreExampleTranslations['zh-TW']:r.coreExampleTranslations.en)+(locale==='bi'?' / '+escapeHtml(r.coreExampleTranslations.en):'')+'</p><p>'+topics.map(t=>'<button type="button" data-help-id="'+escapeHtml(t.id)+'">'+escapeHtml(localizedText(locale,t.titleEn,t.titleZhTW))+'</button>').join(' ')+'</p><small>'+escapeHtml(practiceLabel('boundary',locale))+'</small></article>';
}
// Stable per-word ordering keeps retries/rerenders consistent without a fixed correct slot.
function orderOptions(options,selectionId){
 let seed=2166136261;
 for(const character of selectionId)seed=Math.imul(seed^character.charCodeAt(0),16777619)>>>0;
 if(seed===0)seed=0x9e3779b9;
 const ordered=options.slice();
 for(let i=ordered.length-1;i>0;i--){
  seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;
  const j=(seed>>>0)%(i+1);
  [ordered[i],ordered[j]]=[ordered[j],ordered[i]];
 }
 return ordered;
}
// Keep the same option identities in every language. Uniqueness in both source
// meaning fields prevents a translated distractor from becoming another answer.
// Compare written forms only for selection; retain every original displayed glyph.
function buildQuestion(index,locale='en'){
 const r=drafts.records[index];if(!r)return null;
 if(!['en','zh-TW','bi'].includes(locale))throw new RangeError('Unsupported practice locale');
 const formKey=record=>record.canonicalHeadword.normalize('NFKC');
 const distractors=[],seenEn=new Set([r.meanings.en]),seenZh=new Set([r.meanings['zh-TW']]),seenForms=new Set([formKey(r)]);
 for(let offset=1;offset<drafts.records.length&&distractors.length<3;offset++){
  const candidate=drafts.records[(index+offset)%drafts.records.length];
  if(seenEn.has(candidate.meanings.en)||seenZh.has(candidate.meanings['zh-TW'])||seenForms.has(formKey(candidate)))continue;
  seenEn.add(candidate.meanings.en);seenZh.add(candidate.meanings['zh-TW']);seenForms.add(formKey(candidate));distractors.push(candidate);
 }
 if(distractors.length!==3)throw new Error('Insufficient unique draft answer options');
 const options=orderOptions([r,...distractors],r.selectionId);
 const label=record=>locale==='en'?record.meanings.en:locale==='bi'?record.meanings['zh-TW']+' / '+record.meanings.en:record.meanings['zh-TW'];
 return Object.freeze({selectionId:r.selectionId,prompt:r.canonicalHeadword,headwordReading:readingFor(r),locale,
  correct:label(r),options:Object.freeze(options.map(label)),optionSelectionIds:Object.freeze(options.map(x=>x.selectionId))});
}
function checkAnswer(index,choice,locale='en'){const question=buildQuestion(index,locale);if(!question)return null;return Object.freeze({correct:choice===question.correct,expected:question.correct,recorded:false,approved:false});}
function explainAnswer(index,locale='zh-TW'){const r=drafts.records[index];if(!r)return null;const bilingual=locale==='bi',english=locale==='en';const topics=topicsFor(r);return Object.freeze({selectionId:r.selectionId,headword:r.canonicalHeadword,headwordReading:readingFor(r),readingLocale:locale,reviewNotice:reviewNotice(r,locale),aiReviewNotice:aiReviewNotice(r,locale),meaning:english?r.meanings.en:bilingual?r.meanings['zh-TW']+' / '+r.meanings.en:r.meanings['zh-TW'],example:r.coreExampleJapanese,reading:r.coreExampleKana,translation:english?r.coreExampleTranslations.en:bilingual?r.coreExampleTranslations['zh-TW']+' / '+r.coreExampleTranslations.en:r.coreExampleTranslations['zh-TW'],helpTopics:Object.freeze(topics.map(t=>Object.freeze({id:t.id,title:english?t.titleEn:bilingual?t.titleZhTW+' / '+t.titleEn:t.titleZhTW})))});}
function analyzeReviewSession(session){const summary=session.summary();const rows=summary.reviewCounts.map(([index,count])=>Object.freeze({selectionId:drafts.records[index].selectionId,headword:drafts.records[index].canonicalHeadword,attempts:count,needsRepetition:count>1,pending:summary.pendingIds.includes(drafts.records[index].selectionId)}));const firstPassObserved=rows.length;const repeated=rows.filter(r=>r.needsRepetition);return Object.freeze({scope:'unrecorded-draft-preview',observedWords:firstPassObserved,eligibleWords:session.size,attempts:summary.attempts,correctAttempts:summary.correct,firstPassCorrect:summary.firstPassCorrect,firstPassAttempted:summary.firstPassAttempted,firstPassAccuracy:summary.firstPassAttempted?summary.firstPassCorrect/summary.firstPassAttempted:null,incorrectAttempts:summary.attempts-summary.correct,attemptAccuracy:summary.attempts?summary.correct/summary.attempts:null,repeatedWords:repeated.length,firstPassMissedWords:summary.firstPassMissedIds.length,firstPassMissedIds:summary.firstPassMissedIds,pendingWords:summary.pendingIds.length,completed:summary.completed,observations:Object.freeze(rows),inferredWeaknesses:Object.freeze([])});}
function reviewBatches(size=25){if(!Number.isInteger(size)||size<1||size>drafts.records.length)throw new RangeError('Invalid batch size');return Object.freeze(Array.from({length:Math.ceil(drafts.records.length/size)},(_,i)=>Object.freeze({number:i+1,start:i*size,size:Math.min(size,drafts.records.length-i*size),end:Math.min((i+1)*size,drafts.records.length)})));}
function createReviewSession(size=drafts.records.length,start=0){if(!Number.isInteger(size)||size<1||size>drafts.records.length)throw new RangeError('Review size must be an integer from 1 to '+drafts.records.length);if(!Number.isInteger(start)||start<0||start+size>drafts.records.length)throw new RangeError('Review start must fit within the draft corpus');let cursor=0;const missed=[];const attemptsById=new Map();const firstPassMissed=[];let attempts=0,correct=0,firstPassCorrect=0;return Object.freeze({size,start,current(){return cursor<size?start+cursor:(missed.length?missed[0]:null);},answer(index,isCorrect){if(!Number.isInteger(index)||index!==this.current()||typeof isCorrect!=='boolean')return false;attempts++;if(isCorrect)correct++;attemptsById.set(index,(attemptsById.get(index)||0)+1);if(cursor<size){if(isCorrect)firstPassCorrect++;else{firstPassMissed.push(index);if(!missed.includes(index))missed.push(index);}cursor++;}else{missed.shift();if(!isCorrect)missed.push(index);}return true;},summary(){return Object.freeze({attempts,correct,firstPassCorrect,firstPassAttempted:cursor,unresolved:missed.length,pendingIds:Object.freeze(missed.map(i=>drafts.records[i]?.selectionId).filter(Boolean)),pendingHeadwords:Object.freeze(missed.map(i=>drafts.records[i]?.canonicalHeadword).filter(Boolean)),firstPassMissedIds:Object.freeze(firstPassMissed.map(i=>drafts.records[i].selectionId)),firstPassComplete:cursor>=size,completed:cursor>=size&&missed.length===0,reviewCounts:Object.freeze([...attemptsById.entries()].map(entry=>Object.freeze(entry)))});}});}
function formatReviewAnalytics(session,locale='zh-TW'){const a=analyzeReviewSession(session);const pct=n=>n===null?'—':(100*n).toFixed(1)+'%';const en='First pass: '+a.firstPassCorrect+'/'+a.firstPassAttempted+' ('+pct(a.firstPassAccuracy)+'); all attempts: '+a.correctAttempts+'/'+a.attempts+' ('+pct(a.attemptAccuracy)+'); repeated words: '+a.repeatedWords+'; pending: '+a.pendingWords+'; coverage: '+a.observedWords+'/'+a.eligibleWords+'. Observations only; no inferred weakness.';const zh='首次作答：'+a.firstPassCorrect+'/'+a.firstPassAttempted+'（'+pct(a.firstPassAccuracy)+'）；全部作答：'+a.correctAttempts+'/'+a.attempts+'（'+pct(a.attemptAccuracy)+'）；重複練習：'+a.repeatedWords+' 詞；待複習：'+a.pendingWords+' 詞；涵蓋：'+a.observedWords+'/'+a.eligibleWords+'。僅呈現作答紀錄，不推斷學習弱點。';return locale==='en'?en:locale==='bi'?zh+' / '+en:zh;}
function renderAnswerFeedback(explanation,isCorrect){return '<p class="draft-review-notice">'+escapeHtml(explanation.reviewNotice)+'</p><p class="draft-ai-notice">'+escapeHtml(explanation.aiReviewNotice)+'</p><strong>'+escapeHtml(practiceLabel(isCorrect?'correct':'review',explanation.readingLocale))+'</strong><p>'+escapeHtml(explanation.headword)+' — '+escapeHtml(explanation.meaning)+'</p>'+renderReading(explanation.headwordReading,explanation.readingLocale)+'<p lang="ja">'+escapeHtml(explanation.example)+'</p><p>'+escapeHtml(explanation.reading)+'</p><p>'+escapeHtml(explanation.translation)+'</p>'+explanation.helpTopics.map(t=>'<button type="button" data-help-id="'+escapeHtml(t.id)+'">'+escapeHtml(t.title)+'</button>').join(' ')+'<small>'+escapeHtml(practiceLabel('notRecorded',explanation.readingLocale))+'</small>';}
function mount(doc){const root=doc.querySelector('#v170Preview');if(!root)return false;const search=doc.querySelector('#v170PreviewSearch'),count=doc.querySelector('#v170PreviewCount'),list=doc.querySelector('#v170PreviewList'),locale=doc.querySelector('#locale');let limit=10;const batchSize=Math.min(25,drafts.records.length);let batchStart=0;let review=createReviewSession(batchSize,batchStart);let answeredIndex=null;let answeredCorrect=null;function render(focusTarget){const rows=filter(search.value);count.textContent=rows.length+' / '+drafts.records.length+' '+practiceLabel('drafts',locale.value);list.innerHTML=rows.slice(0,limit).map(r=>renderRow(r,locale.value)).join('');doc.querySelector('#v170PreviewMore').hidden=rows.length<=limit;const quiz=doc.querySelector('#v170PreviewQuiz');if(quiz){const activeIndex=answeredIndex===null?review.current():answeredIndex,stats=review.summary(),q=activeIndex===null?null:buildQuestion(activeIndex,locale.value||'zh-TW');if(quiz.dataset)quiz.dataset.answered=answeredIndex===activeIndex?'yes':'no';quiz.innerHTML='<h3>'+escapeHtml(practiceLabel('title',locale.value))+'</h3><label for="v170QuizBatch">'+escapeHtml(practiceLabel('chooseBatch',locale.value))+'</label><select id="v170QuizBatch">'+reviewBatches(batchSize).map(b=>'<option value="'+b.start+'"'+(b.start===batchStart?' selected':'')+'>'+(b.start+1)+'–'+b.end+'</option>').join('')+'</select><p>'+escapeHtml(practiceLabel('batch',locale.value))+': '+(batchStart+1)+'–'+(batchStart+batchSize)+' / '+drafts.records.length+'</p><p id="v170QuizScore" aria-live="polite">'+escapeHtml(scoreText(stats,locale.value))+'</p>'+(stats.pendingHeadwords.length?'<p>'+escapeHtml(practiceLabel('needsReview',locale.value))+': '+stats.pendingHeadwords.map(escapeHtml).join('、')+'</p>':'')+(q?'<p id="v170QuizPrompt" tabindex="-1" lang="ja">'+escapeHtml(q.prompt)+'</p>'+renderReading(q.headwordReading,locale.value)+'<p class="draft-review-notice">'+escapeHtml(reviewNotice(drafts.records[activeIndex],locale.value))+'</p><p class="draft-ai-notice">'+escapeHtml(aiReviewNotice(drafts.records[activeIndex],locale.value))+'</p>':'<p id="v170QuizPrompt" tabindex="-1">'+escapeHtml(completionText(stats,review.size,locale.value))+'</p><button type="button" id="v170QuizRestart">' +escapeHtml(practiceLabel('restart',locale.value))+'</button><button type="button" id="v170QuizNextBatch">' +escapeHtml(practiceLabel('nextBatch',locale.value))+'</button>')+(q?q.options.map((v,i)=>'<button type="button" data-draft-answer="'+i+'">'+escapeHtml(v)+'</button>' ).join(' '):'')+'<p id="v170QuizAnalytics" aria-live="polite">'+escapeHtml(formatReviewAnalytics(review,locale.value))+'</p>'+'<div id="v170QuizFeedback" aria-live="polite">'+(answeredIndex===activeIndex&&answeredCorrect!==null?renderAnswerFeedback(explainAnswer(activeIndex,locale.value),answeredCorrect):'')+'</div>'+(q?'<button type="button" id="v170QuizNext">' +escapeHtml(practiceLabel('next',locale.value))+'</button>':'');if(typeof quiz.querySelectorAll==='function')quiz.querySelectorAll('[data-draft-answer]').forEach(button=>button.addEventListener('click',()=>{const result=checkAnswer(activeIndex,q.options[Number(button.dataset.draftAnswer)],q.locale);if(quiz.dataset.answered==='yes')return;quiz.dataset.answered='yes';answeredIndex=activeIndex;answeredCorrect=result.correct;const next=quiz.querySelector('#v170QuizNext');if(next)next.disabled=false;review.answer(activeIndex,result.correct);const updated=review.summary();quiz.querySelector('#v170QuizScore').textContent=scoreText(updated,locale.value);quiz.querySelector('#v170QuizAnalytics').textContent=formatReviewAnalytics(review,locale.value);const explanation=explainAnswer(activeIndex,locale.value);quiz.querySelector('#v170QuizFeedback').innerHTML=renderAnswerFeedback(explanation,result.correct);}));if(typeof quiz.querySelector==='function'){const batchPicker=quiz.querySelector('#v170QuizBatch');if(batchPicker)batchPicker.addEventListener('change',()=>{const start=Number(batchPicker.value);if(!reviewBatches(batchSize).some(b=>b.start===start))return;batchStart=start;review=createReviewSession(Math.min(batchSize,drafts.records.length-batchStart),batchStart);answeredIndex=null;answeredCorrect=null;render('#v170QuizBatch');});const restart=quiz.querySelector('#v170QuizRestart');if(restart)restart.addEventListener('click',()=>{review=createReviewSession(batchSize,batchStart);answeredIndex=null;answeredCorrect=null;render('#v170QuizPrompt');});const nextBatch=quiz.querySelector('#v170QuizNextBatch');if(nextBatch)nextBatch.addEventListener('click',()=>{batchStart=(batchStart+batchSize)%drafts.records.length;review=createReviewSession(Math.min(batchSize,drafts.records.length-batchStart),batchStart);answeredIndex=null;answeredCorrect=null;render('#v170QuizPrompt');});const next=quiz.querySelector('#v170QuizNext');if(next){next.disabled=!!q&&quiz.dataset?.answered!=='yes';next.addEventListener('click',()=>{if(q&&quiz.dataset?.answered!=='yes')return;answeredIndex=null;answeredCorrect=null;render('#v170QuizPrompt');});}}}if(typeof focusTarget==='string'){const target=quiz?.querySelector?.(focusTarget);if(typeof target?.focus==='function')target.focus();}}search.addEventListener('input',()=>{limit=10;render();});locale.addEventListener('change',render);doc.querySelector('#v170PreviewMore').addEventListener('click',()=>{limit+=10;render();});render();return true;}
return Object.freeze({filter,readingFor,topicsFor,reviewNotice,aiReviewNotice,renderRow,buildQuestion,checkAnswer,explainAnswer,reviewBatches,createReviewSession,analyzeReviewSession,formatReviewAnalytics,mount});});
