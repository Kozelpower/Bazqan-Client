// C++ Quest — Main Application
class CppQuestApp {
  constructor() {
    this.state = this.loadState();
    this.currentChapter = null;
    this.currentLevel = null;
    this.currentTaskIndex = 0;
    this.hearts = 3;
    this.selectedAnswer = null;
    this.levelStartTime = null;
    this.correctInLevel = 0;
    this.wrongInLevel = 0;
    this.streak = 0;
    this.initParticles();
    this.updateUI();
  }

  // ===== STATE MANAGEMENT =====
  getDefaultState() {
    return {
      playerName: "Герой",
      playerLevel: 1,
      xp: 0,
      xpToNext: 100,
      coins: 0,
      totalXp: 0,
      levelsCompleted: [],
      levelStars: {},
      achievements: [],
      bossesDefeated: 0,
      bestStreak: 0,
      totalCorrect: 0,
      totalWrong: 0,
      speedLevelDone: false
    };
  }

  loadState() {
    try {
      const saved = localStorage.getItem("cppquest_save");
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...this.getDefaultState(), ...parsed };
      }
    } catch (e) { /* ignore */ }
    return this.getDefaultState();
  }

  saveState() {
    localStorage.setItem("cppquest_save", JSON.stringify(this.state));
  }

  resetProgress() {
    if (confirm("Ты уверен? Весь прогресс будет потерян!")) {
      this.state = this.getDefaultState();
      this.saveState();
      this.updateUI();
      this.showToast("Прогресс сброшен", "info", "🔄");
    }
  }

  // ===== SCREEN MANAGEMENT =====
  showScreen(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
  }

  showMenu() {
    this.showScreen("screen-menu");
  }

  showMap() {
    this.showScreen("screen-map");
    this.renderMap();
  }

  startGame() {
    this.showMap();
  }

  // ===== MAP RENDERING =====
  renderMap() {
    const container = document.getElementById("map-container");
    container.innerHTML = "";
    this.updatePlayerBar();

    GAME_DATA.chapters.forEach((ch, idx) => {
      if (idx > 0) {
        const path = document.createElement("div");
        path.className = "map-path" + (this.isChapterComplete(idx) ? " completed" : "");
        container.appendChild(path);
      }

      const node = document.createElement("div");
      const isLocked = idx > 0 && !this.isChapterComplete(idx);
      const isComplete = this.isChapterComplete(idx + 1);
      node.className = "chapter-node" + (isLocked ? " locked" : "") + (isComplete ? " completed" : "");

      const progress = this.getChapterProgress(ch);

      node.innerHTML = `
        <div class="chapter-node-header">
          <div class="chapter-icon">${ch.icon}</div>
          <div class="chapter-info">
            <div class="chapter-name">Глава ${ch.id}: ${ch.name}</div>
            <div class="chapter-desc">${ch.desc}</div>
          </div>
          <div class="chapter-badge">${isComplete ? "Пройдено" : `${progress.done}/${progress.total}`}</div>
        </div>
        <div class="chapter-mini-progress">
          <div class="chapter-mini-progress-fill" style="width:${progress.percent}%"></div>
        </div>
      `;

      if (!isLocked) {
        node.addEventListener("click", () => this.openChapter(ch));
      }
      container.appendChild(node);
    });
  }

  isChapterComplete(chapterNum) {
    if (chapterNum < 1) return true;
    const chapter = GAME_DATA.chapters.find(c => c.id === chapterNum);
    if (!chapter) return false;
    return chapter.levels.every(l => this.isLevelCompleted(chapter.id, l.id));
  }

  getChapterProgress(chapter) {
    const total = chapter.levels.length;
    const done = chapter.levels.filter(l => this.isLevelCompleted(chapter.id, l.id)).length;
    return { total, done, percent: total > 0 ? (done / total) * 100 : 0 };
  }

  isLevelCompleted(chapterId, levelId) {
    return this.state.levelsCompleted.includes(`${chapterId}-${levelId}`);
  }

  // ===== CHAPTER VIEW =====
  openChapter(chapter) {
    this.currentChapter = chapter;
    this.showScreen("screen-chapter");

    document.getElementById("chapter-title").textContent = `${chapter.icon} ${chapter.name}`;
    const progress = this.getChapterProgress(chapter);
    document.getElementById("chapter-progress").style.width = progress.percent + "%";

    const container = document.getElementById("levels-container");
    container.innerHTML = "";

    chapter.levels.forEach((level, idx) => {
      const isCompleted = this.isLevelCompleted(chapter.id, level.id);
      const isLocked = idx > 0 && !this.isLevelCompleted(chapter.id, chapter.levels[idx - 1].id);
      const stars = this.state.levelStars[`${chapter.id}-${level.id}`] || 0;

      const card = document.createElement("div");
      card.className = "level-card" +
        (isLocked ? " locked" : "") +
        (isCompleted ? " completed" : "") +
        (level.type === "boss" ? " boss" : "");

      card.innerHTML = `
        <div class="level-card-top">
          <span class="level-number">${level.type === "boss" ? "БОСС" : "Ур. " + level.id}</span>
          <div class="level-stars">
            <span class="star ${stars >= 1 ? "earned" : ""}">⭐</span>
            <span class="star ${stars >= 2 ? "earned" : ""}">⭐</span>
            <span class="star ${stars >= 3 ? "earned" : ""}">⭐</span>
          </div>
        </div>
        <div class="level-title">${level.title}</div>
        <div class="level-tasks-count">${level.tasks.length} заданий</div>
        <span class="level-type-badge">${level.type === "boss" ? "⚔️ Босс" : "📖 Урок"}</span>
        ${isLocked ? '<div class="level-lock-icon">🔒</div>' : ""}
      `;

      if (!isLocked) {
        card.addEventListener("click", () => this.openLevel(level));
      }
      container.appendChild(card);
    });
  }

  backToChapter() {
    this.closeModal("modal-complete");
    if (this.currentChapter) {
      this.openChapter(this.currentChapter);
    } else {
      this.showMap();
    }
  }

  // ===== LEVEL / LESSON =====
  openLevel(level) {
    this.currentLevel = level;
    this.currentTaskIndex = 0;
    this.hearts = 3;
    this.correctInLevel = 0;
    this.wrongInLevel = 0;
    this.selectedAnswer = null;
    this.levelStartTime = Date.now();

    this.showScreen("screen-lesson");
    document.getElementById("lesson-title").textContent = level.title;
    this.updateHearts();
    this.updateTaskCounter();

    this.showTheory();
  }

  showTheory() {
    const level = this.currentLevel;
    const content = document.getElementById("lesson-content");

    const theoryView = document.getElementById("theory-view");
    const taskView = document.getElementById("task-view");
    theoryView.style.display = "block";
    taskView.style.display = "none";

    document.getElementById("theory-text").innerHTML = level.theory.content;
    document.getElementById("code-example").innerHTML = level.theory.code;

    content.appendChild(theoryView);
    content.appendChild(taskView);
  }

  startTasks() {
    document.getElementById("theory-view").style.display = "none";
    document.getElementById("task-view").style.display = "block";
    this.currentTaskIndex = 0;
    this.renderTask();
  }

  // ===== TASK RENDERING =====
  renderTask() {
    const task = this.currentLevel.tasks[this.currentTaskIndex];
    if (!task) return;

    this.selectedAnswer = null;
    this.updateTaskCounter();

    const questionEl = document.getElementById("task-question");
    const codeBlock = document.getElementById("task-code-block");
    const answersEl = document.getElementById("task-answers");
    const inputArea = document.getElementById("task-input-area");
    const feedback = document.getElementById("task-feedback");
    const btnCheck = document.getElementById("btn-check");
    const btnNext = document.getElementById("btn-next");

    feedback.className = "task-feedback";
    feedback.style.display = "none";
    btnCheck.style.display = "none";
    btnNext.style.display = "none";
    answersEl.innerHTML = "";
    inputArea.innerHTML = "";
    codeBlock.textContent = "";

    questionEl.innerHTML = task.question;

    if (task.code) {
      codeBlock.textContent = task.code;
    }

    if (task.type === "quiz" || task.type === "output") {
      this.renderQuizOptions(task, answersEl, btnCheck);
    } else if (task.type === "input") {
      this.renderInputTask(task, inputArea, btnCheck);
    }
  }

  renderQuizOptions(task, container, btnCheck) {
    const letters = ["A", "B", "C", "D", "E", "F"];
    task.options.forEach((opt, i) => {
      const div = document.createElement("div");
      div.className = "answer-option";
      div.innerHTML = `<span class="answer-letter">${letters[i]}</span><span class="answer-text">${opt}</span>`;
      div.addEventListener("click", () => {
        container.querySelectorAll(".answer-option").forEach(o => o.classList.remove("selected"));
        div.classList.add("selected");
        this.selectedAnswer = i;
        btnCheck.style.display = "inline-flex";
      });
      container.appendChild(div);
    });
  }

  renderInputTask(task, container, btnCheck) {
    const input = document.createElement("input");
    input.type = "text";
    input.className = "task-input";
    input.placeholder = "Введи ответ...";
    input.autocomplete = "off";
    input.spellcheck = false;

    input.addEventListener("input", () => {
      btnCheck.style.display = input.value.trim() ? "inline-flex" : "none";
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && input.value.trim()) {
        this.checkAnswer();
      }
    });

    container.appendChild(input);

    if (task.hint) {
      const hint = document.createElement("div");
      hint.className = "task-input-hint";
      hint.textContent = "💡 Подсказка: " + task.hint;
      container.appendChild(hint);
    }
  }

  // ===== ANSWER CHECKING =====
  checkAnswer() {
    const task = this.currentLevel.tasks[this.currentTaskIndex];
    let isCorrect = false;

    if (task.type === "quiz" || task.type === "output") {
      isCorrect = this.selectedAnswer === task.correct;
      this.highlightQuizAnswers(task);
    } else if (task.type === "input") {
      const input = document.querySelector(".task-input");
      const userAnswer = input.value.trim();
      isCorrect = this.checkInputAnswer(userAnswer, task.answer);
      input.classList.add(isCorrect ? "correct" : "wrong");
    }

    const feedback = document.getElementById("task-feedback");
    feedback.style.display = "block";
    feedback.classList.add("show");

    if (isCorrect) {
      this.correctInLevel++;
      this.streak++;
      if (this.streak > this.state.bestStreak) {
        this.state.bestStreak = this.streak;
      }
      this.state.totalCorrect++;
      feedback.className = "task-feedback show correct";
      feedback.innerHTML = `✅ Правильно! ${task.explanation}`;
      this.showToast("+10 XP", "xp", "⭐");
    } else {
      this.wrongInLevel++;
      this.hearts--;
      this.streak = 0;
      this.state.totalWrong++;
      this.updateHearts();
      feedback.className = "task-feedback show wrong";
      feedback.innerHTML = `❌ Неправильно. ${task.explanation}`;

      const questionEl = document.getElementById("task-question").parentElement;
      if (questionEl) questionEl.classList.add("shake");
      setTimeout(() => {
        if (questionEl) questionEl.classList.remove("shake");
      }, 400);
    }

    document.getElementById("btn-check").style.display = "none";
    document.getElementById("btn-next").style.display = "inline-flex";

    if (this.hearts <= 0) {
      setTimeout(() => {
        this.showToast("Жизни закончились! Попробуй снова.", "error", "💔");
        this.openLevel(this.currentLevel);
      }, 1500);
    }

    this.saveState();
  }

  checkInputAnswer(userAnswer, correctAnswer) {
    const normalize = s => s.toLowerCase().replace(/\s+/g, " ").replace(/\s*;\s*$/, "").trim();
    return normalize(userAnswer) === normalize(correctAnswer);
  }

  highlightQuizAnswers(task) {
    const options = document.querySelectorAll(".answer-option");
    options.forEach((opt, i) => {
      opt.style.pointerEvents = "none";
      if (i === task.correct) {
        opt.classList.add("correct");
      } else if (i === this.selectedAnswer && i !== task.correct) {
        opt.classList.add("wrong");
      }
    });
  }

  // ===== NEXT TASK / LEVEL COMPLETE =====
  nextTask() {
    this.currentTaskIndex++;
    if (this.currentTaskIndex >= this.currentLevel.tasks.length) {
      this.completeLevel();
    } else {
      this.renderTask();
    }
  }

  completeLevel() {
    const key = `${this.currentChapter.id}-${this.currentLevel.id}`;
    const totalTasks = this.currentLevel.tasks.length;
    const accuracy = totalTasks > 0 ? this.correctInLevel / totalTasks : 0;
    const elapsed = (Date.now() - this.levelStartTime) / 1000;

    // Stars based on accuracy
    let stars = 1;
    if (accuracy >= 0.8) stars = 2;
    if (accuracy >= 1.0) stars = 3;

    // XP reward
    let xpReward = 30 + (this.correctInLevel * 10);
    if (stars === 3) xpReward += 20;
    if (this.currentLevel.type === "boss") xpReward += 30;

    // Coins reward
    let coinReward = 5 + (stars * 5);

    // Save progress
    if (!this.state.levelsCompleted.includes(key)) {
      this.state.levelsCompleted.push(key);
    }

    // Update best stars
    const prevStars = this.state.levelStars[key] || 0;
    if (stars > prevStars) {
      this.state.levelStars[key] = stars;
    }

    // Boss count
    if (this.currentLevel.type === "boss") {
      this.state.bossesDefeated++;
    }

    // Speed achievement
    if (elapsed < 30 && totalTasks > 0) {
      this.state.speedLevelDone = true;
    }

    // Add XP and coins
    this.addXP(xpReward);
    this.state.coins += coinReward;

    // Check achievements
    const newAchievements = this.checkAchievements();

    // Show completion modal
    const modal = document.getElementById("modal-complete");
    modal.style.display = "flex";

    document.getElementById("stars-display").innerHTML =
      (stars >= 1 ? "⭐" : "☆") + (stars >= 2 ? "⭐" : "☆") + (stars >= 3 ? "⭐" : "☆");
    document.getElementById("reward-xp").textContent = `+${xpReward} XP`;
    document.getElementById("reward-coins").textContent = `+${coinReward} кристаллов`;

    const achDiv = document.getElementById("achievement-unlocked");
    if (newAchievements.length > 0) {
      achDiv.style.display = "block";
      document.getElementById("achievement-name").textContent =
        newAchievements.map(a => `${a.icon} ${a.name}`).join(", ");
    } else {
      achDiv.style.display = "none";
    }

    this.saveState();
  }

  // ===== XP & LEVELING =====
  addXP(amount) {
    this.state.xp += amount;
    this.state.totalXp += amount;

    while (this.state.xp >= this.state.xpToNext) {
      this.state.xp -= this.state.xpToNext;
      this.state.playerLevel++;
      this.state.xpToNext = Math.floor(this.state.xpToNext * 1.3);
      this.showToast(`Уровень ${this.state.playerLevel}!`, "success", "🎉");
    }
  }

  // ===== ACHIEVEMENTS =====
  checkAchievements() {
    const newOnes = [];
    const s = this.state;

    GAME_DATA.achievements.forEach(ach => {
      if (s.achievements.includes(ach.id)) return;
      let unlocked = false;

      if (ach.condition.startsWith("levels_completed >= ")) {
        const n = parseInt(ach.condition.split(">= ")[1]);
        unlocked = s.levelsCompleted.length >= n;
      } else if (ach.condition.startsWith("chapter_") && ach.condition.endsWith("_complete")) {
        const chNum = parseInt(ach.condition.split("_")[1]);
        unlocked = this.isChapterComplete(chNum);
      } else if (ach.condition === "perfect_level") {
        unlocked = this.wrongInLevel === 0 && this.currentLevel && this.currentLevel.tasks.length > 0;
      } else if (ach.condition.startsWith("streak >= ")) {
        const n = parseInt(ach.condition.split(">= ")[1]);
        unlocked = s.bestStreak >= n;
      } else if (ach.condition.startsWith("bosses_defeated >= ")) {
        const n = parseInt(ach.condition.split(">= ")[1]);
        unlocked = s.bossesDefeated >= n;
      } else if (ach.condition.startsWith("total_xp >= ")) {
        const n = parseInt(ach.condition.split(">= ")[1]);
        unlocked = s.totalXp >= n;
      } else if (ach.condition === "speed_level") {
        unlocked = s.speedLevelDone;
      }

      if (unlocked) {
        s.achievements.push(ach.id);
        newOnes.push(ach);
      }
    });

    return newOnes;
  }

  showAchievements() {
    const modal = document.getElementById("modal-achievements");
    modal.style.display = "flex";

    const grid = document.getElementById("achievements-grid");
    grid.innerHTML = "";

    GAME_DATA.achievements.forEach(ach => {
      const unlocked = this.state.achievements.includes(ach.id);
      const card = document.createElement("div");
      card.className = "achievement-card " + (unlocked ? "unlocked" : "locked");
      card.innerHTML = `
        <div class="ach-icon">${ach.icon}</div>
        <div class="ach-info">
          <div class="ach-name">${ach.name}</div>
          <div class="ach-desc">${ach.desc}</div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // ===== STATS =====
  showStats() {
    const modal = document.getElementById("modal-stats");
    modal.style.display = "flex";

    const s = this.state;
    const totalLevels = GAME_DATA.chapters.reduce((sum, ch) => sum + ch.levels.length, 0);
    const accuracy = (s.totalCorrect + s.totalWrong) > 0
      ? Math.round(s.totalCorrect / (s.totalCorrect + s.totalWrong) * 100)
      : 0;

    document.getElementById("stats-container").innerHTML = `
      <div class="stat-card"><div class="stat-value">${s.playerLevel}</div><div class="stat-label">Уровень героя</div></div>
      <div class="stat-card"><div class="stat-value">${s.totalXp}</div><div class="stat-label">Всего XP</div></div>
      <div class="stat-card"><div class="stat-value">${s.levelsCompleted.length}/${totalLevels}</div><div class="stat-label">Уровней пройдено</div></div>
      <div class="stat-card"><div class="stat-value">${s.coins}</div><div class="stat-label">Кристаллов</div></div>
      <div class="stat-card"><div class="stat-value">${accuracy}%</div><div class="stat-label">Точность ответов</div></div>
      <div class="stat-card"><div class="stat-value">${s.bestStreak}</div><div class="stat-label">Лучшая серия</div></div>
      <div class="stat-card"><div class="stat-value">${s.achievements.length}/${GAME_DATA.achievements.length}</div><div class="stat-label">Достижений</div></div>
      <div class="stat-card"><div class="stat-value">${s.bossesDefeated}</div><div class="stat-label">Боссов побеждено</div></div>
    `;
  }

  // ===== UI UPDATES =====
  updateUI() {
    this.updatePlayerBar();
  }

  updatePlayerBar() {
    const s = this.state;
    const avatar = document.getElementById("player-avatar");
    const nameEl = document.getElementById("player-name");
    const levelEl = document.getElementById("player-level");
    const xpBar = document.getElementById("xp-bar");
    const xpText = document.getElementById("xp-text");
    const coinsEl = document.getElementById("coins-count");

    if (avatar) avatar.textContent = s.playerLevel >= 20 ? "🧙‍♂️" : s.playerLevel >= 10 ? "🦸" : s.playerLevel >= 5 ? "🧑‍💻" : "🧙";
    if (nameEl) nameEl.textContent = s.playerName;
    if (levelEl) levelEl.textContent = s.playerLevel;
    if (xpBar) xpBar.style.width = ((s.xp / s.xpToNext) * 100) + "%";
    if (xpText) xpText.textContent = `${s.xp} / ${s.xpToNext} XP`;
    if (coinsEl) coinsEl.textContent = s.coins;
  }

  updateHearts() {
    const display = document.getElementById("hearts-display");
    if (!display) return;
    let html = "";
    for (let i = 0; i < 3; i++) {
      html += i < this.hearts ? "<span>❤️</span>" : '<span class="heart-empty">🖤</span>';
    }
    display.innerHTML = html;
  }

  updateTaskCounter() {
    const counter = document.getElementById("task-counter");
    if (counter && this.currentLevel) {
      counter.textContent = `Задание ${this.currentTaskIndex + 1} / ${this.currentLevel.tasks.length}`;
    }
  }

  // ===== MODALS =====
  closeModal(id) {
    document.getElementById(id).style.display = "none";
  }

  // ===== TOASTS =====
  showToast(message, type = "info", icon = "ℹ️") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(100px)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

  // ===== PARTICLES =====
  initParticles() {
    const canvas = document.getElementById("particles");
    const ctx = canvas.getContext("2d");
    let particles = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(233, 69, 96, ${p.opacity})`;
        ctx.fill();
      });
      requestAnimationFrame(animate);
    };
    animate();
  }
}

// Initialize app
const app = new CppQuestApp();
