const safeStorage = (() => {
  try {
    const testKey = '__storage_test__';
    window.localStorage.setItem(testKey, testKey);
    window.localStorage.removeItem(testKey);
    return window.localStorage;
  } catch (e) {
    const store = {};
    return {
      getItem: (key) => store[key] || null,
      setItem: (key, value) => { store[key] = String(value); },
      removeItem: (key) => { delete store[key]; },
      clear: () => { for (let k in store) delete store[k]; }
    };
  }
})();

const pageData = (() => {
  const el = document.getElementById('page-data');
  if (!el) return null;
  try {
    return JSON.parse(el.textContent);
  } catch {
    return null;
  }
})();

const COURSE_SLUG = document.body.dataset.courseSlug || pageData?.meta?.slug || 'course';
const PAGE_KIND = document.body.dataset.pageKind || 'overview';
const LESSON_ID = document.body.dataset.lessonId || pageData?.lesson?.id || null;
const STATE_KEY = `duo-course:${COURSE_SLUG}`;
const THEME_KEY = 'duo-course:theme';

const state = loadState();
applyStoredTheme();
wireThemeToggle();

if (PAGE_KIND === 'overview') {
  hydrateOverview();
}

if (PAGE_KIND === 'lesson') {
  hydrateLessonPage();
}

saveState();

function loadState() {
  const saved = safeStorage.getItem(STATE_KEY);
  if (!saved) {
    return {
      completedLessonIds: [],
      bookmarkedLessonIds: [],
      answersByLessonId: {},
      currentLessonId: LESSON_ID
    };
  }

  try {
    return JSON.parse(saved);
  } catch {
    return {
      completedLessonIds: [],
      bookmarkedLessonIds: [],
      answersByLessonId: {},
      currentLessonId: LESSON_ID
    };
  }
}

function saveState() {
  if (LESSON_ID) {
    state.currentLessonId = LESSON_ID;
  }
  safeStorage.setItem(STATE_KEY, JSON.stringify(state));
}

