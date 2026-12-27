# 百分之百的你與我｜改版與驗收紀錄

## v4 修改

四疊定名為「淺談 I」、「暢聊 II」、「深入 III」、「知心 IV」。中文名稱為主，羅馬數字小字為輔。選牌、導覽、切換、題卡、剩餘張數、洗牌、紀錄和無障礙標籤共用同一組名稱。

### 提問與閱讀

- [完整題單與逐題修改紀錄](FINAL_QUESTIONS.md) 列出四疊各 25 題，並以「談心」標出依業主補充原則調整的項目。原有 100 題中，12 題保留、80 題原位改寫、4 題換層改寫、4 題刪除，另補 4 題。每張卡只問「你」一個問題。
- 原 I-4 移至 III-9，改為「你平常都怎麼表達愛？」。III-6 從收到關懷的經驗切入。原 I-5、I-6、III-9 移至 II-14、II-22、II-25，取代原本談花費、開課和交換行程的三題。淺談補入雨天、書店和一天裡喜歡的片刻。原 III-8 和 IV-3 重複，改以獨處的需要取代 III-8。
- 「怎麼聊」邀請想說的人開口，聽完也能分享自己的答案，或把答案留給自己。移除順序標示、判斷函式、對話圖示及相關樣式。
- 翻面減少晃動，卡片轉正時題目漸顯。卡面保留紙色、金線和波紋，題文置中，增加行距。題卡與紀錄優先在逗點換行，較長的句子再按詞組斷行。更新本機明體與兩種黑體的字型子集。
- [題庫](cards.json) 仍只含 `level` 和 `q`。題號已有異動，v4 使用獨立的 `amaibear.you-and-me.v4` 儲存進度和紀錄，首次開啟從完整四疊開始。舊資料留在原鍵，避免用舊索引顯示錯題。

### v4 驗收

透過本機 HTTP 伺服器，以 Playwright 驅動 Chrome。為方便比對，兩種尺寸的截圖採用相同的四道題，以正常動畫翻面。另以網站原有的隨機抽題功能驗證完整題庫。

| 畫面 | 390×844 | 1440×900 |
| --- | --- | --- |
| 選牌區 | [手機](_shots/v4-mobile-01-decks.png) | [桌機](_shots/v4-desktop-01-decks.png) |
| 淺談 I，第 21 題 | [手機](_shots/v4-mobile-02-draw-I.png) | [桌機](_shots/v4-desktop-02-draw-I.png) |
| 暢聊 II，第 25 題 | [手機](_shots/v4-mobile-03-draw-II.png) | [桌機](_shots/v4-desktop-03-draw-II.png) |
| 深入 III，第 9 題 | [手機](_shots/v4-mobile-04-draw-III.png) | [桌機](_shots/v4-desktop-04-draw-III.png) |
| 知心 IV，第 8 題 | [手機](_shots/v4-mobile-05-draw-IV.png) | [桌機](_shots/v4-desktop-05-draw-IV.png) |
| 今天聊過 | [手機](_shots/v4-mobile-06-history.png) | [桌機](_shots/v4-desktop-06-history.png) |
| 怎麼聊 | [手機](_shots/v4-mobile-07-how.png) | [桌機](_shots/v4-desktop-07-how.png) |

- 兩種尺寸各隨機抽完 100 題，核對題文、牌疊、剩餘張數、換疊和紀錄，沒有漏題或重複。題單逐字符合題庫，修改紀錄涵蓋所有原題和新題。去除標點與空白後，仍有 100 個不同的問句。
- 25 組尺寸檢查首頁與抽卡介面，另以 30 組尺寸檢查 100 題在一般及放大展示的排版。沒有橫向捲動、文字遮擋、主控台錯誤或未捕捉的例外。
- 驗證下一張、翻面途中返回、洗牌、全螢幕、回看、重載和舊版資料隔離。另以 320×568 模擬減少動態效果、停用 WebGL、不可用的本機儲存及缺少分詞功能，仍能抽卡、回看和洗牌。

## v3 修改

四疊開始使用中文名稱。選牌區和題卡用襯線字突出中文名稱，右側以較小的金色羅馬數字標示編號，兩旁保留金色細線。第三疊於 v4 更名，舊截圖保留當時的名稱。

- 導覽、玩法說明、抽卡切換列、題卡、剩餘張數、抽完提示、洗牌確認和「今天聊過」共用選牌區的名稱與編號。選牌、抽卡、換疊和洗牌按鈕的無障礙標籤也會讀出對應牌疊。
- 在既有 Noto Serif TC 粗體子集補入「淺、談、暢」，核對原有 634 個字元的輪廓和字寬均未改變。
- 保留 `cards.json` 的 100 道題目、順序及 `level` 欄位，檔案修改前後的 SHA-256 相同。沿用原本的進度和紀錄。

