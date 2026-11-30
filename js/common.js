/* ==========================================================================
   共用互動腳本：導覽選單、一鍵複製、進度檢核記憶、閱讀進度與指令組裝
   ========================================================================== */

(function () {
  "use strict";

  // Toast 通知工具
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById("site-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "site-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  window.WorkshopUI = { showToast };

  // 1. 手機版導覽列切換
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.textContent = open ? "關閉選單" : "選單";
    });
  }

  // 2. 一鍵複製按鈕（事件委派，同時支援動態生成的 Prompt）
  document.addEventListener("click", async (event) => {
    const btn = event.target.closest(".copy-btn");
    if (!btn) return;

    let textToCopy = "";
    const targetId = btn.getAttribute("data-copy-target");
    if (targetId) {
      const targetEl = document.getElementById(targetId);
      if (targetEl) textToCopy = targetEl.textContent.trim();
    } else {
      const box = btn.closest(".prompt-box");
      const textEl = box ? box.querySelector(".prompt-box-text") : null;
      if (textEl) textToCopy = textEl.textContent.trim();
    }

    if (!textToCopy) return;

    try {
      await navigator.clipboard.writeText(textToCopy);
      const original = btn.textContent;
      btn.textContent = "已複製！";
      showToast("已複製到剪貼簿，可直接貼上至 Antigravity！");
      setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    } catch {
      // 瀏覽器安全限制時的降級複製法
      const area = document.createElement("textarea");
      area.value = textToCopy;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      showToast("已複製到剪貼簿！");
    }
  });

  // 3. 可勾選進度清單（localStorage 自動記憶）
  const checkboxes = document.querySelectorAll('input[type="checkbox"][data-check-id]');
  const progressText = document.getElementById("checklist-progress-text");
  const progressFill = document.getElementById("checklist-progress-fill");
  const STORAGE_KEY = "antigravity_tutor_checks_v1";

  function loadSavedChecks() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveChecks(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // 忽略無痕模式或受限環境
    }
  }

  function updateChecklistProgress() {
    if (!checkboxes.length) return;
    let doneCount = 0;
    checkboxes.forEach((cb) => {
      const item = cb.closest(".checklist-item");
      if (cb.checked) {
        doneCount++;
        if (item) item.classList.add("is-done");
      } else {
        if (item) item.classList.remove("is-done");
      }
    });

    const pct = Math.round((doneCount / checkboxes.length) * 100);
    if (progressText) {
      progressText.textContent = `實作進度：${doneCount} / ${checkboxes.length} 項（${pct}%）`;
    }
    if (progressFill) {
      progressFill.style.width = `${pct}%`;
    }
  }

  if (checkboxes.length) {
    const saved = loadSavedChecks();
    checkboxes.forEach((cb) => {
      const id = cb.getAttribute("data-check-id");
      if (saved[id]) cb.checked = true;
      cb.addEventListener("change", () => {
        const current = loadSavedChecks();
        current[id] = cb.checked;
        saveChecks(current);
        updateChecklistProgress();
      });
    });
    updateChecklistProgress();
  }

  // 4. 閱讀進度條與左側 TOC 區塊追蹤
  const readingProgress = document.getElementById("reading-progress");
  const tocLinks = document.querySelectorAll(".toc-link");

  if (readingProgress || tocLinks.length) {
    const sections = Array.from(tocLinks)
      .map((link) => {
        const href = link.getAttribute("href");
        return href && href.startsWith("#") ? document.querySelector(href) : null;
      })
      .filter(Boolean);

    function onScroll() {
      if (readingProgress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
        readingProgress.style.width = `${pct}%`;
      }

      if (sections.length) {
        let activeId = sections[0].id;
        const offset = 130;
        for (const sec of sections) {
          if (sec.getBoundingClientRect().top <= offset) {
            activeId = sec.id;
          }
        }
        tocLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
        });
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 5. 第 1 場 GitHub Repo 網址即時組裝器
  const repoInput = document.getElementById("repo-url-input");
  const gitPromptTarget = document.getElementById("git-push-prompt-text");
  if (repoInput && gitPromptTarget) {
    const defaultUrl = "https://github.com/你的GitHub帳號/my-lesson.git";

    function renderGitPrompt(rawUrl) {
      const cleanUrl = rawUrl.trim() || defaultUrl;
      gitPromptTarget.textContent =
        `請幫我把目前這個資料夾初始化為 Git 專案，將遠端倉庫連線設定到 ${cleanUrl}，把所有檔案加入追蹤、建立第一次 commit（訊息可寫「建立我的第一個高中互動教學網頁」），並推送到 main 分支。\n` +
        `如果本機尚未設定 Git 的 user.name 或 user.email，請先幫我設定或詢問我再推送；推送過程中若有需要我點擊授權視窗的地方，請提醒我操作。`;
    }

    repoInput.addEventListener("input", () => renderGitPrompt(repoInput.value));
    renderGitPrompt(repoInput.value);
  }

  // 6. 列印／另存 PDF 按鈕
  document.querySelectorAll("[data-print-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.print();
    });
  });
})();
