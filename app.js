// Localization Data
const translations = {
  uz: {
    app_title: "Informatikadan bilimlarni mustahkamlash",
    nav_topics: "Mavzular",
    nav_cabinet: "Shaxsiy kabinet",
    nav_logout: "Chiqish",
    login_title: "Tizimga kirish",
    login_desc: "Bilimlarni sinab ko'rishni boshlash uchun tizimga kiring",
    register_title: "Ro'yxatdan o'tish",
    register_desc: "Yangi profil yaratish uchun ma'lumotlarni to'ldiring",
    input_name: "Ismingiz",
    input_phone: "Telefon raqamingiz",
    input_password: "Parol (o'zingiz o'ylab topgan)",
    btn_login: "Kirish",
    btn_register: "Ro'yxatdan o'tish",
    need_account: "Hisobingiz yo'qmi? <span>Ro'yxatdan o'tish</span>",
    have_account: "Hisobingiz bormi? <span>Kirish</span>",
    dashboard_title: "Informatika Dunyosi",
    dashboard_desc: "Mavzularni tanlang va qiziqarli viktorinalar orqali bilimlaringizni mustahkamlang!",
    module_1: "Matnli hujjatlar bilan ishlash (Word)",
    module_2: "Grafik tasvirlar bilan ishlash (Paint)",
    module_3: "Diagrammalar va Excel jadvallari",
    module_4: "Algoritmlar va Dasturlash (Scratch)",
    module_5: "Internet va Elektron pochta",
    status_pending: "boshlanmagan",
    status_completed: "tugallangan",
    btn_back: "Orqaga",
    btn_next: "Keyingisi",
    btn_finish: "Yakunlash",
    btn_restart: "Qayta urinish",
    results_perfect: "Ajoyib! Siz barcha savollarga to'g'ri javob berdingiz!",
    results_passed: "Tabriklaymiz! Siz viktorinadan muvaffaqiyatli o'tdingiz.",
    results_failed: "Natija yetarli emas. Mavzuni qayta o'qib, yana urinib ko'ring!",
    score_lbl: "Sizning natijangiz:",
    badge_earned: "Yangi nishon qo'lga kiritildi:",
    robot_heading: "Robotni labirintdan olib chiqing",
    robot_desc: "Robotni (🤖) boshlang'ich nuqtadan (S) marraga (G) olib borish uchun algoritmni to'plang va 'Ishga tushirish' tugmasini bosing.",
    cmd_forward: "Oldinga",
    cmd_left: "Chapga",
    cmd_right: "O'ngga",
    btn_run: "Ishga tushirish",
    btn_reset: "Slayd / Qayta o'rnatish",
    cabinet_title: "O'quvchining shaxsiy kabineti",
    stat_total_score: "Jami ball",
    stat_completed_quizzes: "Tugallangan mavzular",
    stat_rank: "Unvon",
    cabinet_badges: "Sizning nishonlaringiz",
    cabinet_history: "Natijalar tarixi",
    history_topic: "Mavzu nomi",
    history_score: "Ball",
    history_status: "Holat",
    rank_novice: "Boshlovchi",
    rank_expert: "Informatika Bilimdoni",
    rank_master: "Kelajak Dasturchisi",
    error_empty: "Iltimos, barcha maydonlarni to'ldiring",
    error_phone: "Telefon raqami noto'g'ri",
    error_auth: "Telefon raqami yoki parol noto'g'ri",
    msg_game_win: "Tabriklaymiz! Robot marraga yetib keldi!",
    msg_game_lose: "Robot marraga yetib kelmadi yoki to'siqqa urildi. Qayta urinib ko'ring!",
    feedback_correct: "To'g'ri! Barakalla! 🎉",
    feedback_wrong: "Noto'g'ri. To'g'ri javob ko'k rangda belgilandi. 💡"
  },
  ru: {
    app_title: "Закрепление знаний по информатике",
    nav_topics: "Темы",
    nav_cabinet: "Личный кабинет",
    nav_logout: "Выйти",
    login_title: "Вход в систему",
    login_desc: "Войдите, чтобы начать тестирование своих знаний",
    register_title: "Регистрация",
    register_desc: "Заполните данные для создания нового профиля",
    input_name: "Ваше имя",
    input_phone: "Номер телефона",
    input_password: "Пароль (придумайте сами)",
    btn_login: "Войти",
    btn_register: "Зарегистрироваться",
    need_account: "Нет аккаунта? <span>Зарегистрироваться</span>",
    have_account: "Уже есть аккаунт? <span>Войти</span>",
    dashboard_title: "Мир Информатики",
    dashboard_desc: "Выбирайте темы и закрепляйте свои знания с помощью интересных викторин!",
    module_1: "Работа с текстовыми документами (Word)",
    module_2: "Работа с графическими изображениями (Paint)",
    module_3: "Диаграммы и таблицы Excel",
    module_4: "Алгоритмы и программирование (Scratch)",
    module_5: "Интернет и электронная почта",
    status_pending: "не начато",
    status_completed: "пройдено",
    btn_back: "Назад",
    btn_next: "Далее",
    btn_finish: "Завершить",
    btn_restart: "Попробовать снова",
    results_perfect: "Отлично! Вы правильно ответили на все вопросы!",
    results_passed: "Поздравляем! Вы успешно прошли викторину.",
    results_failed: "Недостаточный результат. Повторите тему и попробуйте еще раз!",
    score_lbl: "Ваш результат:",
    badge_earned: "Получен новый значок:",
    robot_heading: "Выведите робота из лабиринта",
    robot_desc: "Составьте алгоритм, чтобы провести робота (🤖) от старта (S) до финиша (G), и нажмите 'Запуск'.",
    cmd_forward: "Вперед",
    cmd_left: "Налево",
    cmd_right: "Направо",
    btn_run: "Запуск",
    btn_reset: "Сбросить",
    cabinet_title: "Личный кабинет ученика",
    stat_total_score: "Всего баллов",
    stat_completed_quizzes: "Пройдено тем",
    stat_rank: "Звание",
    cabinet_badges: "Ваши значки",
    cabinet_history: "История результатов",
    history_topic: "Название темы",
    history_score: "Балл",
    history_status: "Статус",
    rank_novice: "Новичок",
    rank_expert: "Знаток информатики",
    rank_master: "Программист будущего",
    error_empty: "Пожалуйста, заполните все поля",
    error_phone: "Неверный формат номера телефона",
    error_auth: "Неверный номер телефона или пароль",
    msg_game_win: "Поздравляем! Робот дошел до финиша!",
    msg_game_lose: "Робот не дошел до финиша или врезался в стену. Попробуйте еще раз!",
    feedback_correct: "Правильно! Молодец! 🎉",
    feedback_wrong: "Неправильно. Правильный ответ выделен синим. 💡"
  },
  en: {
    app_title: "Computer Science Reinforcement",
    nav_topics: "Topics",
    nav_cabinet: "Personal Cabinet",
    nav_logout: "Logout",
    login_title: "Login",
    login_desc: "Login to start testing your knowledge",
    register_title: "Register",
    register_desc: "Fill in the details to create a new profile",
    input_name: "Your name",
    input_phone: "Phone number",
    input_password: "Password (choose your own)",
    btn_login: "Login",
    btn_register: "Register",
    need_account: "Don't have an account? <span>Register</span>",
    have_account: "Already have an account? <span>Login</span>",
    dashboard_title: "World of Informatics",
    dashboard_desc: "Choose topics and reinforce your knowledge through fun quizzes!",
    module_1: "Text Documents (Word)",
    module_2: "Graphic Images (Paint)",
    module_3: "Diagrams & Excel Sheets",
    module_4: "Algorithms & Programming (Scratch)",
    module_5: "Internet & Email",
    status_pending: "pending",
    status_completed: "completed",
    btn_back: "Back",
    btn_next: "Next",
    btn_finish: "Finish",
    btn_restart: "Retry",
    results_perfect: "Excellent! You answered all questions correctly!",
    results_passed: "Congratulations! You successfully passed the quiz.",
    results_failed: "Insufficient result. Review the topic and try again!",
    score_lbl: "Your score:",
    badge_earned: "New badge unlocked:",
    robot_heading: "Guide the Robot out of the Labyrinth",
    robot_desc: "Assemble the algorithm to guide the robot (🤖) from Start (S) to Goal (G) and click 'Run'.",
    cmd_forward: "Forward",
    cmd_left: "Turn Left",
    cmd_right: "Turn Right",
    btn_run: "Run",
    btn_reset: "Reset",
    cabinet_title: "Student Cabinet",
    stat_total_score: "Total Score",
    stat_completed_quizzes: "Completed Topics",
    stat_rank: "Rank",
    cabinet_badges: "Your Badges",
    cabinet_history: "Results History",
    history_topic: "Topic Title",
    history_score: "Score",
    history_status: "Status",
    rank_novice: "Novice",
    rank_expert: "IT Whiz",
    rank_master: "Future Programmer",
    error_empty: "Please fill in all fields",
    error_phone: "Invalid phone number",
    error_auth: "Invalid phone number or password",
    msg_game_win: "Congratulations! The robot reached the goal!",
    msg_game_lose: "The robot didn't reach the goal or hit a wall. Try again!",
    feedback_correct: "Correct! Well done! 🎉",
    feedback_wrong: "Incorrect. The correct answer is marked in blue. 💡"
  }
};

