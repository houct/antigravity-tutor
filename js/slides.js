/* ==========================================================================
   全螢幕網頁簡報控制引擎（支援鍵盤、觸控、總覽、講師備忘錄、全螢幕與中場計時）
   ========================================================================== */

(function () {
  "use strict";

  const slides = Array.from(document.querySelectorAll(".slide"));
  if (!slides.length) return;

  const progressFill = document.getElementById("deck-progress-fill");
  const counterEl = document.getElementById("slide-counter");
  const prevBtn = document.getElementById("btn-prev");
  const nextBtn = document.getElementById("btn-next");
  const notesBtn = document.getElementById("btn-notes");
  const notesDrawer = document.getElementById("notes-drawer");
  const notesBody = document.getElementById("notes-drawer-body");
  const notesClose = document.getElementById("notes-close");
  const overviewBtn = document.getElementById("btn-overview");
  const overviewModal = document.getElementById("overview-modal");
  const overviewGrid = document.getElementById("overview-grid");
  const overviewClose = document.getElementById("overview-close");
  const fullscreenBtn = document.getElementById("btn-fullscreen");

  let currentIndex = 0;

  function pad(num) {
    return String(num).padStart(2, "0");
  }

  function buildOverview() {
    if (!overviewGrid) return;
    overviewGrid.innerHTML = "";
    slides.forEach((slide, idx) => {
      const title = slide.getAttribute("data-title") || `第 ${idx + 1} 頁`;
      const item = document.createElement("button");
      item.type = "button";
      item.className = "overview-item";
      item.innerHTML = `
        <div class="overview-num">SLIDE ${pad(idx + 1)}</div>
        <div class="overview-title">${title}</div>
      `;
      item.addEventListener("click", () => {
        goToSlide(idx);
        toggleOverview(false);
      });
      overviewGrid.appendChild(item);
    });
  }

  function updateUI() {
    slides.forEach((slide, idx) => {
      slide.classList.toggle("is-active", idx === currentIndex);
    });

    const total = slides.length;
    if (counterEl) counterEl.textContent = `${pad(currentIndex + 1)} / ${pad(total)}`;
    if (progressFill) progressFill.style.width = `${((currentIndex + 1) / total) * 100}%`;
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === total - 1;

    // 更新講師備忘錄內容
    if (notesBody) {
      const note = slides[currentIndex].getAttribute("data-notes") || "本頁無額外講師備忘錄。";
      notesBody.textContent = note;
    }

    // 同步總覽網格高亮
    if (overviewGrid) {
      overviewGrid.querySelectorAll(".overview-item").forEach((el, idx) => {
        el.classList.toggle("is-current", idx === currentIndex);
      });
    }

    // 同步網址 Hash（方便講師直接分享指定頁次）
    const targetHash = `#slide-${currentIndex + 1}`;
    if (window.location.hash !== targetHash) {
      history.replaceState(null, "", targetHash);
    }
  }

  function goToSlide(index) {
    const bounded = Math.max(0, Math.min(slides.length - 1, index));
    currentIndex = bounded;
    updateUI();
  }

  function toggleNotes(force) {
    if (!notesDrawer) return;
    const willOpen = typeof force === "boolean" ? force : !notesDrawer.classList.contains("is-open");
    notesDrawer.classList.toggle("is-open", willOpen);
    if (notesBtn) notesBtn.classList.toggle("is-active", willOpen);
  }

  function toggleOverview(force) {
    if (!overviewModal) return;
    const willOpen = typeof force === "boolean" ? force : !overviewModal.classList.contains("is-open");
    overviewModal.classList.toggle("is-open", willOpen);
    if (overviewBtn) overviewBtn.classList.toggle("is-active", willOpen);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  // 控制列按鈕事件
  prevBtn?.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextBtn?.addEventListener("click", () => goToSlide(currentIndex + 1));
  notesBtn?.addEventListener("click", () => toggleNotes());
  notesClose?.addEventListener("click", () => toggleNotes(false));
  overviewBtn?.addEventListener("click", () => toggleOverview());
  overviewClose?.addEventListener("click", () => toggleOverview(false));
  fullscreenBtn?.addEventListener("click", toggleFullscreen);

  overviewModal?.addEventListener("click", (e) => {
    if (e.target === overviewModal) toggleOverview(false);
  });

  // 鍵盤快捷鍵
  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;

    if (e.key === "Escape") {
      if (overviewModal?.classList.contains("is-open")) {
        toggleOverview(false);
        return;
      }
      if (notesDrawer?.classList.contains("is-open")) {
        toggleNotes(false);
        return;
      }
    }

    if (overviewModal?.classList.contains("is-open")) return;

    switch (e.key) {
      case "ArrowRight":
      case "PageDown":
      case " ":
        e.preventDefault();
        goToSlide(currentIndex + 1);
        break;
      case "ArrowLeft":
      case "PageUp":
        e.preventDefault();
        goToSlide(currentIndex - 1);
        break;
      case "Home":
        e.preventDefault();
        goToSlide(0);
        break;
      case "End":
        e.preventDefault();
        goToSlide(slides.length - 1);
        break;
      case "s":
      case "S":
        e.preventDefault();
        toggleNotes();
        break;
      case "o":
      case "O":
        e.preventDefault();
        toggleOverview();
        break;
      case "f":
      case "F":
        e.preventDefault();
        toggleFullscreen();
        break;
    }
  });

  // 觸控左右滑動換頁
  let touchStartX = 0;
  document.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  document.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 60) {
        if (dx < 0) goToSlide(currentIndex + 1);
        else goToSlide(currentIndex - 1);
      }
    },
    { passive: true }
  );

  // 讀取初始 Hash
  function syncFromHash() {
    const match = window.location.hash.match(/^#slide-(\d+)$/);
    if (match) {
      goToSlide(parseInt(match[1], 10) - 1);
    } else {
      goToSlide(0);
    }
  }

  // 簡報內建中場休息倒數計時器（Slide 12）
  const timerDisplay = document.getElementById("break-timer-display");
  const timerStartBtn = document.getElementById("timer-start");
  const timerResetBtn = document.getElementById("timer-reset");
  const timerPreset5 = document.getElementById("timer-preset-5");
  const timerPreset10 = document.getElementById("timer-preset-10");

  if (timerDisplay && timerStartBtn) {
    let remainingSec = 600; // 預設 10 分鐘
    let defaultSec = 600;
    let intervalId = null;

    function renderTimer() {
      const m = Math.floor(remainingSec / 60);
      const s = remainingSec % 60;
      timerDisplay.textContent = `${pad(m)}:${pad(s)}`;
    }

    function stopTimer() {
      clearInterval(intervalId);
      intervalId = null;
      timerStartBtn.textContent = "開始倒數";
    }

    timerStartBtn.addEventListener("click", () => {
      if (intervalId) {
        stopTimer();
        return;
      }
      if (remainingSec <= 0) remainingSec = defaultSec;
      timerStartBtn.textContent = "暫停";
      intervalId = setInterval(() => {
        remainingSec--;
        renderTimer();
        if (remainingSec <= 0) {
          stopTimer();
          timerDisplay.textContent = "00:00";
        }
      }, 1000);
    });

    timerResetBtn?.addEventListener("click", () => {
      stopTimer();
      remainingSec = defaultSec;
      renderTimer();
    });

    timerPreset5?.addEventListener("click", () => {
      stopTimer();
      defaultSec = 300;
      remainingSec = 300;
      renderTimer();
    });

    timerPreset10?.addEventListener("click", () => {
      stopTimer();
      defaultSec = 600;
      remainingSec = 600;
      renderTimer();
    });

    renderTimer();
  }

  buildOverview();
  syncFromHash();
  window.addEventListener("hashchange", syncFromHash);
})();
