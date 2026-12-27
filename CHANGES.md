# 說來聽聽｜改版與驗收紀錄

## 設計

「有些話，從一張卡開始。」以海邊晨光、遠方海平線和金色版畫串起首頁與抽卡畫面。手機直式先讀到標語，再看到展開的牌堆和拇指可按的「開始抽卡」。寬螢幕讓牌堆和標題左右並排。往下捲動可看朋友相聚的故事、適合的場合、四疊卡與三步驟玩法。

| 牌疊 | 牌背 | 原始題數 |
| --- | --- | ---: |
| 開場 ☆ | 橙金日出 | 6 |
| 日常 ★ | 松綠白鶴 | 9 |
| 感受 ★★ | 深海躍鯨 | 10 |
| 心裡話 ★★★ | 靛藍彎月 | 8 |

- 首頁以 WebGL 2 繪製有厚度的圓角牌身、斜切邊、紙紋、隨角度移動的箔光和柔和投影。可拖曳牌堆改變視角，點一下進入抽卡。靜止後停止 WebGL 重繪，輕微浮動交給 CSS。若沒有 WebGL 2 或繪圖環境中斷，自動使用 CSS 3D 牌堆。
- 抽卡畫面用 CSS 3D 和 Web Animations API 做疊牌、抽出、翻面和洗牌。翻面落定後移除透視，以可選取的文字顯示題目。系統開啟減少動態效果時，跳過動畫與視差。
- 按「開始抽卡」預選上次使用的牌疊，初次預選開場。也可從「四種深度」直接選定一疊。點牌背或「抽一張」抽卡，依提示輪流回答。「下一張」會從該疊未抽過的題目中隨機取一題。
- 僅依題目開頭的「每」「大家」「請大家」「選一位」判定「全部人一起回答」，其餘標示「抽卡的人先答」。不會因為題目中段出現這些字而改變規則。
- 「今天聊過」依本機日期記錄，以最近一題為先。可點紀錄重新展示，回看不會消耗新卡。換日後當天紀錄重新開始，各疊已抽進度繼續保留。「重新洗牌」經確認後只重設當前牌疊，仍保留今天的紀錄。
- 「全螢幕展示」將題卡置中放大。瀏覽器允許時會進入原生全螢幕，否則改用整個網頁可視範圍。「結束展示」或 Escape 可返回原題。

## 靜態檔案

| 檔案 | 內容 |
| --- | --- |
| `index.html` | 頁面入口、介紹、抽卡、歷史紀錄與操作對話框 |
| `style.css` | 字型、首頁、導覽、圖文與備援牌堆 |
| `table.css` | 抽卡、翻面、展示及小螢幕版面 |
| `fan.js` | 原生 WebGL 2 網格、光影著色器、視差與備援 |
| `app.js` | 載入題庫、抽題與回答規則、狀態、歷史和操作動畫 |
| `cards.json` | 唯一題庫，保留原檔 |
| `assets/mark.svg` | 日出海浪識別圖案與分頁圖示 |
| `assets/sea.webp`、`assets/cards.webp`、`assets/friends.webp` | 海景、四款牌背共用貼圖、故事插畫 |
| `assets/*.woff2`、`assets/OFL.txt` | Google Fonts 字型子集與授權文字。使用 Noto Serif TC、Noto Sans TC、Allura、Cormorant Garamond |
| `_shots/` | 本機驗收截圖，依專案既有設定排除於版本控制之外 |

可將入口、兩份 CSS、兩份 JS、原題庫及整個 `assets/` 放在同一靜態網站根目錄，保留相對路徑。無需建置、外部函式庫、追蹤碼或第三方網路請求。保留既有 `.nojekyll`。本機可在專案目錄執行 `python3 -m http.server 8349 --bind 127.0.0.1`，再開啟 [本機預覽](http://127.0.0.1:8349/)。直接以檔案方式打開 HTML 可能會被瀏覽器阻擋讀取題庫。

## 驗收

使用 `/Users/mike/gemini-video/node_modules/playwright`，執行 `chromium.launch({channel:'chrome'})`，透過本機 HTTP 伺服器開啟網頁。另用有視窗的 Chrome 確認原生全螢幕。

1. 以 390×844 和 1440×900 開啟並截圖檢查。實際點擊導覽、首尾的開始抽卡、牌背、四疊選項、下一張、歷史回看、重新洗牌與確認、全螢幕展示與退出、返回首頁。未偵測到 console error 或未捕捉的例外。
2. 四疊逐一抽完，共 33 題。逐題比對原始文字、層級與回答提示，確認重複數為零。抽完前 8 張後重新載入並核對紀錄。洗牌後再完整抽完 8 張心裡話。
3. 在 320×568 停用 WebGL、阻擋 localStorage 並啟用減少動態效果。四種深度各抽兩次，檢查歷史與展示，再洗牌並抽兩張。另在 390×844 保留正常動畫，停用 WebGL，實際觸控抽卡。
4. 以 19 組視窗尺寸檢查首頁與抽卡內容，包括直式手機、橫式手機、平板及桌機。比對每題在一般與展示模式下的文字區域，確認無橫向捲動，未與上下提示重疊。
5. 測試拖曳與點擊的區別、換牌途中返回、兩個分頁依序抽卡、模擬隔日後的紀錄及進度。使用視窗版 Chrome 確認進入展示後 `document.fullscreenElement` 是抽卡頁，退出後恢復原題。
6. 本機 Chrome 模擬 390×844，抽卡與換牌期間取樣 134 個畫面更新間隔，平均約 60 fps，第 95 百分位約 16.7 ms。此為 requestAnimationFrame 回呼間隔，未量測實體手機的 GPU 呈現時間。
7. 比對原題庫前後 SHA-256，均為 `bbe6ad7c8b1ee539bc02f6dd00814c5e90825dc5bf4466de028eafa99a51a7a0`。未改動 `_old/`，未提交、推送或部署。

| 畫面 | 手機 | 桌機 |
| --- | --- | --- |
| 首屏 | [390×844](_shots/mobile-01-home.png) | [1440×900](_shots/desktop-01-home.png) |
| 中段 | [四種深度](_shots/mobile-02-depths.png) | [四種深度](_shots/desktop-02-depths.png) |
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

