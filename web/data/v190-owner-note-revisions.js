'use strict';
// v1.90: binding owner notes (ACCEPT + note = accept with the note's changes). Each change is keyed by the sheet row
// whose note asked for it. Wording the owner supplied verbatim is applied as given; where Claude had to complete or
// interpret wording, the change is listed in CONFIRM and goes on V190-CONFIRM-SHEET-001 before release.
const SCHEMA='V190-OWNER-NOTE-REVISIONS-1';
// Correction sheets (field meaningZhTW): the owner's preferred Traditional Chinese wording replaces the proposal.
const CORRECTION_ZH=Object.freeze({
 'V190-CORRECTION-SHEET-001#3':'塗抹；粉刷；抹上（灰泥）',
 'V190-CORRECTION-SHEET-001#4':'變濕；被淋濕',
 'V190-CORRECTION-SHEET-001#6':'發燒；發熱',
 'V190-CORRECTION-SHEET-001#8':'睡過頭',
 'V190-CORRECTION-SHEET-001#17':'倍；倍數',
 'V190-CORRECTION-SHEET-001#22':'覺得不好意思的；羞愧的；難為情的',
 'V190-CORRECTION-SHEET-002#4':'非常；極為',
 'V190-CORRECTION-SHEET-002#7':'必要的；不可或缺的',
 'V190-CORRECTION-SHEET-002#8':'過分的；嚴重的；糟糕的；惡劣的',
 'V190-CORRECTION-SHEET-002#20':'普通的；普通列車',
 'V190-CORRECTION-SHEET-002#23':'日式被褥（包含鋪被與蓋被）',
 'V190-CORRECTION-SHEET-002#38':'我（主要為男性使用的較隨意自稱）',
 'V190-CORRECTION-SHEET-002#40':'程度；約……；……左右',
 'V190-CORRECTION-SHEET-003#15':'看得見；可見',
 'V190-CORRECTION-SHEET-003#18':'被找到；被發現',
 'V190-CORRECTION-SHEET-003#20':'大家；所有人',
 'V190-CORRECTION-SHEET-003#28':'不可能的；不合理的；勉強的',
 'V190-CORRECTION-SHEET-003#36':'最；最為',
 'V190-CORRECTION-SHEET-004#1':'烘烤；烤；煎烤',
 'V190-CORRECTION-SHEET-004#4':'烤熟；燒焦；燃燒',
 'V190-CORRECTION-SHEET-004#8':'果然；還是；仍然',
 'V190-CORRECTION-SHEET-004#13':'出口；外銷',
 'V190-CORRECTION-SHEET-004#14':'進口',
 'V190-CORRECTION-SHEET-004#15':'手指；腳趾',
 'V190-CORRECTION-SHEET-004#19':'用途；要辦的事',
 'V190-CORRECTION-SHEET-004#26':'高興；感到喜悅',
 'V190-CORRECTION-SHEET-004#35':'收銀機；收銀台',
 'V190-CORRECTION-SHEET-004#38':'文書處理機；文書處理軟體',
 'V190-CORRECTION-SHEET-004#39':'把水煮沸；加熱（水）',
 'V190-CORRECTION-SHEET-005#1':'沸騰；水開了／水煮開了',
 'V190-CORRECTION-SHEET-005#3':'遺忘的物品；忘了帶走的東西',
 'V190-CORRECTION-SHEET-005#10':'順道拜訪；順路去一趟'});