### v3 驗收

透過本機 HTTP 伺服器，以 `/Users/mike/gemini-video/node_modules/playwright` 和 `chromium.launch({channel:'chrome'})` 測試。下列兩種尺寸都以正常動畫逐疊抽卡並截圖。

| 畫面 | 390×844 | 1440×900 |
| --- | --- | --- |
| 選牌區 | [手機](_shots/v3-mobile-01-decks.png) | [桌機](_shots/v3-desktop-01-decks.png) |
| 淺談 I | [手機](_shots/v3-mobile-02-draw-I.png) | [桌機](_shots/v3-desktop-02-draw-I.png) |
| 暢聊 II | [手機](_shots/v3-mobile-03-draw-II.png) | [桌機](_shots/v3-desktop-03-draw-II.png) |
| 第三疊 III | [手機](_shots/v3-mobile-04-draw-III.png) | [桌機](_shots/v3-desktop-04-draw-III.png) |
| 知心 IV | [手機](_shots/v3-mobile-05-draw-IV.png) | [桌機](_shots/v3-desktop-05-draw-IV.png) |
| 今天聊過 | [手機](_shots/v3-mobile-06-history.png) | [桌機](_shots/v3-desktop-06-history.png) |
| 玩法說明 | [手機](_shots/v3-mobile-07-how.png) | [桌機](_shots/v3-desktop-07-how.png) |

- 檢查 25 組視窗尺寸的首頁與抽卡頁，未見橫向捲動、按鈕文字溢出或主控台錯誤。390 像素寬時，四個切換按鈕同列，文字左右各至少留出 13 像素。
- 兩種指定尺寸各抽完 100 題，逐題核對原文、牌疊和剩餘張數，均無重複。驗證換疊、洗牌、紀錄回看、全螢幕展示及重新載入後的進度。

## v2 修改

1. 導覽列、選牌區、抽卡按鈕列、題卡、剩餘張數、洗牌確認、玩法與「今天聊過」統一使用 I、II、III、IV。移除原有評級符號及介面上的星形裝飾，保留四幅燙金牌背插畫。
2. 依 MK 提供的 JPG，以 SVG 路徑與橢圓描出 A 形熊頭、白色圓眼鏡和 M 形鬍子。外底透明，主色為 `#12306f`。首頁、抽卡頁與分頁圖示共用 [mark.svg](assets/mark.svg)。
3. 選牌區以「想從哪一疊聊起？」為標題，每張牌背下只留羅馬數字，可直接選牌，不指定情境或順序。
4. [題庫](cards.json) 共 100 題。每疊先保留原題，再放新題。[新增 67 題審閱表](_new_questions.md) 的編號與每疊題庫位置一致。新進度使用 `amaibear.you-and-me.v2`，保留讀寫例外處理，舊版進度不會被讀入或覆蓋。
5. 封面標語為「有些話，從一張卡開始」，末尾無句號。
6. 網頁標題、描述、字標、封面和頁尾均使用「百分之百的你與我」，英文手寫副標為「100% You & Me」。390×844 封面將「你與我」獨立成行，較矮的直式手機則使用單行。補齊本機字型子集，調整題卡斷行。
7. 頁尾海景上方加入產品名與英文版權聲明「© 2026 AmaiBear Studio. All rights reserved.」。

| 牌疊 | 牌背 | 原題 | 新題 | 合計 | 當時的全體題 |
| --- | --- | ---: | ---: | ---: | ---: |
| I | 橙金日出 | 6 | 19 | 25 | 10 |
| II | 松綠白鶴 | 9 | 16 | 25 | 2 |
| III | 深海躍鯨 | 10 | 15 | 25 | 2 |
| IV | 靛藍彎月 | 8 | 17 | 25 | 0 |
| **總計** | | **33** | **67** | **100** | **14** |

### v2 驗收

透過本機 HTTP 伺服器，以 `/Users/mike/gemini-video/node_modules/playwright` 的 `chromium.launch({channel:'chrome'})` 執行。截圖與審閱表依專案設定保存在本機。

