/* ==========================================================================
   Mạng Máy Tính Căn Bản (NEES330380 · HCM-UTE) – App Logic
   2 Tabs: Lý thuyết (6 chương + Video minh họa) & Trắc nghiệm (290 câu)
   Modern Web Guidance: color-scheme 2-state toggle, until-found tabs,
   native modal <dialog>, accessible keyboard navigation.
   ========================================================================== */

(() => {
  "use strict";

  const THEORY = window.MMT_THEORY || [];
  const DIAGRAMS = window.MMT_DIAGRAMS || {};
  const QUESTIONS = window.MMT_QUESTIONS || [];

  const STORAGE_KEYS = {
    theme: "color-scheme",
    wrongIds: "mmt_ute_wrong_ids_v1",
    stats: "mmt_ute_stats_v1",
    lastChapter: "mmt_ute_last_ch_v1",
  };

  /* ------------------------------------------------------------------------
     Utility helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineCode(text) {
    // Convert `code` backticks safely into <code> tags for quiz prompts & explanations
    const escaped = escapeHtml(text);
    return escaped
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function formatTime(totalSec) {
    const m = Math.floor(Math.max(0, totalSec) / 60);
    const s = Math.max(0, totalSec) % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  /* ------------------------------------------------------------------------
     1. Theme Toggle (Modern Web Guidance: 2-state revert-to-system + storage)
     ------------------------------------------------------------------------ */
  const metaScheme = $('meta[name="color-scheme"]');
  const themeBtn = $("#theme-toggle");

  function getEffectiveTheme() {
    const c = metaScheme.content;
    if (c === "dark" || c === "light") return c;
    return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function updateThemeButtonLabel() {
    const eff = getEffectiveTheme();
    const nextLabel = eff === "dark" ? "Chuyển sang giao diện Sáng" : "Chuyển sang giao diện Tối";
    themeBtn.setAttribute("aria-label", nextLabel);
    themeBtn.setAttribute("title", nextLabel);
  }

  themeBtn.addEventListener("click", () => {
    const current = getEffectiveTheme();
    const target = current === "dark" ? "light" : "dark";
    const systemPref = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    if (target === systemPref) {
      metaScheme.content = "light dark";
      try { localStorage.removeItem(STORAGE_KEYS.theme); } catch (_) {}
    } else {
      metaScheme.content = target;
      try { localStorage.setItem(STORAGE_KEYS.theme, target); } catch (_) {}
    }
    updateThemeButtonLabel();
  });

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEYS.theme) {
      metaScheme.content = e.newValue === "light" || e.newValue === "dark" ? e.newValue : "light dark";
      updateThemeButtonLabel();
    }
  });
  updateThemeButtonLabel();

  /* ------------------------------------------------------------------------
     2. Main 2-Tab Navigation (accessible + hidden="until-found" + beforematch)
     ------------------------------------------------------------------------ */
  const mainTabs = $$(".main-tab");
  const mainPanels = $$(".main-panel");

  function activateMainTab(panelId, focusTab = false) {
    mainTabs.forEach((t) => {
      const active = t.dataset.panel === panelId;
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
      if (active && focusTab) t.focus();
    });
    mainPanels.forEach((p) => {
      if (p.id === panelId) {
        p.removeAttribute("hidden");
      } else {
        p.setAttribute("hidden", "until-found");
      }
    });
  }

  mainTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateMainTab(tab.dataset.panel));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + mainTabs.length) % mainTabs.length;
        activateMainTab(mainTabs[nextIdx].dataset.panel, true);
      } else if (e.key === "Home") {
        e.preventDefault();
        activateMainTab(mainTabs[0].dataset.panel, true);
      } else if (e.key === "End") {
        e.preventDefault();
        activateMainTab(mainTabs[mainTabs.length - 1].dataset.panel, true);
      }
    });
  });

  mainPanels.forEach((panel) => {
    panel.addEventListener("beforematch", () => {
      activateMainTab(panel.id);
    });
  });

  /* ------------------------------------------------------------------------
     3. Native Modal <dialog> Confirmation Helper
     ------------------------------------------------------------------------ */
  const confirmDialog = $("#confirm-dialog");
  const confirmTitle = $("#confirm-title");
  const confirmMsg = $("#confirm-msg");
  const confirmOkBtn = $("#confirm-ok-btn");

  function askConfirm(title, message, okText = "Đồng ý") {
    return new Promise((resolve) => {
      confirmTitle.textContent = title;
      confirmMsg.textContent = message;
      confirmOkBtn.textContent = okText;
      const onClose = () => {
        const confirmed = confirmDialog.returnValue === "confirm";
        confirmDialog.returnValue = "";
        resolve(confirmed);
      };
      confirmDialog.addEventListener("close", onClose, { once: true });
      confirmDialog.showModal();
    });
  }

  /* ------------------------------------------------------------------------
     3b. Native Modal <dialog> for 1-Sheet A4 Master Summary
     ------------------------------------------------------------------------ */
  const a4Dialog = $("#a4-dialog");
  const a4Iframe = $("#a4-iframe");
  const btnOpenA4 = $("#btn-open-a4");
  const btnOpenA4Side = $("#btn-open-a4-side");
  const btnPrintA4 = $("#btn-print-a4");
  let a4Loaded = false;

  function openA4Modal() {
    if (!a4Dialog) return;
    if (!a4Loaded && a4Iframe) {
      a4Iframe.src = "a4.html?v=20261229";
      a4Loaded = true;
    }
    a4Dialog.showModal();
  }

  if (btnOpenA4) btnOpenA4.addEventListener("click", openA4Modal);
  if (btnOpenA4Side) btnOpenA4Side.addEventListener("click", openA4Modal);
  if (a4Dialog) {
    a4Dialog.addEventListener("close", () => {
      a4Dialog.returnValue = "";
    });
  }
  if (btnPrintA4) {
    btnPrintA4.addEventListener("click", () => {
      try {
        if (a4Iframe && a4Iframe.contentWindow) {
          a4Iframe.contentWindow.focus();
          a4Iframe.contentWindow.print();
          return;
        }
      } catch (_) {}
      window.open("a4.html?v=20261229", "_blank", "noopener");
    });
  }

  /* ------------------------------------------------------------------------
     4. TAB 1: LÝ THUYẾT (Theory Viewer, Chapter Nav, Search, Diagrams)
     ------------------------------------------------------------------------ */
  let activeChapterId = Number(localStorage.getItem(STORAGE_KEYS.lastChapter)) || 1;
  if (!THEORY.some((c) => c.id === activeChapterId)) activeChapterId = 1;

  const chapterNavEl = $("#chapter-nav");
  const tocListEl = $("#toc-list");
  const theoryContentEl = $("#theory-content");
  const theorySearchEl = $("#theory-search");
  const btnToggleAll = $("#btn-toggle-all");
  const btnPracticeChapter = $("#btn-practice-chapter");

  function renderChapterNav() {
    chapterNavEl.innerHTML = THEORY.map((ch) => {
      const qCount = QUESTIONS.filter((q) => q.chapter === ch.id).length;
      const active = ch.id === activeChapterId ? " active" : "";
      return `
        <button type="button" class="ch-btn${active}" data-ch="${ch.id}" aria-current="${ch.id === activeChapterId ? "page" : "false"}">
          <span class="ch-num">C${ch.id}</span>
          <span class="ch-meta">
            <span class="ch-name">${escapeHtml(ch.shortTitle)}</span>
            <span class="ch-sub">${escapeHtml(ch.slides)} · ${qCount} câu hỏi</span>
          </span>
        </button>
      `;
    }).join("");

    $$(".ch-btn", chapterNavEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeChapterId = Number(btn.dataset.ch);
        try { localStorage.setItem(STORAGE_KEYS.lastChapter, String(activeChapterId)); } catch (_) {}
        theorySearchEl.value = "";
        renderTheoryChapter(activeChapterId);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function renderDiagramHtml(diagramId) {
    if (!diagramId || !DIAGRAMS[diagramId]) return "";
    const d = DIAGRAMS[diagramId];
    return `
      <figure class="diagram-box" style="margin: 0.25rem 0;">
        <figcaption class="diagram-cap">
          <span>📊 ${escapeHtml(d.caption)}</span>
        </figcaption>
        <div class="diagram-inner">${d.svg}</div>
      </figure>
    `;
  }

  function renderTheoryChapter(chId) {
    const ch = THEORY.find((c) => c.id === chId) || THEORY[0];
    renderChapterNav();

    // Update TOC
    tocListEl.innerHTML = ch.sections.map((s) => `
      <li><a class="toc-link" href="#${s.id}" data-sec="${s.id}">${escapeHtml(s.title)}</a></li>
    `).join("");

    $$(".toc-link", tocListEl).forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.getElementById(link.dataset.sec);
        if (target) {
          target.open = true;
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    btnToggleAll.setAttribute("aria-expanded", "true");
    btnToggleAll.textContent = "Thu gọn tất cả";
    btnPracticeChapter.textContent = `Làm trắc nghiệm Chương ${ch.id} →`;

    const prevCh = THEORY.find((c) => c.id === ch.id - 1);
    const nextCh = THEORY.find((c) => c.id === ch.id + 1);

    const videoHtml = ch.video
      ? `
      <section class="video-card" aria-label="Video minh họa Chương ${ch.id}">
        <div class="video-head">
          <div class="video-head-main">
            <span class="video-badge-ico" aria-hidden="true">▶</span>
            <div>
              <h2 class="video-title">${escapeHtml(ch.video.title)}</h2>
              <div class="video-sub">Video hoạt hình chuyển động &amp; sơ đồ minh họa · Giọng đọc tiếng Việt dễ hiểu</div>
            </div>
          </div>
          <span class="pill">Chương ${ch.id} · HD</span>
        </div>
        <div class="video-stage">
          <video class="video-el" controls preload="metadata" playsinline poster="${ch.banner}">
            <source src="${ch.video.src}" type="video/mp4">
            Trình duyệt của bạn không hỗ trợ phát video MP4.
          </video>
        </div>
        ${ch.video.highlights && ch.video.highlights.length
          ? `<div class="video-foot">
              <span class="video-foot-lbl">Nội dung minh họa:</span>
              ${ch.video.highlights.map((h) => `<span class="video-chip">${escapeHtml(h)}</span>`).join("")}
            </div>`
          : ""}
      </section>`
      : "";

    theoryContentEl.innerHTML = `
      <header class="chapter-hero">
        <img class="chapter-hero-img" src="${ch.banner}" alt="Ảnh minh họa ${escapeHtml(ch.title)}" loading="eager">
        <div class="chapter-hero-overlay">
          <div class="chapter-kicker">Chương ${ch.id} / ${THEORY.length} · ${escapeHtml(ch.slides)} · HCM-UTE</div>
          <h1>${escapeHtml(ch.title)}</h1>
          <p>${escapeHtml(ch.summary)}</p>
          <div class="chapter-tags">
            ${ch.tags.map((t) => `<span class="hero-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      </header>

      ${videoHtml}

      <div class="section-stack">
        ${ch.sections.map((sec) => `
          <details class="theory-section" id="${sec.id}" open>
            <summary>
              <span>${escapeHtml(sec.title)}</span>
              ${sec.badge ? `<span class="sec-badge">${escapeHtml(sec.badge)}</span>` : ""}
            </summary>
            <div class="section-body">
              ${renderDiagramHtml(sec.diagram)}
              ${sec.html}
            </div>
          </details>
        `).join("")}
      </div>

      <nav class="chapter-footer-nav" aria-label="Chuyển chương">
        ${prevCh
          ? `<button type="button" class="btn btn-secondary" data-jump-ch="${prevCh.id}">← Chương ${prevCh.id}: ${escapeHtml(prevCh.shortTitle)}</button>`
          : `<span></span>`}
        <button type="button" class="btn btn-accent" data-quiz-ch="${ch.id}">Luyện trắc nghiệm Chương ${ch.id} →</button>
        ${nextCh
          ? `<button type="button" class="btn btn-primary" data-jump-ch="${nextCh.id}">Chương ${nextCh.id}: ${escapeHtml(nextCh.shortTitle)} →</button>`
          : `<span></span>`}
      </nav>
    `;

    $$("[data-jump-ch]", theoryContentEl).forEach((b) => {
      b.addEventListener("click", () => {
        activeChapterId = Number(b.dataset.jumpCh);
        try { localStorage.setItem(STORAGE_KEYS.lastChapter, String(activeChapterId)); } catch (_) {}
        renderTheoryChapter(activeChapterId);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    $$("[data-quiz-ch]", theoryContentEl).forEach((b) => {
      b.addEventListener("click", () => jumpToChapterQuiz(Number(b.dataset.quizCh)));
    });
  }

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || "";
  }

  function renderTheorySearch(rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    if (!q) {
      renderTheoryChapter(activeChapterId);
      return;
    }

    const hits = [];
    THEORY.forEach((ch) => {
      ch.sections.forEach((sec) => {
        const hay = `${ch.title} ${sec.title} ${sec.badge || ""} ${stripHtml(sec.html)}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({ ch, sec });
        }
      });
    });

    tocListEl.innerHTML = hits.length
      ? hits.map((h) => `<li><a class="toc-link" href="#search-${h.sec.id}">C${h.ch.id}: ${escapeHtml(h.sec.title)}</a></li>`).join("")
      : `<li style="font-size:0.83rem;color:var(--text-muted);padding:0.25rem 0.4rem;">Không có mục nào khớp.</li>`;

    theoryContentEl.innerHTML = `
      <div class="search-banner">
        <div>Tìm thấy <strong>${hits.length}</strong> mục lý thuyết khớp từ khóa <strong>"${escapeHtml(rawQuery.trim())}"</strong> trên cả ${THEORY.length} chương.</div>
        <button type="button" class="btn btn-secondary" id="btn-clear-search">Quay lại Chương ${activeChapterId}</button>
      </div>
      ${hits.length === 0
        ? `<div class="card"><p style="margin:0;color:var(--text-muted);">Không tìm thấy nội dung phù hợp. Thử các từ khóa ngắn hơn như <code>VLSM</code>, <code>IPv6</code>, <code>EUI-64</code>, <code>OSPF</code>, <code>STP</code>, <code>DORA</code>, <code>AGDLP</code>, <code>DMZ</code>, <code>SIEM</code>.</p></div>`
        : `<div class="section-stack">
            ${hits.map(({ ch, sec }) => `
              <details class="theory-section" id="search-${sec.id}" open>
                <summary>
                  <span>Chương ${ch.id} · ${escapeHtml(sec.title)}</span>
                  <span class="sec-badge">${escapeHtml(ch.shortTitle)}</span>
                </summary>
                <div class="section-body">
                  ${renderDiagramHtml(sec.diagram)}
                  ${sec.html}
                </div>
              </details>
            `).join("")}
          </div>`
      }
    `;

    const clearBtn = $("#btn-clear-search");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        theorySearchEl.value = "";
        renderTheoryChapter(activeChapterId);
      });
    }
  }

  let searchTimer = null;
  theorySearchEl.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => renderTheorySearch(theorySearchEl.value), 140);
  });

  btnToggleAll.addEventListener("click", () => {
    const sections = $$("details.theory-section", theoryContentEl);
    const anyOpen = sections.some((d) => d.open);
    sections.forEach((d) => { d.open = !anyOpen; });
    btnToggleAll.setAttribute("aria-expanded", String(!anyOpen));
    btnToggleAll.textContent = anyOpen ? "Mở rộng tất cả" : "Thu gọn tất cả";
  });

  btnPracticeChapter.addEventListener("click", () => jumpToChapterQuiz(activeChapterId));

  /* ------------------------------------------------------------------------
     5. TAB 2: TRẮC NGHIỆM (Setup, Practice, Timed Exam, Results, Notebook)
     ------------------------------------------------------------------------ */
  const headerQCount = $("#header-q-count");
  headerQCount.textContent = `${QUESTIONS.length} câu`;

  const quizSetupEl = $("#quiz-setup");
  const quizRunnerEl = $("#quiz-runner");
  const quizResultEl = $("#quiz-result");
  const statsStripEl = $("#quiz-stats-strip");
  const scopeGridEl = $("#scope-grid");
  const quizCountSel = $("#quiz-count");
  const quizMinutesSel = $("#quiz-minutes");
  const optShuffleQ = $("#opt-shuffle-q");
  const optShuffleA = $("#opt-shuffle-a");
  const btnStartQuiz = $("#btn-start-quiz");
  const btnResetProgress = $("#btn-reset-progress");

  // Runner elements
  const runnerScopeLabel = $("#runner-scope-label");
  const runnerModeLabel = $("#runner-mode-label");
  const runnerProgressText = $("#runner-progress-text");
  const runnerProgressFill = $("#runner-progress-fill");
  const runnerTimerEl = $("#runner-timer");
  const timerValEl = $("#timer-val");
  const btnFinishQuiz = $("#btn-finish-quiz");
  const btnExitQuiz = $("#btn-exit-quiz");
  const qNumEl = $("#q-num");
  const qChEl = $("#q-ch");
  const qTagEl = $("#q-tag");
  const btnFlag = $("#btn-flag");
  const qPromptEl = $("#q-prompt");
  const qOptionsEl = $("#q-options");
  const qExplainEl = $("#q-explain");
  const explainHeadEl = $("#explain-head");
  const explainBodyEl = $("#explain-body");
  const btnPrev = $("#btn-prev");
  const btnNext = $("#btn-next");
  const paletteGridEl = $("#palette-grid");

  // Result elements
  const resultSummaryEl = $("#result-summary");
  const resultFilterBtns = $("#result-filter-btns");
  const btnRetryWrong = $("#btn-retry-wrong");
  const btnNewQuiz = $("#btn-new-quiz");
  const reviewListEl = $("#review-list");

  let selectedScope = "all";
  let wrongIds = new Set(loadJson(STORAGE_KEYS.wrongIds, []));
  let userStats = loadJson(STORAGE_KEYS.stats, { attempts: 0, bestScore: null, totalAnswered: 0 });

  let session = null; // Active quiz session state
  let timerInterval = null;
  let activeReviewFilter = "all";

  function persistProgress() {
    saveJson(STORAGE_KEYS.wrongIds, Array.from(wrongIds));
    saveJson(STORAGE_KEYS.stats, userStats);
  }

  function getScopeDefinitions() {
    return [
      { id: "all", title: `Tổng hợp ${THEORY.length} chương`, desc: "Đầy đủ toàn bộ môn học (chuẩn cấu trúc đề cuối kỳ)", count: QUESTIONS.length },
      {
        id: "examHot",
        title: "🔥 Câu sát đề thi thật HCM-UTE",
        desc: "Tuyển chọn câu trọng tâm từ đề thi cuối kỳ Moodle UTE (đã đính chính chuẩn)",
        count: QUESTIONS.filter((q) => q.examHot).length,
      },
      ...THEORY.map((ch) => ({
        id: `ch${ch.id}`,
        title: `Chương ${ch.id}: ${ch.shortTitle}`,
        desc: ch.tags.slice(0, 4).join(" · "),
        count: QUESTIONS.filter((q) => q.chapter === ch.id).length,
      })),
      {
        id: "wrong",
        title: "Sổ tay câu từng sai",
        desc: "Tự động lưu những câu bạn làm sai để ôn lại cho nhớ hẳn",
        count: QUESTIONS.filter((q) => wrongIds.has(q.id)).length,
      },
    ];
  }

  function renderSetupScreen() {
    quizSetupEl.hidden = false;
    quizRunnerEl.hidden = true;
    quizResultEl.hidden = true;

    const wrongCount = QUESTIONS.filter((q) => wrongIds.has(q.id)).length;
    statsStripEl.innerHTML = `
      <div class="stat-box"><span class="stat-val">${QUESTIONS.length}</span><span class="stat-lbl">Tổng câu hỏi</span></div>
      <div class="stat-box"><span class="stat-val">${userStats.attempts}</span><span class="stat-lbl">Lượt làm bài</span></div>
      <div class="stat-box"><span class="stat-val">${userStats.bestScore !== null ? userStats.bestScore.toFixed(1) : "—"}</span><span class="stat-lbl">Điểm cao nhất</span></div>
      <div class="stat-box"><span class="stat-val">${wrongCount}</span><span class="stat-lbl">Câu cần ôn lại</span></div>
    `;

    const scopes = getScopeDefinitions();
    if (selectedScope === "wrong" && wrongCount === 0) selectedScope = "all";

    scopeGridEl.innerHTML = scopes.map((sc) => {
      const disabled = sc.count === 0;
      const sel = sc.id === selectedScope && !disabled;
      return `
        <label class="scope-card${sel ? " selected" : ""}${disabled ? " disabled" : ""}">
          <input type="radio" name="quiz-scope" value="${sc.id}" ${sel ? "checked" : ""} ${disabled ? "disabled" : ""}>
          <div class="scope-top">
            <span class="scope-title">${escapeHtml(sc.title)}</span>
            <span class="scope-count">${sc.count} câu</span>
          </div>
          <span class="scope-desc">${escapeHtml(sc.desc)}</span>
        </label>
      `;
    }).join("");

    $$('input[name="quiz-scope"]', scopeGridEl).forEach((inp) => {
      inp.addEventListener("change", () => {
        selectedScope = inp.value;
        $$(".scope-card", scopeGridEl).forEach((card) => {
          card.classList.toggle("selected", card.querySelector("input").value === selectedScope);
        });
      });
    });

    btnResetProgress.disabled = wrongCount === 0 && userStats.attempts === 0;
  }

  function jumpToChapterQuiz(chId) {
    selectedScope = `ch${chId}`;
    if (session && !session.finished) {
      stopTimer();
      session = null;
    }
    activateMainTab("panel-quiz");
    renderSetupScreen();
    quizCountSel.value = "all";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function buildQuestionPool(scopeId) {
    if (scopeId === "all") return QUESTIONS.slice();
    if (scopeId === "examHot") return QUESTIONS.filter((q) => q.examHot);
    if (scopeId === "wrong") return QUESTIONS.filter((q) => wrongIds.has(q.id));
    if (scopeId.startsWith("ch")) {
      const chNum = Number(scopeId.slice(2));
      return QUESTIONS.filter((q) => q.chapter === chNum);
    }
    return QUESTIONS.slice();
  }

  function startQuizSession(customPool = null, customScopeLabel = null) {
    const mode = $('input[name="quiz-mode"]:checked').value;
    const shuffleQ = optShuffleQ.checked;
    const shuffleA = optShuffleA.checked;
    const countVal = quizCountSel.value;
    const minutes = Number(quizMinutesSel.value) || 45;

    let pool = customPool ? customPool.slice() : buildQuestionPool(selectedScope);
    if (pool.length === 0) return;

    if (shuffleQ) pool = shuffle(pool);
    if (!customPool && countVal !== "all") {
      pool = pool.slice(0, Math.min(Number(countVal), pool.length));
    }

    const items = pool.map((q) => {
      const idxOrder = shuffleA ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3];
      return {
        raw: q,
        options: idxOrder.map((i) => q.options[i]),
        correctIdx: idxOrder.indexOf(q.answer),
        chosenIdx: null,
        flagged: false,
      };
    });

    const scopeDef = getScopeDefinitions().find((s) => s.id === selectedScope);
    session = {
      scopeLabel: customScopeLabel || (scopeDef ? scopeDef.title : "Tổng hợp"),
      mode,
      items,
      index: 0,
      startedAt: Date.now(),
      totalSeconds: mode === "exam" ? minutes * 60 : 0,
      remainingSeconds: mode === "exam" ? minutes * 60 : 0,
      finished: false,
    };

    quizSetupEl.hidden = true;
    quizResultEl.hidden = true;
    quizRunnerEl.hidden = false;

    runnerScopeLabel.textContent = session.scopeLabel;
    runnerModeLabel.textContent = mode === "exam" ? "Thi thử bấm giờ" : "Luyện tập chấm ngay";
    btnFinishQuiz.textContent = mode === "exam" ? "Nộp bài thi" : "Xem tổng kết";

    stopTimer();
    if (mode === "exam") {
      runnerTimerEl.hidden = false;
      runnerTimerEl.classList.remove("danger");
      timerValEl.textContent = formatTime(session.remainingSeconds);
      timerInterval = setInterval(() => {
        if (!session || session.finished) return stopTimer();
        session.remainingSeconds -= 1;
        timerValEl.textContent = formatTime(session.remainingSeconds);
        if (session.remainingSeconds <= 300) runnerTimerEl.classList.add("danger");
        if (session.remainingSeconds <= 0) {
          stopTimer();
          finishQuizSession();
        }
      }, 1000);
    } else {
      runnerTimerEl.hidden = true;
    }

    renderQuestion();
    renderPalette();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function renderQuestion() {
    if (!session) return;
    const item = session.items[session.index];
    const total = session.items.length;
    const answeredCount = session.items.filter((it) => it.chosenIdx !== null).length;

    runnerProgressText.textContent = `Câu ${session.index + 1} / ${total} (Đã chọn ${answeredCount})`;
    runnerProgressFill.style.width = `${Math.round((answeredCount / total) * 100)}%`;

    qNumEl.textContent = `Câu ${session.index + 1}`;
    qChEl.textContent = `Chương ${item.raw.chapter} · ${item.raw.topic}`;
    qTagEl.textContent = item.raw.tag;
    btnFlag.setAttribute("aria-pressed", String(item.flagged));
    btnFlag.innerHTML = item.flagged ? "🚩 <span>Đã đánh dấu</span>" : "🚩 <span>Đánh dấu</span>";

    qPromptEl.innerHTML = formatInlineCode(item.raw.prompt);

    const letters = ["A", "B", "C", "D"];
    const revealed = session.mode === "practice" && item.chosenIdx !== null;

    qOptionsEl.innerHTML = item.options.map((opt, idx) => {
      const cls = ["opt-btn"];
      if (revealed) {
        if (idx === item.correctIdx) cls.push("correct");
        else if (idx === item.chosenIdx) cls.push("wrong");
      } else if (idx === item.chosenIdx) {
        cls.push("selected");
      }
      return `
        <button type="button" class="${cls.join(" ")}" data-opt="${idx}" role="radio" aria-checked="${idx === item.chosenIdx}" ${revealed ? "disabled" : ""}>
          <span class="opt-letter">${letters[idx]}</span>
          <span>${formatInlineCode(opt)}</span>
        </button>
      `;
    }).join("");

    $$(".opt-btn", qOptionsEl).forEach((btn) => {
      btn.addEventListener("click", () => selectOption(Number(btn.dataset.opt)));
    });

    if (revealed) {
      const ok = item.chosenIdx === item.correctIdx;
      qExplainEl.hidden = false;
      qExplainEl.className = `q-explain ${ok ? "is-ok" : "is-bad"}`;
      explainHeadEl.textContent = ok
        ? "✓ Chính xác!"
        : `✗ Chưa đúng — Đáp án đúng là ${letters[item.correctIdx]}`;
      explainBodyEl.innerHTML = formatInlineCode(item.raw.explanation);
    } else {
      qExplainEl.hidden = true;
    }

    btnPrev.disabled = session.index === 0;
    btnNext.textContent = session.index === total - 1 ? "Nộp bài / Xem kết quả →" : "Câu tiếp theo →";
  }

  function selectOption(optIdx) {
    if (!session || session.finished) return;
    const item = session.items[session.index];
    if (session.mode === "practice" && item.chosenIdx !== null) return;

    item.chosenIdx = optIdx;
    if (session.mode === "practice") {
      if (optIdx === item.correctIdx) {
        wrongIds.delete(item.raw.id);
      } else {
        wrongIds.add(item.raw.id);
      }
      persistProgress();
    }
    renderQuestion();
    renderPalette();
  }

  function renderPalette() {
    if (!session) return;
    paletteGridEl.innerHTML = session.items.map((it, idx) => {
      const cls = ["pal-btn"];
      if (idx === session.index) cls.push("current");
      if (it.flagged) cls.push("flagged");
      if (it.chosenIdx !== null) {
        if (session.mode === "practice") {
          cls.push(it.chosenIdx === it.correctIdx ? "ok" : "bad");
        } else {
          cls.push("answered");
        }
      }
      return `<button type="button" class="${cls.join(" ")}" data-pidx="${idx}" aria-label="Đi tới câu ${idx + 1}">${idx + 1}</button>`;
    }).join("");

    $$(".pal-btn", paletteGridEl).forEach((b) => {
      b.addEventListener("click", () => {
        session.index = Number(b.dataset.pidx);
        renderQuestion();
        renderPalette();
      });
    });
  }

  function finishQuizSession() {
    if (!session) return;
    stopTimer();
    session.finished = true;

    const total = session.items.length;
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    const perChapter = {};

    session.items.forEach((it) => {
      const c = it.raw.chapter;
      if (!perChapter[c]) perChapter[c] = { total: 0, ok: 0 };
      perChapter[c].total += 1;

      if (it.chosenIdx === null) {
        unanswered += 1;
        wrongIds.add(it.raw.id);
      } else if (it.chosenIdx === it.correctIdx) {
        correct += 1;
        perChapter[c].ok += 1;
        wrongIds.delete(it.raw.id);
      } else {
        wrong += 1;
        wrongIds.add(it.raw.id);
      }
    });

    const score10 = total ? (correct / total) * 10 : 0;
    const elapsedSec = Math.round((Date.now() - session.startedAt) / 1000);

    userStats.attempts += 1;
    userStats.totalAnswered += correct + wrong;
    if (userStats.bestScore === null || score10 > userStats.bestScore) {
      userStats.bestScore = score10;
    }
    persistProgress();

    quizRunnerEl.hidden = true;
    quizResultEl.hidden = false;

    const passCls = score10 >= 5 ? "pass" : "fail";
    const verdict = score10 >= 8.5
      ? "Xuất sắc! Rất chắc kiến thức cuối kỳ 🎉"
      : score10 >= 6.5
        ? "Khá tốt! Ôn kỹ thêm vài câu sai để đạt điểm A nhé."
        : score10 >= 5
          ? "Đạt yêu cầu, nhưng vẫn còn nhiều câu bẫy cần xem lại."
          : "Cần ôn kỹ lại phần Lý thuyết trước khi thi lại!";

    const bdHtml = Object.keys(perChapter)
      .sort((a, b) => Number(a) - Number(b))
      .map((chNum) => {
        const d = perChapter[chNum];
        const pct = Math.round((d.ok / d.total) * 100);
        const chMeta = THEORY.find((t) => t.id === Number(chNum));
        return `
          <div class="bd-item">
            <div class="bd-head">
              <span>C${chNum}: ${escapeHtml(chMeta ? chMeta.shortTitle : "")}</span>
              <span>${d.ok}/${d.total} (${pct}%)</span>
            </div>
            <div class="bd-bar"><div class="bd-fill" style="width:${pct}%"></div></div>
          </div>
        `;
      }).join("");

    resultSummaryEl.innerHTML = `
      <div class="result-top">
        <div style="display:flex;align-items:center;gap:1.15rem;flex-wrap:wrap;">
          <div class="score-circle ${passCls}">
            <div>
              <div class="score-big">${score10.toFixed(1)}</div>
              <div class="score-sub">/ 10 điểm</div>
            </div>
          </div>
          <div>
            <h2 style="margin:0 0 0.25rem;">Kết quả: ${escapeHtml(session.scopeLabel)}</h2>
            <p style="margin:0 0 0.4rem;color:var(--text-muted);">${verdict}</p>
            <div style="display:flex;gap:0.65rem;flex-wrap:wrap;font-size:0.9rem;">
              <span style="color:var(--ok);font-weight:700;">✓ Đúng: ${correct}</span>
              <span style="color:var(--bad);font-weight:700;">✗ Sai: ${wrong}</span>
              <span style="color:var(--warn);font-weight:700;">• Bỏ trống: ${unanswered}</span>
              <span style="color:var(--text-muted);">⏱ Thời gian: ${formatTime(elapsedSec)}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="breakdown-grid">${bdHtml}</div>
    `;

    const wrongItems = session.items.filter((it) => it.chosenIdx !== it.correctIdx);
    btnRetryWrong.hidden = wrongItems.length === 0;
    btnRetryWrong.textContent = `Làm lại ${wrongItems.length} câu sai / bỏ trống`;

    activeReviewFilter = wrongItems.length > 0 ? "wrong" : "all";
    $$(".chip", resultFilterBtns).forEach((c) => {
      c.classList.toggle("active", c.dataset.filter === activeReviewFilter);
    });
    renderReviewList();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderReviewList() {
    if (!session) return;
    const letters = ["A", "B", "C", "D"];
    const filtered = session.items
      .map((it, idx) => ({ it, num: idx + 1 }))
      .filter(({ it }) => {
        if (activeReviewFilter === "correct") return it.chosenIdx === it.correctIdx;
        if (activeReviewFilter === "wrong") return it.chosenIdx !== null && it.chosenIdx !== it.correctIdx;
        if (activeReviewFilter === "unanswered") return it.chosenIdx === null;
        return true;
      });

    if (filtered.length === 0) {
      reviewListEl.innerHTML = `<div class="card"><p style="margin:0;color:var(--text-muted);">Không có câu hỏi nào thuộc bộ lọc này.</p></div>`;
      return;
    }

    reviewListEl.innerHTML = filtered.map(({ it, num }) => {
      const isSkip = it.chosenIdx === null;
      const isOk = it.chosenIdx === it.correctIdx;
      const statusCls = isSkip ? "is-skip" : isOk ? "is-ok" : "is-bad";
      const statusText = isSkip ? "Bỏ trống" : isOk ? "Chính xác" : "Chưa đúng";
      return `
        <article class="review-item ${statusCls}">
          <div class="q-head" style="margin-bottom:0.45rem;">
            <div class="q-badges">
              <span class="q-num">Câu ${num}</span>
              <span class="q-ch">Chương ${it.raw.chapter} · ${escapeHtml(it.raw.topic)}</span>
              <span class="q-tag">${statusText}</span>
            </div>
          </div>
          <div style="font-weight:650;">${formatInlineCode(it.raw.prompt)}</div>
          <ul class="review-opts">
            ${it.options.map((o, idx) => {
              let cls = "";
              let mark = "";
              if (idx === it.correctIdx) { cls = "rev-ok"; mark = " ✓ (Đáp án đúng)"; }
              else if (idx === it.chosenIdx) { cls = "rev-bad"; mark = " ✗ (Bạn chọn)"; }
              return `<li class="${cls}"><strong>${letters[idx]}.</strong> ${formatInlineCode(o)}${mark}</li>`;
            }).join("")}
          </ul>
          <div class="review-explain"><strong>Giải thích:</strong> ${formatInlineCode(it.raw.explanation)}</div>
        </article>
      `;
    }).join("");
  }

  /* Event bindings for Quiz */
  btnStartQuiz.addEventListener("click", () => startQuizSession());

  btnResetProgress.addEventListener("click", async () => {
    const ok = await askConfirm(
      "Xóa lịch sử ôn tập?",
      "Thao tác này sẽ xóa toàn bộ danh sách câu từng sai và thống kê điểm cao nhất đã lưu trên trình duyệt.",
      "Xóa lịch sử"
    );
    if (!ok) return;
    wrongIds.clear();
    userStats = { attempts: 0, bestScore: null, totalAnswered: 0 };
    persistProgress();
    renderSetupScreen();
  });

  btnFlag.addEventListener("click", () => {
    if (!session) return;
    session.items[session.index].flagged = !session.items[session.index].flagged;
    renderQuestion();
    renderPalette();
  });

  btnPrev.addEventListener("click", () => {
    if (!session || session.index <= 0) return;
    session.index -= 1;
    renderQuestion();
    renderPalette();
  });

  btnNext.addEventListener("click", async () => {
    if (!session) return;
    if (session.index < session.items.length - 1) {
      session.index += 1;
      renderQuestion();
      renderPalette();
    } else {
      await handleFinishRequest();
    }
  });

  async function handleFinishRequest() {
    if (!session) return;
    const unanswered = session.items.filter((it) => it.chosenIdx === null).length;
    const msg = unanswered > 0
      ? `Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn có chắc chắn muốn nộp bài và xem kết quả ngay không?`
      : "Bạn đã chọn đủ đáp án cho tất cả câu hỏi. Nộp bài để xem điểm và giải thích chi tiết?";
    const ok = await askConfirm("Nộp bài & Chấm điểm", msg, "Nộp bài");
    if (ok) finishQuizSession();
  }

  btnFinishQuiz.addEventListener("click", handleFinishRequest);

  btnExitQuiz.addEventListener("click", async () => {
    const ok = await askConfirm("Thoát phiên làm bài?", "Tiến độ câu đang làm trong phiên hiện tại sẽ không được chấm điểm.", "Thoát ra");
    if (!ok) return;
    stopTimer();
    session = null;
    renderSetupScreen();
  });

  $$(".chip", resultFilterBtns).forEach((chip) => {
    chip.addEventListener("click", () => {
      activeReviewFilter = chip.dataset.filter;
      $$(".chip", resultFilterBtns).forEach((c) => c.classList.toggle("active", c === chip));
      renderReviewList();
    });
  });

  btnRetryWrong.addEventListener("click", () => {
    if (!session) return;
    const wrongRaw = session.items.filter((it) => it.chosenIdx !== it.correctIdx).map((it) => it.raw);
    if (wrongRaw.length === 0) return;
    startQuizSession(wrongRaw, `Ôn lại ${wrongRaw.length} câu sai`);
  });

  btnNewQuiz.addEventListener("click", () => {
    session = null;
    renderSetupScreen();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Keyboard shortcuts during active quiz
  document.addEventListener("keydown", (e) => {
    if (!session || session.finished || quizRunnerEl.hidden) return;
    if (confirmDialog.open || (a4Dialog && a4Dialog.open)) return;
    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;

    if (["1", "2", "3", "4"].includes(e.key)) {
      e.preventDefault();
      selectOption(Number(e.key) - 1);
    } else if (e.key === "ArrowLeft" && session.index > 0) {
      e.preventDefault();
      session.index -= 1;
      renderQuestion();
      renderPalette();
    } else if (e.key === "ArrowRight" && session.index < session.items.length - 1) {
      e.preventDefault();
      session.index += 1;
      renderQuestion();
      renderPalette();
    }
  });

  /* ------------------------------------------------------------------------
     Initial Boot
     ------------------------------------------------------------------------ */
  renderTheoryChapter(activeChapterId);
  renderSetupScreen();
})();