function applyStoredTheme() {
  const storedTheme = safeStorage.getItem(THEME_KEY);
  if (storedTheme === 'light' || storedTheme === 'dark') {
    document.documentElement.dataset.theme = storedTheme;
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  updateThemeToggle();
}

function getPreferredTheme() {
  if (document.documentElement.dataset.theme) {
    return document.documentElement.dataset.theme;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function updateThemeToggle() {
  const button = document.getElementById('theme-toggle');
  if (!button) return;
  const theme = getPreferredTheme();
  button.textContent = theme === 'dark' ? 'Switch to light' : 'Switch to dark';
  button.setAttribute('aria-label', button.textContent);
  button.setAttribute('aria-pressed', String(theme === 'dark'));
}

function wireThemeToggle() {
  const button = document.getElementById('theme-toggle');
  if (button) {
    button.addEventListener('click', () => {
      const nextTheme = getPreferredTheme() === 'dark' ? 'light' : 'dark';
      safeStorage.setItem(THEME_KEY, nextTheme);
      document.documentElement.dataset.theme = nextTheme;
      updateThemeToggle();
    });
  }

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const handleThemeChange = () => {
    if (!safeStorage.getItem(THEME_KEY)) {
      updateThemeToggle();
    }
  };

  if (typeof mediaQuery.addEventListener === 'function') {
    mediaQuery.addEventListener('change', handleThemeChange);
  } else if (typeof mediaQuery.addListener === 'function') {
    mediaQuery.addListener(handleThemeChange);
  }
}

function hydrateOverview() {
  const lessons = pageData?.sections?.flatMap((section) => section.lessons || []) || [];
  const completed = new Set(state.completedLessonIds);
  const bookmarked = new Set(state.bookmarkedLessonIds);

  const progressLabel = document.getElementById('course-progress-label');
  const progressBar = document.getElementById('course-progress-bar');
  if (progressLabel) {
    progressLabel.textContent = `${completed.size} of ${lessons.length} lessons complete`;
  }
  if (progressBar) {
    const pct = lessons.length ? (completed.size / lessons.length) * 100 : 0;
    progressBar.style.width = `${pct}%`;
  }

  document.querySelectorAll('[data-lesson-link]').forEach((link) => {
    const lessonId = link.dataset.lessonId;
    const status = link.querySelector('.lesson-link-status');
    const parts = [];

    if (completed.has(lessonId)) {
      link.classList.add('is-complete');
      parts.push('Complete');
    }
    if (bookmarked.has(lessonId)) {
      link.classList.add('is-bookmarked');
      parts.push('Saved');
    }
    if (status) {
      status.textContent = parts.join(' • ');
    }
  });

  const startLink = document.getElementById('start-link');
  if (startLink && lessons.length) {
    const nextLesson = lessons.find((lesson) => !completed.has(lesson.id)) || lessons[lessons.length - 1];
    if (nextLesson?.page) {
      startLink.href = nextLesson.page;
      startLink.textContent = completed.size ? 'Continue learning →' : 'Start learning →';
    }
  }
}

function hydrateLessonPage() {
  wireBookmarkToggle();
  wireQuizQuestions();
  hydrateSavedQuizState();
  initSlideProgression();
  maybeMarkLessonComplete();
  updateLessonStatusPill();
}

function wireBookmarkToggle() {
  const button = document.getElementById('bookmark-toggle');
  if (!button || !LESSON_ID) return;

  syncBookmarkButton(button);
  button.addEventListener('click', () => {
    const set = new Set(state.bookmarkedLessonIds);
    if (set.has(LESSON_ID)) {
      set.delete(LESSON_ID);
    } else {
      set.add(LESSON_ID);
    }
    state.bookmarkedLessonIds = Array.from(set);
    saveState();
    syncBookmarkButton(button);
  });
}

function syncBookmarkButton(button) {
  const saved = state.bookmarkedLessonIds.includes(LESSON_ID);
  button.setAttribute('aria-pressed', String(saved));
  button.textContent = saved ? 'Saved for review' : 'Save lesson';
}

function wireQuizQuestions() {
  document.querySelectorAll('.quiz-question').forEach((questionEl) => {
    const questionId = questionEl.dataset.questionId;
    const options = Array.from(questionEl.querySelectorAll('.quiz-option'));
    options.forEach((option, index) => {
      option.addEventListener('click', () => answerQuestion(questionEl, questionId, index));
    });
  });
}

function answerQuestion(questionEl, questionId, selectedIndex) {
  if (!LESSON_ID || !questionId) return;
  const lessonAnswers = state.answersByLessonId[LESSON_ID] || {};
  if (lessonAnswers[questionId] !== undefined) return;

  lessonAnswers[questionId] = selectedIndex;
  state.answersByLessonId[LESSON_ID] = lessonAnswers;
  renderQuestionState(questionEl, selectedIndex);
  maybeMarkLessonComplete();
  saveState();
}

function hydrateSavedQuizState() {
  if (!LESSON_ID) return;
  const savedAnswers = state.answersByLessonId[LESSON_ID] || {};
  document.querySelectorAll('.quiz-question').forEach((questionEl) => {
    const questionId = questionEl.dataset.questionId;
    if (savedAnswers[questionId] !== undefined) {
      renderQuestionState(questionEl, savedAnswers[questionId]);
    }
  });
}

function renderQuestionState(questionEl, selectedIndex) {
  const options = Array.from(questionEl.querySelectorAll('.quiz-option'));
  const feedback = questionEl.querySelector('.quiz-feedback');
  const selected = options[selectedIndex];
  const isCorrect = selected?.dataset.correct === 'true';

  options.forEach((option) => option.classList.add('dimmed', 'selected'));
  if (selected) {
    selected.classList.remove('dimmed');
    selected.classList.add(isCorrect ? 'correct' : 'incorrect');
  }

  options.forEach((option) => {
    if (option.dataset.correct === 'true') {
      option.classList.remove('dimmed');
      option.classList.add('correct');
    }
  });

  if (feedback) {
    feedback.textContent = selected?.dataset.feedback || (isCorrect ? 'Correct.' : 'Not quite.');
    feedback.className = `quiz-feedback show ${isCorrect ? 'correct' : 'incorrect'}`;
  }
}

function maybeMarkLessonComplete() {
  if (!LESSON_ID) return;
  const answeredCount = Object.keys(state.answersByLessonId[LESSON_ID] || {}).length;
  const questionCount = document.querySelectorAll('.quiz-question').length;
  if (questionCount && answeredCount >= questionCount) {
    const completed = new Set(state.completedLessonIds);
    completed.add(LESSON_ID);
    state.completedLessonIds = Array.from(completed);
    updateLessonStatusPill();
  }
}

function updateLessonStatusPill() {
  const pill = document.getElementById('lesson-status-pill');
  if (!pill || !LESSON_ID) return;
  const complete = state.completedLessonIds.includes(LESSON_ID);
  pill.textContent = complete ? 'Completed' : 'Not completed yet';
}

function initSlideProgression() {
  const slidesContainer = document.getElementById('lesson-slides');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const nextBtn = document.getElementById('slide-next-btn');
  const prevBtn = document.getElementById('slide-prev-btn');
  const controls = document.getElementById('slide-nav-controls');
  const footer = document.querySelector('.nav-footer');
  if (!slidesContainer || !slides.length) return;

  // Wrap the slides container to hide overflow and enable sliding
  if (!slidesContainer.parentElement.classList.contains('lesson-slides-wrap')) {
    const wrap = document.createElement('div');
    wrap.className = 'lesson-slides-wrap';
    slidesContainer.parentNode.insertBefore(wrap, slidesContainer);
    wrap.appendChild(slidesContainer);
  }

  let currentSlide = 0;
  
  if (footer) footer.style.display = 'none';

  function showSlide(index) {
    currentSlide = index;
    slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;

    slides.forEach((slide, i) => {
      if (i === currentSlide) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    if (prevBtn) {
      prevBtn.style.display = currentSlide > 0 ? 'inline-block' : 'none';
    }

    if (currentSlide < slides.length - 1) {
      if (controls) controls.classList.add('active');
      if (nextBtn) nextBtn.style.display = 'inline-block';
      if (footer) footer.style.display = 'none';
    } else {
      // Last slide (Self-check)
      if (nextBtn) nextBtn.style.display = 'none';
      if (footer) footer.style.display = 'flex';
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentSlide < slides.length - 1) {
        showSlide(currentSlide + 1);
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentSlide > 0) {
        showSlide(currentSlide - 1);
      }
    });
  }

  showSlide(0);
}
