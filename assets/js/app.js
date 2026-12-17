(function () {
  const store = window.DLA_STORE;
  const catalog = window.DLA_CATALOG;
  const i18nAll = window.DLA_I18N;
  const coursesData = window.DLA_COURSES_DATA || {};

  const appRoot = document.getElementById('app-root');
  const topBarAction = document.getElementById('top-bar-action');
  const bottomNav = document.getElementById('bottom-nav');
  const desktopNav = document.getElementById('desktop-nav');
  const modalLayer = document.getElementById('modal-layer');

  let deferredInstallPrompt = null;
  let isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  let searchQuery = '';
  let homeCategory = 'all';
  let coursesCategory = 'all';
  let libraryTypeFilter = 'all';
  let libraryAccessFilter = 'all';
  let openPartId = 1;
  let confirmResetPending = false;
  let activeSpeech = null;
  let speechPlaying = false;
  let speechRate = 1;
  let scrollHandler = null;

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function t(key) {
    const lang = store.getState().preferences.language || 'en';
    return (i18nAll[lang] && i18nAll[lang][key]) || i18nAll.en[key] || key;
  }

  function getCategoryLabel(cat) {
    const lang = store.getState().preferences.language || 'en';
    return (cat.label && (cat.label[lang] || cat.label.en)) || cat.id;
  }

  function showToast(msg) {
    const existing = document.querySelector('.toast-msg');
    if (existing) existing.remove();
    const el = document.createElement('div');
    el.className = 'toast-msg';
    el.setAttribute('role', 'status');
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function applyTheme() {
    const pref = store.getState().preferences.theme || 'light';
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = pref === 'dark' || (pref === 'system' && prefersDark);
    document.documentElement.classList.toggle('dark', isDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#0b121e' : '#101a2b');
  }

  function getCourseProgress(courseId) {
    const course = coursesData[courseId];
    if (!course) return { completed: 0, total: 0, percent: 0 };
    const completed = (store.getState().completedChapters[courseId] || []).length;
    const total = course.totalChapters || course.chapters.length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percent };
  }

  function parseRoute() {
    const rawHash = (window.location.hash || '#home').replace(/^#/, '');
    const parts = rawHash.split('/').filter(Boolean);
    const view = parts[0] || 'home';
    if (view === 'course' && parts[1]) return { view: 'course', courseId: parts[1] };
    if (view === 'lesson' && parts[1] && parts[2]) {
      return { view: 'lesson', courseId: parts[1], chapterNum: Number(parts[2]) || 1 };
    }
    if (view === 'appendix' && parts[1] && parts[2]) {
      return { view: 'appendix', courseId: parts[1], appendixId: parts[2] };
    }
    if (['home', 'courses', 'my-learning', 'library', 'profile'].includes(view)) {
      return { view };
    }
    return { view: 'home' };
  }

  function navigate(hash) {
    const target = hash.startsWith('#') ? hash : `#${hash}`;
    if (window.location.hash === target) {
      render();
    } else {
      window.location.hash = target;
    }
  }

  function icons(name) {
    const map = {
      home: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
      courses: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
      learning: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
      library: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/></svg>',
      profile: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>',
      search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
      bookmark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
      bookmarkFill: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
      check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg>',
      back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>',
      menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
      download: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
      chevronDown: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>',
      play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
      pause: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
      close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
    };
    return map[name] || '';
  }

  function updateNavChrome(route) {
    const activeTab =
      route.view === 'course' || route.view === 'lesson' || route.view === 'appendix'
        ? 'courses'
        : route.view;

    const tabs = [
      { id: 'home', label: t('navHome'), icon: 'home' },
      { id: 'courses', label: t('navCourses'), icon: 'courses' },
      { id: 'my-learning', label: t('navMyLearning'), icon: 'learning' },
      { id: 'library', label: t('navLibrary'), icon: 'library' },
      { id: 'profile', label: t('navProfile'), icon: 'profile' }
    ];

    if (desktopNav) {
      desktopNav.innerHTML = tabs
        .map(
          (tab) =>
            `<button type="button" class="desktop-nav-btn ${activeTab === tab.id ? 'active' : ''}" data-nav="${tab.id}">${escapeHtml(tab.label)}</button>`
        )
        .join('');
    }

    if (bottomNav) {
      bottomNav.innerHTML = `<div class="bottom-nav-grid">${tabs
        .map(
          (tab) =>
            `<button type="button" class="bottom-tab ${activeTab === tab.id ? 'active' : ''}" data-nav="${tab.id}" aria-label="${escapeHtml(tab.label)}">
              <span class="bottom-tab-pill">${icons(tab.icon)}</span>
              <span class="bottom-tab-label">${escapeHtml(tab.label)}</span>
            </button>`
        )
        .join('')}</div>`;
    }

    if (topBarAction) {
      if (deferredInstallPrompt && !isStandalone) {
        topBarAction.innerHTML = `<button type="button" class="btn-primary-sm" id="header-install-btn">${icons('download')}<span>${escapeHtml(t('installApp'))}</span></button>`;
      } else {
        const last = store.getState().lastLesson;
        topBarAction.innerHTML = `<button type="button" class="btn-primary-sm" data-open-lesson="${escapeHtml(last.courseId)}:${last.chapterNum}">${escapeHtml(t('resumeBtn'))}</button>`;
      }
    }

    const brandWordmark = document.getElementById('brand-wordmark');
    if (brandWordmark) brandWordmark.textContent = t('brandTitle');
  }

  function renderCourseCard(course) {
    const isAvailable = course.status === 'available';
    const progress = isAvailable ? getCourseProgress(course.id) : null;
    const glyph =
      course.id === 'google-news-mastery'
        ? 'GN'
        : course.id === 'ai-mastery'
        ? 'AI'
        : course.id === 'web-development'
        ? '&lt;/&gt;'
        : course.id === 'digital-marketing'
        ? '↗'
        : course.id === 'security-training'
        ? '✓'
        : 'B';

    return `
      <article class="course-card" tabindex="0" role="button" data-open-course="${escapeHtml(course.id)}">
        <div class="course-art ${escapeHtml(course.visualClass)}">
          <span class="course-art-kicker">${escapeHtml(course.kicker)}</span>
          <div class="course-art-glyph" aria-hidden="true">${glyph}</div>
          <div class="course-art-title">${escapeHtml(course.title)}</div>
        </div>
        <div class="course-body-pad">
          <div class="meta-line">
            <strong>${escapeHtml(isAvailable ? t('availableNow') : t('comingSoon'))}</strong>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(course.language)}</span>
            <span aria-hidden="true">·</span>
            <span class="tabular-nums">${course.totalChapters} ${escapeHtml(t('chaptersLabel'))}</span>
          </div>
          <h3 class="course-card-title">${escapeHtml(course.title)}</h3>
          <p class="course-card-desc">${escapeHtml(course.description)}</p>
          ${
            progress
              ? `<div class="progress-track" aria-label="Course progress"><div class="progress-fill" style="width:${progress.percent}%"></div></div>`
              : ''
          }
          <div class="course-card-footer">
            <span>${
              isAvailable
                ? `${progress.completed}/${progress.total} ${escapeHtml(t('completedLabel'))}`
                : `${course.totalParts} ${escapeHtml(t('partsLabel'))} · ${escapeHtml(course.estimatedHours)}`
            }</span>
            <span>${isAvailable ? 'Open Course →' : 'View Syllabus →'}</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderHome() {
    const state = store.getState();
    const gnews = coursesData['google-news-mastery'];
    const last = state.lastLesson || { courseId: 'google-news-mastery', chapterNum: 1 };
    const lastCh = gnews.chapters.find((c) => c.num === Number(last.chapterNum)) || gnews.chapters[0];
    const progress = getCourseProgress('google-news-mastery');

    const query = searchQuery.trim().toLowerCase();
    let searchResultsHtml = '';
    if (query) {
      const matchedCourses = catalog.courses.filter(
        (c) =>
          c.title.toLowerCase().includes(query) ||
          c.description.toLowerCase().includes(query) ||
          c.subtitle.toLowerCase().includes(query)
      );
      const matchedChapters = gnews.chapters
        .filter(
          (ch) =>
            ch.title.toLowerCase().includes(query) ||
            ch.partTitle.toLowerCase().includes(query) ||
            ch.focus.toLowerCase().includes(query) ||
            String(ch.num) === query
        )
        .slice(0, 8);
      const matchedLibrary = catalog.library.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      );

      searchResultsHtml = `
        <section class="section-block">
          <div class="section-header">
            <h2 class="section-title">Search Results</h2>
            <span class="meta-line tabular-nums">${matchedCourses.length + matchedChapters.length + matchedLibrary.length} matches</span>
          </div>
          ${
            matchedCourses.length + matchedChapters.length + matchedLibrary.length === 0
              ? `<div class="surface-card" style="padding:20px;color:var(--ink-muted)">${escapeHtml(t('noResults'))}</div>`
              : `<div class="surface-card">
                  ${matchedCourses
                    .map(
                      (c) => `<button type="button" class="list-row" data-open-course="${escapeHtml(c.id)}">
                        <span class="row-badge">${escapeHtml(c.number)}</span>
                        <span class="row-content">
                          <span class="row-title">${escapeHtml(c.title)}</span>
                          <span class="meta-line">Course · ${escapeHtml(c.subtitle)}</span>
                        </span>
                      </button>`
                    )
                    .join('')}
                  ${matchedChapters
                    .map(
                      (ch) => `<button type="button" class="list-row" data-open-lesson="google-news-mastery:${ch.num}">
                        <span class="row-badge tabular-nums">${String(ch.num).padStart(2, '0')}</span>
                        <span class="row-content">
                          <span class="row-title">${escapeHtml(ch.title)}</span>
                          <span class="meta-line">Google News Mastery · ${escapeHtml(ch.partTitle)}</span>
                        </span>
                      </button>`
                    )
                    .join('')}
                  ${matchedLibrary
                    .map(
                      (item) => `<button type="button" class="list-row" data-open-library="${escapeHtml(item.id)}">
                        <span class="row-badge">LIB</span>
                        <span class="row-content">
                          <span class="row-title">${escapeHtml(item.title)}</span>
                          <span class="meta-line">${escapeHtml(item.typeLabel)} · ${escapeHtml(item.access === 'free' ? t('freeLabel') : t('premiumLabel'))}</span>
                        </span>
                      </button>`
                    )
                    .join('')}
                </div>`
          }
        </section>
      `;
    }

    const filteredCourses =
      homeCategory === 'all'
        ? catalog.courses
        : catalog.courses.filter((c) => c.category === homeCategory);

    const recentChapters = [gnews.chapters[0], gnews.chapters[13], gnews.chapters[27], gnews.chapters[34], gnews.chapters[68]];
    const previewLibrary = catalog.library.slice(0, 3);

    return `
      <div class="view-enter">
        <section class="hero-dashboard">
          <div>
            <div class="hero-kicker">${escapeHtml(t('welcomeTag'))}</div>
            <h1 class="hero-title">${escapeHtml(t('welcomeHeadline'))}</h1>
            <p class="hero-subtitle">Welcome back, <strong>${escapeHtml(state.guestProfile.name)}</strong>. ${escapeHtml(t('welcomeSub'))}</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div class="surface-card" style="background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.14);padding:16px;color:#fff;">
              <div class="meta-line" style="color:#d5ad68;"><strong>PRIORITY HANDBOOK</strong> · 11 PARTS · 90 CHAPTERS</div>
              <div style="font-family:var(--font-display);font-weight:800;font-size:18px;margin:6px 0;">Google News Mastery</div>
              <div style="font-size:13px;color:#cbd5e1;margin-bottom:12px;">${escapeHtml(gnews.subtitle)} · ${progress.completed}/${progress.total} ${escapeHtml(t('completedLabel'))}</div>
              <button type="button" class="btn-gold" style="width:100%;" data-open-course="google-news-mastery">
                ${progress.completed > 0 ? escapeHtml(t('continueLearning')) : escapeHtml(t('startLearningBtn'))} →
              </button>
            </div>
          </div>
        </section>

        <section class="section-block">
          <div class="search-box">
            ${icons('search')}
            <input type="search" id="home-search-input" class="search-input" value="${escapeHtml(searchQuery)}" placeholder="${escapeHtml(t('searchPlaceholder'))}" aria-label="${escapeHtml(t('searchPlaceholder'))}">
            ${searchQuery ? `<button type="button" class="search-clear" id="clear-search-btn" aria-label="Clear search">${icons('close')}</button>` : ''}
          </div>
        </section>

        ${searchResultsHtml}

        <section class="continue-card">
          <div class="continue-top">
            <div>
              <div class="meta-line"><strong>${escapeHtml(t('continueLearning'))}</strong> · Google News Mastery</div>
              <h2 style="font-family:var(--font-display);font-weight:800;font-size:17px;margin:6px 0 4px;">
                ${String(lastCh.num).padStart(2, '0')}. ${escapeHtml(lastCh.title)}
              </h2>
              <div class="meta-line">${escapeHtml(lastCh.partCode)} · ${escapeHtml(lastCh.partTitle)} · ${lastCh.minutes} min read</div>
            </div>
            <span class="meta-line tabular-nums"><strong>${progress.percent}%</strong></span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${progress.percent}%"></div></div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-primary-sm" data-open-lesson="google-news-mastery:${lastCh.num}">${escapeHtml(t('resumeBtn'))} →</button>
            <button type="button" class="btn-outline" data-open-course="google-news-mastery">All 90 Chapters</button>
          </div>
        </section>

        <section class="section-block">
          <div class="section-header">
            <div>
              <h2 class="section-title">${escapeHtml(t('categoriesTitle'))}</h2>
            </div>
            <button type="button" class="text-action-btn" data-nav="courses">${escapeHtml(t('exploreAll'))} →</button>
          </div>
          <div class="filter-bar" role="tablist" aria-label="${escapeHtml(t('categoriesTitle'))}">
            ${catalog.categories
              .map(
                (cat) => `<button type="button" class="filter-btn ${homeCategory === cat.id ? 'active' : ''}" data-home-cat="${escapeHtml(cat.id)}">${escapeHtml(getCategoryLabel(cat))}</button>`
              )
              .join('')}
          </div>
          <div class="section-header" style="margin-top:6px;">
            <div>
              <h3 class="section-title">${homeCategory === 'all' ? escapeHtml(t('featuredCourses')) + ' & ' + escapeHtml(t('recommendedCourses')) : escapeHtml(getCategoryLabel(catalog.categories.find((c) => c.id === homeCategory)))}</h3>
            </div>
          </div>
          <div class="card-grid">
            ${filteredCourses.map(renderCourseCard).join('')}
          </div>
        </section>

        <section class="section-block">
          <div class="section-header">
            <div>
              <h2 class="section-title">${escapeHtml(t('recentLessons'))}</h2>
              <p class="section-desc">Jump straight into distraction-free reading</p>
            </div>
            <button type="button" class="text-action-btn" data-open-course="google-news-mastery">${escapeHtml(t('exploreAll'))} →</button>
          </div>
          <div class="surface-card">
            ${recentChapters
              .map((ch) => {
                const done = store.isChapterCompleted('google-news-mastery', ch.num);
                return `
                  <button type="button" class="list-row" data-open-lesson="google-news-mastery:${ch.num}">
                    <span class="row-badge tabular-nums ${done ? 'done' : ''}">${done ? icons('check') : String(ch.num).padStart(2, '0')}</span>
                    <span class="row-content">
                      <span class="row-title">${escapeHtml(ch.title)}</span>
                      <span class="meta-line">${escapeHtml(ch.partCode)} · ${escapeHtml(ch.partTitle)} · ${ch.minutes} min</span>
                    </span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </section>

        <section class="section-block">
          <div class="section-header">
            <div>
              <h2 class="section-title">${escapeHtml(t('libraryPreviewTitle'))}</h2>
            </div>
            <button type="button" class="text-action-btn" data-nav="library">${escapeHtml(t('exploreAll'))} →</button>
          </div>
          <div class="surface-card">
            ${previewLibrary
              .map(
                (item) => `<button type="button" class="list-row" data-open-library="${escapeHtml(item.id)}">
                  <span class="row-badge">${item.type === 'audio' ? icons('play') : 'DOC'}</span>
                  <span class="row-content">
                    <span class="row-title">${escapeHtml(item.title)}</span>
                    <span class="meta-line"><strong>${escapeHtml(item.access === 'free' ? t('freeLabel') : t('premiumLabel'))}</strong> · ${escapeHtml(item.typeLabel)} · ${escapeHtml(item.meta)}</span>
                  </span>
                </button>`
              )
              .join('')}
          </div>
        </section>

        <section class="section-block">
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(t('announcementsTitle'))}</h2>
          </div>
          <div class="card-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));">
            ${catalog.announcements
              .map(
                (ann) => `<article class="surface-card" style="padding:18px;">
                  <div class="meta-line"><strong>${escapeHtml(ann.date)}</strong></div>
                  <h3 style="font-family:var(--font-display);font-weight:800;font-size:16px;margin:8px 0 6px;">${escapeHtml(ann.title)}</h3>
                  <p style="font-size:13px;color:var(--ink-muted);margin:0;">${escapeHtml(ann.body)}</p>
                </article>`
              )
              .join('')}
          </div>
        </section>
      </div>
    `;
  }

  function renderCourses() {
    const filtered =
      coursesCategory === 'all'
        ? catalog.courses
        : catalog.courses.filter((c) => c.category === coursesCategory);

    return `
      <div class="view-enter">
        <div class="section-header">
          <div>
            <h1 class="section-title" style="font-size:clamp(22px,3.2vw,28px);">${escapeHtml(t('coursesTitle'))}</h1>
            <p class="section-desc">${escapeHtml(t('coursesSub'))}</p>
          </div>
        </div>
        <div class="filter-bar">
          ${catalog.categories
            .map(
              (cat) => `<button type="button" class="filter-btn ${coursesCategory === cat.id ? 'active' : ''}" data-courses-cat="${escapeHtml(cat.id)}">${escapeHtml(getCategoryLabel(cat))}</button>`
            )
            .join('')}
        </div>
        <div class="card-grid">
          ${filtered.map(renderCourseCard).join('')}
        </div>
      </div>
    `;
  }

  function renderCourseDetail(courseId) {
    const catalogCourse = catalog.courses.find((c) => c.id === courseId);
    const fullCourse = coursesData[courseId];

    if (!catalogCourse) {
      return `<div class="view-enter"><button type="button" class="back-btn light-surface" data-nav="courses">${icons('back')} Back to Courses</button><p>Course not found.</p></div>`;
    }

    if (!fullCourse) {
      return `
        <div class="view-enter">
          <div class="course-hero-card">
            <button type="button" class="back-btn" data-nav="courses">${icons('back')} ${escapeHtml(t('navCourses'))}</button>
            <div>
              <div class="meta-line" style="color:#d5ad68;"><strong>${escapeHtml(t('comingSoon'))}</strong> · ${escapeHtml(catalogCourse.language)} · ${catalogCourse.totalChapters} Planned Chapters</div>
              <h1 style="font-family:var(--font-display);font-weight:800;font-size:clamp(24px,4vw,34px);margin:8px 0;">${escapeHtml(catalogCourse.title)}</h1>
              <p style="color:#cbd5e1;margin:0;max-width:65ch;">${escapeHtml(catalogCourse.description)}</p>
            </div>
          </div>
          <div class="section-block">
            <h2 class="section-title" style="margin-bottom:12px;">Planned Curriculum Modules</h2>
            <div class="surface-card">
              ${(catalogCourse.plannedLessons || []).length
                ? (catalogCourse.plannedLessons || []).map((part, partIdx) => `
                    <section style="padding:16px;border-bottom:1px solid var(--border-subtle);">
                      <div class="meta-line"><strong>PART ${String(partIdx + 1).padStart(2, '0')}</strong> · ${(part.lessons || []).length} Lessons</div>
                      <h3 style="font-size:15px;font-weight:800;margin:6px 0 10px;">${escapeHtml(part.title)}</h3>
                      <ol style="margin:0;padding-left:22px;display:grid;gap:7px;">
                        ${(part.lessons || []).map((lesson) => `<li style="font-size:13px;color:var(--ink-muted);">${escapeHtml(lesson)}</li>`).join('')}
                      </ol>
                    </section>`).join('')
                : (catalogCourse.plannedModules || []).map(
                    (mod, idx) => `<div class="list-row" style="cursor:default;">
                      <span class="row-badge tabular-nums">${String(idx + 1).padStart(2, '0')}</span>
                      <span class="row-content">
                        <span class="row-title wrap">${escapeHtml(mod)}</span>
                        <span class="meta-line">Upcoming Module · Planned release</span>
                      </span>
                    </div>`
                  ).join('')}
            </div>
          </div>
        </div>
      `;
    }

    const state = store.getState();
    const progress = getCourseProgress(courseId);
    const lastChNum =
      state.lastLesson && state.lastLesson.courseId === courseId ? state.lastLesson.chapterNum : 1;

    return `
      <div class="view-enter">
        <div class="course-hero-card">
          <button type="button" class="back-btn" data-nav="courses">${icons('back')} ${escapeHtml(t('navCourses'))}</button>
          <div>
            <div class="meta-line" style="color:#d5ad68;">
              <strong>PROFESSIONAL TRAINING PROGRAMME</strong> · ${fullCourse.totalParts} ${escapeHtml(t('partsLabel'))} · ${fullCourse.totalChapters} Lessons · ${fullCourse.totalAppendices} Appendices
            </div>
            <h1 style="font-family:var(--font-display);font-weight:800;font-size:clamp(26px,4.5vw,38px);margin:10px 0 8px;">${escapeHtml(fullCourse.title)}</h1>
            <p style="color:#d2dae6;margin:0 0 12px;max-width:68ch;">${escapeHtml(fullCourse.description)}</p>
            <p style="color:#9fb0c7;font-size:13px;margin:0;max-width:68ch;">${escapeHtml(fullCourse.overviewEnglish)}</p>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px;color:#e2e8f0;">
              <span>Course Progress</span>
              <span class="tabular-nums"><strong>${progress.completed}/${progress.total}</strong> (${progress.percent}%)</span>
            </div>
            <div class="progress-track" style="background:rgba(255,255,255,0.16);">
              <div class="progress-fill" style="width:${progress.percent}%"></div>
            </div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-gold" data-open-lesson="${escapeHtml(courseId)}:${lastChNum}">
              ${progress.completed > 0 ? `${escapeHtml(t('resumeBtn'))} (Ch. ${String(lastChNum).padStart(2, '0')})` : `${escapeHtml(t('startLearningBtn'))} (Ch. 01)`} →
            </button>
          </div>
        </div>

        <section class="section-block">
          <div class="section-header">
            <div>
              <h2 class="section-title">Course Curriculum (${fullCourse.totalParts} Parts · ${fullCourse.totalChapters} Lessons)</h2>
              <p class="section-desc">Explore the parts and lessons in this course.</p>
            </div>
          </div>
          ${fullCourse.parts
            .map((part) => {
              const partCompleted = part.chapters.filter((ch) =>
                store.isChapterCompleted(courseId, ch.num)
              ).length;
              const isOpen = openPartId === part.id;
              return `
                <div class="part-accordion ${isOpen ? 'open' : ''}">
                  <button type="button" class="part-trigger" data-toggle-part="${part.id}" aria-expanded="${isOpen}">
                    <div style="min-width:0;flex:1;">
                      <div class="meta-line">
                        <strong>${escapeHtml(part.code)}</strong>
                        <span>·</span>
                        <span>${escapeHtml(part.range)}</span>
                        <span>·</span>
                        <span class="tabular-nums">${partCompleted}/${part.chapters.length} ${escapeHtml(t('completedLabel'))}</span>
                      </div>
                      <div class="part-trigger-title">${escapeHtml(part.title)}</div>
                      <p class="part-trigger-desc">${escapeHtml(part.description)}</p>
                    </div>
                    <span style="flex-shrink:0;transform:rotate(${isOpen ? '180deg' : '0deg'});transition:transform 180ms;">${icons('chevronDown')}</span>
                  </button>
                  <div class="part-chapters">
                    ${part.chapters
                      .map((ch) => {
                        const done = store.isChapterCompleted(courseId, ch.num);
                        const bookmarked = store.isChapterBookmarked(courseId, ch.num);
                        return `
                          <div class="chapter-row">
                            <button type="button" class="chapter-open-btn" data-open-lesson="${escapeHtml(courseId)}:${ch.num}">
                              <span class="row-badge tabular-nums ${done ? 'done' : ''}">${done ? icons('check') : String(ch.num).padStart(2, '0')}</span>
                              <span class="row-content">
                                <span class="row-title wrap">${escapeHtml(ch.title)}</span>
                                <span class="meta-line">प्रकरण ${String(ch.num).padStart(2, '0')} · ${ch.minutes} min read</span>
                              </span>
                            </button>
                            <button type="button" class="icon-btn" data-toggle-ch-bookmark="${escapeHtml(courseId)}:${ch.num}" aria-label="Bookmark chapter ${ch.num}" style="color:${bookmarked ? 'var(--gold-deep)' : 'var(--ink-muted)'};">
                              ${bookmarked ? icons('bookmarkFill') : icons('bookmark')}
                            </button>
                          </div>
                        `;
                      })
                      .join('')}
                  </div>
                </div>
              `;
            })
            .join('')}
        </section>

        <section class="section-block">
          <div class="section-header">
            <h2 class="section-title">उपयुक्त परिशिष्टे (Appendices)</h2>
          </div>
          <div class="surface-card">
            ${fullCourse.appendices
              .map(
                (appx) => `<button type="button" class="list-row" data-open-appendix="${escapeHtml(courseId)}:${escapeHtml(appx.id)}">
                  <span class="row-badge">APP</span>
                  <span class="row-content">
                    <span class="row-title wrap">${escapeHtml(appx.code)}: ${escapeHtml(appx.title)}</span>
                    <span class="meta-line">${appx.minutes} min read</span>
                  </span>
                </button>`
              )
              .join('')}
          </div>
        </section>
      </div>
    `;
  }

  function renderReader(route) {
    const course = coursesData[route.courseId];
    if (!course) return renderCourses();
    const state = store.getState();

    let item = null;
    let isAppendix = false;
    let prevTarget = null;
    let nextTarget = null;

    if (route.view === 'appendix') {
      isAppendix = true;
      const idx = course.appendices.findIndex((a) => a.id === route.appendixId);
      item = course.appendices[idx >= 0 ? idx : 0];
      if (idx > 0) prevTarget = `appendix/${course.id}/${course.appendices[idx - 1].id}`;
      else prevTarget = `lesson/${course.id}/90`;
      if (idx < course.appendices.length - 1) nextTarget = `appendix/${course.id}/${course.appendices[idx + 1].id}`;
    } else {
      const chNum = Math.max(1, Math.min(course.chapters.length, route.chapterNum));
      item = course.chapters.find((c) => c.num === chNum) || course.chapters[0];
      if (chNum > 1) prevTarget = `lesson/${course.id}/${chNum - 1}`;
      if (chNum < course.chapters.length) nextTarget = `lesson/${course.id}/${chNum + 1}`;
      else if (course.appendices && course.appendices.length) nextTarget = `appendix/${course.id}/${course.appendices[0].id}`;
    }

    const done = !isAppendix && store.isChapterCompleted(course.id, item.num);
    const bookmarked = !isAppendix && store.isChapterBookmarked(course.id, item.num);
    const readerTheme = state.preferences.readerTheme || 'light';
    const fontSize = state.preferences.readerFontSize || 17;

    return `
      <div class="reader-shell" data-reader-theme="${escapeHtml(readerTheme)}" style="--reader-font-size:${fontSize}px;">
        <div class="reader-progress-bar" id="reader-scroll-progress"></div>
        <header class="reader-topbar">
          <button type="button" class="icon-btn" data-open-course="${escapeHtml(course.id)}" aria-label="Back to course">
            ${icons('back')}
          </button>
          <div class="reader-topbar-title">
            ${isAppendix ? escapeHtml(item.code) : `Ch. ${String(item.num).padStart(2, '0')} · ${escapeHtml(item.partTitle)}`}
          </div>
          <button type="button" class="icon-btn" id="reader-toc-btn" aria-label="Table of Contents">
            ${icons('menu')}
          </button>
          <button type="button" class="icon-btn" id="reader-settings-btn" aria-label="Reading settings" style="font-weight:800;font-size:14px;">
            Aa
          </button>
          ${
            !isAppendix
              ? `<button type="button" class="icon-btn" data-toggle-ch-bookmark="${escapeHtml(course.id)}:${item.num}" aria-label="Bookmark lesson" style="color:${bookmarked ? 'var(--gold-deep)' : 'var(--ink)'};">
                  ${bookmarked ? icons('bookmarkFill') : icons('bookmark')}
                </button>`
              : ''
          }
        </header>

        <article class="reader-article view-enter">
          <div class="meta-line">
            <strong>${isAppendix ? escapeHtml(item.code) : `${escapeHtml(item.partCode)} · प्रकरण ${String(item.num).padStart(2, '0')} / ${course.totalChapters}`}</strong>
            <span>·</span>
            <span>${item.minutes} min read</span>
            ${done ? `<span>·</span><strong style="color:var(--success);">✓ ${escapeHtml(t('completedLabel'))}</strong>` : ''}
          </div>
          <h1 class="reader-article-title">${escapeHtml(item.title)}</h1>
          <p style="color:var(--ink-muted);font-size:15px;margin-bottom:22px;">${escapeHtml(item.summary)}</p>

          <div class="reader-prose">
            ${item.sections
              .map(
                (sec) => `
                  <h2>${escapeHtml(sec.heading)}</h2>
                  ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
                `
              )
              .join('')}
          </div>

          <div class="reader-callout">
            <h3>मुख्य निष्कर्ष (Key Takeaways)</h3>
            <ul>
              ${item.takeaways.map((tk) => `<li>${escapeHtml(tk)}</li>`).join('')}
            </ul>
          </div>

          <div class="reader-callout">
            <h3>व्यावहारिक तपासणी यादी (Action Checklist)</h3>
            <ul>
              ${item.checklist.map((ck) => `<li>${escapeHtml(ck)}</li>`).join('')}
            </ul>
          </div>

          ${
            !isAppendix
              ? `<div style="margin:24px 0;">
                  <button type="button" class="${done ? 'btn-outline' : 'btn-gold'}" style="width:100%;" data-toggle-complete="${escapeHtml(course.id)}:${item.num}">
                    ${done ? '✓ Marked as Completed (Tap to Undo)' : 'Mark Chapter as Completed ✓'}
                  </button>
                </div>`
              : ''
          }

          <nav class="reader-footer-nav" aria-label="Lesson navigation">
            ${
              prevTarget
                ? `<button type="button" class="btn-outline" data-nav="${escapeHtml(prevTarget)}">← Previous</button>`
                : `<div></div>`
            }
            ${
              nextTarget
                ? `<button type="button" class="btn-primary-sm" style="min-height:44px;" data-nav="${escapeHtml(nextTarget)}">Next Lesson →</button>`
                : `<button type="button" class="btn-primary-sm" style="min-height:44px;" data-open-course="${escapeHtml(course.id)}">Finish Course ✓</button>`
            }
          </nav>
        </article>
      </div>
    `;
  }

  function renderMyLearning() {
    const state = store.getState();
    const gnews = coursesData['google-news-mastery'];
    const progress = getCourseProgress('google-news-mastery');
    const completedList = state.completedChapters['google-news-mastery'] || [];
    const last = state.lastLesson || { courseId: 'google-news-mastery', chapterNum: 1 };
    const lastCh = gnews.chapters.find((c) => c.num === Number(last.chapterNum)) || gnews.chapters[0];
    const totalBookmarks = state.bookmarks.chapters.length + state.bookmarks.library.length;

    return `
      <div class="view-enter">
        <div class="section-header">
          <div>
            <h1 class="section-title" style="font-size:clamp(22px,3.2vw,28px);">${escapeHtml(t('myLearningTitle'))}</h1>
            <p class="section-desc">${escapeHtml(t('myLearningSub'))}</p>
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-value">${state.enrolledCourses.length}</div>
            <div class="stat-label">${escapeHtml(t('enrolledCoursesLabel'))}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${completedList.length}/90</div>
            <div class="stat-label">${escapeHtml(t('completedLabel'))}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${totalBookmarks}</div>
            <div class="stat-label">${escapeHtml(t('bookmarksLabel'))}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${state.recentlyViewed.length}</div>
            <div class="stat-label">${escapeHtml(t('recentlyViewedLabel'))}</div>
          </div>
        </div>

        <section class="continue-card">
          <div class="continue-top">
            <div>
              <div class="meta-line"><strong>${escapeHtml(t('continueLearning'))}</strong> · ${progress.percent}% complete</div>
              <h2 style="font-family:var(--font-display);font-weight:800;font-size:17px;margin:6px 0;">
                Google News Mastery — Ch. ${String(lastCh.num).padStart(2, '0')}: ${escapeHtml(lastCh.title)}
              </h2>
            </div>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${progress.percent}%"></div></div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-primary-sm" data-open-lesson="google-news-mastery:${lastCh.num}">${escapeHtml(t('resumeBtn'))} →</button>
            <button type="button" class="btn-outline" data-open-course="google-news-mastery">Open Syllabus</button>
          </div>
        </section>

        <section class="section-block">
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(t('recentlyViewedLabel'))}</h2>
          </div>
          ${
            state.recentlyViewed.length === 0
              ? `<div class="surface-card" style="padding:18px;color:var(--ink-muted);">${escapeHtml(t('emptyMyLearning'))}</div>`
              : `<div class="surface-card">
                  ${state.recentlyViewed
                    .map(
                      (item) => `<button type="button" class="list-row" data-open-lesson="${escapeHtml(item.courseId)}:${item.chapterNum}">
                        <span class="row-badge tabular-nums">${String(item.chapterNum).padStart(2, '0')}</span>
                        <span class="row-content">
                          <span class="row-title wrap">${escapeHtml(item.title)}</span>
                          <span class="meta-line">Google News Mastery · Viewed recently</span>
                        </span>
                      </button>`
                    )
                    .join('')}
                </div>`
          }
        </section>

        <section class="section-block">
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(t('bookmarksLabel'))}</h2>
          </div>
          ${
            totalBookmarks === 0
              ? `<div class="surface-card" style="padding:18px;color:var(--ink-muted);">${escapeHtml(t('emptyBookmarks'))}</div>`
              : `<div class="surface-card">
                  ${state.bookmarks.chapters
                    .map((key) => {
                      const [cId, chNum] = key.split(':');
                      const ch = gnews.chapters.find((c) => c.num === Number(chNum));
                      if (!ch) return '';
                      return `<div class="chapter-row">
                        <button type="button" class="chapter-open-btn" data-open-lesson="${escapeHtml(cId)}:${ch.num}">
                          <span class="row-badge tabular-nums">${String(ch.num).padStart(2, '0')}</span>
                          <span class="row-content">
                            <span class="row-title wrap">${escapeHtml(ch.title)}</span>
                            <span class="meta-line">Chapter Bookmark · ${escapeHtml(ch.partTitle)}</span>
                          </span>
                        </button>
                        <button type="button" class="icon-btn" data-toggle-ch-bookmark="${escapeHtml(cId)}:${ch.num}" aria-label="Remove bookmark" style="color:var(--gold-deep);">${icons('bookmarkFill')}</button>
                      </div>`;
                    })
                    .join('')}
                  ${state.bookmarks.library
                    .map((id) => {
                      const item = catalog.library.find((x) => x.id === id);
                      if (!item) return '';
                      return `<div class="chapter-row">
                        <button type="button" class="chapter-open-btn" data-open-library="${escapeHtml(item.id)}">
                          <span class="row-badge">LIB</span>
                          <span class="row-content">
                            <span class="row-title wrap">${escapeHtml(item.title)}</span>
                            <span class="meta-line">${escapeHtml(item.typeLabel)} · ${escapeHtml(item.access === 'free' ? t('freeLabel') : t('premiumLabel'))}</span>
                          </span>
                        </button>
                        <button type="button" class="icon-btn" data-toggle-lib-bookmark="${escapeHtml(item.id)}" aria-label="Remove library bookmark" style="color:var(--gold-deep);">${icons('bookmarkFill')}</button>
                      </div>`;
                    })
                    .join('')}
                </div>`
          }
        </section>

        <section class="section-block">
          <div class="surface-card" style="padding:16px;">
            <div class="meta-line"><strong>Guest Local Storage</strong> · Sync Architecture Ready</div>
            <p style="font-size:13px;color:var(--ink-muted);margin:6px 0 0;">
              Your progress and bookmarks are saved locally on this device. Account sign-in and cloud sync will connect directly to this progress store in an upcoming release.
            </p>
          </div>
        </section>
      </div>
    `;
  }

  function renderLibrary() {
    const types = [
      { id: 'all', label: t('all') },
      { id: 'ebook', label: 'E-Books' },
      { id: 'pdf', label: 'PDF Resources' },
      { id: 'audio', label: 'Audio Lessons' },
      { id: 'material', label: 'Materials' }
    ];

    const filtered = catalog.library.filter((item) => {
      const typeOk = libraryTypeFilter === 'all' || item.type === libraryTypeFilter;
      const accessOk = libraryAccessFilter === 'all' || item.access === libraryAccessFilter;
      return typeOk && accessOk;
    });

    return `
      <div class="view-enter">
        <div class="section-header">
          <div>
            <h1 class="section-title" style="font-size:clamp(22px,3.2vw,28px);">${escapeHtml(t('libraryTitle'))}</h1>
            <p class="section-desc">${escapeHtml(t('librarySub'))}</p>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:16px;min-width:0;max-width:100%;">
          <div class="filter-bar" style="margin-bottom:0;flex:1 1 260px;min-width:0;max-width:100%;">
            ${types
              .map(
                (tp) => `<button type="button" class="filter-btn ${libraryTypeFilter === tp.id ? 'active' : ''}" data-lib-type="${escapeHtml(tp.id)}">${escapeHtml(tp.label)}</button>`
              )
              .join('')}
          </div>
          <div class="segmented-group">
            ${['all', 'free', 'premium']
              .map(
                (acc) => `<button type="button" class="segmented-btn ${libraryAccessFilter === acc ? 'active' : ''}" data-lib-access="${acc}">
                  ${acc === 'all' ? escapeHtml(t('all')) : acc === 'free' ? escapeHtml(t('freeLabel')) : escapeHtml(t('premiumLabel'))}
                </button>`
              )
              .join('')}
          </div>
        </div>

        <div class="card-grid">
          ${filtered
            .map((item) => {
              const saved = store.isLibraryBookmarked(item.id);
              return `
                <article class="course-card" style="cursor:default;">
                  <div class="course-body-pad" style="padding:18px;">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                      <div class="meta-line">
                        <strong style="color:${item.access === 'free' ? 'var(--success)' : 'var(--gold-deep)'};">
                          ${escapeHtml(item.access === 'free' ? t('freeLabel') : t('premiumLabel'))}
                        </strong>
                        <span>·</span>
                        <span>${escapeHtml(item.typeLabel)}</span>
                      </div>
                      <button type="button" class="icon-btn" style="min-width:38px;min-height:38px;color:${saved ? 'var(--gold-deep)' : 'var(--ink-muted)'};" data-toggle-lib-bookmark="${escapeHtml(item.id)}" aria-label="Bookmark resource">
                        ${saved ? icons('bookmarkFill') : icons('bookmark')}
                      </button>
                    </div>
                    <h2 class="course-card-title">${escapeHtml(item.title)}</h2>
                    <p class="course-card-desc">${escapeHtml(item.description)}</p>
                    <div class="meta-line">${escapeHtml(item.language)} · ${escapeHtml(item.meta)}</div>
                    <div class="course-card-footer" style="margin-top:6px;">
                      <button type="button" class="btn-primary-sm" style="width:100%;" data-open-library="${escapeHtml(item.id)}">
                        ${item.type === 'audio' ? `${icons('play')} <span>Listen Audio Lesson</span>` : item.access === 'free' ? 'Open & Read →' : 'Preview Details →'}
                      </button>
                    </div>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  function renderProfile() {
    const state = store.getState();
    const prefs = state.preferences;

    return `
      <div class="view-enter" style="max-width:760px;margin:0 auto;">
        <div class="section-header">
          <div>
            <h1 class="section-title" style="font-size:clamp(22px,3.2vw,28px);">${escapeHtml(t('profileTitle'))}</h1>
            <p class="section-desc">${escapeHtml(t('profileSub'))}</p>
          </div>
        </div>

        <section class="setting-group">
          <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
            <div class="brand-mark" style="width:48px;height:48px;font-size:20px;">${escapeHtml((state.guestProfile.name || 'L')[0].toUpperCase())}</div>
            <div>
              <div style="font-family:var(--font-display);font-weight:800;font-size:17px;">${escapeHtml(state.guestProfile.name)}</div>
              <div class="meta-line">Guest Profile · Local Device Storage (Account Sync Planned)</div>
            </div>
          </div>
          <form id="profile-form" style="display:grid;gap:10px;">
            <label style="font-size:12px;font-weight:700;">Display Name
              <input type="text" id="profile-name-input" class="field-input" value="${escapeHtml(state.guestProfile.name)}" maxlength="48" style="margin-top:4px;">
            </label>
            <label style="font-size:12px;font-weight:700;">Learning Goal
              <input type="text" id="profile-goal-input" class="field-input" value="${escapeHtml(state.guestProfile.goal)}" maxlength="120" style="margin-top:4px;">
            </label>
            <button type="submit" class="btn-primary-sm" style="width:fit-content;">Save Profile</button>
          </form>
        </section>

        <section class="setting-group">
          <h2 style="font-family:var(--font-display);font-weight:800;font-size:16px;margin:0 0 8px;">Preferences</h2>
          <div class="setting-row" style="flex-wrap:wrap;">
            <div>
              <div style="font-weight:700;font-size:14px;">App Language</div>
              <div style="font-size:12px;color:var(--ink-muted);">Interface labels in English, Hindi, or Marathi</div>
            </div>
            <div class="segmented-group">
              ${[
                { id: 'en', label: 'English' },
                { id: 'hi', label: 'हिन्दी' },
                { id: 'mr', label: 'मराठी' }
              ]
                .map(
                  (l) => `<button type="button" class="segmented-btn ${prefs.language === l.id ? 'active' : ''}" data-set-lang="${l.id}">${l.label}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="setting-row" style="flex-wrap:wrap;">
            <div>
              <div style="font-weight:700;font-size:14px;">App Theme</div>
              <div style="font-size:12px;color:var(--ink-muted);">Light, Dark, or follow system</div>
            </div>
            <div class="segmented-group">
              ${['light', 'dark', 'system']
                .map(
                  (th) => `<button type="button" class="segmented-btn ${prefs.theme === th ? 'active' : ''}" data-set-theme="${th}">${th[0].toUpperCase() + th.slice(1)}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="setting-row" style="flex-wrap:wrap;">
            <div>
              <div style="font-weight:700;font-size:14px;">Reader Font Size</div>
              <div style="font-size:12px;color:var(--ink-muted);">Default text size in lesson reader</div>
            </div>
            <div class="segmented-group">
              ${[15, 17, 19, 21]
                .map(
                  (sz, i) => `<button type="button" class="segmented-btn ${prefs.readerFontSize === sz ? 'active' : ''}" data-set-fontsize="${sz}">${['S', 'M', 'L', 'XL'][i]}</button>`
                )
                .join('')}
            </div>
          </div>
        </section>

        <section class="setting-group">
          <h2 style="font-family:var(--font-display);font-weight:800;font-size:16px;margin:0 0 8px;">Android App & Offline PWA</h2>
          <div class="meta-line" style="margin-bottom:10px;">
            Status: <strong>${isStandalone ? escapeHtml(t('installedStatus')) : 'Browser Mode'}</strong> ·
            <span>${navigator.onLine ? 'Online' : 'Offline'}</span>
          </div>
          ${
            !isStandalone && deferredInstallPrompt
              ? `<button type="button" class="btn-gold" id="profile-install-btn" style="margin-bottom:12px;">${icons('download')} <span>Install Digital Learning Academy</span></button>`
              : ''
          }
          <div style="font-size:13px;color:var(--ink-muted);line-height:1.6;">
            <strong>Install on Android Chrome:</strong> Tap the browser menu (⋮) and choose <em>Add to Home screen</em> or <em>Install app</em>.<br>
            <strong>Install on iPhone / iPad Safari:</strong> Tap the <em>Share</em> icon and select <em>Add to Home Screen</em>.
          </div>
        </section>

        <section class="setting-group">
          <h2 style="font-family:var(--font-display);font-weight:800;font-size:16px;margin:0 0 10px;">Learning Data & Backup</h2>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-outline" id="export-progress-btn">${icons('download')} Export Progress (JSON)</button>
            ${
              confirmResetPending
                ? `<button type="button" class="btn-primary-sm" style="background:#b42318;color:#fff;" id="confirm-reset-btn">Confirm Reset Local Data</button>
                   <button type="button" class="btn-outline" id="cancel-reset-btn">Cancel</button>`
                : `<button type="button" class="btn-outline" id="request-reset-btn">Reset Local Progress</button>`
            }
          </div>
        </section>

        <section class="setting-group">
          <h2 style="font-family:var(--font-display);font-weight:800;font-size:16px;margin:0 0 10px;">About & Legal</h2>
          <div class="meta-line" style="margin-bottom:10px;">
            <strong>Digital Learning Academy</strong> · Version 1.0
          </div>
          <p style="font-size:13px;color:var(--ink-muted);line-height:1.6;margin:0 0 12px;">
            An educational initiative by Prasiddh Bharat. The app currently uses a guest profile and stores learning progress and preferences on this device. Account sign-in and account deletion are not available yet.
          </p>
          <div style="display:grid;gap:10px;">
            <a href="./privacy-policy.html" style="color:var(--gold-deep);font-weight:700;">Privacy Policy</a>
            <a href="./terms-and-conditions.html" style="color:var(--gold-deep);font-weight:700;">Terms & Conditions</a>
            <span style="font-size:13px;color:var(--ink-muted);">About Developer: Prasiddh Bharat</span>
          </div>
        </section>

        <section class="setting-group">
          <h2 style="font-family:var(--font-display);font-weight:800;font-size:16px;margin:0 0 8px;">Help & Contact</h2>
          <p style="font-size:13px;color:var(--ink-muted);margin:0 0 8px;">
            <strong>Digital Learning Academy</strong> is an educational initiative by <strong>Prasiddh Bharat</strong>.
          </p>
          <div class="meta-line">
            <span>Portal: academy.prasiddhbharat.com</span>
            <span>·</span>
            <a href="mailto:contact@prasiddhbharat.com" style="color:var(--gold-deep);font-weight:700;">contact@prasiddhbharat.com</a>
          </div>
        </section>
      </div>
    `;
  }

  function openReaderSettingsModal() {
    const prefs = store.getState().preferences;
    modalLayer.innerHTML = `
      <div class="overlay-backdrop" id="modal-backdrop">
        <div class="sheet-panel" role="dialog" aria-modal="true" aria-label="Reading Settings">
          <div class="sheet-handle"></div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <h2 style="font-family:var(--font-display);font-weight:800;font-size:18px;margin:0;">Reading Settings</h2>
            <button type="button" class="icon-btn" id="close-modal-btn" aria-label="Close">${icons('close')}</button>
          </div>
          <div class="setting-row">
            <span style="font-weight:700;font-size:14px;">Font Size (${prefs.readerFontSize}px)</span>
            <div class="segmented-group">
              ${[15, 17, 19, 21]
                .map(
                  (sz, i) => `<button type="button" class="segmented-btn ${prefs.readerFontSize === sz ? 'active' : ''}" data-reader-fontsize="${sz}">${['S', 'M', 'L', 'XL'][i]}</button>`
                )
                .join('')}
            </div>
          </div>
          <div class="setting-row">
            <span style="font-weight:700;font-size:14px;">Reading Theme</span>
            <div class="segmented-group">
              ${[
                { id: 'light', label: 'White' },
                { id: 'cream', label: 'Cream' },
                { id: 'dark', label: 'Dark' }
              ]
                .map(
                  (rt) => `<button type="button" class="segmented-btn ${prefs.readerTheme === rt.id ? 'active' : ''}" data-reader-theme-opt="${rt.id}">${rt.label}</button>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function openTocDrawer(courseId, currentChapterNum) {
    const course = coursesData[courseId];
    if (!course) return;
    modalLayer.innerHTML = `
      <div class="toc-drawer" id="modal-backdrop">
        <div class="toc-drawer-panel" role="dialog" aria-modal="true" aria-label="Table of Contents">
          <div style="padding:14px 16px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;">
            <div>
              <div style="font-family:var(--font-display);font-weight:800;font-size:16px;">अनुक्रमणिका (90 Chapters)</div>
              <div class="meta-line">${escapeHtml(course.title)}</div>
            </div>
            <button type="button" class="icon-btn" id="close-modal-btn" aria-label="Close drawer">${icons('close')}</button>
          </div>
          <div style="flex:1;overflow-y:auto;padding:12px;">
            ${course.parts
              .map(
                (part) => `
                  <div style="margin-bottom:16px;">
                    <div class="meta-line" style="padding:4px 6px;"><strong>${escapeHtml(part.code)}</strong> · ${escapeHtml(part.title)}</div>
                    ${part.chapters
                      .map((ch) => {
                        const active = Number(currentChapterNum) === ch.num;
                        const done = store.isChapterCompleted(courseId, ch.num);
                        return `<button type="button" class="list-row" style="border-radius:10px;background:${active ? 'var(--gold-soft)' : 'transparent'};" data-toc-jump="lesson/${escapeHtml(courseId)}/${ch.num}">
                          <span class="row-badge tabular-nums ${done ? 'done' : ''}">${done ? icons('check') : String(ch.num).padStart(2, '0')}</span>
                          <span class="row-content"><span class="row-title wrap">${escapeHtml(ch.title)}</span></span>
                        </button>`;
                      })
                      .join('')}
                  </div>
                `
              )
              .join('')}
            <div>
              <div class="meta-line" style="padding:4px 6px;"><strong>APPENDICES</strong></div>
              ${course.appendices
                .map(
                  (appx) => `<button type="button" class="list-row" data-toc-jump="appendix/${escapeHtml(courseId)}/${escapeHtml(appx.id)}">
                    <span class="row-badge">APP</span>
                    <span class="row-content"><span class="row-title wrap">${escapeHtml(appx.code)}: ${escapeHtml(appx.title)}</span></span>
                  </button>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function stopAudioPlayback() {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    activeSpeech = null;
    speechPlaying = false;
  }

  function openLibraryModal(itemId) {
    stopAudioPlayback();
    const item = catalog.library.find((x) => x.id === itemId);
    if (!item) return;

    const isAudio = item.type === 'audio';
    modalLayer.innerHTML = `
      <div class="overlay-backdrop" id="modal-backdrop">
        <div class="sheet-panel" role="dialog" aria-modal="true" aria-label="${escapeHtml(item.title)}">
          <div class="sheet-handle"></div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:12px;">
            <div>
              <div class="meta-line">
                <strong style="color:${item.access === 'free' ? 'var(--success)' : 'var(--gold-deep)'};">${escapeHtml(item.access === 'free' ? t('freeLabel') : t('premiumLabel'))}</strong>
                <span>·</span>
                <span>${escapeHtml(item.typeLabel)}</span>
                <span>·</span>
                <span>${escapeHtml(item.language)}</span>
              </div>
              <h2 style="font-family:var(--font-display);font-weight:800;font-size:20px;margin:6px 0 4px;">${escapeHtml(item.title)}</h2>
              <p style="font-size:13px;color:var(--ink-muted);margin:0;">${escapeHtml(item.subtitle)}</p>
            </div>
            <button type="button" class="icon-btn" id="close-modal-btn" aria-label="Close">${icons('close')}</button>
          </div>

          ${
            isAudio
              ? `<div class="surface-card" style="padding:16px;margin:14px 0;background:var(--surface-alt);">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                    <button type="button" class="btn-primary-sm" id="audio-play-toggle" data-audio-id="${escapeHtml(item.id)}">
                      ${icons('play')} <span>Play Audio Lesson</span>
                    </button>
                    <div class="segmented-group">
                      ${[0.9, 1, 1.25, 1.5]
                        .map(
                          (r) => `<button type="button" class="segmented-btn ${speechRate === r ? 'active' : ''}" data-audio-rate="${r}">${r}x</button>`
                        )
                        .join('')}
                    </div>
                  </div>
                  <div id="audio-status-line" class="meta-line" style="margin-top:10px;">Ready to play interactive voice briefing</div>
                </div>
                <div style="font-size:14px;line-height:1.75;color:var(--ink);">
                  <strong>Lesson Transcript:</strong>
                  <p style="margin-top:6px;">${escapeHtml(item.audioText)}</p>
                </div>`
              : `<div style="display:grid;gap:14px;margin-top:14px;">
                  ${(item.content || [])
                    .map(
                      (sec) => `<div>
                        <h3 style="font-family:var(--font-display);font-weight:800;font-size:16px;margin:0 0 6px;">${escapeHtml(sec.heading)}</h3>
                        <p style="font-size:14px;line-height:1.7;margin:0;color:var(--ink-muted);">${escapeHtml(sec.body)}</p>
                      </div>`
                    )
                    .join('')}
                </div>`
          }

          ${
            item.access === 'premium'
              ? `<div class="reader-callout" style="margin:18px 0 6px;">
                  <div style="font-weight:800;font-size:14px;margin-bottom:4px;">Upcoming Full Edition</div>
                  <div style="font-size:13px;color:var(--ink-muted);">This premium learning pack is part of our upcoming release catalog. You can bookmark it now to keep it in My Learning.</div>
                </div>`
              : ''
          }
        </div>
      </div>
    `;
  }

  function closeModal() {
    stopAudioPlayback();
    modalLayer.innerHTML = '';
  }

  function setupReaderScroll() {
    if (scrollHandler) {
      window.removeEventListener('scroll', scrollHandler);
      scrollHandler = null;
    }
    const bar = document.getElementById('reader-scroll-progress');
    if (!bar) return;
    scrollHandler = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 100;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', scrollHandler, { passive: true });
    scrollHandler();
  }

  function render() {
    applyTheme();
    const route = parseRoute();
    const isReader = route.view === 'lesson' || route.view === 'appendix';
    document.body.classList.toggle('is-reader', isReader);
    updateNavChrome(route);
    updateOnlineBanner();

    if (route.view === 'lesson') {
      const course = coursesData[route.courseId];
      const ch = course && course.chapters.find((c) => c.num === route.chapterNum);
      if (ch) {
        store.recordLessonView(course.id, ch.num, ch.title);
        openPartId = ch.partId;
      }
      appRoot.innerHTML = renderReader(route);
      window.scrollTo(0, 0);
      setupReaderScroll();
      return;
    }

    if (route.view === 'appendix') {
      appRoot.innerHTML = renderReader(route);
      window.scrollTo(0, 0);
      setupReaderScroll();
      return;
    }

    if (scrollHandler) {
      window.removeEventListener('scroll', scrollHandler);
      scrollHandler = null;
    }

    if (route.view === 'courses') {
      appRoot.innerHTML = renderCourses();
    } else if (route.view === 'course') {
      appRoot.innerHTML = renderCourseDetail(route.courseId);
    } else if (route.view === 'my-learning') {
      appRoot.innerHTML = renderMyLearning();
    } else if (route.view === 'library') {
      appRoot.innerHTML = renderLibrary();
    } else if (route.view === 'profile') {
      appRoot.innerHTML = renderProfile();
    } else {
      appRoot.innerHTML = renderHome();
    }
    window.scrollTo(0, 0);
  }

  async function triggerInstall() {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    if (choice && choice.outcome === 'accepted') {
      isStandalone = true;
      deferredInstallPrompt = null;
      showToast('Installing Digital Learning Academy...');
      render();
    }
  }

  // Global Event Delegation
  document.addEventListener('click', (e) => {
    const target = e.target;
    const navBtn = target.closest('[data-nav]');
    if (navBtn) {
      e.preventDefault();
      closeModal();
      navigate(navBtn.getAttribute('data-nav'));
      return;
    }

    const courseBtn = target.closest('[data-open-course]');
    if (courseBtn) {
      e.preventDefault();
      closeModal();
      navigate(`course/${courseBtn.getAttribute('data-open-course')}`);
      return;
    }

    const lessonBtn = target.closest('[data-open-lesson]');
    if (lessonBtn) {
      e.preventDefault();
      closeModal();
      const [cId, chNum] = lessonBtn.getAttribute('data-open-lesson').split(':');
      navigate(`lesson/${cId}/${chNum}`);
      return;
    }

    const appxBtn = target.closest('[data-open-appendix]');
    if (appxBtn) {
      e.preventDefault();
      closeModal();
      const [cId, aId] = appxBtn.getAttribute('data-open-appendix').split(':');
      navigate(`appendix/${cId}/${aId}`);
      return;
    }

    const tocJump = target.closest('[data-toc-jump]');
    if (tocJump) {
      closeModal();
      navigate(tocJump.getAttribute('data-toc-jump'));
      return;
    }

    const partBtn = target.closest('[data-toggle-part]');
    if (partBtn) {
      const pId = Number(partBtn.getAttribute('data-toggle-part'));
      openPartId = openPartId === pId ? null : pId;
      render();
      return;
    }

    const toggleCompleteBtn = target.closest('[data-toggle-complete]');
    if (toggleCompleteBtn) {
      const [cId, chNum] = toggleCompleteBtn.getAttribute('data-toggle-complete').split(':');
      const nowDone = store.toggleChapterCompleted(cId, Number(chNum));
      showToast(nowDone ? 'Chapter marked completed ✓' : 'Chapter marked incomplete');
      render();
      return;
    }

    const chBmBtn = target.closest('[data-toggle-ch-bookmark]');
    if (chBmBtn) {
      e.stopPropagation();
      const [cId, chNum] = chBmBtn.getAttribute('data-toggle-ch-bookmark').split(':');
      const saved = store.toggleChapterBookmark(cId, Number(chNum));
      showToast(saved ? 'Lesson bookmarked' : 'Bookmark removed');
      render();
      return;
    }

    const libBmBtn = target.closest('[data-toggle-lib-bookmark]');
    if (libBmBtn) {
      e.stopPropagation();
      const saved = store.toggleLibraryBookmark(libBmBtn.getAttribute('data-toggle-lib-bookmark'));
      showToast(saved ? 'Saved to My Learning' : 'Bookmark removed');
      render();
      return;
    }

    const libOpenBtn = target.closest('[data-open-library]');
    if (libOpenBtn) {
      openLibraryModal(libOpenBtn.getAttribute('data-open-library'));
      return;
    }

    const homeCat = target.closest('[data-home-cat]');
    if (homeCat) {
      homeCategory = homeCat.getAttribute('data-home-cat');
      render();
      return;
    }

    const coursesCat = target.closest('[data-courses-cat]');
    if (coursesCat) {
      coursesCategory = coursesCat.getAttribute('data-courses-cat');
      render();
      return;
    }

    const libType = target.closest('[data-lib-type]');
    if (libType) {
      libraryTypeFilter = libType.getAttribute('data-lib-type');
      render();
      return;
    }

    const libAcc = target.closest('[data-lib-access]');
    if (libAcc) {
      libraryAccessFilter = libAcc.getAttribute('data-lib-access');
      render();
      return;
    }

    const langBtn = target.closest('[data-set-lang]');
    if (langBtn) {
      store.setLanguage(langBtn.getAttribute('data-set-lang'));
      showToast('Language updated');
      render();
      return;
    }

    const themeBtn = target.closest('[data-set-theme]');
    if (themeBtn) {
      store.setTheme(themeBtn.getAttribute('data-set-theme'));
      render();
      return;
    }

    const fontBtn = target.closest('[data-set-fontsize]');
    if (fontBtn) {
      store.setReaderFontSize(Number(fontBtn.getAttribute('data-set-fontsize')));
      showToast('Reader font size updated');
      render();
      return;
    }

    const readerFontBtn = target.closest('[data-reader-fontsize]');
    if (readerFontBtn) {
      store.setReaderFontSize(Number(readerFontBtn.getAttribute('data-reader-fontsize')));
      render();
      openReaderSettingsModal();
      return;
    }

    const readerThemeOpt = target.closest('[data-reader-theme-opt]');
    if (readerThemeOpt) {
      store.setReaderTheme(readerThemeOpt.getAttribute('data-reader-theme-opt'));
      render();
      openReaderSettingsModal();
      return;
    }

    if (target.closest('#reader-settings-btn')) {
      openReaderSettingsModal();
      return;
    }

    if (target.closest('#reader-toc-btn')) {
      const route = parseRoute();
      openTocDrawer(route.courseId || 'google-news-mastery', route.chapterNum || 1);
      return;
    }

    if (target.closest('#close-modal-btn') || target.id === 'modal-backdrop') {
      closeModal();
      return;
    }

    if (target.closest('#clear-search-btn')) {
      searchQuery = '';
      render();
      return;
    }

    if (target.closest('#header-install-btn') || target.closest('#profile-install-btn')) {
      triggerInstall();
      return;
    }

    if (target.closest('#export-progress-btn')) {
      const dataStr = store.exportProgress();
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'digital-learning-academy-progress.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Progress exported');
      return;
    }

    if (target.closest('#request-reset-btn')) {
      confirmResetPending = true;
      render();
      return;
    }

    if (target.closest('#cancel-reset-btn')) {
      confirmResetPending = false;
      render();
      return;
    }

    if (target.closest('#confirm-reset-btn')) {
      confirmResetPending = false;
      store.resetProgress();
      showToast('Local learning data reset');
      render();
      return;
    }

    const audioBtn = target.closest('#audio-play-toggle');
    if (audioBtn) {
      const item = catalog.library.find((x) => x.id === audioBtn.getAttribute('data-audio-id'));
      const statusEl = document.getElementById('audio-status-line');
      if (!item || !window.speechSynthesis) {
        if (statusEl) statusEl.textContent = 'Audio narration unavailable in this browser; read the full transcript below.';
        return;
      }
      if (speechPlaying) {
        stopAudioPlayback();
        audioBtn.innerHTML = `${icons('play')} <span>Play Audio Lesson</span>`;
        if (statusEl) statusEl.textContent = 'Paused';
      } else {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(item.audioText);
        utter.lang = 'en-US';
        utter.rate = speechRate;
        utter.onend = () => {
          speechPlaying = false;
          const btn = document.getElementById('audio-play-toggle');
          const st = document.getElementById('audio-status-line');
          if (btn) btn.innerHTML = `${icons('play')} <span>Play Audio Lesson</span>`;
          if (st) st.textContent = 'Lesson finished';
        };
        activeSpeech = utter;
        speechPlaying = true;
        window.speechSynthesis.speak(utter);
        audioBtn.innerHTML = `${icons('pause')} <span>Stop Audio</span>`;
        if (statusEl) statusEl.textContent = `Playing at ${speechRate}x speed...`;
      }
      return;
    }

    const rateBtn = target.closest('[data-audio-rate]');
    if (rateBtn) {
      speechRate = Number(rateBtn.getAttribute('data-audio-rate')) || 1;
      document.querySelectorAll('[data-audio-rate]').forEach((b) => {
        b.classList.toggle('active', Number(b.getAttribute('data-audio-rate')) === speechRate);
      });
      showToast(`Speed set to ${speechRate}x`);
      return;
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'home-search-input') {
      const pos = e.target.selectionStart;
      searchQuery = e.target.value;
      render();
      const input = document.getElementById('home-search-input');
      if (input) {
        input.focus();
        input.setSelectionRange(pos, pos);
      }
    }
  });

  document.addEventListener('submit', (e) => {
    if (e.target && e.target.id === 'profile-form') {
      e.preventDefault();
      const nameInput = document.getElementById('profile-name-input');
      const goalInput = document.getElementById('profile-goal-input');
      store.updateProfile(nameInput ? nameInput.value : 'Learner', goalInput ? goalInput.value : '');
      showToast('Profile saved');
      render();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('course-card') && e.target.hasAttribute('data-open-course')) {
      e.preventDefault();
      navigate(`course/${e.target.getAttribute('data-open-course')}`);
    }
  });

  window.addEventListener('hashchange', render);

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    render();
  });

  window.addEventListener('appinstalled', () => {
    isStandalone = true;
    deferredInstallPrompt = null;
    showToast('App installed successfully');
    render();
  });

  function updateOnlineBanner() {
    const existing = document.getElementById('offline-banner');
    if (navigator.onLine) {
      if (existing) existing.remove();
      return;
    }
    const el = existing || document.createElement('div');
    el.id = 'offline-banner';
    el.className = 'offline-banner';
    el.setAttribute('role', 'status');
    el.textContent = t('offlineNotice');
    if (!existing) {
      const shell = document.querySelector('.app-shell') || document.body;
      shell.appendChild(el);
    }
  }

  window.addEventListener('online', updateOnlineBanner);
  window.addEventListener('offline', updateOnlineBanner);
  updateOnlineBanner();

  // Register Service Worker with relative path for GitHub Pages subpath compatibility
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js', { scope: './' }).catch(() => {});
    });
  }

  // Initial render
  render();
})();