// Review sheets: field changes to the accepted draft. Keys of a change: pos, en, zh (meanings), exJa, exKana, exEn, exZh.
const REVIEW=Object.freeze({
 'V190-REVIEW-SHEET-001#4':{zh:'不小心（的）；疏忽（的）'},
 'V190-REVIEW-SHEET-001#8':{exZh:'讓我們明確訂定目標。'},
 'V190-REVIEW-SHEET-001#11':{zh:'稍微；少許（較客氣）；片刻；稍等'},
 'V190-REVIEW-SHEET-001#12':{exJa:'道の所々に水たまりがあります。',exKana:'みちの ところどころに みずたまりが あります。'},
 'V190-REVIEW-SHEET-001#13':{pos:'N'},
 'V190-REVIEW-SHEET-001#22':{exJa:'この町では医療体制が十分に整っていません。',exKana:'この まちでは いりょうたいせいが じゅうぶんに ととのって いません。',exEn:'This town lacks an adequate healthcare system.',exZh:'這個城鎮的醫療體系尚不完善。'},
 'V190-REVIEW-SHEET-001#27':{exZh:'明天以前完成是可行的。'},
 'V190-REVIEW-SHEET-001#30':{zh:'會長；董事長（依組織職稱而定）'},
 'V190-REVIEW-SHEET-001#32':{exJa:'父は病気から少しずつ回復しています。',exKana:'ちちは びょうきから すこしずつ かいふくして います。',exEn:'My father is gradually recovering from his illness.',exZh:'父親正逐漸康復。'},
 'V190-REVIEW-SHEET-002#4':{exZh:'首先把基礎牢牢記住吧。'},
 'V190-REVIEW-SHEET-002#9':{exJa:'彼の話には疑いの余地があります。',exKana:'かれの はなしには うたがいの よちが あります。',exEn:'There is room for doubt about his story.',exZh:'他的說法仍有可疑之處。'},
 'V190-REVIEW-SHEET-002#13':{exZh:'我簽了新房間的合約。'},
 'V190-REVIEW-SHEET-002#19':{exJa:'現在、この店は休業しています。',exKana:'げんざい、この みせは きゅうぎょうして います。'},
 'V190-REVIEW-SHEET-002#22':{zh:'當地；實際所在地'},
 'V190-REVIEW-SHEET-002#23':{exZh:'請妥善保護個人資料。'},
 'V190-REVIEW-SHEET-002#24':{exEn:'There are many days with good weather in May.',exZh:'五月天氣好的日子很多。'},
 'V190-REVIEW-SHEET-002#27':{exZh:'這種藥很快就見效。'},
 'V190-REVIEW-SHEET-002#29':{exZh:'這棟房子採用耐震結構。'},
 'V190-REVIEW-SHEET-002#36':{zh:'審理；審判；訴訟（依語境）',exZh:'該案件將於下個月開始審理。'},
 'V190-REVIEW-SHEET-002#37':{exJa:'この作業には三時間かかります。',exKana:'この さぎょうには さんじかん かかります。'},
 'V190-REVIEW-SHEET-003#2':{exEn:'I could see my mother in the distance.'},
 'V190-REVIEW-SHEET-003#6':{exZh:'多虧老師的指導，我才能順利通過考試。'},
 'V190-REVIEW-SHEET-003#11':{exZh:'因為家裡的緣故，後來決定搬家了。'},
 'V190-REVIEW-SHEET-003#13':{exZh:'現在是櫻花盛開的季節。'},
 'V190-REVIEW-SHEET-003#15':{zh:'自己家中；自己的住處'},
 'V190-REVIEW-SHEET-003#16':{exJa:'うちの学校は七月から夏休みです。',exKana:'うちの がっこうは しちがつから なつやすみです。',exEn:'Summer vacation at our school starts in July.',exZh:'我們學校從七月開始放暑假。'},
 'V190-REVIEW-SHEET-003#19':{exJa:'この辺りには住宅が多いです。',exKana:'この あたりには じゅうたくが おおいです。',exEn:'There are many homes in this area.',exZh:'這一帶有許多住宅。'},
 'V190-REVIEW-SHEET-003#25':{zh:'出身地；來自……；畢業於……（依語境）'},
 'V190-REVIEW-SHEET-003#26':{exZh:'這個班的女生很多。'},
 'V190-REVIEW-SHEET-003#27':{exEn:"This shop's products are affordable and good quality."},
 'V190-REVIEW-SHEET-003#32':{exZh:'我向圖書館的工作人員詢問那本書放在哪裡。'},
 'V190-REVIEW-SHEET-003#35':{exJa:'会社に新しい休暇制度ができました。',exKana:'かいしゃに あたらしい きゅうかせいどが できました。',exEn:'The company introduced a new leave system.',exZh:'公司實施了新的休假制度。'},
 'V190-REVIEW-SHEET-003#39':{exZh:'上課時讓我們更積極地發問吧。'},
 'V190-REVIEW-SHEET-003#40':{exZh:'這份工作由我負責。'}});
// Changes where Claude completed or interpreted the owner's wording, plus the requested identity change. Each must be
// confirmed on V190-CONFIRM-SHEET-001 before release (owner rule: identity changes block release until confirmed).
const CONFIRM=Object.freeze([
 Object.freeze({ref:'V190-CORRECTION-SHEET-003#14',masterId:'V001094',kind:'IDENTITY',change:'headword 真中 → 真ん中 (reading まんなか unchanged)',
  why:'Owner note: "Prefer conventional 真ん中 display via controlled identity change; reading まんなか."'}),
 Object.freeze({ref:'V190-REVIEW-SHEET-001#4',kind:'WORDING',change:'meaning zh-TW 不小心；疏忽 → 不小心（的）；疏忽（的）',
  why:'Owner note: "Chinese add 不小心的；疏忽的". Claude merged the adjectival forms into one wording.'}),
 Object.freeze({ref:'V190-REVIEW-SHEET-002#13',kind:'WORDING',change:'example zh-TW 我簽了新房間的租約。 → 我簽了新房間的合約。',
  why:'Owner note: the Japanese does not say rental. Claude chose 合約 instead of 租約.'}),
 Object.freeze({ref:'V190-REVIEW-SHEET-003#16',kind:'WORDING',change:'example 七月から夏休みです。 → うちの学校は七月から夏休みです。 (with kana and both translations)',
  why:'Owner note: no universal calendar claim. Claude limited the statement to "our school".'})]);
// Notes recorded as teaching guidance (no text change now): kept for v1.90 usage-note drafting.
const GUIDANCE_PATTERN=/Retain N identity and document applicable する construction separately|teach|Teach|record ADV capability|Retain sense-specific|do not teach/;
module.exports=Object.freeze({SCHEMA,CORRECTION_ZH,REVIEW,CONFIRM,GUIDANCE_PATTERN});
