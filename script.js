/**
 * ==============================================================================
 * AARAV'S TYPING SPEED TESTER — CORE APPLICATION ENGINE
 * Pure Vanilla JavaScript (ES6+) • Zero External Dependencies • SaaS Commercial Grade
 * ==============================================================================
 */

(function () {
  'use strict';

  /* ============================================================================
     1. Passage Database — Categorized by Difficulty
     ============================================================================ */
  const PASSAGE_DATABASE = {
    easy: [
      {
        title: "The Art of Focus",
        category: "Focus & Rhythm",
        text: "Calm water reflects the sky with quiet grace. Small steps taken every single day build great habits over time. When you type with a steady rhythm, speed comes naturally. Keep your mind relaxed and let your fingers flow smoothly across the keyboard."
      },
      {
        title: "Morning Sunlight",
        category: "Daily Inspiration",
        text: "The morning sun rises softly over the hills. Fresh air brings a new start to every quiet day. Simple thoughts and clear goals help us learn new skills. Take your time to enjoy the journey as you practice."
      },
      {
        title: "The Joy of Learning",
        category: "Skill Building",
        text: "Every master was once a beginner who refused to quit. When we learn to type without looking at our hands, our thoughts become words on the screen like magic. Trust your fingers and find your flow."
      },
      {
        title: "Clean Code Philosophy",
        category: "Craftsmanship",
        text: "Good software is like poetry written for machines to run and humans to read. Simple designs win over complex ones. Focus on building things that bring clarity, beauty, and true value to the world."
      },
      {
        title: "River of Thoughts",
        category: "Mindfulness",
        text: "A gentle stream flows around smooth stones without rushing. In the same way, typing with calm confidence allows your fingers to move without hesitation. Breathe deeply and enjoy this peaceful moment."
      }
    ],
    medium: [
      {
        title: "The Architecture of Touch Typing",
        category: "Ergonomics & Design",
        text: "Touch typing is an elegant dance between muscle memory and spatial awareness. By anchoring your index fingers on the home row bumps of F and J, your hands establish an intuitive coordinate system. Consistency in stroke cadence matters significantly more than momentary bursts of speed."
      },
      {
        title: "The Evolution of Digital Computing",
        category: "Technology History",
        text: "From mechanical typewriters with swinging metal arms to modern optical switches, human text input has continuously evolved. The legendary QWERTY layout was engineered to prevent mechanical jams, yet it remains the ubiquitous standard of global communication across billion-user digital ecosystems."
      },
      {
        title: "Crafting Commercial Software",
        category: "Product Engineering",
        text: "Exceptional digital products balance aesthetic restraint with raw performance. A seamless user interface does not merely look beautiful; it responds instantaneously to user intention. Every millisecond of latency eliminated empowers the creator to think, write, and innovate at the speed of thought."
      },
      {
        title: "The Power of Habit Loops",
        category: "Cognitive Science",
        text: "Neuroplasticity allows the human brain to transform deliberate, awkward physical movements into fluid subconscious reflexes. As you practice daily, your motor cortex refines neural pathways, allowing words to materialize on screen effortlessly while your conscious mind contemplates ideas."
      },
      {
        title: "Exploration of the Cosmos",
        category: "Astrophysics",
        text: "Voyager 1 continues its solitary journey through interstellar space, carrying the Golden Record as a beacon of human civilization. Across billions of kilometers of silent vacuum, tiny radio signals still bridge the void, reminding us of our insatiable curiosity to comprehend the universe."
      }
    ],
    hard: [
      {
        title: "Algorithmic Precision & Optimization",
        category: "Computer Science",
        text: "In asymptotic analysis, optimizing algorithmic runtime complexity from O(n^2) to O(n log n) yields profound throughput gains. Distributed systems rely on consensus protocols—such as Raft or Paxos—to ensure state replication integrity across fault-tolerant node clusters (nodes: 1..256)."
      },
      {
        title: "Cognitive Ergonomics & Syntactic Cadence",
        category: "Analytical Prose",
        text: "“True eloquence,” remarked the philosopher, “consists in saying all that should be, not all that could be said.” Mastering intricate punctuation—semicolons, em-dashes, and paired quotes—distinguishes proficient typists from casual operators; 98.5% precision requires unwavering vigilance!"
      },
      {
        title: "Quantum Mechanics & Superposition",
        category: "Theoretical Physics",
        text: "Subatomic particles exhibit wave-particle duality governed by Schrödinger's wave equation: Ψ(r, t). Until a measurement collapses the quantum state vector, wavefunctions exist as coherent superpositions of eigenstates, defying macroscopic deterministic intuition across Planck-scale phenomena."
      },
      {
        title: "The Modern SaaS Architecture",
        category: "Software Engineering",
        text: "Scalable cloud infrastructures leverage zero-trust authentication (JWT/OAuth 2.0), containerized microservices via Kubernetes, and distributed event buses (e.g., Apache Kafka). Micro-benchmarks reveal that memory allocation overhead ($heap_alloc < 2.4ms) directly dictates p99 latency thresholds."
      },
      {
        title: "Epistemology & Rational Philosophy",
        category: "Philosophy",
        text: "Descartes famously postulated: \"Cogito, ergo sum\"; yet empiricists like Hume argued that human knowledge originates fundamentally from sensory impressions, not purely a priori deduction. Can artificial neural networks cultivate genuine semantic comprehension, or merely sophisticated statistical mimicry?"
      }
    ]
  };

  /* ============================================================================
     2. Character to Keycap Code Mapping
     ============================================================================ */
  const CHAR_TO_KEY_MAP = {
    ' ': 'Space',
    '\n': 'Enter',
    '`': 'Backquote', '~': 'Backquote',
    '1': 'Digit1', '!': 'Digit1',
    '2': 'Digit2', '@': 'Digit2',
    '3': 'Digit3', '#': 'Digit3',
    '4': 'Digit4', '$': 'Digit4',
    '5': 'Digit5', '%': 'Digit5',
    '6': 'Digit6', '^': 'Digit6',
    '7': 'Digit7', '&': 'Digit7',
    '8': 'Digit8', '*': 'Digit8',
    '9': 'Digit9', '(': 'Digit9',
    '0': 'Digit0', ')': 'Digit0',
    '-': 'Minus', '_': 'Minus',
    '=': 'Equal', '+': 'Equal',
    '[': 'BracketLeft', '{': 'BracketLeft',
    ']': 'BracketRight', '}': 'BracketRight',
    '\\': 'Backslash', '|': 'Backslash',
    ';': 'Semicolon', ':': 'Semicolon',
    "'": 'Quote', '"': 'Quote',
    ',': 'Comma', '<': 'Comma',
    '.': 'Period', '>': 'Period',
    '/': 'Slash', '?': 'Slash',
    '—': 'Minus' // em-dash mapped to minus key for accessible typing
  };

  // Add lowercase and uppercase alphabet mappings
  for (let i = 65; i <= 90; i++) {
    const charUpper = String.fromCharCode(i);
    const charLower = charUpper.toLowerCase();
    const code = 'Key' + charUpper;
    CHAR_TO_KEY_MAP[charUpper] = code;
    CHAR_TO_KEY_MAP[charLower] = code;
  }

  /* ============================================================================
     3. Web Audio API Mechanical Keyboard Synthesizer
     ============================================================================ */
  let audioCtx = null;
  let isSoundEnabled = false;

  function initAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playKeyClickSound(type = 'normal') {
    if (!isSoundEnabled || !audioCtx) return;

    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      filter.type = 'bandpass';

      if (type === 'space') {
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(60, now + 0.045);
        filter.frequency.setValueAtTime(320, now);
        filter.Q.setValueAtTime(2.5, now);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      } else if (type === 'error') {
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.linearRampToValueAtTime(110, now + 0.06);
        filter.frequency.setValueAtTime(220, now);
        filter.Q.setValueAtTime(1.5, now);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      } else {
        // Crisp standard mechanical switch click
        osc.frequency.setValueAtTime(380, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.035);
        filter.frequency.setValueAtTime(750, now);
        filter.Q.setValueAtTime(3.0, now);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      }

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.07);
    } catch (e) {
      // Audio fallback graceful handle
    }
  }

  function playFinishChime() {
    if (!isSoundEnabled || !audioCtx) return;

    try {
      const now = audioCtx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 champagne chord

      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const noteStart = now + idx * 0.08;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, noteStart);

        gain.gain.setValueAtTime(0.12, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.001, noteStart + 0.45);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + 0.5);
      });
    } catch (e) {
      // Audio fallback
    }
  }

  /* ============================================================================
     4. Application State Store
     ============================================================================ */
  const state = {
    difficulty: 'easy',
    duration: 30, // seconds
    passageIndex: 0,
    currentPassageText: "",
    currentPassageObj: null,

    // Typing Progress
    charIndex: 0,
    charStatus: [], // 'pending', 'correct', 'wrong'
    correctChars: 0,
    wrongChars: 0,
    totalStrokes: 0,

    // Timer State
    status: 'idle', // 'idle' | 'running' | 'finished'
    timeLeft: 30,
    timerInterval: null,
    startTime: null,
    elapsedSeconds: 0,

    // Theme & Audio
    theme: 'dark'
  };

  /* ============================================================================
     5. DOM Elements Cache
     ============================================================================ */
  const DOM = {
    // Header & Navigation
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeMoonIcon: document.getElementById('themeMoonIcon'),
    themeSunIcon: document.getElementById('themeSunIcon'),
    soundToggleBtn: document.getElementById('soundToggleBtn'),
    soundOnIcon: document.getElementById('soundOnIcon'),
    soundOffIcon: document.getElementById('soundOffIcon'),
    heroStartBtn: document.getElementById('heroStartBtn'),
    navLinks: document.querySelectorAll('.nav-link'),

    // Test Controls
    difficultyButtons: document.querySelectorAll('#difficultyControl .segment-btn'),
    durationButtons: document.querySelectorAll('#durationControl .segment-btn'),
    newPassageBtn: document.getElementById('newPassageBtn'),
    restartBtn: document.getElementById('restartBtn'),

    // Live HUD
    liveTimer: document.getElementById('liveTimer'),
    timerStatBox: document.querySelector('.timer-stat-box'),
    timerProgressBar: document.getElementById('timerProgressBar'),
    liveWpm: document.getElementById('liveWpm'),
    liveAccuracy: document.getElementById('liveAccuracy'),
    liveCorrect: document.getElementById('liveCorrect'),
    liveWrong: document.getElementById('liveWrong'),

    // Typing Stage & Hidden Input
    typingStage: document.getElementById('typingStage'),
    focusBanner: document.getElementById('focusBanner'),
    hiddenInput: document.getElementById('hiddenInput'),
    passageContainer: document.getElementById('passageContainer'),
    passageWrapper: document.getElementById('passageWrapper'),
    passageCategoryHint: document.getElementById('passageCategoryHint'),
    passageProgressText: document.getElementById('passageProgressText'),
    passageProgressFill: document.getElementById('passageProgressFill'),

    // Virtual Keyboard
    virtualKeyboard: document.getElementById('virtualKeyboard'),
    keyboardKeys: document.querySelectorAll('#virtualKeyboard .key'),

    // Results Modal
    resultsModal: document.getElementById('resultsModal'),
    resultsTierBadge: document.getElementById('resultsTierBadge'),
    tierIcon: document.getElementById('tierIcon'),
    tierTitle: document.getElementById('tierTitle'),
    finalWpm: document.getElementById('finalWpm'),
    wpmCategoryTag: document.getElementById('wpmCategoryTag'),
    finalAccuracy: document.getElementById('finalAccuracy'),
    accQualityTag: document.getElementById('accQualityTag'),
    finalCorrect: document.getElementById('finalCorrect'),
    finalWrong: document.getElementById('finalWrong'),
    finalTotalChars: document.getElementById('finalTotalChars'),
    finalDuration: document.getElementById('finalDuration'),
    finalDifficultyTag: document.getElementById('finalDifficultyTag'),
    assessmentText: document.getElementById('assessmentText'),
    modalTryAgainBtn: document.getElementById('modalTryAgainBtn'),
    modalNewPassageBtn: document.getElementById('modalNewPassageBtn'),
    modalReturnHomeBtn: document.getElementById('modalReturnHomeBtn'),
    confettiCanvas: document.getElementById('confettiCanvas')
  };

  // Map virtual keys by data-code for O(1) lightning lookup
  const keyElementMap = new Map();
  DOM.keyboardKeys.forEach(keyEl => {
    const code = keyEl.getAttribute('data-code');
    if (code) {
      if (!keyElementMap.has(code)) {
        keyElementMap.set(code, []);
      }
      keyElementMap.get(code).push(keyEl);
    }
  });

  /* ============================================================================
     6. Passage Loading & Text Rendering
     ============================================================================ */
  function loadPassage(difficulty = state.difficulty, forceNext = false) {
    const pool = PASSAGE_DATABASE[difficulty] || PASSAGE_DATABASE.easy;

    if (forceNext) {
      state.passageIndex = (state.passageIndex + 1) % pool.length;
    } else {
      // Pick a random passage or start with first
      state.passageIndex = Math.floor(Math.random() * pool.length);
    }

    const passageObj = pool[state.passageIndex];
    state.currentPassageObj = passageObj;
    state.currentPassageText = passageObj.text;

    // Reset progress tracking
    state.charIndex = 0;
    state.correctChars = 0;
    state.wrongChars = 0;
    state.totalStrokes = 0;
    state.charStatus = new Array(passageObj.text.length).fill('pending');

    // Update Category Hint
    const capDiff = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
    DOM.passageCategoryHint.innerHTML = `Difficulty: <strong>${capDiff}</strong> | Topic: ${passageObj.title}`;

    // Render characters into container
    renderPassageHTML();

    // Reset progress indicators
    updatePassageProgress();
    updateNextKeyHighlight();
    resetLiveHUD();
  }

  function renderPassageHTML() {
    const text = state.currentPassageText;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < text.length; i++) {
      const span = document.createElement('span');
      span.className = 'char char-pending';
      span.dataset.index = i;

      if (i === 0) {
        span.classList.add('char-current');
      }

      span.textContent = text[i];
      fragment.appendChild(span);
    }

    DOM.passageContainer.innerHTML = '';
    DOM.passageContainer.appendChild(fragment);

    // Reset wrapper scroll to top
    DOM.passageWrapper.scrollTop = 0;
  }

  function updatePassageProgress() {
    const total = state.currentPassageText.length;
    const current = state.charIndex;
    const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;

    DOM.passageProgressText.textContent = `${pct}% Complete`;
    DOM.passageProgressFill.style.width = `${pct}%`;
  }

  /* ============================================================================
     7. Live HUD & Calculation Metrics
     ============================================================================ */
  function calculateWPM() {
    if (!state.startTime || state.status === 'idle') return 0;
    const elapsedSec = (Date.now() - state.startTime) / 1000;
    if (elapsedSec < 0.3) return 0;
    const minutes = elapsedSec / 60;
    // Standard WPM: (correct characters / 5) / minutes
    const wpm = (state.correctChars / 5) / minutes;
    return Math.max(0, Math.round(wpm));
  }

  function calculateAccuracy() {
    const totalTyped = state.correctChars + state.wrongChars;
    if (totalTyped <= 0) return 100;
    const acc = (state.correctChars / totalTyped) * 100;
    return Math.max(0, Math.min(100, Math.round(acc)));
  }

  function updateLiveHUD() {
    const wpm = calculateWPM();
    const acc = calculateAccuracy();

    DOM.liveWpm.textContent = wpm;
    DOM.liveAccuracy.textContent = acc;
    DOM.liveCorrect.textContent = state.correctChars;
    DOM.liveWrong.textContent = state.wrongChars;
    DOM.liveTimer.textContent = state.timeLeft;

    // Progress bar calculation
    const progressPct = (state.timeLeft / state.duration) * 100;
    DOM.timerProgressBar.style.width = `${Math.max(0, Math.min(100, progressPct))}%`;

    // Warning pulse under 5 seconds
    if (state.timeLeft <= 5 && state.status === 'running') {
      DOM.timerStatBox.classList.add('timer-warning');
    } else {
      DOM.timerStatBox.classList.remove('timer-warning');
    }
  }

  function resetLiveHUD() {
    state.timeLeft = state.duration;
    DOM.liveTimer.textContent = state.duration;
    DOM.timerProgressBar.style.width = '100%';
    DOM.timerStatBox.classList.remove('timer-warning');
    DOM.liveWpm.textContent = '0';
    DOM.liveAccuracy.textContent = '100';
    DOM.liveCorrect.textContent = '0';
    DOM.liveWrong.textContent = '0';
  }

  /* ============================================================================
     8. Timer Engine
     ============================================================================ */
  function startTestTimer() {
    if (state.status === 'running') return;

    state.status = 'running';
    state.startTime = Date.now();
    state.elapsedSeconds = 0;
    state.timeLeft = state.duration;

    // Hide focus banner smoothly
    DOM.focusBanner.style.opacity = '0';
    DOM.focusBanner.style.transform = 'translateY(-10px)';
    setTimeout(() => {
      DOM.focusBanner.classList.add('hidden');
    }, 250);

    clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      state.timeLeft--;
      state.elapsedSeconds++;

      updateLiveHUD();

      if (state.timeLeft <= 0) {
        clearInterval(state.timerInterval);
        finishTest();
      }
    }, 1000);
  }

  function stopTestTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function resetTest(keepPassage = false) {
    stopTestTimer();
    state.status = 'idle';
    state.timeLeft = state.duration;
    state.elapsedSeconds = 0;
    state.startTime = null;

    // Show focus banner again
    DOM.focusBanner.classList.remove('hidden');
    DOM.focusBanner.style.opacity = '1';
    DOM.focusBanner.style.transform = 'translateY(0)';

    // Reset hidden input
    DOM.hiddenInput.value = '';

    if (keepPassage && state.currentPassageObj) {
      state.charIndex = 0;
      state.correctChars = 0;
      state.wrongChars = 0;
      state.totalStrokes = 0;
      state.charStatus = new Array(state.currentPassageText.length).fill('pending');
      renderPassageHTML();
      updatePassageProgress();
      updateNextKeyHighlight();
      resetLiveHUD();
    } else {
      loadPassage(state.difficulty, false);
    }

    focusInput();
  }

  /* ============================================================================
     9. Real-Time Virtual Keyboard Mirroring & Predictive Next Key
     ============================================================================ */
  function updateNextKeyHighlight() {
    // Clear existing next key highlights
    DOM.keyboardKeys.forEach(k => k.classList.remove('key-next'));

    if (state.status === 'finished') return;

    const nextChar = state.currentPassageText[state.charIndex];
    if (nextChar === undefined) return;

    const targetCode = CHAR_TO_KEY_MAP[nextChar];
    if (targetCode && keyElementMap.has(targetCode)) {
      const keys = keyElementMap.get(targetCode);
      keys.forEach(k => k.classList.add('key-next'));

      // If next char is uppercase or special shift symbol, subtly hint shift
      const isUpperCase = (nextChar >= 'A' && nextChar <= 'Z');
      const isShiftSymbol = '~!@#$%^&*()_+{}|:"<>?'.includes(nextChar);
      if (isUpperCase || isShiftSymbol) {
        const shiftKeys = keyElementMap.get('ShiftLeft') || [];
        shiftKeys.forEach(k => k.classList.add('key-next'));
      }
    }
  }

  function handlePhysicalKeyDown(event) {
    initAudioContext();

    const code = event.code;

    // Animate matching keycap on virtual keyboard
    if (keyElementMap.has(code)) {
      const keys = keyElementMap.get(code);
      keys.forEach(k => k.classList.add('key-pressed'));
    }

    // Global shortcut: Shift + Enter restarts test immediately
    if (event.key === 'Enter' && event.shiftKey) {
      event.preventDefault();
      resetTest(true);
      return;
    }

    // Escape closes results modal
    if (event.key === 'Escape') {
      if (!DOM.resultsModal.classList.contains('hidden')) {
        closeResultsModal();
        return;
      }
    }

    // Shortcut: Alt + N for New Passage
    if (event.altKey && (event.key === 'n' || event.key === 'N')) {
      event.preventDefault();
      loadPassage(state.difficulty, true);
      return;
    }

    // If test is finished, ignore typing keystrokes
    if (state.status === 'finished') {
      return;
    }

    // Handle Backspace
    if (event.key === 'Backspace') {
      event.preventDefault();
      handleBackspace();
      playKeyClickSound('normal');
      return;
    }

    // Handle single typed printable character
    if (event.key && event.key.length === 1 && !event.ctrlKey && !event.altKey && !event.metaKey) {
      event.preventDefault();
      handleTypedCharacter(event.key, code);
    }
  }

  function handlePhysicalKeyUp(event) {
    const code = event.code;
    if (keyElementMap.has(code)) {
      const keys = keyElementMap.get(code);
      keys.forEach(k => {
        k.classList.remove('key-pressed');
        k.classList.remove('key-pressed-correct');
        k.classList.remove('key-pressed-wrong');
      });
    }
  }

  /* ============================================================================
     10. Typing Logic & Character Comparison Engine
     ============================================================================ */
  function handleTypedCharacter(typedChar, code) {
    if (state.status === 'finished') return;

    // Start timer automatically on first character typed!
    if (state.status === 'idle') {
      startTestTimer();
    }

    const passageLength = state.currentPassageText.length;
    if (state.charIndex >= passageLength) {
      finishTest();
      return;
    }

    const expectedChar = state.currentPassageText[state.charIndex];
    const isCorrect = (typedChar === expectedChar);

    state.totalStrokes++;

    // Keystroke sound feedback
    if (isCorrect) {
      state.correctChars++;
      state.charStatus[state.charIndex] = 'correct';
      playKeyClickSound(typedChar === ' ' ? 'space' : 'normal');
      flashKeyFeedback(code || CHAR_TO_KEY_MAP[typedChar], true);
    } else {
      state.wrongChars++;
      state.charStatus[state.charIndex] = 'wrong';
      playKeyClickSound('error');
      flashKeyFeedback(code || CHAR_TO_KEY_MAP[typedChar], false);
    }

    // Update DOM characters
    updateCharacterSpan(state.charIndex, isCorrect ? 'correct' : 'wrong');

    // Move to next character
    state.charIndex++;

    if (state.charIndex < passageLength) {
      updateCharacterSpan(state.charIndex, 'current');
      scrollPassageIfNeeded(state.charIndex);
    } else {
      // Completed full passage!
      updatePassageProgress();
      finishTest();
      return;
    }

    updatePassageProgress();
    updateNextKeyHighlight();
    updateLiveHUD();
  }

  function handleBackspace() {
    if (state.charIndex <= 0) return;

    const previousIndex = state.charIndex - 1;
    const prevStatus = state.charStatus[previousIndex];

    // Revert counts
    if (prevStatus === 'correct') {
      state.correctChars = Math.max(0, state.correctChars - 1);
    } else if (prevStatus === 'wrong') {
      state.wrongChars = Math.max(0, state.wrongChars - 1);
    }

    state.charStatus[previousIndex] = 'pending';

    // Remove current caret from current index
    const currentSpan = DOM.passageContainer.children[state.charIndex];
    if (currentSpan) {
      currentSpan.className = 'char char-pending';
    }

    // Set previous index back to current
    state.charIndex = previousIndex;
    const prevSpan = DOM.passageContainer.children[previousIndex];
    if (prevSpan) {
      prevSpan.className = 'char char-current';
    }

    scrollPassageIfNeeded(state.charIndex);
    updatePassageProgress();
    updateNextKeyHighlight();
    updateLiveHUD();
  }

  function updateCharacterSpan(index, status) {
    const span = DOM.passageContainer.children[index];
    if (!span) return;

    span.className = 'char';

    if (status === 'correct') {
      span.classList.add('char-correct');
    } else if (status === 'wrong') {
      span.classList.add('char-wrong');
      if (span.textContent === ' ') {
        span.classList.add('char-space-wrong');
      }
    } else if (status === 'current') {
      span.classList.add('char-current');
    } else {
      span.classList.add('char-pending');
    }
  }

  function flashKeyFeedback(code, isCorrect) {
    if (!code || !keyElementMap.has(code)) return;
    const keys = keyElementMap.get(code);

    keys.forEach(k => {
      k.classList.remove('key-pressed-correct', 'key-pressed-wrong');
      k.classList.add(isCorrect ? 'key-pressed-correct' : 'key-pressed-wrong');

      setTimeout(() => {
        k.classList.remove('key-pressed-correct', 'key-pressed-wrong');
      }, 160);
    });
  }

  function scrollPassageIfNeeded(index) {
    const span = DOM.passageContainer.children[index];
    if (!span) return;

    const containerTop = DOM.passageWrapper.offsetTop;
    const spanTop = span.offsetTop;
    const offset = spanTop - containerTop;

    // Keep active typing line vertically centered in wrapper
    if (offset > 70) {
      DOM.passageWrapper.scrollTo({
        top: offset - 50,
        behavior: 'smooth'
      });
    } else {
      DOM.passageWrapper.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }

  /* ============================================================================
     11. Mobile / Touch Keyboard Support
     ============================================================================ */
  DOM.hiddenInput.addEventListener('input', (event) => {
    // When typing on mobile software keyboard
    if (event.inputType === 'deleteContentBackward') {
      handleBackspace();
      playKeyClickSound('normal');
      DOM.hiddenInput.value = '';
      return;
    }

    const val = DOM.hiddenInput.value;
    if (val.length > 0) {
      const char = val[val.length - 1];
      const code = CHAR_TO_KEY_MAP[char];

      // Flash virtual keyboard key visually for mobile typing
      if (code && keyElementMap.has(code)) {
        const keys = keyElementMap.get(code);
        keys.forEach(k => {
          k.classList.add('key-pressed');
          setTimeout(() => k.classList.remove('key-pressed'), 140);
        });
      }

      handleTypedCharacter(char, code);
      DOM.hiddenInput.value = '';
    }
  });

  // Focus management
  function focusInput() {
    DOM.hiddenInput.focus({ preventScroll: true });
    DOM.typingStage.classList.add('focused');
  }

  DOM.typingStage.addEventListener('click', () => {
    focusInput();
  });

  DOM.hiddenInput.addEventListener('focus', () => {
    DOM.typingStage.classList.add('focused');
  });

  DOM.hiddenInput.addEventListener('blur', () => {
    DOM.typingStage.classList.remove('focused');
  });

  /* ============================================================================
     12. Results Dashboard & Confetti Celebration
     ============================================================================ */
  function finishTest() {
    stopTestTimer();
    state.status = 'finished';

    // Remove current caret from passage
    const curSpan = DOM.passageContainer.children[state.charIndex];
    if (curSpan) {
      curSpan.classList.remove('char-current');
    }

    // Clear next key highlights
    DOM.keyboardKeys.forEach(k => k.classList.remove('key-next'));

    // Final computations
    const finalWPM = calculateWPM();
    const finalAcc = calculateAccuracy();
    const totalTyped = state.correctChars + state.wrongChars;
    let durationUsed = state.duration;
    if (state.elapsedSeconds > 0) {
      durationUsed = state.elapsedSeconds;
    } else if (state.startTime) {
      const elapsedSec = (Date.now() - state.startTime) / 1000;
      durationUsed = Math.max(0.1, Number(elapsedSec.toFixed(1)));
    }

    // Populate modal stats
    DOM.finalWpm.textContent = finalWPM;
    DOM.finalAccuracy.textContent = finalAcc;
    DOM.finalCorrect.textContent = state.correctChars;
    DOM.finalWrong.textContent = state.wrongChars;
    DOM.finalTotalChars.textContent = totalTyped;
    DOM.finalDuration.textContent = durationUsed;

    const diffCap = state.difficulty.charAt(0).toUpperCase() + state.difficulty.slice(1);
    DOM.finalDifficultyTag.textContent = `${diffCap} Mode`;

    // Tier Evaluation
    const evaluation = evaluatePerformance(finalWPM, finalAcc);
    DOM.tierIcon.innerHTML = TIER_SVG_ICONS[evaluation.iconKey] || TIER_SVG_ICONS.spark;
    DOM.tierTitle.textContent = evaluation.title;
    DOM.wpmCategoryTag.textContent = evaluation.tierTag;
    DOM.accQualityTag.textContent = evaluation.accTag;
    DOM.assessmentText.textContent = evaluation.assessment;

    // Show Results Modal
    DOM.resultsModal.classList.remove('hidden');
    document.body.classList.add('modal-open');

    // Ensure dialog scroll starts at the top
    const modalDialog = DOM.resultsModal.querySelector('.modal-dialog');
    if (modalDialog) {
      modalDialog.scrollTop = 0;
    }

    // Victory sound and confetti for commendable runs (respecting reduced motion)
    playFinishChime();
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && finalWPM >= 40 && finalAcc >= 85) {
      triggerConfetti();
    }
  }

  const TIER_SVG_ICONS = {
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>',
    trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>'
  };

  function evaluatePerformance(wpm, acc) {
    let title = "Aspiring Typist";
    let iconKey = "spark";
    let tierTag = "Developing Cadence";
    let accTag = acc >= 95 ? "High Precision" : (acc >= 85 ? "Good Control" : "Needs Review");
    let assessment = "";

    if (wpm >= 90) {
      title = "Grandmaster Typist";
      iconKey = "trophy";
      tierTag = "Top 1% Elite";
      assessment = `Extraordinary velocity and biomechanical rhythm. At ${wpm} WPM and ${acc}% accuracy, your motor cortex demonstrates Olympic-grade touch typing execution.`;
    } else if (wpm >= 70) {
      title = "Master Typist";
      iconKey = "bolt";
      tierTag = "Top 5% Speed";
      assessment = `Outstanding performance! Maintaining ${wpm} WPM across complex syntactic phrasing places you in the upper echelon of professional digital creators.`;
    } else if (wpm >= 50) {
      title = "Swift Artisan";
      iconKey = "target";
      tierTag = "Above Average";
      assessment = `Impressive typing speed. Your cadence is smooth and controlled. Refining home row discipline on punctuation keys will effortlessly propel you beyond 70 WPM.`;
    } else if (wpm >= 30) {
      title = "Steady Achiever";
      iconKey = "trend";
      tierTag = "Solid Foundation";
      assessment = `Good consistent rhythm. Focus on minimizing backspaces by keeping your eyes one word ahead in the passage. Speed follows accuracy naturally.`;
    } else {
      title = "Aspiring Typist";
      iconKey = "spark";
      tierTag = "Developing Speed";
      assessment = `A solid start to your touch typing journey. Anchor your index fingers to the F and J bumps and practice daily with 30-second intervals to build muscle memory.`;
    }

    return { title, iconKey, tierTag, accTag, assessment };
  }

  function closeResultsModal() {
    DOM.resultsModal.classList.add('hidden');
    document.body.classList.remove('modal-open');
    stopConfetti();
  }

  /* Confetti Animation Generator */
  let confettiAnimationId = null;
  function triggerConfetti() {
    const canvas = DOM.confettiCanvas;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;

    const particles = [];
    const colors = ['#00E5FF', '#3B82F6', '#8B5CF6', '#A855F7', '#F8FAFC', '#10B981'];

    for (let i = 0; i < 70; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -10 - Math.random() * 50,
        size: Math.random() * 7 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        velX: (Math.random() - 0.5) * 3,
        velY: Math.random() * 3 + 2,
        rot: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 8
      });
    }

    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let activeParticles = 0;
      particles.forEach(p => {
        p.x += p.velX;
        p.y += p.velY;
        p.rot += p.rotSpeed;

        if (p.y < canvas.height + 20) {
          activeParticles++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
          ctx.restore();
        }
      });

      if (activeParticles > 0) {
        confettiAnimationId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    cancelAnimationFrame(confettiAnimationId);
    render();
  }

  function stopConfetti() {
    if (confettiAnimationId) {
      cancelAnimationFrame(confettiAnimationId);
      confettiAnimationId = null;
    }
    const canvas = DOM.confettiCanvas;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  /* ============================================================================
     13. Controls Event Handlers
     ============================================================================ */

  // Difficulty Selector
  DOM.difficultyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedDiff = btn.getAttribute('data-difficulty');
      if (selectedDiff === state.difficulty) return;

      DOM.difficultyButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-checked', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-checked', 'true');

      state.difficulty = selectedDiff;
      resetTest(false);
    });
  });

  // Duration Selector
  DOM.durationButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const durationVal = parseInt(btn.getAttribute('data-duration'), 10);
      if (durationVal === state.duration) return;

      DOM.durationButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-checked', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-checked', 'true');

      state.duration = durationVal;
      resetTest(true);
    });
  });

  // New Passage Button
  DOM.newPassageBtn.addEventListener('click', () => {
    loadPassage(state.difficulty, true);
    resetTest(true);
  });

  // Restart Button
  DOM.restartBtn.addEventListener('click', () => {
    resetTest(true);
  });

  // Hero "Start Typing" CTA Button
  DOM.heroStartBtn.addEventListener('click', () => {
    const testSection = document.getElementById('test-section');
    if (testSection) {
      testSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(focusInput, 400);
    }
  });

  // Modal Buttons
  DOM.modalTryAgainBtn.addEventListener('click', () => {
    closeResultsModal();
    resetTest(true);
  });

  DOM.modalNewPassageBtn.addEventListener('click', () => {
    closeResultsModal();
    loadPassage(state.difficulty, true);
    resetTest(true);
  });

  DOM.modalReturnHomeBtn.addEventListener('click', () => {
    closeResultsModal();
    resetTest(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ============================================================================
     14. Theme & Sound FX Toggles
     ============================================================================ */

  // Theme Toggle
  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aarav_typing_theme', theme);

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'light' ? '#F1F5FB' : '#04060E');
    }

    if (theme === 'light') {
      DOM.themeMoonIcon.classList.add('hidden');
      DOM.themeSunIcon.classList.remove('hidden');
    } else {
      DOM.themeMoonIcon.classList.remove('hidden');
      DOM.themeSunIcon.classList.add('hidden');
    }
  }

  DOM.themeToggleBtn.addEventListener('click', () => {
    const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  });

  // Sound FX Toggle
  function setSoundEnabled(enabled) {
    isSoundEnabled = enabled;
    localStorage.setItem('aarav_typing_sound', enabled ? 'true' : 'false');

    if (enabled) {
      DOM.soundOffIcon.classList.add('hidden');
      DOM.soundOnIcon.classList.remove('hidden');
      DOM.soundToggleBtn.classList.add('active');
      initAudioContext();
      playKeyClickSound('normal');
    } else {
      DOM.soundOffIcon.classList.remove('hidden');
      DOM.soundOnIcon.classList.add('hidden');
      DOM.soundToggleBtn.classList.remove('active');
    }
  }

  DOM.soundToggleBtn.addEventListener('click', () => {
    setSoundEnabled(!isSoundEnabled);
  });

  // Nav link active highlighting
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 120;
    const sections = ['hero', 'test-section', 'about-section'];

    sections.forEach(secId => {
      const sec = document.getElementById(secId);
      if (!sec) return;

      const top = sec.offsetTop;
      const height = sec.offsetHeight;

      if (scrollPos >= top && scrollPos < top + height) {
        DOM.navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${secId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, { passive: true });

  /* ============================================================================
     15. Hardware Keyboard Event Registration
     ============================================================================ */
  window.addEventListener('keydown', handlePhysicalKeyDown);
  window.addEventListener('keyup', handlePhysicalKeyUp);

  /* ============================================================================
     16. Initialization
     ============================================================================ */
  function initializeApp() {
    // Restore theme from localStorage if saved
    const savedTheme = localStorage.getItem('aarav_typing_theme') || 'dark';
    setTheme(savedTheme);

    // Restore sound preference (defaults to false per specifications)
    const savedSound = localStorage.getItem('aarav_typing_sound') === 'true';
    setSoundEnabled(savedSound);

    // Initial passage loading
    loadPassage('easy', false);

    // Auto-focus input on launch
    setTimeout(() => {
      focusInput();
    }, 300);
  }

  // Launch when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
  } else {
    initializeApp();
  }

})();
