# 認識代理 AI：以 Antigravity 為例（高中各領域教師系列研習網站）

本專案為「認識代理 AI：以 Antigravity 為例」**3 場高中各領域教師實戰工作坊**的一站式課程網站，採零建置依賴的純靜態 HTML / CSS / JavaScript 設計（清爽學院風），可直接部署至 **GitHub Pages** 使用。

## 專案結構

- `index.html`：課程總覽首頁（3 場學習地圖、研習資訊、行前準備入口）
- `session1.html`：第 1 場完整線上講義（時間表、互動進度檢核清單、高中六科高成功率 Prompt 一鍵複製庫、GitHub 指令推送組裝器、A4 列印／另存 PDF 支援）
- `slides-1.html`：第 1 場 16 頁全螢幕互動網頁簡報（支援方向鍵／觸控翻頁、`O` 總覽、`S` 講師備忘錄、`F` 全螢幕與內建中場倒數計時器）
- `resources.html`：行前環境準備檢核表、課堂檔案下載專區、高中教師白話名詞字典與現場疑難排解 FAQ
- `css/theme.css`、`css/slides.css`：清爽學院風共用樣式與簡報專屬樣式
- `js/common.js`、`js/prompts-s1.js`、`js/slides.js`：共用互動邏輯、高中六科（國文、英文、數學、物理、生物、地理）Prompt 資料庫與簡報引擎

## 部署至 GitHub Pages

1. 將本專案推送至 GitHub 公開 Repository（預設分支 `main`）。
2. 前往 GitHub 專案頁面 `Settings → Pages`，於 **Branch** 選擇 `main` 與 `/ (root)` 後點擊 `Save`。
3. 等待約 1 分鐘即可透過 `https://<帳號>.github.io/antigravity-tutor/` 開啟完整研習網站。