const badgeData = [
  { id: "first_step", icon: "🚀", title: { uz: "Birinchi Qadam", ru: "Первый шаг", en: "First Step" }, desc: { uz: "1-chi viktorinani yakunlang", ru: "Пройдите первую викторину", en: "Complete your 1st quiz" } },
  { id: "text_master", icon: "✍️", title: { uz: "Matn Ustasi", ru: "Мастер текста", en: "Text Master" }, desc: { uz: "Barcha Word mavzularida 100% ball", ru: "100% во всех темах Word", en: "100% score on all Word topics" } },
  { id: "artist", icon: "🎨", title: { uz: "Yosh Rassom", ru: "Юный художник", en: "Young Artist" }, desc: { uz: "Barcha Paint mavzularida 100% ball", ru: "100% во всех темах Paint", en: "100% score on all Paint topics" } },
  { id: "excel_wiz", icon: "📊", title: { uz: "Excel Bilimdoni", ru: "Знаток Excel", en: "Excel Wiz" }, desc: { uz: "Excel va Diagrammalarda 100% ball", ru: "100% во всех темах Excel", en: "100% score on all Excel/Chart topics" } },
  { id: "programmer", icon: "🤖", title: { uz: "Kelajak Dasturchisi", ru: "Программист будущего", en: "Future Programmer" }, desc: { uz: "Robot labirintini hal qiling", ru: "Пройдите лабиринт робота", en: "Solve the Robot Labyrinth" } },
  { id: "explorer", icon: "🌐", title: { uz: "Internet Sayyohi", ru: "Исследователь интернета", en: "Internet Explorer" }, desc: { uz: "Internet/Pochta mavzularida 100% ball", ru: "100% во всех темах интернета", en: "100% score on Internet/Email" } },
  { id: "champion", icon: "🏆", title: { uz: "Chempion", ru: "Чемпион", en: "Champion" }, desc: { uz: "Barcha 25 mavzuni yakunlang", ru: "Пройдите все 25 тем", en: "Complete all 25 topics" } }
];

