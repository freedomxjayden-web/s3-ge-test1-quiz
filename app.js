(() => {
  const STORAGE_KEY_HISTORY = "s3_ge_test1_quiz_history_v1";
  const STORAGE_KEY_LANG = "s3_ge_test1_quiz_lang_v1";

  const I18N = {
    zh: {
      appTitle: "S3 GE Test 1 刷題練習",
      appSub: "Self-test 分類溫習系統",
      navHistory: "作答紀錄",
      statTotalAttempts: "總練習次數",
      statAvgScore: "平均正確率",
      statWrongCount: "累積錯題數",
      btnPracticeWrong: "重做錯題",
      selfTestHeading: "Self-test 分類選擇",
      selfTestDesc: "對應 GE Test 1 大綱右側 Self-test 清單，點擊分類開始刷題",
      btnPracticeAll: "全部做曬",
      btnMultiSelect: "自選多個分類",
      btnMultiSelectDone: "取消自選",
      btnSelectAll: "全選",
      btnClearSelection: "清除",
      btnStartSelected: "開始合併刷題",
      multiSelectStatus: (cats, qs) => `已選 ${cats} 個分類（共 ${qs} 題）`,
      allModeTitle: "全部做曬（所有分類）",
      customModePrefix: "自選合併：",
      shuffleLabel: "隨機出題",
      extraHeading: "工作紙其他題目",
      extraDesc: "收錄時態工作紙（Text 1–3）與問路對話（Q1–10），方便一併溫習",
      tagPdf: "工作紙原題",
      tagBonus: "補充練習",
      tagEmpty: "待匯入題目",
      questionsCount: (n) => `${n} 題`,
      attemptsCount: (n) => `已做 ${n} 次`,
      bestScore: (p) => `最高 ${p}%`,
      notAttempted: "尚未練習",
      startLabel: "開始 →",
      comingSoon: "未上傳題目",
      btnBackHome: "返回分類",
      btnBackHistory: "返回紀錄列表",
      typeMc: "選擇題",
      typeFill: "填充題",
      fillPlaceholder: "輸入答案，例如 to buy / not playing",
      btnCheckAnswer: "提交答案",
      fillTip: "輸入答案後按 Enter 提交（不區分大小寫）",
      feedbackCorrect: "✓ 答對了！",
      feedbackWrong: "✗ 答錯了",
      correctAnswerIs: "正確答案：",
      explanationLabel: "題目詳解",
      btnNext: "下一題",
      btnFinish: "查看結果",
      btnPracticeAgain: "再刷一次",
      btnRetryWrong: "只重做本輪錯題",
      btnViewHistory: "查看作答紀錄",
      reviewHeading: "本輪答題檢討",
      filterAll: "全部題目",
      filterWrong: "只看錯題",
      yourAnswer: "你的答案：",
      correctAnswer: "正確答案：",
      statusCorrect: "答對",
      statusWrong: "答錯",
      noWrongCongrats: "太棒了！這一輪沒有錯題 🎉",
      historyHeading: "作答紀錄",
      btnClearHistory: "清除全部紀錄",
      confirmClearHistory: "確定要清除所有作答紀錄與統計次數嗎？此動作無法復原。",
      historyEmpty: "目前還沒有作答紀錄，快選一個分類開始刷題吧！",
      allCategories: "全部分類",
      wrongItemsLabel: (n) => `錯 ${n} 題`,
      viewDetail: "查看詳情 →",
      recordQuestionsHeading: "作答明細與錯題解釋",
      wrongPracticeTitle: "錯題重溫練習",
      durationFmt: (sec) => {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      }
    },
    en: {
      appTitle: "S3 GE Test 1 Quiz",
      appSub: "Self-test Categorized Practice",
      navHistory: "History",
      statTotalAttempts: "Total Attempts",
      statAvgScore: "Avg. Accuracy",
      statWrongCount: "Wrong Bank",
      btnPracticeWrong: "Retry Wrong",
      selfTestHeading: "Self-test Categories",
      selfTestDesc: "Based on the Self-test list on the right side of the GE Test 1 syllabus. Pick a category to start.",
      btnPracticeAll: "Practice All",
      btnMultiSelect: "Select Multiple",
      btnMultiSelectDone: "Cancel Multi-Select",
      btnSelectAll: "Select All",
      btnClearSelection: "Clear",
      btnStartSelected: "Start Combined Quiz",
      multiSelectStatus: (cats, qs) => `${cats} ${cats === 1 ? "category" : "categories"} selected (${qs} Qs)`,
      allModeTitle: "All Categories",
      customModePrefix: "Combined: ",
      shuffleLabel: "Shuffle",
      extraHeading: "Other Worksheet Questions",
      extraDesc: "Includes Tenses Worksheet (Text 1–3) & Asking for Directions (Q1–10).",
      tagPdf: "Worksheet",
      tagBonus: "Bonus Practice",
      tagEmpty: "No Questions Yet",
      questionsCount: (n) => `${n} Qs`,
      attemptsCount: (n) => `${n} ${n === 1 ? "attempt" : "attempts"}`,
      bestScore: (p) => `Best ${p}%`,
      notAttempted: "Not started",
      startLabel: "Start →",
      comingSoon: "Empty",
      btnBackHome: "Categories",
      btnBackHistory: "Back to History",
      typeMc: "Multiple Choice",
      typeFill: "Fill in the Blank",
      fillPlaceholder: "Type your answer, e.g. to buy / not playing",
      btnCheckAnswer: "Check Answer",
      fillTip: "Press Enter to submit (case-insensitive)",
      feedbackCorrect: "✓ Correct!",
      feedbackWrong: "✗ Incorrect",
      correctAnswerIs: "Correct answer: ",
      explanationLabel: "Explanation",
      btnNext: "Next",
      btnFinish: "See Results",
      btnPracticeAgain: "Practice Again",
      btnRetryWrong: "Retry Wrong Only",
      btnViewHistory: "View History",
      reviewHeading: "Session Review",
      filterAll: "All Questions",
      filterWrong: "Wrong Only",
      yourAnswer: "Your answer: ",
      correctAnswer: "Correct answer: ",
      statusCorrect: "Correct",
      statusWrong: "Wrong",
      noWrongCongrats: "Awesome! Zero mistakes in this session 🎉",
      historyHeading: "Attempt History",
      btnClearHistory: "Clear All History",
      confirmClearHistory: "Are you sure you want to delete all attempt records and counts? This cannot be undone.",
      historyEmpty: "No attempt records yet. Pick a category on the home page to start practicing!",
      allCategories: "All Categories",
      wrongItemsLabel: (n) => `${n} wrong`,
      viewDetail: "Review →",
      recordQuestionsHeading: "Answer Breakdown & Explanations",
      wrongPracticeTitle: "Wrong Questions Review",
      durationFmt: (sec) => {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      }
    }
  };

  // App State
  let lang = localStorage.getItem(STORAGE_KEY_LANG) || "zh";
  let history = loadHistory();
  let currentView = "home";
  let historyCategoryFilter = "all";
  let currentRecordId = null;
  let resultFilter = "all";
  let recordFilter = "all";
  let multiSelectMode = false;
  let selectedCatIds = new Set();

  // Active Quiz Session
  let session = null;

  // Helpers
  function t(key, ...args) {
    const val = I18N[lang][key];
    return typeof val === "function" ? val(...args) : val;
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveHistory() {
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
  }

  function getCategoryById(id) {
    return window.QUIZ_DATA.categories.find((c) => c.id === id);
  }

  function getQuestionById(qId) {
    for (const [catId, list] of Object.entries(window.QUIZ_DATA.questions)) {
      const found = list.find((q) => q.id === qId);
      if (found) return { ...found, categoryId: catId };
    }
    return null;
  }

  function normalizeText(str) {
    return String(str || "")
      .trim()
      .replace(/[’‘]/g, "'")
      .replace(/\.+$/g, "")
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatDateTime(iso) {
    const d = new Date(iso);
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function getCatDisplayName(catId, customLabel) {
    if (catId === "__wrong__") return t("wrongPracticeTitle");
    if (catId === "__all__") return t("allModeTitle");
    if (catId === "__custom__") return customLabel ? `${t("customModePrefix")}${customLabel}` : t("customModePrefix").replace(/[:：]\s*$/, "");
    const cat = getCategoryById(catId);
    if (!cat) return catId;
    return lang === "zh" ? `${cat.code} · ${cat.nameZh}` : cat.nameEn;
  }

  function getCatShortName(catId, customLabel) {
    if (catId === "__wrong__") return t("wrongPracticeTitle");
    if (catId === "__all__") return t("allModeTitle");
    if (catId === "__custom__") return customLabel ? `${t("customModePrefix")}${customLabel}` : t("btnMultiSelect");
    const cat = getCategoryById(catId);
    if (!cat) return catId;
    return cat.code;
  }

  function getAllActiveCategories() {
    return window.QUIZ_DATA.categories.filter((c) => (window.QUIZ_DATA.questions[c.id] || []).length > 0);
  }

  function getCombinedQuestions(catIds) {
    const combined = [];
    for (const cid of catIds) {
      const qs = window.QUIZ_DATA.questions[cid] || [];
      qs.forEach((q) => combined.push({ ...q, categoryId: cid }));
    }
    return combined;
  }

  function getExplanation(q) {
    return lang === "zh" ? q.explanationZh : q.explanationEn;
  }

  function getFullPromptText(q) {
    if (q.type === "fill") {
      return `${q.before}______ (${q.hint})${q.after}`;
    }
    return q.prompt;
  }

  function formatOptionDisplay(q, key) {
    if (!key) return "—";
    if (q.type === "mc") {
      const opt = q.options.find((o) => o.key === key);
      return opt ? `${opt.key}. ${opt.text}` : key;
    }
    return key;
  }

  // Compute unique wrong questions currently unresolved (most recent attempt on each question was wrong)
  function getUnresolvedWrongQuestions() {
    const latestByQ = new Map();
    // history is stored newest-first, so iterate oldest-first
    for (let i = history.length - 1; i >= 0; i--) {
      const rec = history[i];
      for (const item of rec.items) {
        latestByQ.set(item.questionId, item.isCorrect);
      }
    }
    const wrongQs = [];
    for (const [qId, isCorrect] of latestByQ.entries()) {
      if (!isCorrect) {
        const q = getQuestionById(qId);
        if (q) wrongQs.push(q);
      }
    }
    return wrongQs;
  }

  // View Switching
  function showView(viewName) {
    currentView = viewName;
    document.querySelectorAll(".view").forEach((el) => el.classList.remove("active"));
    document.getElementById(`view-${viewName}`).classList.add("active");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // Apply Static Translations
  function applyStaticI18n() {
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang][key]) {
        el.textContent = t(key);
      }
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    const fillInput = document.getElementById("fillInput");
    if (fillInput) fillInput.placeholder = t("fillPlaceholder");
  }

  function reRenderCurrentView() {
    applyStaticI18n();
    updateTopbarBadge();
    if (currentView === "home") renderHome();
    else if (currentView === "quiz") renderQuizQuestion();
    else if (currentView === "result") renderResult();
    else if (currentView === "history") renderHistory();
    else if (currentView === "record-detail") renderRecordDetail();
  }

  function updateTopbarBadge() {
    document.getElementById("historyCountBadge").textContent = history.length;
  }

  // ================= HOME RENDERING =================
  function renderHome() {
    updateTopbarBadge();

    // Stats
    const totalAttempts = history.length;
    document.getElementById("statTotalAttempts").textContent = totalAttempts;

    if (totalAttempts > 0) {
      const avg = Math.round(
        history.reduce((sum, r) => sum + (r.score / r.total) * 100, 0) / totalAttempts
      );
      document.getElementById("statAvgScore").textContent = `${avg}%`;
    } else {
      document.getElementById("statAvgScore").textContent = "--";
    }

    const wrongQs = getUnresolvedWrongQuestions();
    document.getElementById("statWrongCount").textContent = wrongQs.length;
    const practiceWrongBtn = document.getElementById("practiceAllWrongBtn");
    practiceWrongBtn.disabled = wrongQs.length === 0;

    // Practice All button count
    const allActiveCats = getAllActiveCategories();
    const allQsCount = getCombinedQuestions(allActiveCats.map((c) => c.id)).length;
    document.getElementById("allQsCountTag").textContent = allQsCount;

    // Multi-select toggle button & bar
    const toggleMultiBtn = document.getElementById("toggleMultiSelectBtn");
    toggleMultiBtn.classList.toggle("active-mode", multiSelectMode);
    toggleMultiBtn.querySelector("[data-i18n]").textContent = multiSelectMode
      ? t("btnMultiSelectDone")
      : t("btnMultiSelect");

    const multiBar = document.getElementById("multiSelectBar");
    multiBar.style.display = multiSelectMode ? "flex" : "none";
    if (multiSelectMode) {
      const selectedCount = selectedCatIds.size;
      const selectedQsCount = getCombinedQuestions([...selectedCatIds]).length;
      document.getElementById("multiSelectStatus").textContent = t(
        "multiSelectStatus",
        selectedCount,
        selectedQsCount
      );
      document.getElementById("startMultiSelectBtn").disabled = selectedQsCount === 0;
    }

    // Categories
    const selfTestGrid = document.getElementById("selfTestGrid");
    const extraPdfGrid = document.getElementById("extraPdfGrid");
    selfTestGrid.innerHTML = "";
    extraPdfGrid.innerHTML = "";

    for (const cat of window.QUIZ_DATA.categories) {
      const qs = window.QUIZ_DATA.questions[cat.id] || [];
      const catRecords = history.filter((r) => r.categoryId === cat.id);
      const attempts = catRecords.length;
      const best = attempts
        ? Math.max(...catRecords.map((r) => Math.round((r.score / r.total) * 100)))
        : null;

      const isEmpty = qs.length === 0;
      const isSelected = multiSelectMode && selectedCatIds.has(cat.id);
      const card = document.createElement("button");
      card.type = "button";
      card.className = `cat-card${isEmpty ? " disabled" : ""}${isSelected ? " selected" : ""}`;
      card.disabled = isEmpty;

      const tagClass =
        cat.sourceTag === "pdf"
          ? "tag-pdf"
          : cat.sourceTag === "bonus"
          ? "tag-bonus"
          : "tag-empty";
      const tagText =
        cat.sourceTag === "pdf"
          ? t("tagPdf")
          : cat.sourceTag === "bonus"
          ? t("tagBonus")
          : t("tagEmpty");

      card.innerHTML = `
        <div>
          <div class="cat-top">
            <span class="cat-icon">${
              multiSelectMode && !isEmpty
                ? `<span class="cat-checkbox">${isSelected ? "✓" : ""}</span>`
                : cat.icon
            }</span>
            <div class="cat-tags">
              <span class="tag ${tagClass}">${tagText}</span>
              ${!isEmpty ? `<span class="tag tag-empty">${t("questionsCount", qs.length)}</span>` : ""}
            </div>
          </div>
          <div class="cat-code">${cat.code}</div>
          <div class="cat-subtitle">${lang === "zh" ? cat.nameZh : cat.nameEn}</div>
          <div class="cat-desc">${lang === "zh" ? cat.descZh : cat.descEn}</div>
        </div>
        <div class="cat-footer">
          <div class="cat-metrics">
            <span>${attempts > 0 ? t("attemptsCount", attempts) : t("notAttempted")}</span>
            ${best !== null ? `<span>· <strong>${t("bestScore", best)}</strong></span>` : ""}
          </div>
          <span class="cat-start-arrow">${
            isEmpty
              ? t("comingSoon")
              : multiSelectMode
              ? isSelected
                ? "✓"
                : "+"
              : t("startLabel")
          }</span>
        </div>
      `;

      if (!isEmpty) {
        card.addEventListener("click", () => {
          if (multiSelectMode) {
            if (selectedCatIds.has(cat.id)) selectedCatIds.delete(cat.id);
            else selectedCatIds.add(cat.id);
            renderHome();
          } else {
            startQuiz(cat.id, qs.map((q) => ({ ...q, categoryId: cat.id })));
          }
        });
      }

      if (cat.group === "self-test") {
        selfTestGrid.appendChild(card);
      } else {
        extraPdfGrid.appendChild(card);
      }
    }
  }

  // ================= QUIZ LOGIC =================
  function startQuiz(categoryId, questionList, customLabel = null, sourceCatIds = null) {
    const shuffle = document.getElementById("shuffleToggle").checked;
    const questions = shuffle ? shuffleArray(questionList) : [...questionList];

    session = {
      categoryId,
      customLabel,
      sourceCatIds,
      questions,
      index: 0,
      score: 0,
      answered: false,
      currentUserAnswer: null,
      currentIsCorrect: false,
      startedAt: Date.now(),
      items: []
    };

    showView("quiz");
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    if (!session) return;
    const q = session.questions[session.index];
    const total = session.questions.length;

    const isCombined =
      session.categoryId === "__all__" ||
      session.categoryId === "__custom__" ||
      session.categoryId === "__wrong__";
    const badgeLabel =
      isCombined && q.categoryId
        ? getCatShortName(q.categoryId)
        : getCatShortName(session.categoryId, session.customLabel);

    document.getElementById("quizCatBadge").textContent = badgeLabel;
    document.getElementById("quizProgressText").textContent = `${session.index + 1} / ${total}`;
    document.getElementById("quizLiveScore").textContent = `✓ ${session.score}`;
    document.getElementById("quizProgressFill").style.width = `${((session.index + (session.answered ? 1 : 0)) / total) * 100}%`;

    document.getElementById("qNumBadge").textContent = `Q${q.num}`;
    document.getElementById("qTypeTag").textContent = q.type === "mc" ? t("typeMc") : t("typeFill");

    const promptEl = document.getElementById("questionPrompt");
    const mcContainer = document.getElementById("mcOptionsContainer");
    const fillContainer = document.getElementById("fillContainer");
    const feedbackBox = document.getElementById("feedbackBox");
    const nextBtn = document.getElementById("nextQuestionBtn");

    let contextHtml = "";
    if (q.context) {
      contextHtml = `<div class="q-context-box">${escapeHtml(q.context)}</div>`;
    }

    if (q.type === "mc") {
      promptEl.innerHTML = `${contextHtml}<div>${escapeHtml(q.prompt)}</div>`;
      mcContainer.style.display = "grid";
      fillContainer.style.display = "none";
      mcContainer.innerHTML = "";

      q.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.disabled = session.answered;

        if (session.answered) {
          if (opt.key === q.answer) btn.classList.add("correct");
          else if (opt.key === session.currentUserAnswer && !session.currentIsCorrect) {
            btn.classList.add("wrong");
          }
        }

        btn.innerHTML = `
          <span class="option-key">${opt.key}</span>
          <span>${opt.text}</span>
        `;
        btn.addEventListener("click", () => submitMcAnswer(opt.key));
        mcContainer.appendChild(btn);
      });
    } else {
      const displayBlank = session.answered
        ? session.currentUserAnswer || "___"
        : "________";
      promptEl.innerHTML = `${contextHtml}<div>${escapeHtml(q.before)}<span class="inline-blank">${escapeHtml(displayBlank)}</span> <span class="inline-hint">(${escapeHtml(q.hint)})</span>${escapeHtml(q.after)}</div>`;
      mcContainer.style.display = "none";
      fillContainer.style.display = "block";

      const fillInput = document.getElementById("fillInput");
      const fillSubmitBtn = document.getElementById("fillSubmitBtn");
      fillInput.placeholder = t("fillPlaceholder");
      fillInput.disabled = session.answered;
      fillSubmitBtn.disabled = session.answered;
      fillInput.classList.remove("correct", "wrong");

      if (session.answered) {
        fillInput.value = session.currentUserAnswer || "";
        fillInput.classList.add(session.currentIsCorrect ? "correct" : "wrong");
      } else {
        fillInput.value = "";
        setTimeout(() => fillInput.focus(), 30);
      }
    }

    if (session.answered) {
      feedbackBox.style.display = "block";
      feedbackBox.className = `feedback-box ${session.currentIsCorrect ? "is-correct" : "is-wrong"}`;
      document.getElementById("feedbackHeader").textContent = session.currentIsCorrect
        ? t("feedbackCorrect")
        : t("feedbackWrong");

      const correctLine = document.getElementById("feedbackCorrectLine");
      if (session.currentIsCorrect) {
        correctLine.style.display = "none";
      } else {
        correctLine.style.display = "block";
        correctLine.textContent = `${t("correctAnswerIs")}${formatOptionDisplay(q, q.answer)}`;
      }

      document.getElementById("feedbackExplanationText").textContent = getExplanation(q);
      nextBtn.style.display = "inline-flex";
      document.getElementById("nextQuestionBtnText").textContent =
        session.index === total - 1 ? t("btnFinish") : t("btnNext");
    } else {
      feedbackBox.style.display = "none";
      nextBtn.style.display = "none";
    }
  }

  function submitMcAnswer(selectedKey) {
    if (!session || session.answered) return;
    const q = session.questions[session.index];
    const isCorrect = selectedKey === q.answer;
    recordAnswer(q, selectedKey, isCorrect);
  }

  function submitFillAnswer() {
    if (!session || session.answered) return;
    const q = session.questions[session.index];
    const input = document.getElementById("fillInput");
    const raw = input.value.trim();
    if (!raw) {
      input.focus();
      return;
    }
    const normalized = normalizeText(raw);
    const accepted = (q.accepted || [q.answer]).map(normalizeText);
    const isCorrect = accepted.includes(normalized);
    recordAnswer(q, raw, isCorrect);
  }

  function recordAnswer(q, userAnswer, isCorrect) {
    session.answered = true;
    session.currentUserAnswer = userAnswer;
    session.currentIsCorrect = isCorrect;
    if (isCorrect) session.score += 1;

    session.items.push({
      questionId: q.id,
      userAnswer,
      correctAnswer: q.answer,
      isCorrect
    });

    renderQuizQuestion();
  }

  function nextQuestion() {
    if (!session || !session.answered) return;
    if (session.index < session.questions.length - 1) {
      session.index += 1;
      session.answered = false;
      session.currentUserAnswer = null;
      session.currentIsCorrect = false;
      renderQuizQuestion();
    } else {
      finishSession();
    }
  }

  function finishSession() {
    const durationSec = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));
    const record = {
      id: `rec_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      categoryId: session.categoryId,
      customLabel: session.customLabel || null,
      timestamp: new Date().toISOString(),
      score: session.score,
      total: session.questions.length,
      durationSec,
      items: session.items
    };

    history.unshift(record);
    saveHistory();
    session.completedRecord = record;
    resultFilter = "all";
    updateTopbarBadge();
    showView("result");
    renderResult();
  }

  // ================= RESULT VIEW =================
  function renderResult() {
    if (!session || !session.completedRecord) return;
    const rec = session.completedRecord;
    const percent = Math.round((rec.score / rec.total) * 100);
    const wrongCount = rec.total - rec.score;

    document.getElementById("resultCatName").textContent = getCatDisplayName(rec.categoryId, rec.customLabel);
    document.getElementById("resultPercent").textContent = `${percent}%`;
    document.getElementById("resultFraction").textContent = `${rec.score} / ${rec.total}`;
    document.getElementById("resultCorrectPill").textContent = `✓ ${rec.score}`;
    document.getElementById("resultWrongPill").textContent = `✗ ${wrongCount}`;
    document.getElementById("resultTimePill").textContent = `⏱ ${t("durationFmt", rec.durationSec)}`;

    const retryWrongBtn = document.getElementById("retrySessionWrongBtn");
    retryWrongBtn.style.display = wrongCount > 0 ? "inline-flex" : "none";

    document.querySelectorAll("#resultFilterTabs .filter-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.filter === resultFilter);
    });

    renderReviewList("resultReviewList", rec.items, resultFilter);
  }

  function renderReviewList(containerId, items, filterMode) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    const filtered = filterMode === "wrong" ? items.filter((i) => !i.isCorrect) : items;

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🎉</div>
          <p>${t("noWrongCongrats")}</p>
        </div>
      `;
      return;
    }

    filtered.forEach((item) => {
      const q = getQuestionById(item.questionId);
      if (!q) return;

      const el = document.createElement("div");
      el.className = `review-item ${item.isCorrect ? "correct" : "wrong"}`;

      const userAnsDisplay = formatOptionDisplay(q, item.userAnswer);
      const correctAnsDisplay = formatOptionDisplay(q, item.correctAnswer);

      el.innerHTML = `
        <div class="review-item-top">
          <span class="q-num-badge">Q${q.num}</span>
          <span class="review-status ${item.isCorrect ? "correct" : "wrong"}">
            ${item.isCorrect ? t("statusCorrect") : t("statusWrong")}
          </span>
        </div>
        <div class="review-prompt">${escapeHtml(getFullPromptText(q))}</div>
        <div class="review-answers">
          <div>
            <span class="ans-label">${t("yourAnswer")}</span>
            <span class="${item.isCorrect ? "ans-user-correct" : "ans-user-wrong"}">${escapeHtml(userAnsDisplay)}</span>
          </div>
          ${
            !item.isCorrect
              ? `<div>
                  <span class="ans-label">${t("correctAnswer")}</span>
                  <span class="ans-correct">${escapeHtml(correctAnsDisplay)}</span>
                </div>`
              : ""
          }
        </div>
        <div class="review-explanation">
          <div class="explanation-label">${t("explanationLabel")}</div>
          <div>${escapeHtml(getExplanation(q))}</div>
        </div>
      `;
      container.appendChild(el);
    });
  }

  // ================= HISTORY VIEW =================
  function renderHistory() {
    updateTopbarBadge();

    // Filter chips
    const filterBar = document.getElementById("historyFilterBar");
    filterBar.innerHTML = "";

    const usedCatIds = [...new Set(history.map((r) => r.categoryId))];
    const chips = [{ id: "all", label: t("allCategories") }];
    usedCatIds.forEach((cid) => chips.push({ id: cid, label: getCatShortName(cid) }));

    chips.forEach((chip) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-chip${historyCategoryFilter === chip.id ? " active" : ""}`;
      btn.textContent = chip.label;
      btn.addEventListener("click", () => {
        historyCategoryFilter = chip.id;
        renderHistory();
      });
      filterBar.appendChild(btn);
    });

    const listEl = document.getElementById("historyList");
    listEl.innerHTML = "";

    const filtered =
      historyCategoryFilter === "all"
        ? history
        : history.filter((r) => r.categoryId === historyCategoryFilter);

    document.getElementById("clearHistoryBtn").disabled = history.length === 0;

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📋</div>
          <p>${t("historyEmpty")}</p>
        </div>
      `;
      return;
    }

    filtered.forEach((rec) => {
      const percent = Math.round((rec.score / rec.total) * 100);
      const wrongCount = rec.total - rec.score;
      const scoreClass = percent >= 80 ? "high" : percent >= 60 ? "mid" : "low";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "history-card";
      btn.innerHTML = `
        <div>
          <div class="history-card-title">${escapeHtml(getCatDisplayName(rec.categoryId, rec.customLabel))}</div>
          <div class="history-card-meta">
            ${formatDateTime(rec.timestamp)} · ⏱ ${t("durationFmt", rec.durationSec)} · ${t("wrongItemsLabel", wrongCount)}
          </div>
        </div>
        <div class="history-card-right">
          <span class="score-pill ${scoreClass}">${rec.score}/${rec.total} (${percent}%)</span>
          <span class="cat-start-arrow">${t("viewDetail")}</span>
        </div>
      `;
      btn.addEventListener("click", () => {
        currentRecordId = rec.id;
        recordFilter = wrongCount > 0 ? "wrong" : "all";
        showView("record-detail");
        renderRecordDetail();
      });
      listEl.appendChild(btn);
    });
  }

  // ================= RECORD DETAIL VIEW =================
  function renderRecordDetail() {
    const rec = history.find((r) => r.id === currentRecordId);
    if (!rec) {
      showView("history");
      renderHistory();
      return;
    }

    const percent = Math.round((rec.score / rec.total) * 100);
    const wrongCount = rec.total - rec.score;

    document.getElementById("recordDetailTitle").textContent = getCatShortName(rec.categoryId, rec.customLabel);

    const summaryBar = document.getElementById("recordSummaryBar");
    summaryBar.innerHTML = `
      <div>
        <div class="history-card-title">${escapeHtml(getCatDisplayName(rec.categoryId, rec.customLabel))}</div>
        <div class="history-card-meta">${formatDateTime(rec.timestamp)} · ⏱ ${t("durationFmt", rec.durationSec)}</div>
      </div>
      <div class="result-substats" style="margin-bottom: 0;">
        <span class="substat-pill correct">✓ ${rec.score} / ${rec.total} (${percent}%)</span>
        <span class="substat-pill wrong">✗ ${wrongCount}</span>
      </div>
    `;

    document.querySelectorAll("#recordFilterTabs .filter-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.filter === recordFilter);
    });

    renderReviewList("recordDetailList", rec.items, recordFilter);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ================= EVENT LISTENERS =================
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      localStorage.setItem(STORAGE_KEY_LANG, lang);
      reRenderCurrentView();
    });
  });

  document.getElementById("brandBtn").addEventListener("click", () => {
    showView("home");
    renderHome();
  });

  document.getElementById("historyNavBtn").addEventListener("click", () => {
    historyCategoryFilter = "all";
    showView("history");
    renderHistory();
  });

  document.getElementById("practiceAllWrongBtn").addEventListener("click", () => {
    const wrongQs = getUnresolvedWrongQuestions();
    if (wrongQs.length > 0) {
      startQuiz("__wrong__", wrongQs);
    }
  });

  document.getElementById("practiceAllBtn").addEventListener("click", () => {
    const allIds = getAllActiveCategories().map((c) => c.id);
    const allQs = getCombinedQuestions(allIds);
    if (allQs.length > 0) {
      multiSelectMode = false;
      startQuiz("__all__", allQs, null, allIds);
    }
  });

  document.getElementById("toggleMultiSelectBtn").addEventListener("click", () => {
    multiSelectMode = !multiSelectMode;
    if (!multiSelectMode) selectedCatIds.clear();
    renderHome();
  });

  document.getElementById("multiSelectAllBtn").addEventListener("click", () => {
    getAllActiveCategories().forEach((c) => selectedCatIds.add(c.id));
    renderHome();
  });

  document.getElementById("multiSelectClearBtn").addEventListener("click", () => {
    selectedCatIds.clear();
    renderHome();
  });

  document.getElementById("startMultiSelectBtn").addEventListener("click", () => {
    const orderedIds = getAllActiveCategories()
      .map((c) => c.id)
      .filter((id) => selectedCatIds.has(id));
    if (orderedIds.length === 0) return;

    if (orderedIds.length === 1) {
      const onlyId = orderedIds[0];
      multiSelectMode = false;
      selectedCatIds.clear();
      startQuiz(onlyId, getCombinedQuestions([onlyId]));
      return;
    }

    const combinedQs = getCombinedQuestions(orderedIds);
    const label = orderedIds.map((id) => getCatShortName(id)).join(" + ");
    multiSelectMode = false;
    selectedCatIds.clear();
    startQuiz("__custom__", combinedQs, label, orderedIds);
  });

  document.getElementById("quizBackBtn").addEventListener("click", () => {
    showView("home");
    renderHome();
  });

  document.getElementById("fillSubmitBtn").addEventListener("click", submitFillAnswer);

  document.getElementById("fillInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (!session.answered) submitFillAnswer();
      else nextQuestion();
    }
  });

  document.getElementById("nextQuestionBtn").addEventListener("click", nextQuestion);

  // Keyboard shortcuts during quiz
  document.addEventListener("keydown", (e) => {
    if (currentView !== "quiz" || !session) return;
    const q = session.questions[session.index];

    if (q.type === "mc") {
      if (!session.answered) {
        const keyMap = { a: "A", b: "B", c: "C", d: "D", "1": "A", "2": "B", "3": "C", "4": "D" };
        const chosen = keyMap[e.key.toLowerCase()];
        if (chosen) submitMcAnswer(chosen);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        nextQuestion();
      }
    } else if (session.answered && e.key === "Enter" && document.activeElement.id !== "fillInput") {
      e.preventDefault();
      nextQuestion();
    }
  });

  // Result view actions
  document.getElementById("retrySameCatBtn").addEventListener("click", () => {
    if (!session) return;
    if (session.categoryId === "__wrong__") {
      const wrongQs = getUnresolvedWrongQuestions();
      startQuiz("__wrong__", wrongQs.length ? wrongQs : session.questions);
    } else if (session.categoryId === "__all__") {
      const allIds = getAllActiveCategories().map((c) => c.id);
      startQuiz("__all__", getCombinedQuestions(allIds), null, allIds);
    } else if (session.categoryId === "__custom__" && session.sourceCatIds) {
      startQuiz("__custom__", getCombinedQuestions(session.sourceCatIds), session.customLabel, session.sourceCatIds);
    } else {
      startQuiz(session.categoryId, getCombinedQuestions([session.categoryId]));
    }
  });

  document.getElementById("retrySessionWrongBtn").addEventListener("click", () => {
    if (!session || !session.completedRecord) return;
    const wrongQs = session.completedRecord.items
      .filter((i) => !i.isCorrect)
      .map((i) => getQuestionById(i.questionId))
      .filter(Boolean);
    if (wrongQs.length > 0) {
      startQuiz(session.categoryId, wrongQs);
    }
  });

  document.getElementById("resultToHistoryBtn").addEventListener("click", () => {
    historyCategoryFilter = "all";
    showView("history");
    renderHistory();
  });

  document.getElementById("resultBackHomeBtn").addEventListener("click", () => {
    showView("home");
    renderHome();
  });

  document.querySelectorAll("#resultFilterTabs .filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      resultFilter = tab.dataset.filter;
      renderResult();
    });
  });

  // History view actions
  document.getElementById("historyBackBtn").addEventListener("click", () => {
    showView("home");
    renderHome();
  });

  document.getElementById("clearHistoryBtn").addEventListener("click", () => {
    if (confirm(t("confirmClearHistory"))) {
      history = [];
      saveHistory();
      historyCategoryFilter = "all";
      renderHistory();
    }
  });

  // Record detail actions
  document.getElementById("recordDetailBackBtn").addEventListener("click", () => {
    showView("history");
    renderHistory();
  });

  document.querySelectorAll("#recordFilterTabs .filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      recordFilter = tab.dataset.filter;
      renderRecordDetail();
    });
  });

  // Init
  applyStaticI18n();
  renderHome();
})();
