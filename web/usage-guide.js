// How to use this app: the learner's guide to the app itself (Help / Reference stays the Japanese-learning content).
// Figures come from the unit study engine and the learner's own settings, so the guide cannot drift from the behaviour.
(function(){
'use strict';
const E=globalThis.JapaneseUnitStudyEngine,view=document.querySelector('#guideView'),root=document.querySelector('#guide');
if(!E||!root||typeof root.addEventListener!=='function')return;
const lang=()=>document.querySelector('#locale').value||'zh-TW';
const G=(zh,en)=>lang()==='en'?en:lang()==='bi'?`${zh}<span class="ug-en">${en}</span>`:zh;
const H=(zh,en)=>lang()==='en'?en:lang()==='bi'?`${zh} / ${en}`:zh;
function settings(){try{return E.normalize(JSON.parse(localStorage.getItem('japanese-engine-unit-study-v1'))).settings;}catch(_){return E.empty().settings;}}
const table=(head,rows)=>`<div class="ug-scroll"><table class="ug-table"><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${r[0]}</th>${r.slice(1).map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const list=(tag,items)=>`<${tag}>${items.map(x=>`<li>${x}</li>`).join('')}</${tag}>`;
const section=(id,title,body)=>`<section class="panel ug-section" id="ug-${id}"><h2>${title}</h2>${body}</section>`;
const goTo=(tab,label)=>`<button type="button" class="us-btn" data-go="${tab}">${label}</button>`;

function render(){
  const s=settings(),P=E.PACE,gaps=E.OFFSETS.join(lang()==='en'?', ':'、'),pct=x=>Math.round(x*100)+'%';
  document.querySelector('#guideTitle').textContent=H('使用說明','How to use this app');
  root.innerHTML=
  section('start',H('快速開始','Quick start'),list('ol',[
    G('打開「單元」，按現在這個時段的「開始」。','Open Units and press Start on the session marked "now".'),
    G('看新單字：讀出聲音，聽發音，看例句。還不熟就按「還不會，我要學」，等一下會考你。','Look at each new word: say it aloud, play the sound and read the example. If it is new to you, press "Not yet, teach me" and you will be tested on it soon.'),
    G('出現中文時，先自己說出日文，再按「看答案」。','When you see a meaning, say the Japanese first, then press Show answer.'),
    G('誠實選「忘了」、「想很久」或「記得」。App 會依此安排下次複習。','Choose Forgot, Slow or Got it honestly. The app uses this to plan the next review.'),
    G('晚上再回來做第二節，隔天重複。','Come back in the evening for the second session, then repeat the next day.')
  ])+`<div class="us-row">${goTo('units',H('前往單元學習','Go to Units'))}</div>`)
  +section('day',H('每天怎麼做最有效','The best daily routine'),table([H('時段','Session'),H('內容','What you do')],[
    [H('早上','Morning'),G('一半的複習，加上第一批新單字。','Half of the reviews and the first group of new words.')],
    [H('晚上','Evening'),G('其餘的複習和新單字，並再考一次早上學的新單字。','The rest of the reviews and new words, plus a retest of the morning\'s new words.')]
  ])+list('ul',[
    G('每天做一點，比週末一次做很多有效。','A little every day works better than a lot at the weekend.'),
    G('時間不夠時，先做複習。每一節都從複習開始，所以做到一半停下來也沒關係，已作答的都會保存。','Short of time? Do the reviews first. Every session starts with them, so you can stop part-way; the answers you gave are saved.'),
    G('下午 2 點前算早上。每天在凌晨 4 點換日，所以深夜學習仍算前一天。','Morning lasts until 2 pm. The study day changes at 4 am, so late-night study counts for the day before.')
  ]))
  +section('kanji',H('漢字和假名','Kanji and kana'),list('ul',[
    G('每個單字都會同時顯示漢字和假名。','Every word shows its kanji and its kana.'),
    G('大字是日本人平常的寫法。如果大字是假名，下面標示「漢字」的寫法主要供你認識，自己寫的時候用假名就好。','The large text is the usual spelling. When that is kana, the form marked Kanji is mainly for recognition; write the word in kana yourself.'),
    G('擬聲詞、多數外來語等沒有常用漢字的字，會註明「沒有常用的漢字寫法」。','Words without one, such as sound words and most loanwords, say "No common kanji form".')
  ]))
  +section('grade',H('三個評分按鈕','The three answer buttons'),table([H('按鈕','Button'),H('什麼時候按','When to press it'),H('下次複習','Next review')],[
    [H('忘了','Forgot'),G('想不起來，或說錯了。','You could not recall it, or you were wrong.'),G('明天，並從頭開始間隔。','Tomorrow, and the gaps start again.')],
    [H('想很久','Slow'),G('答對了，但超過約 5 秒，或不太確定。','Right, but it took more than about 5 seconds or you were unsure.'),G('同樣的間隔再一次。','The same gap once more.')],
    [H('記得','Got it'),G('很快就答對，讀音也正確。','Right and quick, including the reading.'),G('進到下一個較長的間隔。','The next, longer gap.')]
  ])+`<p>${G('不確定時選「想很久」。評分太寬鬆，單字會太晚回來，反而容易忘記。','If in doubt, choose Slow. Grading too kindly brings words back too late, and you forget them.')}</p>`
   +`<p>${G('考新單字時只有「忘了」和「記得」。按錯了可以用「取消上個答案」重做那一題。','Tests of new words have only Forgot and Got it. Pressed the wrong one? "Undo last answer" lets you redo that card.')}</p>`
   +`<p>${G('想再看前面的單字，按「上一張」。學新單字時，可以用「上一張」和「下一張」隨意來回看，也可以改變「已經會了」或「還不會」的選擇。沒有選就按「下一張」，會當作還不會，等一下會考你。考試時，「上一張」會略過馬上要考的單字，以免先看到答案；「下一張」是先跳過這題，過幾張會再出現。看到答案後要先評分，才能到下一張。','To see earlier words again, press Back. While learning new words you can use Back and Next freely, and change your choice of "I know it" or "Not yet". Pressing Next without choosing counts as "Not yet", so you will be tested on the word soon. During a test, Back leaves out words you are about to be tested on, so you do not see the answer first. Next skips the card for now, and it returns a few cards later. Once you have seen the answer, grade it to move on.')}</p>`)
  +section('extra',H('想多練習時','When you want more practice'),table([H('選擇','Option'),H('說明','What it does')],[
    [H('再練習今天的難字','Practise today\'s difficult words'),G('只練今天忘了或想很久的字，想練幾次都可以，不影響正確率和複習日期。隔幾小時再練，比馬上練有效。','Only the words you missed or found slow today, as often as you like. It does not change your score or review dates. A few hours later works better than straight away.')],
    [H(`多學 ${E.EXTRA.words} 個新單字`,`Learn ${E.EXTRA.words} more new words`),G(`兩節都完成後才會出現。正確率 ${pct(E.EXTRA.minRate)} 以上時，一天最多 ${E.EXTRA.maxPerDay} 次；還沒有足夠紀錄時，一天 ${E.EXTRA.maxBeforeScore} 次。明天的複習太多時不會出現。`,`Appears when both sessions are finished: up to ${E.EXTRA.maxPerDay} times a day with a score of ${pct(E.EXTRA.minRate)} or higher, or ${E.EXTRA.maxBeforeScore} time a day until you have enough answers for a score. It is not offered when tomorrow already has too many reviews.`)]
  ])+`<p>${G(`晚上那一節可以提早做，但最好和早上隔 ${E.RETEST_GAP_HOURS} 小時以上。App 不提供提前做明天的複習，因為中間的間隔正是記住的關鍵。`,`You can do the evening session early, but leave at least ${E.RETEST_GAP_HOURS} hours after the morning. The app does not offer tomorrow's reviews today, because the gap is what makes them work.`)}</p>`)
  +section('gaps',H('單字什麼時候會回來','When words come back'),
    `<p>${G(`一直答對的單字，會在學習後第 ${gaps} 天複習，之後就完成了。`,`A word you keep getting right is reviewed ${gaps} days after you learned it. Then it is finished.`)}</p><p>${G('每個單字各自計算。忘了一個字，不會影響同單元的其他字。','Each word has its own dates. Missing one word does not affect the rest of its unit.')}</p>`)
  +section('pace',H('為什麼新單字的數量會變','Why the number of new words changes'),s.auto?table([H('你的情況','Your situation'),H('新單字','New words')],[
    [G(`最近 ${P.windowDays} 天正確率低於 ${pct(P.pauseBelow)}`,`Score below ${pct(P.pauseBelow)} over the last ${P.windowDays} days`),G(`最多暫停 ${P.maxPauseDays} 天，之後每天少 ${P.step} 個（最少 ${P.min} 個）。`,`Pause for up to ${P.maxPauseDays} days, then ${P.step} fewer a day (never fewer than ${P.min}).`)],
    [G(`${pct(P.pauseBelow)} 到 ${Math.round(P.raiseFrom*100)-1}%`,`${pct(P.pauseBelow)} to ${Math.round(P.raiseFrom*100)-1}%`),G('維持不變。','No change.')],
    [G(`${pct(P.raiseFrom)} 以上，且複習量不太多`,`${pct(P.raiseFrom)} or higher, with a manageable load`),G(`同一速度滿一週後多 ${P.step} 個，上限 ${s.maxTarget} 個。`,`${P.step} more after a week at the same pace, up to ${s.maxTarget}.`)],
    [G(`一天的總量會超過 ${s.maxDaily} 個`,`The day would go over ${s.maxDaily} words`),G('當天減少，有時是 0。','Fewer that day, sometimes none.')]
  ])+`<p>${G(`前 ${P.minAnswers} 次複習之前不會調整。目前設定是每天 ${s.target} 個。`,`Nothing changes until you have answered ${P.minAnswers} reviews. Your setting is now ${s.target} a day.`)}</p>`
   :`<p>${G(`你已關閉自動調整，所以固定每天 ${s.target} 個。`,`Automatic adjustment is off, so you get ${s.target} a day.`)}</p>`)
  +section('known',H('已經會的單字','Words you already know'),list('ul',[
    G('新單字出現時按「已經會了」，今天就不學這個字，App 會換另一個新單字給你。','When a new word appears, press "I know it" to skip it today; the app gives you another new word instead.'),
    G('猶豫的話，選「還不會，我要學」。漢字看得懂但讀不出來，也算還不會。','If you hesitate, choose "Not yet, teach me". Understanding the kanji without knowing the reading also counts as not yet.'),
    G('也可以在「單元列表」先標記單字或整個單元，這樣開始得更快。','Or open All units and mark words, or a whole unit, before you start. This is the fastest way to skip the basics.'),
    G(`標記的單字在 ${E.KNOWN_CHECK_DAYS} 天後會確認一次。只標記讀音和意思都確定的字。`,`Each marked word is checked after ${E.KNOWN_CHECK_DAYS} days. Mark only words whose reading and meaning you are sure of.`)
  ]))
  +section('missed',H('如果漏掉了','If you miss a session or a few days'),list('ul',[
    G('漏掉早上：晚上會包含早上的複習；早上的新單字改天再學，不會累積。','Missed the morning: the evening includes its reviews. Its new words wait for another day and do not pile up.'),
    G(`漏掉幾天：到期的複習會留著，每天最多 ${s.maxDaily} 個，最不熟的先出現。照常每天做，就會慢慢追上。`,`Missed several days: the reviews wait for you, at most ${s.maxDaily} a day, weakest words first. Keep your normal routine and you will catch up.`)
  ]))
  +section('settings',H('值得試試的設定','Settings worth trying'),list('ul',[
    G('「輸入日文」：比較慢，但能看出讀音是否真的記得。適合用電腦學習時。','Type the Japanese: slower, but it shows whether you really know the reading. Best on a computer.'),
    G('「題目方向」選「混合」：同時練習看懂和說出來。','Card direction, Mixed: practises both understanding and producing the word.'),
    G('「片假名旁顯示平假名」：熟悉片假名後可以關閉。','Show hiragana for katakana: turn it off once katakana is easy for you.'),
    G('「例句朗讀速度」：預設是慢；聽習慣後可以逐步調快。','Example sentence speed: slow by default. Raise it step by step as your listening improves.'),
    G('電腦鍵盤：Enter 按下深色按鈕；看到答案後，1 是忘了，2 是想很久，3 是記得。左右方向鍵是上一張和下一張。','Keyboard: Enter presses the dark button. Once the answer is showing, 1 is Forgot, 2 is Slow and 3 is Got it. The left and right arrows are Back and Next.')
  ]))
  +section('backup',H('保護你的進度','Keep your progress safe'),`<p><strong>${G('進度只存在這台裝置的這個瀏覽器。清除瀏覽資料會刪除進度，換裝置也不會自動同步。','Progress is stored only in this browser on this device. Clearing browsing data deletes it, and it does not sync to other devices.')}</strong></p>`+list('ul',[
    G('每週一次：「單元」→「設定與備份」→「下載備份」。','Once a week: Units, then Settings and backup, then Download backup.'),
    G('換裝置：在新裝置用「從檔案還原」。還原會取代那裡原有的進度，所以一次只在一台裝置上學習。','Changing device: use Restore from a file on the new one. It replaces the progress there, so study on one device at a time.')
  ]))
  +section('tabs',H('其他分頁','The other tabs'),table([H('分頁','Tab'),H('用途','Use it to')],[
    ['Vocabulary',G('查單字；點一下看例句和變化形。','Look up a word; open it for examples and its forms.')],
    ['Help / Reference',G('查文法和變化規則。','Read about grammar and conjugation rules.')],
    ['Practice',G('練習動詞與形容詞的變化及文法；「情境練習」透過具體情境練習文法句型。搭配單元學習效果更佳。','Practise verb and adjective forms and grammar. Use Context drills to practise grammar patterns in specific situations. These exercises work best alongside the Units.')],
    ['Learn',G('10 題的單字、變化和文法混合練習。','Do a mixed set of 10 on vocabulary, forms and grammar.')],
    ['Progress',G('只顯示 Practice 和 Learn 的紀錄。單元學習的進度在「單元」。','See results from Practice and Learn only. Unit progress is shown in Units.')],
    ['Draft Preview',G('尚未核准的草稿單字，平常學習可以略過。','Draft words not yet approved. Skip this for normal study.')]
  ])+`<p>${G('建議：每天先完成「單元」，有時間再用 Practice 練變化和文法。','Suggested order: finish Units each day, then use Practice for forms and grammar if you have time.')}</p>`)
  +section('trouble',H('常見問題','Common problems'),list('ul',[
    G('沒有聲音：檢查音量，並確認裝置已安裝日文語音。','No sound: check the volume, and that your device has a Japanese voice installed.'),
    G('答案意思相同但不是這個字：按「提示」看第一個假名和字數。','Another word has the same meaning: press Hint for the first kana and the length.'),
    G('改了每天的新單字卻沒有變：新設定從明天開始。','You changed the daily number and nothing happened: it starts tomorrow.')
  ]));
}
root.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)document.querySelector(`.tabs button[data-view="${b.dataset.go}"]`).click();});
document.querySelectorAll('.tabs button[data-view]').forEach(b=>b.addEventListener('click',()=>{
  view.hidden=b.dataset.view!=='guide';if(!view.hidden){render();scrollTo(0,0);}
}));
document.querySelector('#locale').addEventListener('change',()=>{if(!view.hidden)render();});
})();