// App State Management
let state = {
  currentLanguage: 'uz',
  currentUser: null,
  activeScreen: 'auth-screen',
  currentQuizId: null,
  currentQuestionIndex: 0,
  selectedAnswers: {}, // tracks index of chosen option
  audioEnabled: true,
  robotCommands: [],
  robotState: { x: 0, y: 4, dir: 'up' }, // starts at S(0,4)
  isAnimatingRobot: false
};

// Web Audio API Synthesizer
let audioCtx = null;
function playSound(type) {
  if (!state.audioEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const playTone = (freq, duration, typeOsc = 'sine', startTime = 0) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = typeOsc;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime + startTime);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime + startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + startTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(audioCtx.currentTime + startTime);
      osc.stop(audioCtx.currentTime + startTime + duration);
    };

    if (type === 'correct') {
      playTone(523.25, 0.15, 'sine', 0); // C5
      playTone(659.25, 0.25, 'sine', 0.1); // E5
    } else if (type === 'wrong') {
      playTone(220, 0.3, 'sawtooth'); // A3 low buzz
    } else if (type === 'win') {
      playTone(523.25, 0.1, 'triangle', 0); // C5
      playTone(659.25, 0.1, 'triangle', 0.1); // E5
      playTone(783.99, 0.1, 'triangle', 0.2); // G5
      playTone(1046.50, 0.4, 'sine', 0.3); // C6
    } else if (type === 'lose') {
      playTone(293.66, 0.2, 'sawtooth', 0); // D4
      playTone(277.18, 0.3, 'sawtooth', 0.15); // C#4
    } else if (type === 'move') {
      playTone(800, 0.05, 'triangle'); // quick chirp
    }
  } catch (e) {
    console.error("Audio error:", e);
  }
}

// Router & Screen Switcher
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
    state.activeScreen = screenId;
  }
  
  // Header visibility toggle
  const header = document.querySelector('header');
  if (screenId === 'auth-screen') {
    header.style.display = 'none';
  } else {
    header.style.display = 'block';
    updateHeader();
  }

  // Hook for rendering contents
  if (screenId === 'dashboard-screen') {
    renderDashboard();
  } else if (screenId === 'cabinet-screen') {
    renderCabinet();
  }
}

// Dynamic Translation Helper
function translateUI() {
  const lang = state.currentLanguage;
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.getAttribute('data-translate');
    if (translations[lang] && translations[lang][key]) {
      if (el.tagName === 'INPUT') {
        el.placeholder = translations[lang][key];
      } else {
        el.innerHTML = translations[lang][key];
      }
    }
  });

  // Re-render current active screen if dynamic
  if (state.activeScreen === 'dashboard-screen') {
    renderDashboard();
  } else if (state.activeScreen === 'quiz-screen') {
    renderQuizQuestion();
  } else if (state.activeScreen === 'game-screen') {
    setupRobotGame();
  } else if (state.activeScreen === 'cabinet-screen') {
    renderCabinet();
  }
}

// Header Dynamic Update
function updateHeader() {
  const lang = state.currentLanguage;
  const username = state.currentUser ? state.currentUser.name : '';
  const headerUser = document.getElementById('header-username');
  if (headerUser) {
    headerUser.textContent = username;
  }
}

