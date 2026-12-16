'use strict';
// v2.80 F28-005: binding owner notes on V280-REVIEW-SHEET-001–004. Same structure and shared code as v2.20–v2.70
// (effective-entries-pipeline.js): REVIEW (owner wording applied as given), CONFIRM (changes Claude completed or
// interpreted; each applies only after an owner ACCEPT on V280-CONFIRM-SHEET-NNN), GUIDANCE (teaching points recorded
// for a later release).
// 2026-12-16: all 150 rows returned ACCEPT, every row with a note. 30 "Accept with correction" notes give the new wording,
// applied as given below. Most other notes confirm the draft or clarify without asking for a change. Three clarifications
// ask for a change without giving its wording (バレンタインデー, ホームステイ) or give a reading Claude questions (1パック):
// those go on V280-CONFIRM-SHEET-001.
const SCHEMA='V280-OWNER-NOTE-REVISIONS-1';
const R=(sheet,row)=>'V280-REVIEW-SHEET-00'+sheet+'#'+row;
const F=Object.freeze;
const REVIEW=F({
 [R(1,7)]:F({exJa:'この店は商品がバラエティに富んでいます。',exKana:'この みせは しょうひんが バラエティに とんで います。'}),
 [R(1,20)]:F({exJa:'スーパーで卵を1パック買いました。',exKana:'スーパーで たまごを いちパック かいました。',exEn:'I bought a pack of eggs at the supermarket.',exZh:'我在超市買了一盒雞蛋。'}),
 [R(1,30)]:F({en:'green bell pepper (typically the small green Japanese variety)',zh:'青椒（通常指綠色甜椒）'}),
 [R(1,31)]:F({zh:'耳環（需穿耳洞佩戴）；穿孔飾品',exZh:'我戴著耳環。'}),
 [R(1,33)]:F({zh:'西式炊飯；皮拉夫（用高湯等調味的米飯）',exZh:'我把冷凍的西式炊飯加熱後吃了。'}),
 [R(1,37)]:F({zh:'資料夾（文件夾）；檔案',exJa:'書類をファイルに入れて保管しました。',exKana:'しょるいを ファイルに いれて ほかん しました。',
  exEn:'I put the documents in a folder for safekeeping.',exZh:'我把文件放進資料夾裡收好。'}),
 [R(2,5)]:F({exZh:'我會穿正式服裝去參加婚禮。'}),
 [R(2,6)]:F({exZh:'飛到東京大約需要三個小時。'}),
 [R(2,9)]:F({zh:'自由的；免費的；自由接案的；有空的',exZh:'她是自由接案的攝影師。'}),
 [R(2,11)]:F({en:'freeter; person (typically a young adult) relying on part-time or temporary jobs rather than regular employment',
  zh:'飛特族；以兼職或臨時工作維生的人（通常指年輕人）'}),
 [R(2,14)]:F({zh:'片語；短句；（音樂）樂句',exZh:'這首歌的一小段一直在我腦海中揮之不去。'}),
 [R(2,16)]:F({en:'wood or wood-style flooring (as opposed to tatami)',zh:'木地板；木質地板',exEn:'This room has wood or wood-look flooring rather than tatami mats.',
  exZh:'這個房間鋪的是木質地板，而不是榻榻米。'}),
 [R(2,29)]:F({zh:'星象館；天文劇場；星象投影設備',exZh:'我帶孩子去了星象館。'}),
 [R(2,37)]:F({en:'healthy; healthful (especially food or lifestyle)',zh:'健康的；有益健康的（尤指飲食或生活方式）'}),
 [R(2,38)]:F({exZh:'每週有居家照護員到我祖母家兩次。'}),
 [R(3,5)]:F({zh:'保母；臨時到府照顧孩童的人',exZh:'晚上把孩子交給保母照顧後就出門了。'}),
 [R(3,14)]:F({zh:'老闆；主管；頭目（口語）',exZh:'我們主管很嚴格，但人很好。'}),
 [R(3,16)]:F({exEn:'I volunteer to clean the park on weekends.',exZh:'週末我會當志工，幫忙打掃公園。'}),
 [R(3,17)]:F({zh:'姿勢；擺出的姿勢；暫停（如錄音或播放）',exZh:'要拍照了，請擺個姿勢。'}),
 [R(3,23)]:F({exZh:'壽司在國外也是很受歡迎的料理。'}),
 [R(3,25)]:F({zh:'人造奶油；瑪琪琳',exZh:'我在麵包上抹了人造奶油。'}),
 [R(3,27)]:F({en:'doing things at one’s own pace',zh:'按自己的步調行事（有時含不受他人影響的語氣）'}),
 [R(3,31)]:F({zh:'魔術；麥克筆（源自商標名）'}),
 [R(3,37)]:F({exEn:'I looked up the route using the map on my phone.',exZh:'我用手機地圖查路線。'}),
 [R(3,38)]:F({en:'nail polish; application of nail polish',zh:'指甲油；塗指甲油'}),
 [R(4,10)]:F({zh:'香瓜；哈密瓜（通常指網紋甜瓜等）',exZh:'我去探病時帶了一顆香瓜。'}),
 [R(4,11)]:F({exZh:'比賽中，心理韌性很重要。'}),
 [R(4,12)]:F({en:'morning breakfast set/service (especially in cafés); morning (in compounds)',zh:'（咖啡店的）早餐套餐；早晨（常用於複合詞）'}),
 [R(4,24)]:F({exJa:'彼とは高校時代からライバルです。',exKana:'かれとは こうこう じだいから ライバルです。'}),
 [R(4,25)]:F({zh:'現場演出；演唱會；現場直播'})
});
// Notes that point to a change without giving its wording: Claude completed it; each applies only once confirmed.
const CONFIRM=F([
 {ref:R(1,9),kind:'WORDING',change:'バレンタインデー: English meaning 「Valentine\'s Day (in Japan, typically women give chocolate)」 → 「Valentine\'s Day (in Japan, traditionally it is mostly women who give chocolate)」; zh-TW 「情人節（在日本通常是女性送巧克力）」 → 「情人節（在日本傳統上多由女性送巧克力）」',
  why:'Your note: "Keep the cultural note as a traditional tendency in Japan, not an expectation that all women give chocolate." Claude wrote the new meanings.',
  apply:{en:'Valentine\'s Day (in Japan, traditionally it is mostly women who give chocolate)',zh:'情人節（在日本傳統上多由女性送巧克力）'}},
 {ref:R(3,9),kind:'WORDING',change:'ホームステイ: zh-TW meaning 「寄宿家庭；住在當地家庭」 → 「住在寄宿家庭；在當地家庭寄宿」',
  why:'Your note: "ホームステイ denotes staying with a host family, not the host family itself; prefer 住在寄宿家庭 as the primary action/situation gloss." Claude wrote the second gloss.',
  apply:{zh:'住在寄宿家庭；在當地家庭寄宿'}},
 {ref:R(1,20),kind:'WORDING',change:'パック: example reading 「スーパーで たまごを いちパック かいました。」 → 「スーパーで たまごを ひとパック かいました。」',
  why:'Your note gives the example 卵を1パック買いました with the reading いちパック. Claude suggests ひとパック, the more usual reading of 1パック; いちパック is also heard. Reply REVISE to keep いちパック.',
  apply:{exKana:'スーパーで たまごを ひとパック かいました。'}}
]);
const CONFIRM_REPLY=F({});
const GUIDANCE_PATTERN=/\b(Teach|teach|Distinguish|Link|Recognize|Explain|Contrast|contrast|compare)\b/;
module.exports=F({SCHEMA,REVIEW,CONFIRM,CONFIRM_REPLY,GUIDANCE_PATTERN});