| 畫面 | 390×844 | 1440×900 |
| --- | --- | --- |
| 首屏 | [手機](_shots/v2-mobile-01-home.png) | [桌機](_shots/v2-desktop-01-home.png) |
| 選牌區 | [手機](_shots/v2-mobile-02-decks.png) | [桌機](_shots/v2-desktop-02-decks.png) |
| 翻面後 | [手機](_shots/v2-mobile-03-draw.png) | [桌機](_shots/v2-desktop-03-draw.png) |
| 頁尾 | [手機](_shots/v2-mobile-04-footer.png) | [桌機](_shots/v2-desktop-04-footer.png) |
| 關閉 WebGL | [CSS 3D 備援](_shots/v2-mobile-05-fallback.png) | — |

- 依 `_brand/cards_orig33.json` 比對原題文字、對應牌疊和各疊原始順序，33 題全數相符。審閱表與題庫的 67 道新題逐字一致。100 題去除空白與標點後也無重複。
- 實際抽完四疊各 25 張。逐題核對題目、牌疊與回答提示，無漏題或重複。抽完前 8 張後重新載入並核對紀錄。洗牌後再抽完 IV 的 25 張，仍無重複。
- 預先寫入舊版進度後，確認新版從 I 的 25 張開始，當天紀錄為空。抽一張再重新載入後剩 24 張，舊版資料維持原樣。
- 以正常動態效果操作導覽、牌背、換牌、全螢幕展示、歷史回看、洗牌取消與確認、回首頁和頁尾入口。測試跨分頁更新、換日、換牌途中退出。未偵測到主控台錯誤或未捕捉的例外。
- 首頁檢查 215 組視窗尺寸。另以 30 組尺寸檢查 100 題在一般與放大展示時的文字區域，未見橫向捲動或題目與提示重疊。
- 390×844 停用 WebGL 後以觸控操作備援牌堆。320×568 同時停用 WebGL、阻擋本機儲存並啟用減少動態效果，仍能抽卡、回看、展示和洗牌。
- 搜尋網站原始碼、題庫和審閱表，未找到舊產品名稱、舊英文副標、評級符號或禁用品牌。搜尋舊牌疊名稱時，唯一命中的是 III 第 6 題原句中的動詞，已按要求逐字保留。

## 設計

「有些話，從一張卡開始」以海邊晨光、遠方海平線和金色版畫串起首頁與抽卡畫面。手機直式先讀到標語，再看到展開的牌堆和拇指可按的「開始抽卡」。寬螢幕讓牌堆和標題左右並排。往下捲動可看朋友相聚的故事、四疊卡與「怎麼聊」。

- 首頁以 WebGL 2 繪製有厚度的圓角牌身、斜切邊、紙紋、隨角度移動的箔光和柔和投影。可拖曳牌堆改變視角，點一下進入抽卡。靜止後停止 WebGL 重繪，輕微浮動交給 CSS。若沒有 WebGL 2 或繪圖環境中斷，自動使用 CSS 3D 牌堆。
- 抽卡畫面用 CSS 3D 和 Web Animations API 做疊牌、抽出、翻面和洗牌。翻面落定後移除透視，以可選取的文字顯示題目。系統開啟減少動態效果時，跳過動畫與視差。
- 按「開始抽卡」預選上次使用的牌疊，初次預選淺談 I。也可在「想從哪一疊聊起？」直接點選牌背。點牌背或「抽一張」就能讀到問題。「下一張」會從該疊未抽過的題目中隨機取一題。
- 「今天聊過」依本機日期記錄，以最近一題為先。可點紀錄重新展示，回看不會消耗新卡。換日後當天紀錄重新開始，各疊已抽進度繼續保留。「重新洗牌」經確認後只重設當前牌疊，仍保留今天的紀錄。
- 「全螢幕展示」將題卡置中放大。瀏覽器允許時會進入原生全螢幕，否則改用整個網頁可視範圍。「結束展示」或 Escape 可返回原題。

## 靜態檔案

| 檔案 | 內容 |
| --- | --- |
| `index.html` | 頁面入口、介紹、抽卡、歷史紀錄與操作對話框 |
| `style.css` | 字型、首頁、導覽、圖文與備援牌堆 |
| `table.css` | 抽卡、翻面、展示及小螢幕版面 |
| `fan.js` | 原生 WebGL 2 網格、光影著色器、視差與備援 |
| `app.js` | 載入題庫、抽題、文字斷行、狀態、歷史和操作動畫 |
| `cards.json` | 唯一題庫，依 I、II、III、IV 排列，共 100 題 |
| `assets/mark.svg` | 透明底深藍熊頭標誌與分頁圖示 |
| `assets/sea.webp`、`assets/cards.webp`、`assets/friends.webp` | 海景、四款牌背共用貼圖、故事插畫 |
| `assets/*.woff2`、`assets/OFL.txt` | Google Fonts 字型子集與授權文字。使用 Noto Serif TC、Noto Sans TC、Allura、Cormorant Garamond |
| `_shots/` | 本機驗收截圖，依專案既有設定排除於版本控制之外 |

