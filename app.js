(() => {
  const STORAGE_KEY_HISTORY = "s3_ge_test1_quiz_history_v1";
  const STORAGE_KEY_LANG = "s3_ge_test1_quiz_lang_v1";
  const STORAGE_KEY_THEME = "s3_ge_test1_quiz_theme_v1";
  const STORAGE_KEY_ACTIVE = "s3_ge_test1_quiz_active_session_v1";
  const STORAGE_KEY_SHUFFLE = "s3_ge_test1_quiz_shuffle_v1";
  const STORAGE_KEY_LOOP = "s3_ge_test1_quiz_loop_v1";

  const I18N = {
    zh: {
      appTitle: "S3 GE Test 1 刷題練習",
      appSub: "Self-test 分類溫習系統",
      navGrammar: "速查表",
      navWrongBank: "錯題本",
      navHistory: "作答紀錄",
      btnBack: "返回",
      btnBackQuiz: "返回答題",
      grammarHeading: "語法轉換、Tenses ＆ 發明家速查表",
      grammarDesc: "GE Test 1 必考：代名詞、間接問句轉換、唔使轉清單、7 大時態及 15 題發明家對照表",
      gramTabAll: "全部速查",
      gramTabPronouns: "1. 代名詞轉換",
      gramTabBackshift: "2. 間接引語時態",
      gramTabWords: "3. 時間/地點字",
      gramTabTenses: "4. Tenses 總表",
      gramTabInventors: "5. 發明家對照表",
      gramTabU3Vocab: "6. U3 詞彙＆釋義表",
      btnResume: "繼續練習",
      btnDiscard: "放棄",
      resumeTitle: (name) => `有未完成的練習：${name}`,
      resumeSub: (done, total, score) => `已完成 ${done} / ${total} 題（目前已對 ${score} 題）`,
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
      customFilterChip: "自選合併",
      shuffleLabel: "隨機出題",
      loopLabel: "循環刷題",
      roundBadge: (r) => `🔁 第 ${r} 輪`,
      btnNextRound: (r) => `開始第 ${r} 輪`,
      loopToastMsg: (r, score, total, pct) => `🎉 第 ${r} 輪完成（${score}/${total} · ${pct}%），已儲存紀錄並隨機開始第 ${r + 1} 輪！`,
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
      btnSaveExit: "暫停返回",
      btnBackHistory: "返回紀錄列表",
      btnListen: "朗讀",
      wordBankTapHint: "點擊字庫單字可直接填入（需要時請自行調整詞性或時態）：",
      typeMc: "選擇題",
      typeFill: "填充題",
      fillPlaceholder: "輸入答案，例如 to buy / not playing",
      btnCheckAnswer: "提交答案",
      btnHint: "提示",
      btnHintMore: "更多提示",
      btnRevealAnswer: "看答案",
      revealedLabel: "（已查看答案）",
      requeueBadge: "🔁 錯題強化",
      requeueNotice: "已安排於 2 題後再次出現，幫你加深記憶！",
      u3HubTitle: "26-27_S3_U3_Meanings 記憶強化區",
      u3HubDesc: "先翻卡記熟 → 選擇配對 → 漸進提示拼寫（錯題會於 2 題後自動重考）→ 語境填充",
      u3ModeMcTitle: "🎯 釋義選擇配對（8 題）",
      u3ModeMcDesc: "看英文釋義從 4 個單字選出正解，快速建立印象",
      u3ModeSpellTitle: "✍️ 核心釋義默寫（8 題）",
      u3ModeSpellDesc: "支援兩段式字母提示 ＋ 錯題 2 題後自動重考",
      u3ModeGapTitle: "📝 課文語境填充（26 題）",
      u3ModeGapDesc: "活動冊 Part II–IV，附字庫點擊填入與詳解",
      u3ModeAllTitle: "🚀 全部 U3 綜合刷題（34 題）",
      u3ModeAllDesc: "Part I–IV 一次過練習，錯題自動即時重考",
      u3FlashcardsTitle: "🃏 Part I 核心釋義速記卡（點擊翻面）",
      u3FlashcardsSub: "正面看釋義想單字，點卡片翻開看拼法、中文意思與例句",
      btnFlipAll: "全部翻開 / 蓋上",
      tapToFlip: "點擊翻看答案 →",
      u3McLabel: "U3 釋義選擇配對",
      u3SpellLabel: "U3 核心釋義默寫",
      u3GapLabel: "U3 語境填充",
      fillTip: "輸入答案後按 Enter 提交（不區分大小寫；不懂可按「看答案」）",
      feedbackCorrect: "✓ 答對了！",
      feedbackWrong: "✗ 答錯了",
      correctAnswerIs: "正確答案：",
      diffHintQuestionMark: "⚠️ 提示：間接問句屬於直述句，句尾要用句號「.」，不可用問號「?」！",
      diffCompareLabel: "差異比對：",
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
      wrongBankHeading: "錯題本",
      wrongBankDesc: "自動收集最近一次答錯的題目；重做並答對後會自動移出錯題本。",
      btnPracticeAllWrongNow: "馬上重做所有錯題",
      wrongBankEmpty: "目前沒有待複習的錯題，做得好！🎉",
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
      navGrammar: "Study Sheet",
      navWrongBank: "Wrong Bank",
      navHistory: "History",
      btnBack: "Back",
      btnBackQuiz: "Back to Quiz",
      grammarHeading: "Grammar, Tenses & Inventors Cheat Sheet",
      grammarDesc: "Complete reference for Pronouns, Tense Backshift, Time/Place words, 7 Tenses & 15 Inventors.",
      gramTabAll: "All Tables",
      gramTabPronouns: "1. Pronouns",
      gramTabBackshift: "2. Tense Backshift",
      gramTabWords: "3. Time & Place",
      gramTabTenses: "4. Tenses Table",
      gramTabInventors: "5. Inventors",
      gramTabU3Vocab: "6. U3 Vocab & Meanings",
      btnResume: "Resume",
      btnDiscard: "Discard",
      resumeTitle: (name) => `Unfinished session: ${name}`,
      resumeSub: (done, total, score) => `Progress: ${done} / ${total} answered (${score} correct so far)`,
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
      customFilterChip: "Combined",
      shuffleLabel: "Shuffle",
      loopLabel: "Loop Mode",
      roundBadge: (r) => `🔁 Round ${r}`,
      btnNextRound: (r) => `Start Round ${r}`,
      loopToastMsg: (r, score, total, pct) => `🎉 Round ${r} complete (${score}/${total} · ${pct}%)! Saved to history — starting shuffled Round ${r + 1}!`,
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
      btnSaveExit: "Save & Exit",
      btnBackHistory: "Back to History",
      btnListen: "Listen",
      wordBankTapHint: "Tap a word from the box to fill it in (change form/tense if needed):",
      typeMc: "Multiple Choice",
      typeFill: "Fill in the Blank",
      fillPlaceholder: "Type your answer, e.g. to buy / not playing",
      btnCheckAnswer: "Check Answer",
      btnHint: "Hint",
      btnHintMore: "More Hint",
      btnRevealAnswer: "Show Answer",
      revealedLabel: "(Revealed)",
      requeueBadge: "🔁 Review Again",
      requeueNotice: "Queued to reappear in 2 questions to lock it into memory!",
      u3HubTitle: "26-27_S3_U3_Meanings Memory Hub",
      u3HubDesc: "Flip cards first → MC Match → Spelling with hints (missed words reappear in 2 Qs) → Context Gap-fill",
      u3ModeMcTitle: "🎯 Meaning MC Match (8 Qs)",
      u3ModeMcDesc: "Pick the matching word from 4 choices to build quick recognition",
      u3ModeSpellTitle: "✍️ Core Meaning Spelling (8 Qs)",
      u3ModeSpellDesc: "2-stage letter hints + automatic spaced re-practice on mistakes",
      u3ModeGapTitle: "📝 Context Gap-fill (26 Qs)",
      u3ModeGapDesc: "Activity Book Part II–IV with clickable word-bank chips",
      u3ModeAllTitle: "🚀 All U3 Vocab (34 Qs)",
      u3ModeAllDesc: "Practice Part I–IV together with automatic mistake reinforcement",
      u3FlashcardsTitle: "🃏 Part I Core Meanings Flashcards (Tap to flip)",
      u3FlashcardsSub: "Read the definition, recall the word, then tap to check spelling, Chinese meaning & example",
      btnFlipAll: "Flip All / Reset",
      tapToFlip: "Tap to reveal →",
      u3McLabel: "U3 Meaning Match",
      u3SpellLabel: "U3 Meaning Spelling",
      u3GapLabel: "U3 Context Gap-fill",
      fillTip: "Press Enter to submit (case-insensitive, or click 'Show Answer')",
      feedbackCorrect: "✓ Correct!",
      feedbackWrong: "✗ Incorrect",
      correctAnswerIs: "Correct answer: ",
      diffHintQuestionMark: "⚠️ Tip: Reported questions are statements and must end with a period '.', not a question mark '?'!",
      diffCompareLabel: "Word diff: ",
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
      wrongBankHeading: "Wrong Question Bank",
      wrongBankDesc: "Automatically collects questions you missed on your latest attempt. Get them right to clear them.",
      btnPracticeAllWrongNow: "Practice All Wrong Now",
      wrongBankEmpty: "No unresolved wrong questions! Great job 🎉",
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
  let theme = localStorage.getItem(STORAGE_KEY_THEME) || "light";
  let history = loadHistory();
  let currentView = "home";
  let grammarReturnView = "home";
  let grammarActiveTab = "all";
  let historyCategoryFilter = "all";
  let currentRecordId = null;
  let resultFilter = "all";
  let recordFilter = "all";
  let multiSelectMode = false;
  let selectedCatIds = new Set();
  let session = null;

  // Helpers
  function t(key, ...args) {
    const val = I18N[lang][key];
    return typeof val === "function" ? val(...args) : val;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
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

  function loadActiveSession() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_ACTIVE);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.questionIds) || parsed.questionIds.length === 0) return null;
      return parsed;
    } catch {
      return null;
    }
  }

  function saveActiveSession() {
    if (!session || session.completedRecord) {
      clearActiveSession();
      return;
    }
    // Only save if at least 1 question answered or multi-question in progress
    if (session.items.length === 0) {
      clearActiveSession();
      return;
    }
    const payload = {
      categoryId: session.categoryId,
      customLabel: session.customLabel || null,
      sourceCatIds: session.sourceCatIds || null,
      questionIds: session.questions.map((q) => q.id),
      index: session.answered ? session.index + 1 : session.index,
      score: session.score,
      round: session.round || 1,
      loopMode: Boolean(session.loopMode),
      elapsedSec: Math.max(1, Math.round((Date.now() - session.startedAt) / 1000)),
      items: session.items
    };
    if (payload.index >= payload.questionIds.length) {
      clearActiveSession();
      return;
    }
    localStorage.setItem(STORAGE_KEY_ACTIVE, JSON.stringify(payload));
  }

  function clearActiveSession() {
    localStorage.removeItem(STORAGE_KEY_ACTIVE);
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
    if (catId === "__custom__") return customLabel ? `${t("customModePrefix")}${customLabel}` : t("customFilterChip");
    if (customLabel) return customLabel;
    const cat = getCategoryById(catId);
    if (!cat) return catId;
    return lang === "zh" ? `${cat.code} · ${cat.nameZh}` : cat.nameEn;
  }

  function getCatShortName(catId, customLabel) {
    if (catId === "__wrong__") return t("wrongPracticeTitle");
    if (catId === "__all__") return t("allModeTitle");
    if (catId === "__custom__") return customLabel ? `${t("customModePrefix")}${customLabel}` : t("customFilterChip");
    if (customLabel) return customLabel;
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
    if (key === "__revealed__") return t("revealedLabel");
    if (q.type === "mc") {
      const opt = q.options.find((o) => o.key === key);
      return opt ? `${opt.key}. ${opt.text}` : key;
    }
    return key;
  }

  // Extract word bank chips from context string like "Part II Word Box: a / b / c"
  function extractWordBank(q) {
    if (!q.context || q.type !== "fill") return null;
    const match = q.context.match(/Word Box:\s*(.+)$/i);
    if (!match) return null;
    return match[1]
      .split("/")
      .map((w) => w.trim())
      .filter(Boolean);
  }

  // Compute unique unresolved wrong questions (latest attempt was wrong)
  function getUnresolvedWrongQuestions() {
    const latestByQ = new Map();
    for (let i = history.length - 1; i >= 0; i--) {
      const rec = history[i];
      for (const item of rec.items) {
        latestByQ.set(item.questionId, {
          isCorrect: item.isCorrect,
          lastUserAnswer: item.userAnswer,
          lastDate: rec.timestamp
        });
      }
    }
    const wrongQs = [];
    for (const [qId, info] of latestByQ.entries()) {
      if (!info.isCorrect) {
        const q = getQuestionById(qId);
        if (q) wrongQs.push({ ...q, lastUserAnswer: info.lastUserAnswer });
      }
    }
    return wrongQs;
  }

  // Speak English text via Web Speech API
  function speakQuestion(q) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    let text = "";
    if (q.type === "mc") {
      text = q.prompt.replace(/_{2,}/g, " blank ");
    } else {
      text = `${q.before} ${session && session.answered ? q.answer : "blank"} ${q.after}`.replace(/→/g, "");
    }
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-GB";
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  }

  // Build simple word-level diff HTML for fill-in-the-blank mistakes
  function buildWordDiffHtml(userAns, correctAns) {
    if (!userAns || userAns === "__revealed__") return "";
    const uWords = userAns.trim().split(/\s+/);
    const cWords = correctAns.trim().split(/\s+/);
    if (cWords.length <= 2) return "";

    const parts = [];
    const maxLen = Math.max(uWords.length, cWords.length);
    for (let i = 0; i < maxLen; i++) {
      const uw = uWords[i] || "";
      const cw = cWords[i] || "";
      if (normalizeText(uw) === normalizeText(cw)) {
        parts.push(escapeHtml(cw));
      } else {
        if (uw) parts.push(`<span class="diff-bad">${escapeHtml(uw)}</span>`);
        if (cw) parts.push(`<span class="diff-good">${escapeHtml(cw)}</span>`);
      }
    }
    return parts.join(" ");
  }

  // View Switching
  function showView(viewName) {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    currentView = viewName;
    document.querySelectorAll(".view").forEach((el) => el.classList.remove("active"));
    document.getElementById(`view-${viewName}`).classList.add("active");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // Static Translations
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
    updateTopbarBadges();
    if (currentView === "home") renderHome();
    else if (currentView === "quiz") renderQuizQuestion();
    else if (currentView === "result") renderResult();
    else if (currentView === "wrong-bank") renderWrongBank();
    else if (currentView === "u3-hub") renderU3Hub();
    else if (currentView === "grammar") renderGrammarSheet();
    else if (currentView === "history") renderHistory();
    else if (currentView === "record-detail") renderRecordDetail();
  }

  function updateTopbarBadges() {
    document.getElementById("historyCountBadge").textContent = history.length;
    const wrongCount = getUnresolvedWrongQuestions().length;
    document.getElementById("wrongBankCountBadge").textContent = wrongCount;
  }

  // ================= HOME RENDERING =================
  function renderHome() {
    updateTopbarBadges();

    // Resume banner check
    const saved = loadActiveSession();
    const resumeBanner = document.getElementById("resumeBanner");
    if (saved) {
      resumeBanner.style.display = "flex";
      document.getElementById("resumeTitle").textContent = t(
        "resumeTitle",
        getCatShortName(saved.categoryId, saved.customLabel)
      );
      document.getElementById("resumeSub").textContent = t(
        "resumeSub",
        saved.items.length,
        saved.questionIds.length,
        saved.score
      );
    } else {
      resumeBanner.style.display = "none";
    }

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
    document.getElementById("practiceAllWrongBtn").disabled = wrongQs.length === 0;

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

      const barClass = best === null ? "" : best >= 80 ? "" : best >= 60 ? "mid" : "low";
      const masteryBarHtml =
        best !== null
          ? `<div class="cat-mastery-track"><div class="cat-mastery-fill ${barClass}" style="width:${best}%"></div></div>`
          : "";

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
          ${masteryBarHtml}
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
          } else if (cat.id === "u3-meanings") {
            showView("u3-hub");
            renderU3Hub();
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

  // Prepare question list with optional question & MC option shuffling
  function prepareSessionQuestions(questionList, shuffle) {
    const ordered = shuffle ? shuffleArray(questionList) : [...questionList];
    const letters = ["A", "B", "C", "D", "E", "F"];
    return ordered.map((q) => {
      if (q.type === "mc" && Array.isArray(q.options)) {
        const opts = shuffle ? shuffleArray(q.options) : [...q.options];
        const displayOptions = opts.map((opt, idx) => ({
          displayKey: letters[idx] || opt.key,
          origKey: opt.key,
          text: opt.text
        }));
        return { ...q, displayOptions };
      }
      return { ...q };
    });
  }

  // Build masked letter hint (level 1: first+last letter; level 2: ~50% letters revealed)
  function buildLetterMask(answer, level) {
    return answer
      .split(" ")
      .map((word) => {
        if (word.length <= 2) return word[0] + "_".repeat(Math.max(0, word.length - 1));
        return word
          .split("")
          .map((ch, idx) => {
            if (!/[a-zA-Z]/.test(ch)) return ch;
            if (idx === 0) return ch;
            if (idx === word.length - 1) return ch;
            if (level >= 2 && idx % 2 === 0) return ch;
            return "_";
          })
          .join(" ");
      })
      .join("   ");
  }

  // Generate 4-option MC questions dynamically from Part I U3 Meanings (for Step 1 recognition practice!)
  function buildU3MeaningMcQuestions() {
    const part1 = (window.QUIZ_DATA.questions["u3-meanings"] || []).filter((q) => q.part === "meanings");
    const allWords = part1.map((q) => q.answer);
    const keys = ["A", "B", "C", "D"];

    return part1.map((q) => {
      const distractors = shuffleArray(allWords.filter((w) => w !== q.answer)).slice(0, 3);
      const choices = shuffleArray([q.answer, ...distractors]);
      const options = choices.map((word, idx) => ({ key: keys[idx], text: word }));
      const correctOpt = options.find((o) => o.text === q.answer);
      return {
        id: `${q.id}-mc`,
        sourceId: q.id,
        categoryId: "u3-meanings",
        num: q.num,
        type: "mc",
        context: `Part I · ${q.pos || ""} ${q.meaningZh ? `(${q.meaningZh})` : ""}`,
        prompt: q.before.replace(/\s*→\s*$/, ""),
        options,
        answer: correctOpt.key,
        explanationZh: q.explanationZh,
        explanationEn: q.explanationEn
      };
    });
  }

  // ================= U3 MEANINGS STUDY HUB =================
  let u3AllFlipped = false;

  function renderU3Hub() {
    const part1 = (window.QUIZ_DATA.questions["u3-meanings"] || []).filter((q) => q.part === "meanings");
    const grid = document.getElementById("u3FlashcardGrid");
    grid.innerHTML = "";

    part1.forEach((q) => {
      const card = document.createElement("div");
      card.className = `flashcard${u3AllFlipped ? " flipped" : ""}`;
      const cleanDef = q.before.replace(/^Meaning:\s*/i, "").replace(/\s*→\s*$/, "");

      card.innerHTML = `
        <div>
          <div class="flashcard-top">
            <span class="q-num-badge">${q.num}</span>
            <span class="flashcard-pos">${escapeHtml(q.pos || q.hint)}</span>
          </div>
          <div class="flashcard-meaning-en">${escapeHtml(cleanDef)}</div>
        </div>
        <div class="flashcard-back">
          <div class="flashcard-word-row">
            <span class="flashcard-word">${escapeHtml(q.answer)}</span>
            <button class="tts-btn flashcard-tts" type="button" title="Listen">🔊</button>
          </div>
          <div class="flashcard-zh">${escapeHtml(q.meaningZh || "")}</div>
          <div class="flashcard-example">"${escapeHtml(q.example || "")}"</div>
        </div>
        <div class="flashcard-tap-hint">${escapeHtml(t("tapToFlip"))}</div>
      `;

      card.addEventListener("click", (e) => {
        if (e.target.closest(".flashcard-tts")) {
          e.stopPropagation();
          if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(q.answer);
            utter.lang = "en-GB";
            utter.rate = 0.9;
            window.speechSynthesis.speak(utter);
          }
          return;
        }
        card.classList.toggle("flipped");
      });

      grid.appendChild(card);
    });
  }

  // ================= QUIZ LOGIC =================
  function startQuiz(categoryId, questionList, customLabel = null, sourceCatIds = null, round = 1, toastMsg = null) {
    clearActiveSession();
    const shuffle = document.getElementById("shuffleToggle").checked;
    const loopMode = document.getElementById("loopToggle").checked;
    const questions = prepareSessionQuestions(questionList, shuffle);

    session = {
      categoryId,
      customLabel,
      sourceCatIds,
      baseQuestions: questionList.map((q) => ({ ...q })),
      questions,
      index: 0,
      score: 0,
      round,
      loopMode,
      answered: false,
      hintLevel: 0,
      requeueCounts: {},
      currentUserAnswer: null,
      currentIsCorrect: false,
      startedAt: Date.now(),
      items: []
    };

    const toastEl = document.getElementById("loopToast");
    if (toastMsg) {
      toastEl.textContent = toastMsg;
      toastEl.style.display = "block";
    } else {
      toastEl.style.display = "none";
    }

    showView("quiz");
    renderQuizQuestion();
  }

  function resumeSavedSession() {
    const saved = loadActiveSession();
    if (!saved) return;
    const rawQuestions = saved.questionIds.map((id) => getQuestionById(id)).filter(Boolean);
    if (rawQuestions.length === 0 || saved.index >= rawQuestions.length) {
      clearActiveSession();
      renderHome();
      return;
    }

    const shuffle = document.getElementById("shuffleToggle").checked;
    const questions = prepareSessionQuestions(rawQuestions, false);

    session = {
      categoryId: saved.categoryId,
      customLabel: saved.customLabel,
      sourceCatIds: saved.sourceCatIds,
      baseQuestions: rawQuestions,
      questions: shuffle ? questions.map((q) => (q.type === "mc" ? prepareSessionQuestions([q], true)[0] : q)) : questions,
      index: saved.index,
      score: saved.score,
      round: saved.round || 1,
      loopMode: Boolean(saved.loopMode),
      answered: false,
      currentUserAnswer: null,
      currentIsCorrect: false,
      startedAt: Date.now() - (saved.elapsedSec || 0) * 1000,
      items: saved.items || []
    };

    document.getElementById("loopToast").style.display = "none";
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
    const roundBadge = document.getElementById("quizRoundBadge");
    if (session.loopMode) {
      roundBadge.style.display = "inline-block";
      roundBadge.textContent = t("roundBadge", session.round || 1);
    } else {
      roundBadge.style.display = "none";
    }
    document.getElementById("quizProgressText").textContent = `${session.index + 1} / ${total}`;
    document.getElementById("quizLiveScore").textContent = `✓ ${session.score}`;
    document.getElementById("quizProgressFill").style.width = `${((session.index + (session.answered ? 1 : 0)) / total) * 100}%`;

    document.getElementById("qNumBadge").textContent = `Q${q.num}`;
    document.getElementById("qTypeTag").textContent = q.type === "mc" ? t("typeMc") : t("typeFill");
    document.getElementById("requeueBadge").style.display = q.isRequeued ? "inline-block" : "none";
    document.getElementById("ttsBtn").style.display = "speechSynthesis" in window ? "inline-flex" : "none";

    const promptEl = document.getElementById("questionPrompt");
    const hintBanner = document.getElementById("hintBanner");
    const wordBankBar = document.getElementById("wordBankBar");
    const mcContainer = document.getElementById("mcOptionsContainer");
    const fillContainer = document.getElementById("fillContainer");
    const feedbackBox = document.getElementById("feedbackBox");
    const feedbackDiff = document.getElementById("feedbackDiff");
    const hintBtn = document.getElementById("hintBtn");
    const hintBtnText = document.getElementById("hintBtnText");
    const revealBtn = document.getElementById("revealAnswerBtn");
    const nextBtn = document.getElementById("nextQuestionBtn");

    // Progressive Hint display for fill-in-the-blank
    if (q.type === "fill" && !session.answered) {
      hintBtn.style.display = "inline-flex";
      hintBtn.disabled = session.hintLevel >= 2;
      hintBtnText.textContent = session.hintLevel === 0 ? t("btnHint") : t("btnHintMore");
    } else {
      hintBtn.style.display = "none";
    }

    if (q.type === "fill" && session.hintLevel > 0 && !session.answered) {
      const zhPart = q.meaningZh ? `<span>${escapeHtml(q.meaningZh)} · </span>` : "";
      const mask = buildLetterMask(q.answer, session.hintLevel);
      const charCount = q.answer.replace(/\s+/g, "").length;
      hintBanner.innerHTML = `💡 ${zhPart}<span class="hint-mask">${escapeHtml(mask)}</span> <span style="font-size:0.8rem;color:var(--text-muted)">(${charCount})</span>`;
      hintBanner.style.display = "block";
    } else {
      hintBanner.style.display = "none";
    }

    // Strip "Word Box: ..." from context box if we render interactive word bank chips instead
    const wordBank = extractWordBank(q);
    let contextText = q.context || "";
    if (wordBank) {
      contextText = contextText.replace(/\s*Word Box:.*$/i, "").trim();
    }
    const contextHtml = contextText ? `<div class="q-context-box">${escapeHtml(contextText)}</div>` : "";

    if (q.type === "mc") {
      promptEl.innerHTML = `${contextHtml}<div>${escapeHtml(q.prompt)}</div>`;
      wordBankBar.style.display = "none";
      mcContainer.style.display = "grid";
      fillContainer.style.display = "none";
      mcContainer.innerHTML = "";

      const optsToRender = q.displayOptions || q.options.map((o) => ({ displayKey: o.key, origKey: o.key, text: o.text }));
      optsToRender.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.disabled = session.answered;

        if (session.answered) {
          if (opt.origKey === q.answer) btn.classList.add("correct");
          else if (opt.origKey === session.currentUserAnswer && !session.currentIsCorrect) {
            btn.classList.add("wrong");
          }
        }

        btn.innerHTML = `
          <span class="option-key">${opt.displayKey}</span>
          <span>${escapeHtml(opt.text)}</span>
        `;
        btn.addEventListener("click", () => submitMcAnswer(opt.origKey));
        mcContainer.appendChild(btn);
      });
    } else {
      const displayBlank = session.answered
        ? session.currentUserAnswer === "__revealed__"
          ? q.answer
          : session.currentUserAnswer || "___"
        : "________";
      promptEl.innerHTML = `${contextHtml}<div>${escapeHtml(q.before)}<span class="inline-blank">${escapeHtml(displayBlank)}</span> <span class="inline-hint">(${escapeHtml(q.hint)})</span>${escapeHtml(q.after)}</div>`;

      // Word bank clickable chips
      if (wordBank && wordBank.length > 0) {
        wordBankBar.style.display = "flex";
        wordBankBar.innerHTML = `<div class="word-bank-label">${escapeHtml(t("wordBankTapHint"))}</div>`;
        wordBank.forEach((word) => {
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "word-chip";
          chip.textContent = word;
          chip.disabled = session.answered;
          chip.addEventListener("click", () => {
            const input = document.getElementById("fillInput");
            input.value = word;
            input.focus();
          });
          wordBankBar.appendChild(chip);
        });
      } else {
        wordBankBar.style.display = "none";
      }

      mcContainer.style.display = "none";
      fillContainer.style.display = "block";

      const fillInput = document.getElementById("fillInput");
      const fillSubmitBtn = document.getElementById("fillSubmitBtn");
      fillInput.placeholder = t("fillPlaceholder");
      fillInput.disabled = session.answered;
      fillSubmitBtn.disabled = session.answered;
      fillInput.classList.remove("correct", "wrong");

      if (session.answered) {
        fillInput.value =
          session.currentUserAnswer === "__revealed__" ? "" : session.currentUserAnswer || "";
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
        feedbackDiff.style.display = "none";
      } else {
        correctLine.style.display = "block";
        let displayAns = formatOptionDisplay(q, q.answer);
        if (q.type === "mc" && q.displayOptions) {
          const matchOpt = q.displayOptions.find((o) => o.origKey === q.answer);
          if (matchOpt) displayAns = `${matchOpt.displayKey}. ${matchOpt.text}`;
        }
        correctLine.textContent = `${t("correctAnswerIs")}${displayAns}`;

        // Show smart diff & reported-question '?' warning if applicable
        const diffNotes = [];
        if (q.categoryId === "reported-question" && /\?\s*$/.test(session.currentUserAnswer || "")) {
          diffNotes.push(`<div>${escapeHtml(t("diffHintQuestionMark"))}</div>`);
        }
        if (q.type === "fill") {
          const diffHtml = buildWordDiffHtml(session.currentUserAnswer, q.answer);
          if (diffHtml) {
            diffNotes.push(`<div><strong>${escapeHtml(t("diffCompareLabel"))}</strong>${diffHtml}</div>`);
          }
        }
        if (diffNotes.length > 0) {
          feedbackDiff.style.display = "block";
          feedbackDiff.innerHTML = diffNotes.join("");
        } else {
          feedbackDiff.style.display = "none";
        }
      }

      document.getElementById("feedbackExplanationText").textContent =
        getExplanation(q) + (session.lastRequeued ? ` (${t("requeueNotice")})` : "");
      revealBtn.style.display = "none";
      nextBtn.style.display = "inline-flex";
      const isLast = session.index === total - 1;
      document.getElementById("nextQuestionBtnText").textContent = isLast
        ? session.loopMode
          ? t("btnNextRound", (session.round || 1) + 1)
          : t("btnFinish")
        : t("btnNext");
      setTimeout(() => nextBtn.focus(), 30);
    } else {
      feedbackBox.style.display = "none";
      feedbackDiff.style.display = "none";
      revealBtn.style.display = "inline-flex";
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
    // Note: for reported questions, ending with '?' is grammatically wrong!
    if (q.categoryId === "reported-question" && /\?\s*$/.test(raw)) {
      recordAnswer(q, raw, false);
      return;
    }
    const normalized = normalizeText(raw);
    const accepted = (q.accepted || [q.answer]).map(normalizeText);
    const isCorrect = accepted.includes(normalized);
    recordAnswer(q, raw, isCorrect);
  }

  function revealAnswer() {
    if (!session || session.answered) return;
    const q = session.questions[session.index];
    recordAnswer(q, "__revealed__", false);
  }

  function recordAnswer(q, userAnswer, isCorrect) {
    session.answered = true;
    session.currentUserAnswer = userAnswer;
    session.currentIsCorrect = isCorrect;
    session.lastRequeued = false;

    // Only count first attempt toward official score & history items (requeued reinforcements don't double-count)
    if (!q.isRequeued) {
      if (isCorrect) session.score += 1;
      let storedUserAns = userAnswer;
      if (q.sourceId && q.type === "mc" && userAnswer !== "__revealed__") {
        const chosenOpt = (q.options || []).find((o) => o.key === userAnswer);
        if (chosenOpt) storedUserAns = chosenOpt.text;
      }
      session.items.push({
        questionId: q.sourceId || q.id,
        userAnswer: storedUserAns,
        correctAnswer: q.sourceId ? getQuestionById(q.sourceId).answer : q.answer,
        isCorrect
      });
    }

    // Smart Spaced Re-queue for U3 Meanings: if wrong, re-insert 2 questions later (up to 2 times)
    if (!isCorrect && (q.categoryId === "u3-meanings" || session.categoryId === "u3-meanings")) {
      const key = q.id;
      session.requeueCounts = session.requeueCounts || {};
      const count = session.requeueCounts[key] || 0;
      if (count < 2) {
        session.requeueCounts[key] = count + 1;
        const insertAt = Math.min(session.index + 3, session.questions.length);
        const clone = prepareSessionQuestions([{ ...q, isRequeued: true }], document.getElementById("shuffleToggle").checked)[0];
        clone.isRequeued = true;
        session.questions.splice(insertAt, 0, clone);
        session.lastRequeued = true;
      }
    }

    saveActiveSession();
    renderQuizQuestion();
  }

  function nextQuestion() {
    if (!session || !session.answered) return;
    document.getElementById("loopToast").style.display = "none";
    if (session.index < session.questions.length - 1) {
      session.index += 1;
      session.answered = false;
      session.hintLevel = 0;
      session.lastRequeued = false;
      session.currentUserAnswer = null;
      session.currentIsCorrect = false;
      saveActiveSession();
      renderQuizQuestion();
    } else {
      finishSession();
    }
  }

  function finishSession() {
    clearActiveSession();
    const durationSec = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));
    const record = {
      id: `rec_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      categoryId: session.categoryId,
      customLabel: session.customLabel || null,
      timestamp: new Date().toISOString(),
      score: session.score,
      total: session.items.length || session.questions.length,
      durationSec,
      items: session.items
    };

    history.unshift(record);
    saveHistory();
    updateTopbarBadges();

    // If Loop Mode is enabled, automatically start the next freshly shuffled round!
    if (session.loopMode) {
      const pct = Math.round((record.score / record.total) * 100);
      const finishedRound = session.round || 1;
      const nextRound = finishedRound + 1;
      const toastMsg = t("loopToastMsg", finishedRound, record.score, record.total, pct);
      startQuiz(
        session.categoryId,
        session.baseQuestions || session.questions,
        session.customLabel,
        session.sourceCatIds,
        nextRound,
        toastMsg
      );
      return;
    }

    session.completedRecord = record;
    resultFilter = "all";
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
          <div class="review-item-badges">
            <span class="q-num-badge">Q${q.num}</span>
            <span class="tag tag-empty">${escapeHtml(getCatShortName(q.categoryId))}</span>
          </div>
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

  // ================= GRAMMAR CHEAT SHEET VIEW =================
  function renderGrammarSheet() {
    const backLabel = document.getElementById("grammarBackLabel");
    backLabel.textContent = grammarReturnView === "quiz" ? t("btnBackQuiz") : t("btnBackHome");

    document.querySelectorAll("#grammarTabs .filter-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.tab === grammarActiveTab);
    });

    const isZh = lang === "zh";
    const show = (tab) => grammarActiveTab === "all" || grammarActiveTab === tab;
    const sections = [];

    if (show("pronouns")) {
      sections.push(`
        <div class="grammar-card">
          <h2>${isZh ? "一、代名詞（Pronouns）全部轉換表" : "1. Pronouns & Possessives Conversion"}</h2>
          <div class="grammar-callout">
            <strong>${isZh ? "間接問句 4 步防扣分口訣：" : "4-Step Reported Question Checklist:"}</strong>
            <ul>
              <li>${isZh ? "<strong>連詞</strong>：Yes/No 問句加 <code>if / whether</code>；Wh- 問句保留疑問詞（<strong>切忌加 if</strong>）。" : "<strong>Connector</strong>: Use <code>if / whether</code> for Yes/No questions; keep the Wh- word (<strong>never add 'if'</strong>)."}</li>
              <li>${isZh ? "<strong>語序</strong>：改回<strong>直述句語序（主詞 + 動詞）</strong>，刪走助動詞 <code>do / does / did</code>。" : "<strong>Word order</strong>: Statement order (Subject + Verb); drop <code>do / does / did</code>."}</li>
              <li>${isZh ? "<strong>代名詞口訣</strong>：第一人稱 (I/we) 跟<strong>說話者</strong>轉；第二人稱 (you) 跟<strong>聽話者</strong>轉；<strong>第三人稱 (he/she/it/they) ✅ 唔使轉！</strong>" : "<strong>Pronouns</strong>: 1st person (I/we) → Speaker; 2nd person (you) → Listener; <strong>3rd person (he/she/it/they) ✅ No change!</strong>"}</li>
              <li>${isZh ? "<strong>標點</strong>：刪引號，<strong>句尾一定要用句號 <code>.</code>（不可用 <code>?</code>）</strong>。" : "<strong>Punctuation</strong>: Remove quotes and end with a period <code>.</code> (never <code>?</code>)."}</li>
            </ul>
          </div>
          <div class="table-scroll">
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>${isZh ? "人稱" : "Person"}</th>
                  <th>${isZh ? "主格 (Subject)" : "Subject"}</th>
                  <th>${isZh ? "受格 (Object)" : "Object"}</th>
                  <th>${isZh ? "所有格形容詞 (+名詞)" : "Poss. Adj."}</th>
                  <th>${isZh ? "所有格代名詞" : "Poss. Pron."}</th>
                  <th>${isZh ? "反身代名詞" : "Reflexive"}</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>${isZh ? "我" : "1st (sg)"}</td><td><code>I</code></td><td><code>me</code></td><td><code>my</code></td><td><code>mine</code></td><td><code>myself</code></td></tr>
                <tr><td>${isZh ? "你（單數）" : "2nd (sg)"}</td><td><code>you</code></td><td><code>you</code></td><td><code>your</code></td><td><code>yours</code></td><td><code>yourself</code></td></tr>
                <tr><td>${isZh ? "你們（複數）" : "2nd (pl)"}</td><td><code>you</code></td><td><code>you</code></td><td><code>your</code></td><td><code>yours</code></td><td><code>yourselves</code></td></tr>
                <tr><td>${isZh ? "他（✅唔使轉）" : "3rd (m) ✅"}</td><td><code>he</code></td><td><code>him</code></td><td><code>his</code></td><td><code>his</code></td><td><code>himself</code></td></tr>
                <tr><td>${isZh ? "她（✅唔使轉）" : "3rd (f) ✅"}</td><td><code>she</code></td><td><code>her</code></td><td><code>her</code></td><td><code>hers</code></td><td><code>herself</code></td></tr>
                <tr><td>${isZh ? "它（✅唔使轉）" : "3rd (n) ✅"}</td><td><code>it</code></td><td><code>it</code></td><td><code>its</code></td><td>—</td><td><code>itself</code></td></tr>
                <tr><td>${isZh ? "我們" : "1st (pl)"}</td><td><code>we</code></td><td><code>us</code></td><td><code>our</code></td><td><code>ours</code></td><td><code>ourselves</code></td></tr>
                <tr><td>${isZh ? "他們（✅唔使轉）" : "3rd (pl) ✅"}</td><td><code>they</code></td><td><code>them</code></td><td><code>their</code></td><td><code>theirs</code></td><td><code>themselves</code></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `);
    }

    if (show("backshift")) {
      sections.push(`
        <div class="grammar-card">
          <h2>${isZh ? "二、間接引語 Tenses（時態）＆ 情態動詞轉換表" : "2. Tense Backshift & Modals"}</h2>
          <div class="table-scroll">
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>${isZh ? "原句時態 (Direct)" : "Direct Speech"}</th>
                  <th>${isZh ? "轉換後 (Indirect)" : "Indirect Speech"}</th>
                  <th>${isZh ? "實戰例子" : "Example"}</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Present Simple</strong> (<code>V / V-s / am,is,are</code>)</td><td class="arrow-col">→ <strong>Past Simple</strong> (<code>V-ed / was,were</code>)</td><td><code>like</code> → <code>liked</code>; <code>is there</code> → <code>there was</code></td></tr>
                <tr><td><strong>Present Continuous</strong> (<code>am/is/are + V-ing</code>)</td><td class="arrow-col">→ <strong>Past Continuous</strong> (<code>was/were + V-ing</code>)</td><td><code>are playing</code> → <code>were playing</code></td></tr>
                <tr><td><strong>Present Perfect</strong> (<code>have/has + V3</code>)</td><td class="arrow-col">→ <strong>Past Perfect</strong> (<code>had + V3</code>)</td><td><code>Have you been</code> → <code>he had been</code></td></tr>
                <tr><td><strong>Present Perfect Cont.</strong> (<code>have/has been V-ing</code>)</td><td class="arrow-col">→ <strong>Past Perfect Cont.</strong> (<code>had been V-ing</code>)</td><td><code>have been waiting</code> → <code>had been waiting</code></td></tr>
                <tr><td><strong>Past Simple</strong> (<code>did + V / V-ed / was,were</code>)</td><td class="arrow-col">→ <strong>Past Perfect</strong> (<code>had + V3 / had been</code>)</td><td><code>Did...eat</code> → <code>had eaten</code>; <strong><code>Did...have</code> → <code>had had</code></strong></td></tr>
                <tr><td><strong>Past Continuous</strong> (<code>was/were + V-ing</code>)</td><td class="arrow-col">→ <strong>Past Perfect Cont.</strong> (<code>had been + V-ing</code>)</td><td><code>was reading</code> → <code>had been reading</code></td></tr>
                <tr><td><code>will + V</code></td><td class="arrow-col">→ <code>would + V</code></td><td><code>will be</code> → <code>would be</code></td></tr>
                <tr><td><code>am/is/are going to</code></td><td class="arrow-col">→ <code>was/were going to</code></td><td><code>is going to</code> → <code>was going to</code></td></tr>
                <tr><td><code>can</code> / <code>may</code></td><td class="arrow-col">→ <code>could</code> / <code>might</code></td><td><code>Can you</code> → <code>if he could</code></td></tr>
                <tr><td><code>must</code> ${isZh ? "（義務）" : "(obligation)"} / <code>have to</code></td><td class="arrow-col">→ <code>had to</code></td><td><code>Must we be</code> → <code>if they had to be</code></td></tr>
              </tbody>
            </table>
          </div>
          <div class="grammar-callout no-change">
            <strong>${isZh ? "✅ 邊啲 Tenses ＆ 情態動詞「唔使轉」？" : "✅ What does NOT change?"}</strong>
            <ul>
              <li><code>Past Perfect (had + V3)</code> ＆ <code>Past Perfect Continuous (had been + V-ing)</code></li>
              <li><code>would / could / should / might / ought to / used to / had better</code></li>
              <li>${isZh ? "客觀事實／普遍真理（如 <em>The sun rises in the east.</em>）" : "Universal truths / scientific facts"}</li>
              <li>${isZh ? "主句動詞係現在式／現在完成式（如 <em>She asks / has asked...</em>）" : "When the reporting verb is in present tense (<em>asks / has asked</em>)"}</li>
            </ul>
          </div>
        </div>
      `);
    }

    if (show("words")) {
      sections.push(`
        <div class="grammar-card">
          <h2>${isZh ? "三、時間、地點、指示詞轉換表" : "3. Time, Place & Demonstratives"}</h2>
          <div class="table-scroll">
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>${isZh ? "原句 (Direct)" : "Direct Speech"}</th>
                  <th>${isZh ? "轉換後 (Indirect)" : "Indirect Speech"}</th>
                  <th>${isZh ? "例子" : "Example"}</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><code>this</code> / <code>these</code></td><td class="arrow-col">→ <code>that</code> / <code>those</code></td><td><code>this classroom</code> → <code>that classroom</code></td></tr>
                <tr><td><code>here</code></td><td class="arrow-col">→ <code>there</code></td><td><code>here</code> → <code>there</code></td></tr>
                <tr><td><code>now</code></td><td class="arrow-col">→ <code>then</code> / <code>at that time</code></td><td><code>now</code> → <code>then</code></td></tr>
                <tr><td><code>today</code> / <code>tonight</code></td><td class="arrow-col">→ <code>that day</code> / <code>that night</code></td><td><code>today</code> → <code>that day</code></td></tr>
                <tr><td><code>this morning / afternoon / week</code></td><td class="arrow-col">→ <code>that morning / afternoon / week</code></td><td><code>this afternoon</code> → <code>that afternoon</code></td></tr>
                <tr><td><code>yesterday</code></td><td class="arrow-col">→ <code>the day before</code> / <code>the previous day</code></td><td><code>yesterday</code> → <code>the day before</code></td></tr>
                <tr><td><code>tomorrow</code></td><td class="arrow-col">→ <code>the next day</code> / <code>the following day</code></td><td><code>tomorrow</code> → <code>the next day</code></td></tr>
                <tr><td><code>last night / week / year</code></td><td class="arrow-col">→ <code>the ... before</code> / <code>the previous ...</code></td><td><code>last week</code> → <code>the week before</code></td></tr>
                <tr><td><code>next week / month / year</code></td><td class="arrow-col">→ <code>the next / the following ...</code></td><td><code>next year</code> → <code>the following year</code></td></tr>
                <tr><td><code>... ago</code></td><td class="arrow-col">→ <code>... before</code></td><td><code>an hour ago</code> → <code>an hour before</code></td></tr>
                <tr><td><code>come</code> / <code>bring</code> ${isZh ? "*(視語境)*" : "*(context)*"}</td><td class="arrow-col">→ <code>go</code> / <code>take</code></td><td>—</td></tr>
              </tbody>
            </table>
          </div>
          <div class="grammar-callout no-change">
            <strong>${isZh ? "✅ 邊啲字「唔使轉」？" : "✅ Words that do NOT change:"}</strong>
            <ul>
              <li>${isZh ? "具體鐘點／星期／年份：<code>by five o'clock</code>, <code>on Monday</code>, <code>in 2026</code>" : "Fixed clock times, days, years: <code>by five o'clock</code>, <code>on Monday</code>"}</li>
              <li>${isZh ? "具體地點名詞：<code>to Macao</code>, <code>to the library</code>, <code>at the hall</code>, <code>in the cage</code>" : "Specific places: <code>to Macao</code>, <code>to the library</code>, <code>at the hall</code>"}</li>
              <li>${isZh ? "已經係遠指嘅詞：<code>that</code>, <code>those</code>, <code>there</code>, <code>then</code>, <code>the day before</code>" : "Already-shifted words: <code>that</code>, <code>those</code>, <code>there</code>, <code>then</code>"}</li>
              <li>${isZh ? "一般副詞：<code>again</code>, <code>always</code>, <code>in his free time</code>, <code>on TV</code>" : "General adverbs/phrases: <code>again</code>, <code>always</code>, <code>on TV</code>"}</li>
            </ul>
          </div>
        </div>
      `);
    }

    if (show("tenses")) {
      sections.push(`
        <div class="grammar-card">
          <h2>${isZh ? "四、GE Test 1 必考 7 大 Tenses 總表" : "4. GE Test 1 Master Tenses Table"}</h2>
          <div class="table-scroll">
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>${isZh ? "時態" : "Tense"}</th>
                  <th>${isZh ? "公式" : "Form"}</th>
                  <th>${isZh ? "核心用法" : "Usage"}</th>
                  <th>${isZh ? "必認關鍵字 (Signal Words)" : "Signal Words"}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Present Simple</strong><br>${isZh ? "現在簡單式" : ""}</td>
                  <td><code>V / V-s</code><br><code>Do/Does + S + V?</code></td>
                  <td>${isZh ? "習慣、事實、狀態動詞 (know)、<strong>時間表行程</strong>" : "Habits, facts, stative verbs (know), <strong>timetables</strong>"}</td>
                  <td><code>every year</code>, <code>always</code>, <code>usually</code>, <code>starts/finishes</code></td>
                </tr>
                <tr>
                  <td><strong>Present Continuous</strong><br>${isZh ? "現在進行式" : ""}</td>
                  <td><code>am/is/are + V-ing</code></td>
                  <td>${isZh ? "此刻正在發生、現階段進行中" : "Happening right now / around now"}</td>
                  <td><code>now</code>, <code>Look!</code>, <code>Listen!</code>, <code>at the moment</code></td>
                </tr>
                <tr>
                  <td><strong>Present Perfect</strong><br>${isZh ? "現在完成式" : ""}</td>
                  <td><code>have/has + V3</code></td>
                  <td>${isZh ? "過去持續至今、對現在有結果／影響、經驗" : "Past to present, present result, experience"}</td>
                  <td><code>since</code>, <code>for</code>, <code>already</code>, <code>yet</code>, <code>ever</code>, <code>just</code></td>
                </tr>
                <tr>
                  <td><strong>Past Simple</strong><br>${isZh ? "過去簡單式" : ""}</td>
                  <td><code>V-ed / was,were</code><br><code>Did + S + V?</code></td>
                  <td>${isZh ? "<strong>明確過去時間</strong>已完成的動作" : "Finished action at a <strong>specific past time</strong>"}</td>
                  <td><code>yesterday</code>, <code>... ago</code>, <code>last week</code>, <code>when I called</code></td>
                </tr>
                <tr>
                  <td><strong>Past Continuous</strong><br>${isZh ? "過去進行式" : ""}</td>
                  <td><code>was/were + V-ing</code></td>
                  <td>${isZh ? "過去某一刻正在進行（常被 <code>when + 過去式</code> 打斷）" : "In progress at a past moment (<code>when + Past Simple</code>)"}</td>
                  <td><code>when + Past Simple</code>, <code>while</code>, <code>at 8 p.m. yesterday</code></td>
                </tr>
                <tr>
                  <td><strong>Past Perfect</strong><br>${isZh ? "過去完成式" : ""}</td>
                  <td><code>had + V3</code></td>
                  <td>${isZh ? "「過去的過去」：在另一過去動作<strong>之前已完成</strong>" : "Completed <strong>before</strong> another past event"}</td>
                  <td><code>by the time + Past Simple</code>, <code>before</code>, <code>already</code> (past)</td>
                </tr>
                <tr>
                  <td><strong>Past Perfect Cont.</strong><br>${isZh ? "過去完成進行式" : ""}</td>
                  <td><code>had been + V-ing</code></td>
                  <td>${isZh ? "在另一過去動作前<strong>一直持續了一段時間</strong>" : "Ongoing <strong>for a duration</strong> up to a past event"}</td>
                  <td><strong><code>${isZh ? "for + 時段" : "for + duration"}</code> + <code>before + Past Simple</code></strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="grammar-callout warn">
            <strong>${isZh ? "⚡ 考試最易混淆速分法：" : "⚡ Quick Exam Traps:"}</strong>
            <ul>
              <li>${isZh ? "<strong>Past Simple vs Present Perfect</strong>：見到 <code>yesterday / an hour ago</code> 必用 <strong>Past Simple</strong>；見到 <code>since / yet / already</code>（現在語境）用 <strong>Present Perfect</strong>。" : "<strong>Past Simple vs Present Perfect</strong>: Use Past Simple with <code>yesterday / ago</code>; Present Perfect with <code>since / yet / already</code>."}</li>
              <li>${isZh ? "<strong>Past Perfect vs Past Perfect Cont.</strong>：強調「已發生／完成」(<code>already / by the time</code>) → <code>had + V3</code>；強調「持續咗幾耐」(<code>for 15 minutes / for several weeks</code>) → <code>had been + V-ing</code>。" : "<strong>Past Perfect vs Cont.</strong>: Finished result → <code>had + V3</code>; duration (<code>for 15 mins</code>) → <code>had been + V-ing</code>."}</li>
              <li>${isZh ? "<strong>特例</strong>：<code>we'd better</code> (had better) 後面永遠接<strong>原形動詞</strong>（<code>we'd better make</code>）。" : "<strong>Special</strong>: <code>'d better</code> (had better) + bare infinitive (<code>make</code>)."}</li>
            </ul>
          </div>
        </div>
      `);
    }

    if (show("inventors")) {
      sections.push(`
        <div class="grammar-card">
          <h2>${isZh ? "五、發明家與發明對照表（工作紙 Q21–35 全收錄）" : "5. Famous Inventors & Inventions Reference (Q21–35)"}</h2>
          <div class="table-scroll">
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>${isZh ? "題號" : "Q#"}</th>
                  <th>${isZh ? "發明家 / 科學家" : "Inventor / Scientist"}</th>
                  <th>${isZh ? "發明 / 成就" : "Invention / Discovery"}</th>
                  <th>${isZh ? "快速記憶關鍵字" : "Key Memory Hook"}</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><code>Q21</code></td><td><strong>Percy Spencer</strong>${isZh ? "<br>珀西·史賓賽" : ""}</td><td class="arrow-col"><strong>Microwave oven</strong>${isZh ? "（微波爐）" : ""}</td><td>${isZh ? "加熱食物的家用品（heat food）" : "Household product to heat food (1945)"}</td></tr>
                <tr><td><code>Q22</code></td><td><strong>Walter Hunt</strong>${isZh ? "<br>華特·杭特" : ""}</td><td class="arrow-col"><strong>First practical safety pin</strong>${isZh ? "（實用安全別針）" : ""}</td><td>${isZh ? "安全別針（safety pin）" : "Invented the safety pin (1849)"}</td></tr>
                <tr><td><code>Q23</code></td><td><strong>Galileo Galilei</strong>${isZh ? "<br>伽利略" : ""}</td><td class="arrow-col"><strong>Improved telescope &amp; 4 moons of Jupiter</strong>${isZh ? "（改良望遠鏡、發現木星四顆衛星）" : ""}</td><td>${isZh ? "望遠鏡 telescope ＋ 木星四衛星" : "Improved telescope + 4 moons of Jupiter"}</td></tr>
                <tr><td><code>Q24</code></td><td><strong>George Eastman</strong>${isZh ? "<br>喬治·伊士曼" : ""}</td><td class="arrow-col"><strong>First portable camera</strong>${isZh ? "（第一台便攜式相機）" : ""}</td><td>${isZh ? "柯達創辦人，讓普通人輕鬆拍照（photography easy）" : "Kodak founder; made photography easy for everyday people"}</td></tr>
                <tr><td><code>Q25</code></td><td><strong>Alessandro Volta</strong>${isZh ? "<br>伏特" : ""}</td><td class="arrow-col"><strong>Early electric battery</strong>${isZh ? "（早期電池）" : ""}</td><td>${isZh ? "電壓單位 Volt（伏特）→ 電池 battery" : "Unit 'volt' named after him → electric battery (1800)"}</td></tr>
                <tr><td><code>Q26</code></td><td><strong>Thomas Edison</strong>${isZh ? "<br>愛迪生" : ""}</td><td class="arrow-col"><strong>Practical incandescent light bulb</strong>${isZh ? "（實用白熾燈泡）" : ""}</td><td>${isZh ? "燈泡 light bulb" : "Practical incandescent light bulb"}</td></tr>
                <tr><td><code>Q27</code></td><td><strong>The Wright brothers</strong>${isZh ? "<br>萊特兄弟" : ""}</td><td class="arrow-col"><strong>First powered airplane flight</strong>${isZh ? "（首次動力飛機飛行）" : ""}</td><td>${isZh ? "1903 年、飛機 airplane flight" : "First successful powered airplane flight (1903)"}</td></tr>
                <tr><td><code>Q28</code></td><td><strong>John Logie Baird</strong>${isZh ? "<br>約翰·貝爾德" : ""}</td><td class="arrow-col"><strong>First working television system</strong>${isZh ? "（第一套可運作電視系統）" : ""}</td><td>${isZh ? "1920s、電視 television" : "First working television system (1920s)"}</td></tr>
                <tr><td><code>Q29</code></td><td><strong>Isaac Newton</strong>${isZh ? "<br>牛頓" : ""}</td><td class="arrow-col"><strong>Law of gravity</strong>${isZh ? "（萬有引力定律）" : ""}</td><td>${isZh ? "地心吸力／萬有引力 law of gravity" : "Famous for the law of gravity"}</td></tr>
                <tr><td><code>Q30</code></td><td><strong>Vint Cerf &amp; Robert Kahn</strong>${isZh ? "<br>瑟夫 ＆ 卡恩" : ""}</td><td class="arrow-col"><strong>The Internet</strong>${isZh ? "（網際網路）" : ""}</td><td>${isZh ? "注意題目考動詞：Who <code>invented</code> the Internet?" : "Question tests verb: Who <code>invented</code> the Internet?"}</td></tr>
                <tr><td><code>Q31</code></td><td>—</td><td class="arrow-col"><strong>Microscope</strong>${isZh ? "（顯微鏡）" : ""}</td><td>${isZh ? "看極微小事物（tiny things）；望遠鏡是 Telescope" : "See tiny things too small for our eyes (vs Telescope)"}</td></tr>
                <tr><td><code>Q32</code></td><td><strong>James Watt</strong>${isZh ? "<br>瓦特" : ""}</td><td class="arrow-col"><strong>First practical steam engine</strong>${isZh ? "（實用蒸汽機）" : ""}</td><td>${isZh ? "功率單位 Watt → 推動火車與工廠的蒸汽機 steam engine" : "Steam engine powering trains and factories"}</td></tr>
                <tr><td><code>Q33</code></td><td><strong>Isaac Singer</strong>${isZh ? "<br>艾薩克·勝家" : ""}</td><td class="arrow-col"><strong>First practical sewing machine</strong>${isZh ? "（實用縫紉機）" : ""}</td><td>${isZh ? "勝家縫紉機（making clothes）" : "Widely used sewing machine for making clothes"}</td></tr>
                <tr><td><code>Q34</code></td><td><strong>Charles Babbage</strong>${isZh ? "<br>查爾斯·巴貝奇" : ""}</td><td class="arrow-col"><strong>First modern computer printer</strong>${isZh ? "（第一台現代電腦印表機）" : ""}</td><td>${isZh ? "電腦之父 → 設計 computer printer" : "Father of the computer; designed the first computer printer"}</td></tr>
                <tr><td><code>Q35</code></td><td><strong>Alexander Graham Bell</strong>${isZh ? "<br>貝爾" : ""}</td><td class="arrow-col"><strong>First practical telephone</strong>${isZh ? "（實用電話）" : ""}</td><td>${isZh ? "Bell（鈴聲）→ 遠距離通話電話 telephone (1876)" : "Bell → telephone for talking over long distances (1876)"}</td></tr>
              </tbody>
            </table>
          </div>
          <div class="grammar-callout warn">
            <strong>${isZh ? "💡 3 秒速背聯想法：" : "💡 Quick Memory Tricks:"}</strong>
            <ul>
              <li>${isZh ? "<strong>Volta</strong>（伏特）→ 電池 <strong>Battery</strong> ｜ <strong>Watt</strong>（瓦特）→ 蒸汽機 <strong>Steam engine</strong> ｜ <strong>Bell</strong>（鈴）→ 電話 <strong>Telephone</strong>" : "<strong>Volta</strong> → <strong>Battery</strong> | <strong>Watt</strong> → <strong>Steam engine</strong> | <strong>Bell</strong> → <strong>Telephone</strong>"}</li>
              <li>${isZh ? "<strong>Babbage</strong>（巴貝奇）→ <strong>Computer printer</strong> ｜ <strong>Baird</strong>（貝爾德）→ <strong>TV (1920s)</strong> ｜ <strong>Eastman</strong>（柯達）→ <strong>Camera</strong>" : "<strong>Babbage</strong> → <strong>Computer printer</strong> | <strong>Baird</strong> → <strong>TV (1920s)</strong> | <strong>Eastman</strong> → <strong>Camera</strong>"}</li>
              <li>${isZh ? "<strong>Spencer</strong> → <strong>Microwave</strong> ｜ <strong>Hunt</strong> → <strong>Safety pin</strong> ｜ <strong>Singer</strong> → <strong>Sewing machine</strong>" : "<strong>Spencer</strong> → <strong>Microwave</strong> | <strong>Hunt</strong> → <strong>Safety pin</strong> | <strong>Singer</strong> → <strong>Sewing machine</strong>"}</li>
            </ul>
          </div>
        </div>
      `);
    }

    if (show("u3vocab")) {
      sections.push(`
        <div class="grammar-card">
          <h2>${isZh ? "六、Unit 3 釋義表（Meanings Table · Part I）" : "6A. Unit 3 Core Meanings Table (Part I)"}</h2>
          <div class="table-scroll">
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>${isZh ? "單字 (Vocabulary)" : "Vocabulary"}</th>
                  <th>${isZh ? "詞性" : "POS"}</th>
                  <th>${isZh ? "英文釋義 (Meaning)" : "English Meaning"}</th>
                  <th>${isZh ? "中文意思" : "Chinese"}</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><code>1</code></td><td class="arrow-col"><strong>generosity</strong></td><td><code>n.</code></td><td>a generous attitude</td><td>慷慨、大方</td></tr>
                <tr><td><code>2</code></td><td class="arrow-col"><strong>back story</strong></td><td><code>n. phr.</code></td><td>history or background story of someone or something</td><td>背景故事</td></tr>
                <tr><td><code>3</code></td><td class="arrow-col"><strong>impractical</strong></td><td><code>adj.</code></td><td>not sensible or possible for practical reasons</td><td>不切實際的</td></tr>
                <tr><td><code>4</code></td><td class="arrow-col"><strong>shortlist</strong></td><td><code>v.</code></td><td>to put someone on a list of the most suitable people for a job or a competition</td><td>列入決選／入圍名單</td></tr>
                <tr><td><code>5</code></td><td class="arrow-col"><strong>exceed</strong></td><td><code>v.</code></td><td>to be more than a particular number or amount</td><td>超過、超出</td></tr>
                <tr><td><code>6</code></td><td class="arrow-col"><strong>neighbouring</strong></td><td><code>adj.</code></td><td>near the place where you are talking about</td><td>鄰近的、附近的</td></tr>
                <tr><td><code>7</code></td><td class="arrow-col"><strong>nutritious</strong></td><td><code>adj.</code></td><td>containing plenty of natural substances that your body needs to stay healthy</td><td>有營養的</td></tr>
                <tr><td><code>8</code></td><td class="arrow-col"><strong>suffocate</strong></td><td><code>v.</code></td><td>to die or make someone or something die by preventing from breathing in oxygen</td><td>窒息、使窒息</td></tr>
              </tbody>
            </table>
          </div>

          <h3 style="margin-top:20px;">${isZh ? "Unit 3 詞彙與搭配總表（Vocab Table · Part II–IV）" : "6B. Unit 3 Vocabulary & Phrases Table (Part II–IV)"}</h3>
          <div class="table-scroll">
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>${isZh ? "單字 / 片語" : "Word / Phrase"}</th>
                  <th>${isZh ? "詞性" : "POS"}</th>
                  <th>${isZh ? "中文意思" : "Meaning (ZH)"}</th>
                  <th>${isZh ? "工作紙搭配 / 考試提示" : "Collocation / Exam Tip"}</th>
                </tr>
              </thead>
              <tbody>
                <tr><td class="arrow-col"><strong>estate</strong></td><td><code>n.</code></td><td>莊園、地產、屋苑</td><td><code>develop the estate into...</code></td></tr>
                <tr><td class="arrow-col"><strong>strive</strong></td><td><code>v.</code></td><td>努力、力求</td><td><code>doesn't strive to seek help</code> ⚠️</td></tr>
                <tr><td class="arrow-col"><strong>accidentally</strong></td><td><code>adv.</code></td><td>意外地、不小心</td><td><code>accidentally dropped her phone</code></td></tr>
                <tr><td class="arrow-col"><strong>category</strong></td><td><code>n.</code></td><td>類別、種類</td><td><code>each category of animals</code></td></tr>
                <tr><td class="arrow-col"><strong>invention</strong></td><td><code>n.</code></td><td>發明</td><td><code>the invention of the internet</code></td></tr>
                <tr><td class="arrow-col"><strong>impactful</strong></td><td><code>adj.</code></td><td>有重大影響力的</td><td><code>the most impactful developments</code></td></tr>
                <tr><td class="arrow-col"><strong>stage</strong></td><td><code>n.</code></td><td>階段</td><td><code>in the final stage of rehearsals</code></td></tr>
                <tr><td class="arrow-col"><strong>appreciate</strong></td><td><code>v.</code></td><td>欣賞、感激</td><td><code>focused on perfecting... and appreciating</code> ⚠️</td></tr>
                <tr><td class="arrow-col"><strong>soggy</strong></td><td><code>adj.</code></td><td>濕透的、軟糊糊的</td><td>*(Word box distractor)*</td></tr>
                <tr><td class="arrow-col"><strong>entertainment</strong></td><td><code>n.</code></td><td>娛樂</td><td>*(Word box distractor)*</td></tr>
                <tr><td class="arrow-col"><strong>accurately</strong></td><td><code>adv.</code></td><td>準確地</td><td><code>accurately demonstrates</code> ⚠️ (adv. + v.)</td></tr>
                <tr><td class="arrow-col"><strong>obstacle</strong></td><td><code>n.</code></td><td>障礙、困難</td><td><code>faced an obstacle</code></td></tr>
                <tr><td class="arrow-col"><strong>interchangeable</strong></td><td><code>adj.</code></td><td>可互換的</td><td><code>supplies were interchangeable</code></td></tr>
                <tr><td class="arrow-col"><strong>test</strong></td><td><code>v.</code></td><td>測試</td><td><code>As we tested our final model</code> ⚠️ (past tense)</td></tr>
                <tr><td class="arrow-col"><strong>ideate</strong></td><td><code>v.</code></td><td>構思、發想創意</td><td><code>took time to ideate new ways</code></td></tr>
                <tr><td class="arrow-col"><strong>desirable</strong></td><td><code>adj.</code></td><td>理想的、令人嚮往的</td><td>*(Word box distractor)*</td></tr>
                <tr><td class="arrow-col"><strong>energy-efficient</strong></td><td><code>adj.</code></td><td>節能的、高能效的</td><td><code>the most energy-efficient model</code></td></tr>
                <tr><td class="arrow-col"><strong>built-in</strong></td><td><code>adj.</code></td><td>內建的、內置的</td><td><code>a built-in GPS</code></td></tr>
                <tr><td class="arrow-col"><strong>feature</strong></td><td><code>n.</code></td><td>特色、特點</td><td><code>'smart' brakes feature</code> / <code>One feature is...</code></td></tr>
                <tr><td class="arrow-col"><strong>demand for</strong></td><td><code>n. phr.</code></td><td>對……的需求</td><td><code>a huge demand for this bike</code></td></tr>
                <tr><td class="arrow-col"><strong>moveable</strong></td><td><code>adj.</code></td><td>可移動／可調節的</td><td><code>a moveable seat</code></td></tr>
                <tr><td class="arrow-col"><strong>low-cost</strong></td><td><code>adj.</code></td><td>低成本的</td><td>*(Word box distractor)*</td></tr>
                <tr><td class="arrow-col"><strong>prototype</strong></td><td><code>n.</code></td><td>原型機、試作模型</td><td><code>still in development, have a prototype</code></td></tr>
                <tr><td class="arrow-col"><strong>function</strong></td><td><code>n.</code></td><td>功能、用途</td><td><code>What's the function of this button?</code></td></tr>
                <tr><td class="arrow-col"><strong>solution to</strong></td><td><code>n. phr.</code></td><td>……的解決辦法</td><td><code>a solution to that problem</code> ⚠️ (別漏 <code>to</code>)</td></tr>
                <tr><td class="arrow-col"><strong>inspired by</strong></td><td><code>v. phr.</code></td><td>受……啟發</td><td><code>were inspired by your time</code></td></tr>
                <tr><td class="arrow-col"><strong>design</strong></td><td><code>n.</code></td><td>設計、設計圖</td><td><code>showed many teachers my design</code></td></tr>
                <tr><td class="arrow-col"><strong>launch</strong></td><td><code>n. / v.</code></td><td>上市、發布</td><td><code>a launch date</code></td></tr>
              </tbody>
            </table>
          </div>
          <div class="grammar-callout warn">
            <strong>${isZh ? "⚠️ 老師訂正過的 5 個必考詞形／陷阱：" : "⚠️ 5 Key Exam Traps to Watch:"}</strong>
            <ul>
              <li><code>(not) strive</code> → <strong><code>doesn't strive</code></strong>（第三人稱單數否定）</li>
              <li><code>focused on perfecting ... and ______</code> → <strong><code>appreciating</code></strong>（與 perfecting 並列用 V-ing）</li>
              <li><code>______ demonstrates</code> → <strong><code>accurately</code></strong>（副詞修飾動詞，唔好用 desirable）</li>
              <li><code>As we ______ our final model</code> → <strong><code>tested</code></strong>（全段過去式）</li>
              <li><code>a ______ that problem</code> → <strong><code>solution to</code></strong>（記得加介系詞 <code>to</code>）</li>
            </ul>
          </div>
        </div>
      `);
    }

    document.getElementById("grammarContent").innerHTML = sections.join("");
  }

  // ================= WRONG BANK VIEW =================
  function renderWrongBank() {
    updateTopbarBadges();
    const wrongQs = getUnresolvedWrongQuestions();
    const listEl = document.getElementById("wrongBankList");
    const practiceBtn = document.getElementById("wrongBankPracticeBtn");
    practiceBtn.disabled = wrongQs.length === 0;
    listEl.innerHTML = "";

    if (wrongQs.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🎉</div>
          <p>${t("wrongBankEmpty")}</p>
        </div>
      `;
      return;
    }

    const fakeItems = wrongQs.map((q) => ({
      questionId: q.id,
      userAnswer: q.lastUserAnswer,
      correctAnswer: q.answer,
      isCorrect: false
    }));
    renderReviewList("wrongBankList", fakeItems, "all");
  }

  // ================= HISTORY VIEW =================
  function renderHistory() {
    updateTopbarBadges();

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
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_KEY_THEME, theme);
    applyTheme();
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      localStorage.setItem(STORAGE_KEY_LANG, lang);
      reRenderCurrentView();
    });
  });

  document.getElementById("brandBtn").addEventListener("click", () => {
    if (currentView === "quiz" && session && !session.completedRecord) {
      saveActiveSession();
    }
    showView("home");
    renderHome();
  });

  document.getElementById("grammarNavBtn").addEventListener("click", () => {
    if (currentView !== "grammar") {
      grammarReturnView = currentView === "quiz" ? "quiz" : "home";
      if (currentView === "quiz" && session && !session.completedRecord) saveActiveSession();
    }
    showView("grammar");
    renderGrammarSheet();
  });

  document.getElementById("grammarBackBtn").addEventListener("click", () => {
    if (grammarReturnView === "quiz" && session) {
      showView("quiz");
      renderQuizQuestion();
    } else {
      showView("home");
      renderHome();
    }
  });

  document.querySelectorAll("#grammarTabs .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      grammarActiveTab = chip.dataset.tab;
      renderGrammarSheet();
    });
  });

  document.getElementById("wrongBankNavBtn").addEventListener("click", () => {
    if (currentView === "quiz" && session && !session.completedRecord) saveActiveSession();
    showView("wrong-bank");
    renderWrongBank();
  });

  document.getElementById("statWrongCard").addEventListener("click", () => {
    showView("wrong-bank");
    renderWrongBank();
  });

  document.getElementById("wrongBankBackBtn").addEventListener("click", () => {
    showView("home");
    renderHome();
  });

  document.getElementById("wrongBankPracticeBtn").addEventListener("click", () => {
    const wrongQs = getUnresolvedWrongQuestions();
    if (wrongQs.length > 0) startQuiz("__wrong__", wrongQs);
  });

  document.getElementById("historyNavBtn").addEventListener("click", () => {
    if (currentView === "quiz" && session && !session.completedRecord) saveActiveSession();
    historyCategoryFilter = "all";
    showView("history");
    renderHistory();
  });

  document.getElementById("resumeSessionBtn").addEventListener("click", resumeSavedSession);

  document.getElementById("discardSessionBtn").addEventListener("click", () => {
    clearActiveSession();
    renderHome();
  });

  document.getElementById("practiceAllWrongBtn").addEventListener("click", () => {
    const wrongQs = getUnresolvedWrongQuestions();
    if (wrongQs.length > 0) startQuiz("__wrong__", wrongQs);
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
    if (session && !session.completedRecord) saveActiveSession();
    showView("home");
    renderHome();
  });

  document.getElementById("ttsBtn").addEventListener("click", () => {
    if (session) speakQuestion(session.questions[session.index]);
  });

  document.getElementById("fillSubmitBtn").addEventListener("click", submitFillAnswer);
  document.getElementById("hintBtn").addEventListener("click", () => {
    if (!session || session.answered) return;
    session.hintLevel = Math.min(2, (session.hintLevel || 0) + 1);
    renderQuizQuestion();
  });
  document.getElementById("revealAnswerBtn").addEventListener("click", revealAnswer);
  document.getElementById("nextQuestionBtn").addEventListener("click", nextQuestion);

  // U3 Meanings Study Hub event listeners
  document.getElementById("u3HubBackBtn").addEventListener("click", () => {
    showView("home");
    renderHome();
  });

  document.getElementById("u3FlipAllBtn").addEventListener("click", () => {
    u3AllFlipped = !u3AllFlipped;
    renderU3Hub();
  });

  document.getElementById("u3ModeMcBtn").addEventListener("click", () => {
    const mcQs = buildU3MeaningMcQuestions();
    startQuiz("u3-meanings", mcQs, t("u3McLabel"));
  });

  document.getElementById("u3ModeSpellBtn").addEventListener("click", () => {
    const spellQs = (window.QUIZ_DATA.questions["u3-meanings"] || [])
      .filter((q) => q.part === "meanings")
      .map((q) => ({ ...q, categoryId: "u3-meanings" }));
    startQuiz("u3-meanings", spellQs, t("u3SpellLabel"));
  });

  document.getElementById("u3ModeGapBtn").addEventListener("click", () => {
    const gapQs = (window.QUIZ_DATA.questions["u3-meanings"] || [])
      .filter((q) => q.part !== "meanings")
      .map((q) => ({ ...q, categoryId: "u3-meanings" }));
    startQuiz("u3-meanings", gapQs, t("u3GapLabel"));
  });

  document.getElementById("u3ModeAllBtn").addEventListener("click", () => {
    const allQs = (window.QUIZ_DATA.questions["u3-meanings"] || []).map((q) => ({
      ...q,
      categoryId: "u3-meanings"
    }));
    startQuiz("u3-meanings", allQs);
  });

  // Unified Keyboard Handler (prevents double-trigger on focused buttons & supports shuffled MC keys)
  document.addEventListener("keydown", (e) => {
    if (currentView !== "quiz" || !session) return;
    const q = session.questions[session.index];

    if (e.key === "Enter") {
      // Let focused buttons handle their own Enter click cleanly
      if (e.target && e.target.tagName === "BUTTON") return;
      if (q.type === "fill" && !session.answered) {
        e.preventDefault();
        submitFillAnswer();
      } else if (session.answered) {
        e.preventDefault();
        nextQuestion();
      }
      return;
    }

    if (q.type === "mc" && !session.answered) {
      const keyMap = { a: "A", b: "B", c: "C", d: "D", "1": "A", "2": "B", "3": "C", "4": "D" };
      const chosenDisplay = keyMap[e.key.toLowerCase()];
      if (chosenDisplay) {
        const opts = q.displayOptions || q.options.map((o) => ({ displayKey: o.key, origKey: o.key }));
        const match = opts.find((o) => o.displayKey === chosenDisplay);
        if (match) submitMcAnswer(match.origKey);
      }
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

  // Retry only wrong questions under "__wrong__" so it doesn't distort category best scores
  document.getElementById("retrySessionWrongBtn").addEventListener("click", () => {
    if (!session || !session.completedRecord) return;
    const wrongQs = session.completedRecord.items
      .filter((i) => !i.isCorrect)
      .map((i) => getQuestionById(i.questionId))
      .filter(Boolean);
    if (wrongQs.length > 0) {
      startQuiz("__wrong__", wrongQs);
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
      clearActiveSession();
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

  // Persist Shuffle & Loop toggles (Shuffle defaults to ON!)
  const shuffleToggleEl = document.getElementById("shuffleToggle");
  const loopToggleEl = document.getElementById("loopToggle");
  const savedShuffle = localStorage.getItem(STORAGE_KEY_SHUFFLE);
  shuffleToggleEl.checked = savedShuffle === null ? true : savedShuffle === "true";
  loopToggleEl.checked = localStorage.getItem(STORAGE_KEY_LOOP) === "true";

  shuffleToggleEl.addEventListener("change", () => {
    localStorage.setItem(STORAGE_KEY_SHUFFLE, String(shuffleToggleEl.checked));
  });
  loopToggleEl.addEventListener("change", () => {
    localStorage.setItem(STORAGE_KEY_LOOP, String(loopToggleEl.checked));
  });

  // Init
  applyTheme();
  applyStaticI18n();
  renderHome();
})();