// Registration & Login Handlers
function initAuth() {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const toggleToRegister = document.getElementById('toggle-to-register');
  const toggleToLogin = document.getElementById('toggle-to-login');
  const authTitle = document.getElementById('auth-card-title');
  const authDesc = document.getElementById('auth-card-desc');

  toggleToRegister.addEventListener('click', () => {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    authTitle.setAttribute('data-translate', 'register_title');
    authDesc.setAttribute('data-translate', 'register_desc');
    translateUI();
  });

  toggleToLogin.addEventListener('click', () => {
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
    authTitle.setAttribute('data-translate', 'login_title');
    authDesc.setAttribute('data-translate', 'login_desc');
    translateUI();
  });

  // Handle Register
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const password = document.getElementById('reg-password').value.trim();
    const errEl = document.getElementById('reg-error');

    if (!name || !phone || !password) {
      errEl.textContent = translations[state.currentLanguage].error_empty;
      errEl.style.display = 'block';
      return;
    }

    // Phone format check (must be basic numbers digits, e.g. 9-12 length)
    if (!/^\+?[0-9]{9,13}$/.test(phone.replace(/\s+/g, ''))) {
      errEl.textContent = translations[state.currentLanguage].error_phone;
      errEl.style.display = 'block';
      return;
    }

    errEl.style.display = 'none';

    let users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.phone === phone)) {
      errEl.textContent = state.currentLanguage === 'uz' ? "Bu telefon raqami ro'yxatdan o'tgan" : (state.currentLanguage === 'ru' ? "Этот номер телефона уже зарегистрирован" : "This phone number is already registered");
      errEl.style.display = 'block';
      return;
    }

    const newUser = {
      name,
      phone,
      password,
      scores: {}, // quizId: scorePercent
      badges: [] // earned badge IDs
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    state.currentUser = newUser;
    localStorage.setItem('currentUserPhone', phone);
    
    // Clear form
    registerForm.reset();
    showScreen('dashboard-screen');
  });

  // Handle Login
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = document.getElementById('login-phone').value.trim();
    const password = document.getElementById('login-password').value.trim();
    const errEl = document.getElementById('login-error');

    if (!phone || !password) {
      errEl.textContent = translations[state.currentLanguage].error_empty;
      errEl.style.display = 'block';
      return;
    }

    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.phone === phone && u.password === password);

    if (!user) {
      errEl.textContent = translations[state.currentLanguage].error_auth;
      errEl.style.display = 'block';
      return;
    }

    errEl.style.display = 'none';
    state.currentUser = user;
    localStorage.setItem('currentUserPhone', phone);

    loginForm.reset();
    showScreen('dashboard-screen');
  });
}

// Dashboard rendering
function renderDashboard() {
  const container = document.getElementById('dashboard-modules');
  if (!container) return;
  container.innerHTML = '';

  const modules = [
    { titleKey: 'module_1', icon: '📝', range: [1, 8] },
    { titleKey: 'module_2', icon: '🎨', range: [9, 13] },
    { titleKey: 'module_3', icon: '📈', range: [14, 18] },
    { titleKey: 'module_4', icon: '🤖', range: [19, 21] },
    { titleKey: 'module_5', icon: '🌐', range: [22, 25] }
  ];

  const user = state.currentUser || { scores: {} };

  modules.forEach(mod => {
    const modEl = document.createElement('div');
    modEl.className = 'module-section';

    const modHeader = document.createElement('div');
    modHeader.className = 'module-header';
    modHeader.innerHTML = `
      <div class="module-icon">${mod.icon}</div>
      <h3 class="module-title">${translations[state.currentLanguage][mod.titleKey]}</h3>
    `;
    modEl.appendChild(modHeader);

    const grid = document.createElement('div');
    grid.className = 'topics-grid';

    for (let i = mod.range[0]; i <= mod.range[1]; i++) {
      const topic = quizData[i];
      if (!topic) continue;

      const isCompleted = user.scores[i] !== undefined;
      const score = user.scores[i] || 0;

      const card = document.createElement('div');
      card.className = `topic-card ${isCompleted ? 'completed' : ''}`;
      card.setAttribute('data-topic-id', i);
      card.innerHTML = `
        <div class="topic-meta">
          <span class="topic-emoji">${topic.icon}</span>
          <span class="topic-badge ${isCompleted ? 'badge-completed' : 'badge-pending'}">
            ${isCompleted ? translations[state.currentLanguage].status_completed : translations[state.currentLanguage].status_pending}
          </span>
        </div>
        <div class="topic-title">${topic.title[state.currentLanguage]}</div>
        ${isCompleted ? `<div class="topic-score">🏆 ${score}%</div>` : ''}
      `;

      card.addEventListener('click', () => startQuiz(i));
      grid.appendChild(card);
    }

    modEl.appendChild(grid);
    container.appendChild(modEl);
  });
}

// Start Quiz flow
function startQuiz(quizId) {
  state.currentQuizId = quizId;
  const topic = quizData[quizId];

  if (topic.isGame) {
    showScreen('game-screen');
    setupRobotGame();
  } else {
    state.currentQuestionIndex = 0;
    state.selectedAnswers = {};
    showScreen('quiz-screen');
    renderQuizQuestion();
  }
}

