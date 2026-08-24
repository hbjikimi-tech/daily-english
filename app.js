// 생활영어 앱 - 메인 로직
(function () {
  'use strict';

  const STORAGE_KEY = 'lifeEnglishState_v1';

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) throw new Error('empty');
      const parsed = JSON.parse(raw);
      return Object.assign(
        { learned: {}, streak: { count: 0, lastDate: null }, quiz: { attempts: 0, correct: 0 } },
        parsed
      );
    } catch (e) {
      return { learned: {}, streak: { count: 0, lastDate: null }, quiz: { attempts: 0, correct: 0 } };
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  let state = loadState();

  // ---------- 유틸 ----------
  function todayStr() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function daysSinceEpoch() {
    return Math.floor(Date.now() / 86400000);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function categoryById(id) {
    return CATEGORIES.find((c) => c.id === id);
  }

  function phrasesByCategory(id) {
    return PHRASES.filter((p) => p.categoryId === id);
  }

  function learnedCountIn(list) {
    return list.filter((p) => state.learned[p.id]).length;
  }

  // ---------- TTS ----------
  let voices = [];
  function loadVoices() {
    voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  }
  if (window.speechSynthesis) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  // macOS/iOS에는 "Zarvox", "Bad News"처럼 lang이 en-US인 장난스러운 로봇 음성도 섞여 있어
  // 무작위로 고르면 이상하게 들릴 수 있다. 자연스러운 음성을 우선하고 로봇 음성은 제외한다.
  const NOVELTY_VOICE_RE = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Wobble|Zarvox|Trinoids|Whisper|Deranged|Hysterical|Pipe Organ|Organ|Jester|Superstar|Good News|Junior|Kathy|Fred|Ralph|Rocko|Sandy/i;
  const PREFERRED_VOICE_RE = /Samantha|Google US English|Ava|Zoe|Allison|Susan|Microsoft (Aria|Jenny|Guy|Emma)/i;

  function pickVoice() {
    const enVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (!enVoices.length) return null;
    const preferred = enVoices.find((v) => PREFERRED_VOICE_RE.test(v.name));
    if (preferred) return preferred;
    const usClean = enVoices.filter((v) => v.lang.toLowerCase() === 'en-us' && !NOVELTY_VOICE_RE.test(v.name));
    if (usClean.length) return usClean[0];
    const clean = enVoices.filter((v) => !NOVELTY_VOICE_RE.test(v.name));
    if (clean.length) return clean[0];
    return enVoices[0];
  }

  function speak(text) {
    if (!window.speechSynthesis) {
      alert('이 브라우저는 음성 재생을 지원하지 않아요.');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.92;
    const voice = pickVoice();
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = 'en-US';
    }
    window.speechSynthesis.speak(utter);
  }

  // ---------- 오늘의 표현 ----------
  function getTodayPhrase() {
    const idx = daysSinceEpoch() % PHRASES.length;
    return PHRASES[idx];
  }

  function markLearned(id) {
    state.learned[id] = true;
    saveState();
  }

  function toggleLearned(id) {
    if (state.learned[id]) delete state.learned[id];
    else state.learned[id] = true;
    saveState();
  }

  function bumpStreakForToday() {
    const today = todayStr();
    if (state.streak.lastDate === today) return; // already counted today
    const y = new Date(Date.now() - 86400000);
    const yesterday = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
    if (state.streak.lastDate === yesterday) {
      state.streak.count += 1;
    } else {
      state.streak.count = 1;
    }
    state.streak.lastDate = today;
    saveState();
  }

  // ---------- 네비게이션 ----------
  const views = ['home', 'categories', 'detail', 'flashcards', 'quiz', 'stats'];
  let currentDetailCategory = null;

  function showView(name) {
    views.forEach((v) => {
      document.getElementById('view-' + v).classList.toggle('active', v === name);
    });
    document.querySelectorAll('nav.bottom-nav button').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === name || (name === 'detail' && btn.dataset.view === 'categories'));
    });
    if (name === 'home') renderHome();
    if (name === 'categories') renderCategories();
    if (name === 'flashcards') renderFlashcardsInit();
    if (name === 'quiz') renderQuizSetup();
    if (name === 'stats') renderStats();
  }

  document.querySelectorAll('nav.bottom-nav button').forEach((btn) => {
    btn.addEventListener('click', () => showView(btn.dataset.view));
  });

  // ---------- 홈 ----------
  function renderHome() {
    const p = getTodayPhrase();
    document.getElementById('today-ko').textContent = p.ko;
    document.getElementById('today-en').textContent = p.en;
    document.getElementById('today-speak').onclick = () => speak(p.en);

    const learnedBtn = document.getElementById('today-learned');
    const isLearned = !!state.learned[p.id];
    learnedBtn.textContent = isLearned ? '✓ 학습 완료됨' : '✓ 오늘 학습 완료';
    learnedBtn.disabled = isLearned;
    learnedBtn.onclick = () => {
      markLearned(p.id);
      bumpStreakForToday();
      renderHome();
      updateStreakBadge();
    };

    document.getElementById('stat-learned').textContent = Object.keys(state.learned).length;
    document.getElementById('stat-total').textContent = PHRASES.length;
    document.getElementById('stat-streak').textContent = state.streak.count;

    const grid = document.getElementById('home-cat-grid');
    grid.innerHTML = '';
    CATEGORIES.slice(0, 6).forEach((c) => grid.appendChild(buildCatTile(c)));
    updateStreakBadge();
  }

  function updateStreakBadge() {
    document.getElementById('streak-badge').textContent = '🔥 ' + state.streak.count + '일';
  }

  function buildCatTile(c) {
    const list = phrasesByCategory(c.id);
    const learned = learnedCountIn(list);
    const pct = list.length ? Math.round((learned / list.length) * 100) : 0;
    const btn = document.createElement('button');
    btn.className = 'cat-tile';
    btn.innerHTML =
      '<span class="emoji">' + c.emoji + '</span>' +
      '<span class="name">' + c.name + '</span>' +
      '<div class="prog">' + learned + ' / ' + list.length + '</div>' +
      '<div class="bar"><div class="bar-fill" style="width:' + pct + '%"></div></div>';
    btn.onclick = () => openDetail(c.id);
    return btn;
  }

  // ---------- 카테고리 목록 ----------
  function renderCategories() {
    const grid = document.getElementById('cat-grid');
    grid.innerHTML = '';
    CATEGORIES.forEach((c) => grid.appendChild(buildCatTile(c)));
  }

  // ---------- 상세(표현 리스트) ----------
  function openDetail(categoryId) {
    currentDetailCategory = categoryId;
    showView('detail');
    renderDetail();
  }

  function renderDetail() {
    const c = categoryById(currentDetailCategory);
    document.getElementById('detail-title').textContent = c.emoji + ' ' + c.name;
    const list = phrasesByCategory(c.id);
    const container = document.getElementById('detail-list');
    container.innerHTML = '';
    list.forEach((p) => {
      const row = document.createElement('div');
      row.className = 'phrase-item';
      const done = !!state.learned[p.id];
      row.innerHTML =
        '<button class="check-btn ' + (done ? 'done' : '') + '" title="학습 완료 표시">✓</button>' +
        '<div class="texts"><div class="ko">' + p.ko + '</div><div class="en">' + p.en + '</div></div>' +
        '<button class="icon-btn" title="발음 듣기">🔊</button>';
      row.querySelector('.check-btn').onclick = () => {
        toggleLearned(p.id);
        renderDetail();
      };
      row.querySelector('.icon-btn').onclick = () => speak(p.en);
      container.appendChild(row);
    });
  }

  document.getElementById('detail-back').addEventListener('click', () => showView('categories'));

  // ---------- 플래시카드 ----------
  const fc = { categoryId: 'all', deck: [], index: 0, flipped: false };

  function fcBuildCategorySelect() {
    const sel = document.getElementById('fc-category');
    sel.innerHTML = '<option value="all">전체 (' + PHRASES.length + ')</option>' +
      CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.emoji + ' ' + c.name + '</option>').join('');
    sel.value = fc.categoryId;
  }

  function fcBuildDeck() {
    const source = fc.categoryId === 'all' ? PHRASES : phrasesByCategory(fc.categoryId);
    fc.deck = shuffle(source);
    fc.index = 0;
    fc.flipped = false;
  }

  function renderFlashcardsInit() {
    fcBuildCategorySelect();
    fcBuildDeck();
    renderFlashcard();
  }

  function renderFlashcard() {
    const total = fc.deck.length;
    document.getElementById('fc-progress').textContent = total ? (fc.index + 1) + ' / ' + total : '0 / 0';
    const cardEl = document.getElementById('fc-card');
    const learnedBtn = document.getElementById('fc-learned');

    if (!total) {
      document.getElementById('fc-face-label').textContent = '';
      document.getElementById('fc-face-text').textContent = '표현이 없어요';
      cardEl.classList.remove('flipped');
      learnedBtn.style.display = 'none';
      return;
    }
    learnedBtn.style.display = '';
    const p = fc.deck[fc.index];
    cardEl.classList.toggle('flipped', fc.flipped);
    document.getElementById('fc-face-label').textContent = fc.flipped ? 'English' : '한국어';
    document.getElementById('fc-face-text').textContent = fc.flipped ? p.en : p.ko;

    const done = !!state.learned[p.id];
    learnedBtn.textContent = done ? '✓ 학습 완료됨' : '✓ 이 표현 학습 완료로 표시';
    learnedBtn.disabled = done;
  }

  document.getElementById('fc-card').addEventListener('click', () => {
    fc.flipped = !fc.flipped;
    renderFlashcard();
  });

  document.getElementById('fc-category').addEventListener('change', (e) => {
    fc.categoryId = e.target.value;
    fcBuildDeck();
    renderFlashcard();
  });

  document.getElementById('fc-shuffle').addEventListener('click', () => {
    fcBuildDeck();
    renderFlashcard();
  });

  document.getElementById('fc-prev').addEventListener('click', () => {
    if (!fc.deck.length) return;
    fc.index = (fc.index - 1 + fc.deck.length) % fc.deck.length;
    fc.flipped = false;
    renderFlashcard();
  });

  document.getElementById('fc-next').addEventListener('click', () => {
    if (!fc.deck.length) return;
    fc.index = (fc.index + 1) % fc.deck.length;
    fc.flipped = false;
    renderFlashcard();
  });

  document.getElementById('fc-speak').addEventListener('click', () => {
    if (!fc.deck.length) return;
    speak(fc.deck[fc.index].en);
  });

  document.getElementById('fc-learned').addEventListener('click', () => {
    if (!fc.deck.length) return;
    markLearned(fc.deck[fc.index].id);
    renderFlashcard();
  });

  // ---------- 퀴즈 ----------
  const quiz = { categoryId: 'all', pool: [], index: 0, correct: 0, total: 10, locked: false };

  function quizBuildCategorySelect() {
    const sel = document.getElementById('quiz-category');
    sel.innerHTML = '<option value="all">전체</option>' +
      CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.emoji + ' ' + c.name + '</option>').join('');
    sel.value = quiz.categoryId;
  }

  function renderQuizSetup() {
    quizBuildCategorySelect();
    document.getElementById('quiz-setup').style.display = '';
    document.getElementById('quiz-play').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'none';
  }

  document.getElementById('quiz-category').addEventListener('change', (e) => {
    quiz.categoryId = e.target.value;
  });

  document.getElementById('quiz-start').addEventListener('click', () => {
    const source = quiz.categoryId === 'all' ? PHRASES : phrasesByCategory(quiz.categoryId);
    if (source.length < 4) {
      alert('이 카테고리는 문제를 만들기에 표현이 부족해요. 전체 범위를 선택해 주세요.');
      return;
    }
    quiz.pool = shuffle(source).slice(0, Math.min(quiz.total, source.length));
    quiz.total = quiz.pool.length;
    quiz.index = 0;
    quiz.correct = 0;
    document.getElementById('quiz-setup').style.display = 'none';
    document.getElementById('quiz-play').style.display = '';
    document.getElementById('quiz-result').style.display = 'none';
    renderQuizQuestion();
  });

  function buildOptionsFor(correctPhrase) {
    const others = PHRASES.filter((p) => p.id !== correctPhrase.id);
    const distractors = shuffle(others).slice(0, 3).map((p) => p.en);
    return shuffle([correctPhrase.en, ...distractors]);
  }

  function renderQuizQuestion() {
    quiz.locked = false;
    const p = quiz.pool[quiz.index];
    document.getElementById('quiz-progress').textContent = (quiz.index + 1) + ' / ' + quiz.total;
    document.getElementById('quiz-qtext').textContent = p.ko;
    const options = buildOptionsFor(p);
    const optWrap = document.getElementById('quiz-options');
    optWrap.innerHTML = '';
    options.forEach((optText) => {
      const b = document.createElement('button');
      b.className = 'quiz-option';
      b.textContent = optText;
      b.onclick = () => handleQuizAnswer(optText, p, b, optWrap);
      optWrap.appendChild(b);
    });
  }

  function handleQuizAnswer(selectedText, phrase, btnEl, optWrap) {
    if (quiz.locked) return;
    quiz.locked = true;
    const correct = selectedText === phrase.en;
    if (correct) {
      quiz.correct += 1;
      markLearned(phrase.id);
      btnEl.classList.add('correct');
    } else {
      btnEl.classList.add('wrong');
      [...optWrap.children].forEach((b) => {
        if (b.textContent === phrase.en) b.classList.add('correct');
      });
    }
    [...optWrap.children].forEach((b) => (b.disabled = true));
    state.quiz.attempts += 1;
    if (correct) state.quiz.correct += 1;
    saveState();

    setTimeout(() => {
      if (quiz.index + 1 < quiz.total) {
        quiz.index += 1;
        renderQuizQuestion();
      } else {
        finishQuiz();
      }
    }, 850);
  }

  function finishQuiz() {
    document.getElementById('quiz-play').style.display = 'none';
    document.getElementById('quiz-result').style.display = '';
    document.getElementById('quiz-score').textContent = quiz.correct + ' / ' + quiz.total;
  }

  document.getElementById('quiz-retry').addEventListener('click', () => renderQuizSetup());

  // ---------- 기록 ----------
  function renderStats() {
    document.getElementById('stats-learned').textContent = Object.keys(state.learned).length;
    document.getElementById('stats-streak').textContent = state.streak.count;
    const acc = state.quiz.attempts ? Math.round((state.quiz.correct / state.quiz.attempts) * 100) + '%' : '-';
    document.getElementById('stats-quiz-acc').textContent = acc;

    const wrap = document.getElementById('stats-cat-list');
    wrap.innerHTML = '';
    CATEGORIES.forEach((c) => {
      const list = phrasesByCategory(c.id);
      const learned = learnedCountIn(list);
      const pct = list.length ? Math.round((learned / list.length) * 100) : 0;
      const row = document.createElement('div');
      row.className = 'stats-cat-row';
      row.innerHTML =
        '<span class="emoji">' + c.emoji + '</span>' +
        '<span class="name">' + c.name + '</span>' +
        '<div class="bar"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
        '<span class="frac">' + learned + '/' + list.length + '</span>';
      wrap.appendChild(row);
    });
  }

  // ---------- 초기화 ----------
  updateStreakBadge();
  showView('home');
})();