可將入口、兩份 CSS、兩份 JS、題庫及整個 `assets/` 放在同一靜態網站根目錄，保留相對路徑。無需建置、外部函式庫、追蹤碼或第三方網路請求。保留既有 `.nojekyll`。本機可在專案目錄執行 `python3 -m http.server 8349 --bind 127.0.0.1`，再開啟 [本機預覽](http://127.0.0.1:8349/)。直接以檔案方式打開 HTML 可能會被瀏覽器阻擋讀取題庫。

## v1 驗收紀錄

以下為首次上線前的測試，原有截圖依當時版本保留。牌疊在本紀錄中以現行編號表示。

使用 `/Users/mike/gemini-video/node_modules/playwright`，執行 `chromium.launch({channel:'chrome'})`，透過本機 HTTP 伺服器開啟網頁。另用有視窗的 Chrome 確認原生全螢幕。

1. 以 390×844 和 1440×900 開啟並截圖檢查。實際點擊導覽、首尾的開始抽卡、牌背、四疊選項、下一張、歷史回看、重新洗牌與確認、全螢幕展示與退出、返回首頁。未偵測到 console error 或未捕捉的例外。
2. 四疊逐一抽完，共 33 題。逐題比對原始文字、層級與回答提示，確認重複數為零。抽完前 8 張後重新載入並核對紀錄。洗牌後再抽完 IV 的 8 張牌。
3. 在 320×568 停用 WebGL、阻擋 localStorage 並啟用減少動態效果。四疊各抽兩次，檢查歷史與展示，再洗牌並抽兩張。另在 390×844 保留正常動畫，停用 WebGL，實際觸控抽卡。
4. 以 19 組視窗尺寸檢查首頁與抽卡內容，包括直式手機、橫式手機、平板及桌機。比對每題在一般與展示模式下的文字區域，確認無橫向捲動，未與上下提示重疊。
5. 測試拖曳與點擊的區別、換牌途中返回、兩個分頁依序抽卡、模擬隔日後的紀錄及進度。使用視窗版 Chrome 確認進入展示後 `document.fullscreenElement` 是抽卡頁，退出後恢復原題。
6. 本機 Chrome 模擬 390×844，抽卡與換牌期間取樣 134 個畫面更新間隔，平均約 60 fps，第 95 百分位約 16.7 ms。此為 requestAnimationFrame 回呼間隔，未量測實體手機的 GPU 呈現時間。
7. 比對原題庫前後 SHA-256，均為 `bbe6ad7c8b1ee539bc02f6dd00814c5e90825dc5bf4466de028eafa99a51a7a0`。未改動 `_old/`，未提交、推送或部署。

| 畫面 | 手機 | 桌機 |
| --- | --- | --- |
| 首屏 | [390×844](_shots/mobile-01-home.png) | [1440×900](_shots/desktop-01-home.png) |
| 中段 | [選牌區](_shots/mobile-02-depths.png) | [選牌區](_shots/desktop-02-depths.png) |
| 翻面後 | [題卡](_shots/mobile-03-draw.png) | [題卡](_shots/desktop-03-draw.png) |
| 放大展示 | [直式](_shots/mobile-04-display.png) | [橫式](_shots/desktop-04-display.png) |
| 關閉 WebGL | [CSS 3D](_shots/mobile-05-fallback.png) | — |

## 已知限制

- 尚未在實體手機及各版行動瀏覽器上測速。部分瀏覽器禁止網頁進入原生全螢幕，頁內展示會保留瀏覽器工具列。
- 進度只保存在同一網站、同一瀏覽器的本機空間。拒絕儲存時，本次開啟期間仍能抽卡與查閱紀錄，重新載入後不保證保留。不會跨裝置同步。
- 字型子集涵蓋現有內容。若日後換題或加字，需更新字型子集以保持字形一致。題目進度依題庫索引記錄，若日後更動排序需一併遷移或重置進度。

<details>
<summary>視覺素材製作與原始提示詞</summary>

使用內建 ImageGen 生成三張原始圖，轉成 WebP 後存於上述路徑。網頁不呼叫生成服務。

### `assets/sea.webp`

Background plate only for a luxury poetic coastal website. Wide landscape, 16:10. A real serene, atmospheric, art-directed fine art analog photograph, of a vast luminous pale celadon blue sky over a calm glistening aquamarine ocean on a soft summer morning. Very low, perfectly horizontal horizon exactly 80% down from top. The top 80% is airy clean softly graduated sky: delicate translucent pale aqua-blue upper sky turning to warm ivory and apricot mist near horizon, with large areas of quiet negative space, especially all of center and left. Delicate wispy sunlit white cumulus clouds are grouped only near the far right edge and low down near left edge, their edges glowing warm. The bottom 20% is real calm turquoise blue seawater, soft small swells covered with countless sharp tiny white and champagne sunlight sparkles to the right of center, a sunlit path on the water. Luminous hazy distance. Expensive Japanese travel editorial photography, subtle fine grain, dreamy, tranquil, high key. Light warmly coming from upper right outside of frame. No visible sun disc. No land, no beach, no ships, no people, no birds, no buildings, no objects, no graphic design, no typography, no text, no watermark, no frame.

### `assets/cards.webp`

A print-ready sheet of four spectacular vintage luxury oracle playing card back designs. A vertical 2:3 print sheet divided PRECISELY into a 2 by 2 grid of FOUR EQUAL rectangular artworks, edge-to-edge, NO gutter and no margin. All four illustrations extend fully to edges of their rectangle. Each individual art is a tall 2:3 portrait illustration with square corners. Absolute straight-on flat scan, no perspective or mockup. 
Design style: Japanese maritime celestial Art Deco wood engravings stamped with shimmering bright metallic champagne GOLD FOIL on fine grain saturated colored paper. Premium, exquisitely detailed, sophisticated designer stationery. Graphic and iconic with generous quiet negative space. Each design has a consistent exquisite delicate metallic gold double hairline inset rectangular border with elegant small Art Deco geometrical corner flourishes, tiny four-point starbursts and little stars. Each has a single boldly readable central motif and sweeping engraved detailed patterns in its bottom third. Large scale composition, luxurious foil and fine etched gold outlines with tonal colored paper showing through. Each corner and edge detailed. No typography, no letters, no numerals or words anywhere.
TOP LEFT: rich deep petrol teal paper. A magnificent silver and gold engraved humpback WHALE leaping up to the right out of the sea, silhouetted over a huge halo of radiant golden sun rays arranged in a perfect circle in center, with scattered twinkling stars and comets in the sky. The lower third is filled with beautiful curving rhythmic Japanese ocean waves in layers of turquoise, dark teal and metallic gold, fine gold line details and foam.  
TOP RIGHT: warm soft saffron-orange ochre paper, large full ivory golden rising SUN with fine long radiant sunbeams, swirling peach stylized clouds extending inward across from the left and right edges, two tiny flying swallows, golden glistening tranquil ocean below.
BOTTOM LEFT: muted eucalyptus sage green paper, graceful white crane flying across a warm ivory full moon above layered green mountains and pine trees in mist, fine gold ginkgo leaves rising up both sides.
BOTTOM RIGHT: deep midnight indigo blue paper with a majestic hanging large ornate gold crescent MOON surrounded by numerous stars, thin hanging strings of starbursts, shooting stars, a mystical layered mountain range in periwinkle and gold art deco clouds below. 
Exact equal quadrant layout edge to edge full bleed. Rectangular flat 2D illustration only, NO TEXT, no mockup, NO background, NO spacing between designs, no shadows.

### `assets/friends.webp`

Landscape 3:2, a delicate luxury editorial spot illustration printed on pure white paper with generous blank white outer margins. In the center, small group of four young adult friends, two men and two women in airy summer shirts, seated on a striped picnic blanket on sand dunes by the ocean, shoes off, talking and laughing in a loose semicircle, seen from a little distance mostly from behind and in profile, one holds a tiny playing card. Hair in the sea breeze. Medium wide view, figures relaxed and natural. A few tufts of bending beach grass, a vast open tranquil glimmering ocean and a single small ochre gold setting sun partially dipped below the horizon, a few birds high, tiny scattered four point gold stars. Style: beautiful minimalist detailed fine-line copperplate etching, delicate cross-hatching with muted deep teal ink, a few touches of warm metallic gold ink for the sunset and stars. Gold and deep teal linework on white, sophisticated vintage Japanese travel journal illustration meets antique book engraving. Keep the shapes light and open, a lot of white. Lines fade to white at the edges. All margins and sky are pure solid WHITE, untextured. No other colors, no text, no logo, no frame, no type, no border, no shadows.

</details>