// Render quiz questions
function renderQuizQuestion() {
  const quizId = state.currentQuizId;
  const topic = quizData[quizId];
  if (!topic) return;

  const currentQ = topic.questions[state.currentQuestionIndex];
  
  // Update header titles
  document.getElementById('quiz-title-text').textContent = topic.title[state.currentLanguage];
  
  // Progress fill
  const progressPercent = ((state.currentQuestionIndex) / topic.questions.length) * 100;
  document.getElementById('quiz-progress-fill').style.width = `${progressPercent}%`;

  const questionNumEl = document.getElementById('question-number');
  const questionTextEl = document.getElementById('question-text');
  const optionsContainer = document.getElementById('options-list');
  const explanationBox = document.getElementById('explanation-box');
  const feedbackEl = document.getElementById('feedback-message');
  const actionBtn = document.getElementById('quiz-action-btn');

  questionNumEl.textContent = `${translations[state.currentLanguage].btn_next} ${state.currentQuestionIndex + 1}/${topic.questions.length}`;
  questionTextEl.textContent = currentQ.question[state.currentLanguage];

  optionsContainer.innerHTML = '';
  explanationBox.style.display = 'none';
  feedbackEl.innerHTML = '';

  // Setup options
  const alphabet = ['A', 'B', 'C', 'D'];
  const userChoice = state.selectedAnswers[state.currentQuestionIndex];

  currentQ.options[state.currentLanguage].forEach((opt, idx) => {
    const item = document.createElement('div');
    item.className = 'option-item';
    item.innerHTML = `
      <div class="option-marker">${alphabet[idx]}</div>
      <div class="option-text">${opt}</div>
    `;

    if (userChoice !== undefined) {
      item.classList.add('disabled');
      if (idx === currentQ.answer) {
        item.classList.add('correct');
      } else if (idx === userChoice) {
        item.classList.add('wrong');
      }
    } else {
      item.addEventListener('click', () => selectAnswer(idx));
    }
    optionsContainer.appendChild(item);
  });

  if (userChoice !== undefined) {
    // Already answered, show explanation & next button
    explanationBox.textContent = currentQ.explanation[state.currentLanguage];
    explanationBox.style.display = 'block';

    const isCorrect = userChoice === currentQ.answer;
    feedbackEl.innerHTML = isCorrect 
      ? `<span class="feedback-correct">${translations[state.currentLanguage].feedback_correct}</span>`
      : `<span class="feedback-wrong">${translations[state.currentLanguage].feedback_wrong}</span>`;

    actionBtn.style.display = 'block';
    if (state.currentQuestionIndex === topic.questions.length - 1) {
      actionBtn.setAttribute('data-translate', 'btn_finish');
    } else {
      actionBtn.setAttribute('data-translate', 'btn_next');
    }
  } else {
    actionBtn.style.display = 'none';
  }

  translateUI();
}

function selectAnswer(optionIndex) {
  const quizId = state.currentQuizId;
  const topic = quizData[quizId];
  const currentQ = topic.questions[state.currentQuestionIndex];

  state.selectedAnswers[state.currentQuestionIndex] = optionIndex;

  const isCorrect = optionIndex === currentQ.answer;
  if (isCorrect) {
    playSound('correct');
  } else {
    playSound('wrong');
  }

  renderQuizQuestion();
}

// Handling Next / Finish
document.getElementById('quiz-action-btn').addEventListener('click', () => {
  const topic = quizData[state.currentQuizId];
  if (state.currentQuestionIndex < topic.questions.length - 1) {
    state.currentQuestionIndex++;
    renderQuizQuestion();
  } else {
    // Finish Quiz
    finishQuiz();
  }
});

function finishQuiz() {
  const quizId = state.currentQuizId;
  const topic = quizData[quizId];
  let correctCount = 0;

  topic.questions.forEach((q, idx) => {
    if (state.selectedAnswers[idx] === q.answer) {
      correctCount++;
    }
  });

  const percentage = Math.round((correctCount / topic.questions.length) * 100);
  
  // Save results to user
  saveUserScore(quizId, percentage);

  // Play Sound
  if (percentage >= 70) {
    playSound('win');
  } else {
    playSound('lose');
  }

  // Display results screen
  showResultsScreen(percentage);
}

function saveUserScore(quizId, percentage) {
  if (!state.currentUser) return;
  
  const currentMaxScore = state.currentUser.scores[quizId] || 0;
  if (percentage > currentMaxScore) {
    state.currentUser.scores[quizId] = percentage;
  }

  // Check and award badges
  checkBadgeUnlocks();

  // Update in localStorage
  let users = JSON.parse(localStorage.getItem('users') || '[]');
  const idx = users.findIndex(u => u.phone === state.currentUser.phone);
  if (idx !== -1) {
    users[idx] = state.currentUser;
    localStorage.setItem('users', JSON.stringify(users));
  }
}

function checkBadgeUnlocks() {
  const scores = state.currentUser.scores;
  const currentBadges = state.currentUser.badges || [];

  const addBadge = (id) => {
    if (!currentBadges.includes(id)) {
      currentBadges.push(id);
      showBadgePopup(id);
    }
  };

  // Badge 1: First Step (any quiz completed)
  if (Object.keys(scores).length >= 1) {
    addBadge('first_step');
  }

  // Badge 2: Text Master (100% on Topics 1-8)
  let wordPerfect = true;
  for (let i = 1; i <= 8; i++) {
    if (scores[i] !== 100) wordPerfect = false;
  }
  if (wordPerfect) addBadge('text_master');

  // Badge 3: Artist (100% on Topics 9-13)
  let paintPerfect = true;
  for (let i = 9; i <= 13; i++) {
    if (scores[i] !== 100) paintPerfect = false;
  }
  if (paintPerfect) addBadge('artist');

  // Badge 4: Excel Wiz (100% on Topics 14-18)
  let excelPerfect = true;
  for (let i = 14; i <= 18; i++) {
    if (scores[i] !== 100) excelPerfect = false;
  }
  if (excelPerfect) addBadge('excel_wiz');

  // Badge 5: Programmer (Robot game solved - topic 19 or 20 solved with 100%)
  if (scores[19] === 100 || scores[20] === 100) {
    addBadge('programmer');
  }

  // Badge 6: Explorer (100% on Topics 22-25)
  let internetPerfect = true;
  for (let i = 22; i <= 25; i++) {
    if (scores[i] !== 100) internetPerfect = false;
  }
  if (internetPerfect) addBadge('explorer');

  // Badge 7: Champion (All 25 completed)
  let allCompleted = true;
  for (let i = 1; i <= 25; i++) {
    if (scores[i] === undefined) allCompleted = false;
  }
  if (allCompleted) addBadge('champion');

  state.currentUser.badges = currentBadges;
}

