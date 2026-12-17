window.DLA_STORE = (function () {
  const STORAGE_KEY = 'dla_academy_state_v1';

  const DEFAULT_STATE = {
    version: 1,
    guestProfile: {
      name: 'Learner',
      goal: 'Complete Security Training',
      syncStatus: 'local-guest'
    },
    preferences: {
      language: 'en',
      theme: 'light',
      readerTheme: 'light',
      readerFontSize: 17,
      autoCompleteOnScroll: false
    },
    enrolledCourses: ['security-guard-training'],
    completedChapters: {
      'security-guard-training': []
    },
    completedAppendices: {
      'security-guard-training': []
    },
    bookmarks: {
      chapters: [],
      library: []
    },
    recentlyViewed: [],
    lastLesson: {
      courseId: 'security-guard-training',
      chapterNum: 1,
      updatedAt: null
    }
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeDeep(target, source) {
    const out = clone(target);
    if (!source || typeof source !== 'object') return out;
    Object.keys(source).forEach((key) => {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        out[key] = mergeDeep(out[key] || {}, source[key]);
      } else {
        out[key] = source[key];
      }
    });
    return out;
  }

  let state = loadState();
  const listeners = new Set();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_STATE);
      const loaded = mergeDeep(DEFAULT_STATE, JSON.parse(raw));
      const securityId = (id) => typeof id === 'string' && id.startsWith('security-');
      loaded.enrolledCourses = (loaded.enrolledCourses || []).filter(securityId);
      loaded.completedChapters = Object.fromEntries(Object.entries(loaded.completedChapters || {}).filter(([id]) => securityId(id)));
      loaded.completedAppendices = Object.fromEntries(Object.entries(loaded.completedAppendices || {}).filter(([id]) => securityId(id)));
      loaded.recentlyViewed = (loaded.recentlyViewed || []).filter((item) => securityId(item.courseId));
      loaded.bookmarks.chapters = (loaded.bookmarks.chapters || []).filter((key) => securityId(key.split(':')[0]));
      loaded.bookmarks.library = [];
      if (!securityId(loaded.lastLesson && loaded.lastLesson.courseId)) {
        loaded.lastLesson = clone(DEFAULT_STATE.lastLesson);
      }
      if (!loaded.enrolledCourses.length) loaded.enrolledCourses = ['security-guard-training'];
      return loaded;
    } catch {
      return clone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
    listeners.forEach((fn) => {
      try {
        fn(state);
      } catch {
        // Ignore subscriber errors
      }
    });
  }

  return {
    getState() {
      return state;
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    setLanguage(lang) {
      if (!['en', 'hi', 'mr'].includes(lang)) return;
      state.preferences.language = lang;
      saveState();
    },
    setTheme(theme) {
      if (!['light', 'dark', 'system'].includes(theme)) return;
      state.preferences.theme = theme;
      saveState();
    },
    setReaderTheme(readerTheme) {
      if (!['light', 'cream', 'dark'].includes(readerTheme)) return;
      state.preferences.readerTheme = readerTheme;
      saveState();
    },
    setReaderFontSize(size) {
      const clamped = Math.max(14, Math.min(22, Number(size) || 17));
      state.preferences.readerFontSize = clamped;
      saveState();
    },
    updateProfile(name, goal) {
      state.guestProfile.name = (name || 'Learner').trim().slice(0, 48) || 'Learner';
      state.guestProfile.goal = (goal || '').trim().slice(0, 120);
      saveState();
    },
    enrollCourse(courseId) {
      if (!state.enrolledCourses.includes(courseId)) {
        state.enrolledCourses.push(courseId);
        saveState();
      }
    },
    isChapterCompleted(courseId, chapterNum) {
      const list = state.completedChapters[courseId] || [];
      return list.includes(Number(chapterNum));
    },
    toggleChapterCompleted(courseId, chapterNum, forceState) {
      const num = Number(chapterNum);
      if (!state.completedChapters[courseId]) state.completedChapters[courseId] = [];
      const list = state.completedChapters[courseId];
      const exists = list.includes(num);
      const next = typeof forceState === 'boolean' ? forceState : !exists;
      if (next && !exists) {
        list.push(num);
        list.sort((a, b) => a - b);
      } else if (!next && exists) {
        state.completedChapters[courseId] = list.filter((n) => n !== num);
      }
      if (!state.enrolledCourses.includes(courseId)) {
        state.enrolledCourses.push(courseId);
      }
      saveState();
      return next;
    },
    isChapterBookmarked(courseId, chapterNum) {
      const key = `${courseId}:${chapterNum}`;
      return state.bookmarks.chapters.includes(key);
    },
    toggleChapterBookmark(courseId, chapterNum) {
      const key = `${courseId}:${chapterNum}`;
      const exists = state.bookmarks.chapters.includes(key);
      if (exists) {
        state.bookmarks.chapters = state.bookmarks.chapters.filter((k) => k !== key);
      } else {
        state.bookmarks.chapters.unshift(key);
      }
      saveState();
      return !exists;
    },
    isLibraryBookmarked(itemId) {
      return state.bookmarks.library.includes(itemId);
    },
    toggleLibraryBookmark(itemId) {
      const exists = state.bookmarks.library.includes(itemId);
      if (exists) {
        state.bookmarks.library = state.bookmarks.library.filter((id) => id !== itemId);
      } else {
        state.bookmarks.library.unshift(itemId);
      }
      saveState();
      return !exists;
    },
    recordLessonView(courseId, chapterNum, title) {
      const num = Number(chapterNum);
      if (!state.enrolledCourses.includes(courseId)) {
        state.enrolledCourses.push(courseId);
      }
      state.lastLesson = {
        courseId,
        chapterNum: num,
        updatedAt: new Date().toISOString()
      };
      const entry = {
        courseId,
        chapterNum: num,
        title,
        viewedAt: new Date().toISOString()
      };
      state.recentlyViewed = [
        entry,
        ...state.recentlyViewed.filter(
          (item) => !(item.courseId === courseId && Number(item.chapterNum) === num)
        )
      ].slice(0, 12);
      saveState();
    },
    exportProgress() {
      return JSON.stringify(state, null, 2);
    },
    resetProgress() {
      const preservedLang = state.preferences.language;
      const preservedTheme = state.preferences.theme;
      state = clone(DEFAULT_STATE);
      state.preferences.language = preservedLang;
      state.preferences.theme = preservedTheme;
      saveState();
    }
  };
})();
