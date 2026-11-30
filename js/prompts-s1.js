/* ==========================================================================
   第 1 場：高中 6 大領域（國文、英文、數學、物理、生物、地理）
   高成功率互動網頁 Prompt 資料庫與切換互動
   ========================================================================== */

(function () {
  "use strict";

  const SUBJECT_PROMPTS = [
    {
      id: "chinese",
      name: "國文",
      title: "《赤壁賦》古文字詞透視與文意闖關",
      highlights: ["點擊高亮詞彙顯示注釋與修辭", "一鍵切換白話翻譯", "5 題高中素養測驗＋即時解析"],
      prompt: `請幫我製作一個單一檔案 index.html 的高中健全國文互動教學網頁，主題以蘇軾《赤壁賦》第一段為例。全部使用純 HTML、CSS 與 JavaScript（不依賴任何外部框架或圖片），繁體中文介面，採典雅護眼的米白與墨綠書卷配色，字體大而清晰，同時支援教室大螢幕投影與手機瀏覽。

功能需求如下：
1. 【互動文本透視區】：呈現《赤壁賦》第一段原文，將 8 個重點詞彙（例如「七月既望」、「舉酒屬客」、「誦明月之詩」、「白露橫江」、「凌萬頃之茫然」、「馮虛御風」、「羽化而登仙」等）設計為可點擊的高亮字詞；點擊任意詞彙時，右側（手機版在下方）的解析卡即時顯示「字詞注釋、白話語譯、修辭手法與文學賞析」，並附上一個「顯示／隱藏全段白話翻譯」切換按鈕。
2. 【隨堂素養小測驗】：內建 5 題高中程度的文意理解與修辭選擇題，學生點選答案後立即顯示對錯、累計得分與詳細解析，並提供「重新挑戰」按鈕。
3. 請在程式碼中將古文與題庫資料獨立整理成清楚的陣列區塊，並加上繁體中文註解，方便我日後替換成其他課文。`,
      iterations: [
        "請幫我把古文字體再放大到 22px、行距拉寬，並加上一個『大字投影模式』切換按鈕，讓教室最後一排也看得很清楚。",
        "請在解析卡裡面多增加一個『朗讀該句』按鈕，使用瀏覽器內建的中文語音朗讀功能（Web Speech API）。",
        "請把主題課文改成范仲淹《岳陽樓記》第三、四段，保留同樣的互動架構與版面風格。"
      ]
    },
    {
      id: "english",
      name: "英文",
      title: "高中學測主題閱讀＋發音單字翻卡與克漏字",
      highlights: ["3D 單字翻卡＋原生英語朗讀", "支援正常／慢速語音切換", "短文克漏字即時批改與中文解析"],
      prompt: `請幫我製作一個單一檔案 index.html 的高中英文互動學習網頁，主題為「AI 與永續未來（AI for a Sustainable Future）」。全部使用純 HTML、CSS 與 JavaScript，不依賴任何外部圖片或音檔，採清爽現代學院風，繁體中文操作介面搭配正確道地的英文教材，支援電腦投影與手機操作。

功能需求如下：
1. 【核心單字 3D 翻卡區】：內建 8 個高中學測高頻單字（例如 sustainable、innovative、efficiency、emission、implement、crucial、transform、collaborate），正面顯示英文單字、詞性與音標，點擊翻面顯示繁體中文解釋與實用英文例句；請使用瀏覽器內建的 Web Speech API 實作「朗讀單字」與「朗讀例句」按鈕，並提供「正常速度 / 0.75 倍慢速」切換。
2. 【短文克漏字互動測驗】：撰寫一篇約 130 字、符合高中學測難度的短文，內含 5 個下拉選單空格；按下「送出批改」後高亮顯示對錯、計算得分，並在下方展開每一題的繁體中文文法與語意解析，附「重新作答」按鈕。
3. 請將單字與克漏字題庫集中在程式碼上方獨立變數區，方便老師更換單元。`,
      iterations: [
        "請在單字區增加一個『隨機打亂卡片順序』與『只看尚未記熟單字』的篩選按鈕，方便學生課後複習。",
        "請加上一組『片語配對挑戰』小遊戲分頁，讓學生把英文片語和中文意思配對連線。",
        "請保留相同介面，但把主題和 8 個單字換成『社群媒體與數位素養（Digital Literacy）』。"
      ]
    },
    {
      id: "math",
      name: "數學",
      title: "三角函數 y = a sin(bx + c) + d 圖形變換探索器",
      highlights: ["原生 Canvas 即時高精準繪圖", "a, b, c, d 滑桿同步算振幅與週期", "內建 3 題目標曲線重合挑戰"],
      prompt: `請幫我製作一個單一檔案 index.html 的高中數學互動視覺化教學網頁，主題為「三角函數 y = a sin(bx + c) + d 圖形變換探索器」。全部使用純 HTML、CSS、JavaScript 與原生 HTML5 Canvas 繪製，不依賴外部套件，繁體中文介面、高對比清楚字體，適合教室投影與手機觸控操作。

功能需求如下：
1. 【互動函數座標畫布】：繪製清晰的直角座標系，X 軸以 π 的倍數刻度標示（-2π 到 2π），Y 軸標示整數刻度；畫布上同時呈現灰色虛線的基準函數 y = sin(x) 與深綠實線的目標函數 y = a sin(bx + c) + d，並即時標出最高點與最低點。
2. 【參數滑桿與特徵儀表板】：右側提供 a（振幅）、b（頻率）、c（相位）、d（鉛直平移）四個滑桿與即時數值顯示，附「一鍵重設為 sin(x)」按鈕；下方自動計算並即時更新「振幅 |a|、週期 2π/|b|、最大值、最小值與目前完整方程式」。
3. 【曲線重合挑戰模式】：內建 3 題循序漸進的挑戰題，系統會在畫布上顯示一條橘色虛線目標曲線，讓學生拖曳滑桿去重合目標曲線；當四個參數對應的圖形誤差極小時，自動彈出「挑戰成功！」與數學幾何意義解析。`,
      iterations: [
        "請增加一個切換開關，讓老師可以在 sin(x) 和 cos(x) 兩種三角函數之間自由切換。",
        "請在畫布旁加入一個『教學引導提示』折疊按鈕，條列 a、b、c、d 分別對圖形伸縮與平移的影響口訣。",
        "請加入『點擊畫布任意 X 座標即可顯示該點 (x, y) 近似值』的準星追蹤效果。"
      ]
    },
    {
      id: "physics",
      name: "物理",
      title: "斜拋運動模擬實驗室（多星球與雙軌跡對照）",
      highlights: ["Canvas 動態拋體發射動畫", "支援保留前次軌跡比較 30° vs 60°", "即時計算飛行時間、最大高度與射程"],
      prompt: `請幫我製作一個單一檔案 index.html 的高中物理「斜拋運動互動實驗室」，使用純 HTML、CSS、JavaScript 與 HTML5 Canvas 繪製，不依賴任何外部套件。介面為繁體中文、清楚大方，適合教室投影與手機觸控。

功能需求如下：
1. 【動態實驗畫布與參數控制】：提供滑桿調整「初速度 v₀（5～50 m/s）」、「發射仰角 θ（10°～85°）」與「重力場下拉選單（地球 9.8、月球 1.62、火星 3.71 m/s²）」。按下「發射」後播放流暢的砲彈拋物線飛行動畫，並標出最高點與落點座標。
2. 【多軌跡對照功能】：提供「保留先前軌跡（最多 4 條不同顏色）」勾選框與「清除畫布」按鈕，方便老師在課堂上直接示範 30° 與 60° 互餘角擁有相同水平射程，以及 45° 射程最遠的物理性質；另可勾選「顯示速度向量箭頭（Vx、Vy）」。
3. 【即時數據表與探究問答】：畫面同步顯示每次發射的飛行時間 T、最大高度 H、水平射程 R 的紀錄比較表；下方內建 3 題高中物理探究選擇題（含即時回饋與公式推導解析）。`,
      iterations: [
        "請多加一個『初始發射高度 h₀（0～30 公尺）』滑桿，讓老師也能延伸講解高台斜拋與平拋運動。",
        "請加一個『慢動作 0.5x』播放開關，方便上課時一邊暫停一邊講解最高點 Vy = 0 的概念。",
        "請在紀錄表旁加上『匯出實驗數據為 CSV 檔』的按鈕，讓學生可以把數據帶去畫圖。"
      ]
    },
    {
      id: "biology",
      name: "生物",
      title: "孟德爾遺傳棋盤格（Punnett Square）互動模擬器",
      highlights: ["自由切換單性狀與雙性狀雜交", "自動統計基因型與表型比例", "附隨機子代抽樣模擬器"],
      prompt: `請幫我製作一個單一檔案 index.html 的高中生物「孟德爾遺傳棋盤格互動模擬器」，使用純 HTML、CSS 與 JavaScript（不依賴外部圖片，以清晰 SVG 豌豆圖示呈現性狀），繁體中文介面、適合教室投影與手機瀏覽。

功能需求如下：
1. 【單性狀雜交（Monohybrid）模式】：以豌豆種子顏色（黃色顯性 Y / 綠色隱性 y）或形狀（圓滑 R / 皺縮 r）為例，讓師生自由選擇父本與母本的基因型（如 YY、Yy、yy），畫面自動生成 2×2 遺傳棋盤格、每格繪製對應顏色的豌豆 SVG 圖示，並用長條圖即時顯示「基因型比例」與「表現型比例」。
2. 【雙性狀雜交（Dihybrid）切換分頁】：提供經典 4×4 棋盤格（如 YyRr × YyRr），以不同色標清楚標出 9:3:3:1 的四種表現型，點擊任意表現型圖例即可在 4×4 棋盤格中高亮對應格子。
3. 【大數法則抽樣模擬與小測驗】：提供「模擬產生 10 株 / 100 株 / 1000 株子代」按鈕，比較實驗統計結果與理論比例的差異；下方附 4 題高中遺傳學計算與觀念選擇題（含詳細解析）。`,
      iterations: [
        "請在單性狀模式中多加入『人類 ABO 血型遺傳』的切換情境，讓學生用生活化例子練習複對偶基因。",
        "請增加一個『隱藏答案，由學生先口頭預測再點開棋盤格』的課堂遮罩按鈕。",
        "請在每個格子被點擊時，跳出簡短文字說明這個子代的配子分別來自父本與母本哪一個等位基因。"
      ]
    },
    {
      id: "geography",
      name: "地理",
      title: "全球氣候圖（溫雨圖）互動探索與判讀挑戰",
      highlights: ["原生 SVG 繪製標準氣溫曲線＋雨量長條", "涵蓋 6 大高中必考氣候類型", "雙模式：特徵探索＋盲測判讀挑戰"],
      prompt: `請幫我製作一個單一檔案 index.html 的高中地理「全球氣候圖（溫雨圖）互動探索與判讀挑戰器」，全部使用純 HTML、CSS、JavaScript 與原生 SVG 繪製標準氣候圖，不依賴外部套件與圖片。介面為繁體中文、清晰大字體，適合教室投影與手機操作。

功能需求如下：
1. 【探索模式】：內建 6 種高中地理核心氣候類型與對應代表城市的真實月均溫（°C）與月降水量（mm）數據（例如：熱帶雨林—新加坡、熱帶莽原—奈洛比、溫帶地中海型—羅馬、溫帶海洋性—倫敦、溫帶季風—北京、副熱帶季風—臺北）。點選氣候名稱時，SVG 畫布即時繪製標準雙軸氣候圖（紅色折線代表月均溫、藍色長條代表月雨量），並同步顯示「年均溫、年溫差、年總雨量、成因簡析與自然景觀特徵」。
2. 【盲測判讀挑戰模式】：隱藏氣候名稱與城市，隨機顯示一張氣候圖，提供 4 個選項讓學生根據「最冷月均溫、降水季節分布（夏雨／冬雨／全年有雨）」判讀氣候類型，作答後立即顯示對錯、得分與「判讀三步驟解析」。
3. 【南北半球翻轉觀察開關】：在探索模式中加入「對比南半球同型氣候（例如 7 月最冷）」的說明切換，幫助高中生突破南北半球氣溫曲線反轉的常見迷思。`,
      iterations: [
        "請把探索模式再多增加『熱帶沙漠氣候』與『溫帶大陸性氣候』兩筆城市資料，湊滿 8 種常見考題類型。",
        "請在 SVG 氣候圖上加入『滑鼠移到或點擊某個月份時，顯示該月精確氣溫與雨量數值』的互動提示。",
        "請增加『並排對照模式』，可以同時把兩張氣候圖（例如地中海型 vs. 季風型）放在左右兩側讓學生比較。"
      ]
    }
  ];

  const tabsContainer = document.getElementById("subject-tabs");
  const panelsContainer = document.getElementById("subject-panels");
  if (!tabsContainer || !panelsContainer) return;

  function buildUI() {
    tabsContainer.innerHTML = "";
    panelsContainer.innerHTML = "";

    SUBJECT_PROMPTS.forEach((subj, index) => {
      const isFirst = index === 0;

      // 建立分頁按鈕
      const tabBtn = document.createElement("button");
      tabBtn.type = "button";
      tabBtn.className = `subject-tab${isFirst ? " is-active" : ""}`;
      tabBtn.setAttribute("role", "tab");
      tabBtn.setAttribute("aria-selected", String(isFirst));
      tabBtn.setAttribute("aria-controls", `panel-${subj.id}`);
      tabBtn.id = `tab-${subj.id}`;
      tabBtn.textContent = subj.name;
      tabBtn.addEventListener("click", () => activateTab(subj.id));
      tabsContainer.appendChild(tabBtn);

      // 建立對應內容面板
      const panel = document.createElement("div");
      panel.className = `subject-panel${isFirst ? " is-active" : ""}`;
      panel.id = `panel-${subj.id}`;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", `tab-${subj.id}`);

      const chipsHtml = subj.highlights
        .map((h) => `<span class="highlight-chip">${h}</span>`)
        .join("");

      const iterationsHtml = subj.iterations
        .map((item) => `<li>「${item}」</li>`)
        .join("");

      panel.innerHTML = `
        <div class="subject-panel-head">
          <h4 class="subject-panel-title">${subj.name}科｜${subj.title}</h4>
        </div>
        <div class="subject-highlights">${chipsHtml}</div>
        <div class="prompt-box">
          <div class="prompt-box-bar">
            <span>高成功率參考 Prompt（${subj.name}領域）</span>
            <button type="button" class="btn btn-primary btn-sm copy-btn">一鍵複製指令</button>
          </div>
          <pre class="prompt-box-text">${subj.prompt}</pre>
        </div>
        <p style="margin-top: 14px; font-weight: 600; font-size: 14.5px; color: var(--text-primary);">第二輪迭代微調靈感（作品出來後可以這樣接著改）：</p>
        <ul class="iterate-list">${iterationsHtml}</ul>
      `;

      panelsContainer.appendChild(panel);
    });
  }

  function activateTab(subjectId) {
    tabsContainer.querySelectorAll(".subject-tab").forEach((btn) => {
      const match = btn.id === `tab-${subjectId}`;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-selected", String(match));
    });

    panelsContainer.querySelectorAll(".subject-panel").forEach((panel) => {
      panel.classList.toggle("is-active", panel.id === `panel-${subjectId}`);
    });
  }

  buildUI();
})();