function showBadgePopup(badgeId) {
  const badge = badgeData.find(b => b.id === badgeId);
  if (!badge) return;

  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.backgroundColor = 'rgba(0,0,0,0.5)';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.zIndex = '1000';
  overlay.style.animation = 'fadeIn 0.3s ease';

  const box = document.createElement('div');
  box.className = 'card';
  box.style.maxWidth = '360px';
  box.style.textAlign = 'center';
  box.style.transform = 'scale(0.9)';
  box.style.animation = 'popBadge 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.2) forwards';

  box.innerHTML = `
    <div style="font-size: 4.5rem; margin-bottom: 1rem;">${badge.icon}</div>
    <h3 style="font-family: var(--font-title); font-size: 1.5rem; color: var(--primary); margin-bottom: 0.5rem;">
      ${translations[state.currentLanguage].badge_earned}
    </h3>
    <h4 style="font-size: 1.25rem; font-weight: 700; color: var(--secondary-hover); margin-bottom: 0.5rem;">
      ${badge.title[state.currentLanguage]}
    </h4>
    <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 1.5rem;">
      ${badge.desc[state.currentLanguage]}
    </p>
    <button class="btn btn-primary btn-sm" id="close-badge-popup">OK</button>
  `;

  overlay.appendChild(box);
  document.body.appendChild(overlay);

  box.querySelector('#close-badge-popup').addEventListener('click', () => {
    overlay.remove();
  });
}

function showResultsScreen(percentage) {
  showScreen('results-screen');
  
  const descEl = document.getElementById('results-desc');
  const percentEl = document.getElementById('results-percent');
  const progressFill = document.getElementById('results-circle-fill');

  percentEl.textContent = `${percentage}%`;

  // Draw circle percentage stroke-dashoffset: 440 = 0%, 0 = 100%
  const offset = 440 - (440 * percentage) / 100;
  // trigger animation after short delay
  setTimeout(() => {
    progressFill.style.strokeDashoffset = offset;
  }, 100);

  if (percentage === 100) {
    descEl.setAttribute('data-translate', 'results_perfect');
  } else if (percentage >= 70) {
    descEl.setAttribute('data-translate', 'results_passed');
  } else {
    descEl.setAttribute('data-translate', 'results_failed');
  }

  translateUI();
}

// Reset Results screen click
document.getElementById('btn-restart-quiz').addEventListener('click', () => {
  startQuiz(state.currentQuizId);
});

document.getElementById('btn-dashboard-return').addEventListener('click', () => {
  showScreen('dashboard-screen');
});

// Personal Cabinet
function renderCabinet() {
  const user = state.currentUser;
  if (!user) return;

  document.getElementById('cabinet-name').textContent = user.name;
  document.getElementById('cabinet-phone').textContent = user.phone;

  // Stat calculations
  const totalScore = Object.values(user.scores).reduce((a, b) => a + b, 0);
  const completedTopics = Object.keys(user.scores).length;
  
  document.getElementById('stat-score-val').textContent = totalScore;
  document.getElementById('stat-completed-val').textContent = `${completedTopics}/25`;

  // Rank determination
  let rankKey = 'rank_novice';
  if (completedTopics >= 20) {
    rankKey = 'rank_master';
  } else if (completedTopics >= 8) {
    rankKey = 'rank_expert';
  }
  document.getElementById('stat-rank-val').setAttribute('data-translate', rankKey);

  // Render Badges
  const badgesContainer = document.getElementById('cabinet-badges-list');
  badgesContainer.innerHTML = '';

  badgeData.forEach(badge => {
    const isUnlocked = user.badges && user.badges.includes(badge.id);

    const bEl = document.createElement('div');
    bEl.className = `badge-item ${isUnlocked ? '' : 'locked'}`;
    bEl.innerHTML = `
      <div class="badge-item-icon">${isUnlocked ? badge.icon : '🔒'}</div>
      <div class="badge-item-title">${badge.title[state.currentLanguage]}</div>
      <div class="badge-item-desc">${badge.desc[state.currentLanguage]}</div>
    `;
    badgesContainer.appendChild(bEl);
  });

  // Render History Table
  const historyBody = document.getElementById('cabinet-history-body');
  historyBody.innerHTML = '';

  const completedQuizIds = Object.keys(user.scores).map(Number).sort((a,b) => a - b);
  
  if (completedQuizIds.length === 0) {
    const row = document.createElement('tr');
    row.innerHTML = `<td colspan="3" style="text-align: center; color: var(--text-light)">
      ${state.currentLanguage === 'uz' ? "Siz hali biror viktorinada qatnashmadingiz" : (state.currentLanguage === 'ru' ? "Вы еще не проходили викторины" : "You haven't completed any quizzes yet")}
    </td>`;
    historyBody.appendChild(row);
  } else {
    completedQuizIds.forEach(id => {
      const topic = quizData[id];
      if (!topic) return;

      const score = user.scores[id];
      const isPerfect = score === 100;
      const isPassed = score >= 70;

      let statusText = '';
      let statusClass = '';
      if (isPerfect) {
        statusText = state.currentLanguage === 'uz' ? 'Ajoyib' : (state.currentLanguage === 'ru' ? 'Отлично' : 'Perfect');
        statusClass = 'status-perfect';
      } else if (isPassed) {
        statusText = state.currentLanguage === 'uz' ? "O'tdi" : (state.currentLanguage === 'ru' ? 'Пройдено' : 'Passed');
        statusClass = 'status-passed';
      } else {
        statusText = state.currentLanguage === 'uz' ? "O'ta olmadi" : (state.currentLanguage === 'ru' ? 'Не пройдено' : 'Failed');
        statusClass = 'status-failed';
      }

      const row = document.createElement('tr');
      row.innerHTML = `
        <td style="font-weight: 500">${topic.title[state.currentLanguage]}</td>
        <td style="font-weight: 700; color: var(--primary)">${score}%</td>
        <td><span class="badge-status ${statusClass}">${statusText}</span></td>
      `;
      historyBody.appendChild(row);
    });
  }

  translateUI();
}

