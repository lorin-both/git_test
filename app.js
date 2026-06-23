(function () {
  "use strict";

  const READING_SECONDS = 20;
  const STORAGE_KEY = "lesefix_custom_questions";
  const OPTION_LABELS = ["A", "B", "C", "D"];

  const screens = {
    start: document.getElementById("screen-start"),
    reading: document.getElementById("screen-reading"),
    answering: document.getElementById("screen-answering"),
    feedback: document.getElementById("screen-feedback"),
    manage: document.getElementById("screen-manage"),
    add: document.getElementById("screen-add"),
  };

  const els = {
    scoreCorrect: document.getElementById("score-correct"),
    scoreTotal: document.getElementById("score-total"),
    timerBar: document.getElementById("timer-bar"),
    timerNumber: document.getElementById("timer-number"),
    readingCategory: document.getElementById("reading-category"),
    readingText: document.getElementById("reading-text"),
    options: document.getElementById("options"),
    feedbackMessage: document.getElementById("feedback-message"),
    seedCount: document.getElementById("seed-count"),
    customCount: document.getElementById("custom-count"),
    customList: document.getElementById("custom-list"),
    addForm: document.getElementById("add-form"),
  };

  let score = { correct: 0, total: 0 };
  let currentQuestion = null;
  let currentShuffledOptions = []; // [{ text, isCorrect }]
  let lastQuestionId = null;
  let timerHandle = null;
  let timeLeft = READING_SECONDS;

  function getCustomQuestions() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomQuestions(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function getAllQuestions() {
    return SEED_QUESTIONS.concat(getCustomQuestions());
  }

  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.add("hidden"));
    screens[name].classList.remove("hidden");
  }

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickQuestion() {
    const pool = getAllQuestions();
    let candidates = pool;
    if (pool.length > 1) {
      candidates = pool.filter((q) => q.id !== lastQuestionId);
    }
    const q = candidates[Math.floor(Math.random() * candidates.length)];
    lastQuestionId = q.id;
    return q;
  }

  function startRound() {
    currentQuestion = pickQuestion();
    currentShuffledOptions = shuffle(
      currentQuestion.options.map((text, idx) => ({
        text,
        isCorrect: idx === currentQuestion.correctIndex,
      }))
    );

    els.readingCategory.textContent = currentQuestion.category || "";
    els.readingText.textContent = currentQuestion.text;

    showScreen("reading");
    startTimer();
  }

  function startTimer() {
    timeLeft = READING_SECONDS;
    updateTimerUI();
    clearInterval(timerHandle);
    timerHandle = setInterval(() => {
      timeLeft -= 0.1;
      if (timeLeft <= 0) {
        timeLeft = 0;
        clearInterval(timerHandle);
        goToAnswering();
      }
      updateTimerUI();
    }, 100);
  }

  function updateTimerUI() {
    const pct = Math.max(0, (timeLeft / READING_SECONDS) * 100);
    els.timerBar.style.width = pct + "%";
    els.timerBar.style.backgroundColor = timeLeft <= 5 ? "#dc2626" : "#2563eb";
    els.timerNumber.textContent = Math.ceil(timeLeft);
  }

  function goToAnswering() {
    clearInterval(timerHandle);
    renderOptions();
    showScreen("answering");
  }

  function renderOptions() {
    els.options.innerHTML = "";
    currentShuffledOptions.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.innerHTML =
        '<span class="option-label">' +
        OPTION_LABELS[idx] +
        "</span>" +
        escapeHtml(opt.text);
      btn.addEventListener("click", () => selectOption(idx));
      els.options.appendChild(btn);
    });
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function selectOption(idx) {
    const buttons = els.options.querySelectorAll(".option-btn");
    buttons.forEach((b) => (b.disabled = true));

    const chosen = currentShuffledOptions[idx];
    score.total += 1;
    if (chosen.isCorrect) {
      score.correct += 1;
      buttons[idx].classList.add("correct");
      els.feedbackMessage.textContent = "Richtig!";
      els.feedbackMessage.className = "correct";
    } else {
      buttons[idx].classList.add("wrong");
      const correctIdx = currentShuffledOptions.findIndex((o) => o.isCorrect);
      buttons[correctIdx].classList.add("correct");
      els.feedbackMessage.textContent =
        "Leider falsch. Die richtige Antwort war: " +
        OPTION_LABELS[correctIdx] +
        " – " +
        currentShuffledOptions[correctIdx].text;
      els.feedbackMessage.className = "wrong";
    }
    updateScoreUI();

    setTimeout(() => showScreen("feedback"), 600);
  }

  function updateScoreUI() {
    els.scoreCorrect.textContent = score.correct;
    els.scoreTotal.textContent = score.total;
  }

  function renderManageScreen() {
    const custom = getCustomQuestions();
    els.seedCount.textContent = SEED_QUESTIONS.length;
    els.customCount.textContent = custom.length;
    els.customList.innerHTML = "";

    if (custom.length === 0) {
      const li = document.createElement("li");
      li.textContent = "Noch keine eigenen Fragen hinzugefügt.";
      els.customList.appendChild(li);
      return;
    }

    custom.forEach((q) => {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent =
        "[" + q.category + "] " + q.text.slice(0, 60) + (q.text.length > 60 ? "…" : "");
      const delBtn = document.createElement("button");
      delBtn.className = "delete-btn";
      delBtn.textContent = "Löschen";
      delBtn.addEventListener("click", () => {
        const updated = getCustomQuestions().filter((c) => c.id !== q.id);
        saveCustomQuestions(updated);
        renderManageScreen();
      });
      li.appendChild(span);
      li.appendChild(delBtn);
      els.customList.appendChild(li);
    });
  }

  function resetAddForm() {
    els.addForm.reset();
  }

  function handleAddSubmit(e) {
    e.preventDefault();
    const category = document.getElementById("f-category").value;
    const text = document.getElementById("f-text").value.trim();
    const options = [0, 1, 2, 3].map((i) =>
      document.getElementById("f-opt-" + i).value.trim()
    );
    const correctRadio = els.addForm.querySelector('input[name="correct"]:checked');

    if (!text || options.some((o) => !o) || !correctRadio) {
      return;
    }

    const newQuestion = {
      id: "custom-" + Date.now(),
      category,
      text,
      options,
      correctIndex: parseInt(correctRadio.value, 10),
    };

    const custom = getCustomQuestions();
    custom.push(newQuestion);
    saveCustomQuestions(custom);

    resetAddForm();
    renderManageScreen();
    showScreen("manage");
  }

  // Navigation
  document.getElementById("btn-start").addEventListener("click", startRound);
  document.getElementById("btn-skip").addEventListener("click", goToAnswering);
  document.getElementById("btn-next").addEventListener("click", startRound);
  document.getElementById("btn-manage").addEventListener("click", () => {
    renderManageScreen();
    showScreen("manage");
  });
  document.getElementById("btn-back-start").addEventListener("click", () => {
    showScreen("start");
  });
  document.getElementById("btn-show-add").addEventListener("click", () => {
    resetAddForm();
    showScreen("add");
  });
  document.getElementById("btn-cancel-add").addEventListener("click", () => {
    resetAddForm();
    showScreen("manage");
  });
  els.addForm.addEventListener("submit", handleAddSubmit);

  showScreen("start");
})();