// ----------------------------------------------------
// ROBOT LABYRINTH GAME LOGIC (Topics 19 & 20)
// ----------------------------------------------------
const LABYRINTH_WALLS = [
  {x: 1, y: 1}, {x: 2, y: 1}, {x: 2, y: 2}, {x: 3, y: 3}, {x: 1, y: 3}, {x: 4, y: 2}
];

function setupRobotGame() {
  state.robotCommands = [];
  state.isAnimatingRobot = false;
  state.robotState = { x: 0, y: 4, dir: 'up' }; // bottom left Start
  
  // Render Board
  renderGameBoard();
  
  // Render command queue
  renderCommandQueue();

  // Reset visual layout
  document.getElementById('btn-run-game').disabled = false;
  document.getElementById('btn-run-game').style.opacity = '1';
}

function renderGameBoard() {
  const board = document.getElementById('grid-board');
  if (!board) return;
  board.innerHTML = '';

  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const cell = document.createElement('div');
      cell.className = 'grid-cell';

      // Check if start S(0,4)
      if (c === 0 && r === 4) {
        cell.classList.add('start');
      }
      // Check if goal G(4,0)
      if (c === 4 && r === 0) {
        cell.classList.add('goal');
      }

      // Check if wall
      const isWall = LABYRINTH_WALLS.some(w => w.x === c && w.y === r);
      if (isWall) {
        cell.classList.add('wall');
      }

      // Check if robot is here
      if (state.robotState.x === c && state.robotState.y === r) {
        const rob = document.createElement('div');
        rob.className = `robot-sprite dir-${state.robotState.dir}`;
        rob.textContent = '🤖';
        cell.appendChild(rob);
      }

      board.appendChild(cell);
    }
  }
}

function addRobotCommand(cmd) {
  if (state.isAnimatingRobot) return;
  state.robotCommands.push(cmd);
  playSound('move');
  renderCommandQueue();
}

function renderCommandQueue() {
  const qContainer = document.getElementById('command-queue');
  if (!qContainer) return;
  qContainer.innerHTML = '';

  if (state.robotCommands.length === 0) {
    qContainer.innerHTML = `<div class="queue-placeholder" data-translate="robot_desc">${translations[state.currentLanguage].robot_desc}</div>`;
    return;
  }

  state.robotCommands.forEach((cmd, idx) => {
    let lbl = '';
    if (cmd === 'FORWARD') lbl = translations[state.currentLanguage].cmd_forward;
    else if (cmd === 'LEFT') lbl = translations[state.currentLanguage].cmd_left;
    else if (cmd === 'RIGHT') lbl = translations[state.currentLanguage].cmd_right;

    const item = document.createElement('div');
    item.className = 'queue-item';
    item.innerHTML = `
      <span>${idx + 1}. ${lbl}</span>
      <span class="queue-item-remove" onclick="removeCommand(${idx})">✖</span>
    `;
    qContainer.appendChild(item);
  });
}

// Global scope removal
window.removeCommand = function(idx) {
  if (state.isAnimatingRobot) return;
  state.robotCommands.splice(idx, 1);
  playSound('move');
  renderCommandQueue();
};

async function runRobotSimulation() {
  if (state.isAnimatingRobot || state.robotCommands.length === 0) return;
  
  state.isAnimatingRobot = true;
  document.getElementById('btn-run-game').disabled = true;
  document.getElementById('btn-run-game').style.opacity = '0.5';

  let currentPos = { ...state.robotState };
  const directions = ['up', 'right', 'down', 'left'];

  for (let i = 0; i < state.robotCommands.length; i++) {
    const cmd = state.robotCommands[i];

    if (cmd === 'LEFT') {
      let idx = directions.indexOf(currentPos.dir);
      currentPos.dir = directions[(idx + 3) % 4]; // counter-clockwise
    } else if (cmd === 'RIGHT') {
      let idx = directions.indexOf(currentPos.dir);
      currentPos.dir = directions[(idx + 1) % 4]; // clockwise
    } else if (cmd === 'FORWARD') {
      let nextX = currentPos.x;
      let nextY = currentPos.y;

      if (currentPos.dir === 'up') nextY--;
      else if (currentPos.dir === 'right') nextX++;
      else if (currentPos.dir === 'down') nextY++;
      else if (currentPos.dir === 'left') nextX--;

      // Boundary or wall check
      const isWall = LABYRINTH_WALLS.some(w => w.x === nextX && w.y === nextY);
      const isOutOfBounds = nextX < 0 || nextX > 4 || nextY < 0 || nextY > 4;

      if (isWall || isOutOfBounds) {
        playSound('lose');
        showGameEndModal(false);
        state.isAnimatingRobot = false;
        return;
      }

      currentPos.x = nextX;
      currentPos.y = nextY;
    }

    state.robotState = { ...currentPos };
    playSound('move');
    renderGameBoard();
    await new Promise(resolve => setTimeout(resolve, 600)); // sleep for step animation
  }

  // Check if reached Goal G(4,0)
  if (state.robotState.x === 4 && state.robotState.y === 0) {
    playSound('win');
    showGameEndModal(true);
  } else {
    playSound('lose');
    showGameEndModal(false);
  }

  state.isAnimatingRobot = false;
}

function showGameEndModal(isWin) {
  const lang = state.currentLanguage;
  const msg = isWin ? translations[lang].msg_game_win : translations[lang].msg_game_lose;

  if (isWin) {
    // Save 100% score for this coding topic
    saveUserScore(state.currentQuizId, 100);
  }

  const modal = document.createElement('div');
  modal.style.position = 'fixed';
  modal.style.top = '0';
  modal.style.left = '0';
  modal.style.width = '100%';
  modal.style.height = '100%';
  modal.style.backgroundColor = 'rgba(0,0,0,0.5)';
  modal.style.display = 'flex';
  modal.style.alignItems = 'center';
  modal.style.justifyContent = 'center';
  modal.style.zIndex = '1000';

  const box = document.createElement('div');
  box.className = 'card';
  box.style.maxWidth = '360px';
  box.style.textAlign = 'center';
  box.style.padding = '2rem';

  box.innerHTML = `
    <div style="font-size: 4rem; margin-bottom: 1rem;">${isWin ? '🏆' : '💥'}</div>
    <p style="font-family: var(--font-title); font-weight: 600; font-size: 1.15rem; color: var(--text-main); margin-bottom: 1.5rem;">
      ${msg}
    </p>
    <button class="btn ${isWin ? 'btn-secondary' : 'btn-primary'} btn-sm" id="game-modal-ok">OK</button>
  `;

  modal.appendChild(box);
  document.body.appendChild(modal);

  box.querySelector('#game-modal-ok').addEventListener('click', () => {
    modal.remove();
    if (isWin) {
      // Go to results/dashboard
      showResultsScreen(100);
    } else {
      setupRobotGame();
    }
  });
}

// ----------------------------------------------------
// INITIALIZATION ON LOAD
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // Navigation hooks
  document.getElementById('nav-topics-btn').addEventListener('click', () => showScreen('dashboard-screen'));
  document.getElementById('nav-cabinet-btn').addEventListener('click', () => showScreen('cabinet-screen'));
  document.getElementById('nav-logout-btn').addEventListener('click', () => {
    localStorage.removeItem('currentUserPhone');
    state.currentUser = null;
    showScreen('auth-screen');
  });

  // Language selectors
  document.getElementById('header-lang-select').addEventListener('change', (e) => {
    state.currentLanguage = e.target.value;
    translateUI();
  });

  // Sound toggling
  const audioToggle = document.getElementById('audio-toggle');
  audioToggle.addEventListener('click', () => {
    state.audioEnabled = !state.audioEnabled;
    audioToggle.textContent = state.audioEnabled ? '🔊' : '🔇';
  });

  // Back Button from Quiz
  document.getElementById('btn-quiz-back').addEventListener('click', () => {
    showScreen('dashboard-screen');
  });
  // Back Button from Game
  document.getElementById('btn-game-back').addEventListener('click', () => {
    showScreen('dashboard-screen');
  });

  // Robot Game Buttons
  document.getElementById('cmd-forward').addEventListener('click', () => addRobotCommand('FORWARD'));
  document.getElementById('cmd-left').addEventListener('click', () => addRobotCommand('LEFT'));
  document.getElementById('cmd-right').addEventListener('click', () => addRobotCommand('RIGHT'));
  document.getElementById('btn-run-game').addEventListener('click', runRobotSimulation);
  document.getElementById('btn-reset-game').addEventListener('click', setupRobotGame);

  // Initialize Forms
  initAuth();

  // Try auto login
  const savedPhone = localStorage.getItem('currentUserPhone');
  if (savedPhone) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.phone === savedPhone);
    if (user) {
      state.currentUser = user;
      showScreen('dashboard-screen');
    } else {
      showScreen('auth-screen');
    }
  } else {
    showScreen('auth-screen');
  }

  // Initial Translate
  translateUI();
});
