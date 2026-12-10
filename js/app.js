/* Saily app: router and views (home, learn, lessons, trainers, review, bookmarks, quiz, exam info, settings). */
(function () {
  'use strict';
  const S = window.Saily;
  const U = S.util;
  const st = S.state;
  S.buildIndex();

  const view = document.getElementById('view');
  let cleanup = null;

  /* ================================================================ helpers */
  const lessonsAll = () => S.modules.flatMap((m) => m.lessons);
  const moduleProgress = (m) => { const done = m.lessons.filter((l) => st.lessons[l.id]).length; return { done, total: m.lessons.length, pct: Math.round((done / m.lessons.length) * 100) }; };
  const overall = () => { const all = lessonsAll(); const done = all.filter((l) => st.lessons[l.id]).length; return { done, total: all.length, pct: Math.round((done / all.length) * 100) }; };
  const nextLesson = () => lessonsAll().find((l) => !st.lessons[l.id]);
  const trainerById = (id) => S.trainers.find((t) => t.id === id);
  const ring = (pct, label) => '<div class="ring" style="--p:' + pct + '" data-label="' + (label || pct + '%') + '"></div>';
  const crumbs = (parts) => '<div class="crumbs">' + parts.map((p) => (p[1] ? '<a href="' + p[1] + '">' + p[0] + '</a>' : '<span>' + p[0] + '</span>')).join(' › ') + '</div>';
  const setView = (html) => { view.innerHTML = html; view.classList.remove('view-enter'); void view.offsetWidth; view.classList.add('view-enter'); };

  S.renderTopStats = function () {
    const L = S.levelInfo();
    const streak = S.streakAlive();
    document.getElementById('topstats').innerHTML =
      '<span class="pill" title="Daily streak">🔥 ' + streak + '</span>' +
      '<span class="pill" title="Rank: ' + L.cur.name + '">' + L.cur.icon + ' ' + st.xp + ' XP</span>';
  };
  S.renderBadges = function () {
    const n = S.flashDueCount();
    const b = document.getElementById('reviewBadge');
    if (n > 0) { b.hidden = false; b.textContent = n > 99 ? '99+' : n; } else b.hidden = true;
  };

  /* ================================================================ router */
  const routes = [];
  const route = (re, fn) => routes.push([re, fn]);
  function go() {
    if (typeof cleanup === 'function') { try { cleanup(); } catch (e) { /* ignore */ } }
    cleanup = null;
    const hash = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = hash.split('?');
    const params = new URLSearchParams(qs || '');
    for (const [re, fn] of routes) {
      const m = path.match(re);
      if (m) {
        const tab = path.split('/')[1] || 'home';
        const tabMap = { '': 'home', learn: 'learn', module: 'learn', lesson: 'learn', train: 'train', review: 'review', bookmarks: 'review', quiz: 'quiz', exam: 'quiz' };
        U.$$('.tabbar a').forEach((a) => a.classList.toggle('active', a.dataset.tab === (tabMap[tab] || '')));
        const r = fn(m, params);
        if (typeof r === 'function') cleanup = r;
        window.scrollTo(0, 0);
        S.renderTopStats();
        S.renderBadges();
        return;
      }
    }
    location.hash = '#/';
  }
  window.addEventListener('hashchange', go);

  /* ================================================================ HOME */
  route(/^\/$/, function () {
    const L = S.levelInfo();
    const o = overall();
    const nl = nextLesson();
    const due = S.flashDueCount();
    const bms = S.bm.count();
    let examLine = '<a href="#/settings" style="color:#fff">📅 Set your exam date</a>';
    if (st.examDate) {
      const d = U.daysBetween(U.today(), st.examDate);
      examLine = d > 0 ? '📅 <b>' + d + '</b> day' + (d === 1 ? '' : 's') + ' to your exam' : d === 0 ? '📅 Exam day — good luck, skipper!' : '📅 Exam date passed — update it in settings';
    }
    const favTrainers = ['chart', 'lights', 'buoys', 'giveway', 'sail', 'knots'].map(trainerById).filter(Boolean);
    setView(
      '<section class="card hero">' +
        '<svg class="hero-waves" viewBox="0 0 200 120" aria-hidden="true"><path d="M100 10 L100 90 L40 90 Z" fill="#fff"/><path d="M108 24 L108 90 L150 90 Z" fill="#fff" opacity=".7"/><path d="M0 100 Q50 85 100 100 T200 100 V120 H0Z" fill="#fff"/></svg>' +
        '<h1>Ahoy, skipper! ' + L.cur.icon + '</h1>' +
        '<p class="muted mb0">Rank: <b style="color:#fff">' + L.cur.name + '</b>' + (L.next ? ' · ' + (L.next.xp - st.xp) + ' XP to ' + L.next.name : ' · top rank!') + '</p>' +
        '<div class="bar mt1" aria-label="Rank progress"><i style="width:' + L.pct + '%"></i></div>' +
        '<div class="row between mt2"><span>' + examLine + '</span><span>🔥 ' + S.streakAlive() + '-day streak</span></div>' +
      '</section>' +

      '<div class="section-title"><h2>Today’s watch</h2><span class="muted">' + o.done + '/' + o.total + ' lessons</span></div>' +
      '<div class="grid two">' +
        (nl ? '<a class="card" href="#/lesson/' + nl.id + '"><div class="module"><div class="icon">' + nl.module.icon + '</div><div class="body"><h3>Continue learning</h3><p>' + U.esc(nl.module.title) + ' · ' + U.esc(nl.title) + '</p></div><span class="chip sea">+20 XP</span></div></a>'
          : '<div class="card"><h3>All lessons learned! 🎉</h3><p class="muted mb0">Keep reviewing and take mock exams.</p></div>') +
        '<a class="card" href="#/review"><div class="module"><div class="icon">🃏</div><div class="body"><h3>Flashcards</h3><p>' + (due ? due + ' card' + (due > 1 ? 's' : '') + ' due for review' : 'Nothing due — learn a lesson to add cards') + '</p></div>' + (due ? '<span class="chip accent">' + due + '</span>' : '') + '</div></a>' +
        '<a class="card" href="#/bookmarks"><div class="module"><div class="icon">🔖</div><div class="body"><h3>Hard to remember</h3><p>' + (bms ? bms + ' bookmarked item' + (bms > 1 ? 's' : '') + ' to drill' : 'Tap “Hard?” on anything tricky') + '</p></div></div></a>' +
        '<a class="card" href="#/quiz/run?mode=quick"><div class="module"><div class="icon">⚡</div><div class="body"><h3>Quick quiz</h3><p>10 random questions with explanations</p></div><span class="chip sea">+XP</span></div></a>' +
      '</div>' +

      '<div class="section-title"><h2>Hands-on trainers</h2><a href="#/train">All →</a></div>' +
      '<div class="grid three">' + favTrainers.map((t) => '<a class="card trainer-card" href="#/train/' + t.id + '"><div class="icon">' + t.icon + '</div><h3>' + t.title + '</h3><p>' + t.desc + '</p></a>').join('') + '</div>' +

      '<div class="section-title"><h2>Your syllabus</h2><a href="#/learn">All →</a></div>' +
      '<div class="card">' + S.modules.map((m) => { const p = moduleProgress(m); return '<a class="lesson-item" href="#/module/' + m.id + '"><span class="num" style="background:transparent;font-size:1.2rem">' + m.icon + '</span><span class="t">' + m.title + '<div class="bar mt1"><i style="width:' + p.pct + '%"></i></div></span><small>' + p.done + '/' + p.total + '</small></a>'; }).join('') + '</div>' +

      '<div class="grid two">' +
        '<a class="card" href="#/exam"><div class="module"><div class="icon">🎓</div><div class="body"><h3>About the exam</h3><p>Format, allowed materials, how it’s marked, tips</p></div></div></a>' +
        '<a class="card" href="#/quiz/run?mode=mock"><div class="module"><div class="icon">📝</div><div class="body"><h3>Mock exam</h3><p>40 questions across the syllabus, scored at the end</p></div></div></a>' +
      '</div>' +
      '<p class="footer-note">Saily is a study companion for the RYA Day Skipper theory syllabus, checked against official sources (COLREGs, IALA, Met Office, RYA, HM Coastguard). It is not affiliated with the RYA. Always use your course materials, current almanac and charts. <a href="#/sources">Sources</a> · <a href="#/settings">Settings</a></p>'
    );
  });

  /* ================================================================ LEARN */
  route(/^\/learn$/, function () {
    const o = overall();
    setView(
      '<h1>Learn</h1><p class="muted">' + S.modules.length + ' modules following the RYA Day Skipper theory syllabus — plus a bonus module for sailing worldwide. ' + o.done + ' of ' + o.total + ' lessons learned.</p>' +
      '<div class="stack">' + S.modules.map((m) => {
        const p = moduleProgress(m);
        return '<a class="card module" href="#/module/' + m.id + '"><div class="icon">' + m.icon + '</div><div class="body"><h3>' + m.n + '. ' + m.title + '</h3><p>' + m.syllabus + '</p></div>' + ring(p.pct, p.done + '/' + p.total) + '</a>';
      }).join('') + '</div>'
    );
  });

  route(/^\/module\/([\w-]+)$/, function (m) {
    const mod = S.index.module[m[1]];
    if (!mod) return (location.hash = '#/learn');
    const p = moduleProgress(mod);
    const qs = S.questions.filter((q) => q.m === mod.id).length;
    const fc = mod.lessons.reduce((a, l) => a + l.flashIds.length, 0);
    const tr = [...new Set(mod.lessons.map((l) => l.trainer).filter(Boolean))].map(trainerById).filter(Boolean);
    setView(
      crumbs([['Learn', '#/learn'], [mod.title]]) +
      '<div class="card"><div class="module"><div class="icon">' + mod.icon + '</div><div class="body"><h1 class="mb0">' + mod.title + '</h1><p>' + mod.syllabus + '</p></div>' + ring(p.pct) + '</div><p class="mt2 mb0">' + mod.intro + '</p></div>' +
      '<div class="card">' + mod.lessons.map((l) => '<a class="lesson-item' + (st.lessons[l.id] ? ' done' : '') + '" href="#/lesson/' + l.id + '"><span class="num">' + (st.lessons[l.id] ? '✓' : l.n) + '</span><span class="t">' + l.title + '</span><small>' + l.cards.length + ' cards</small></a>').join('') + '</div>' +
      '<div class="grid two">' +
        (qs ? '<a class="card" href="#/quiz/run?mode=module&m=' + mod.id + '"><div class="module"><div class="icon">❓</div><div class="body"><h3>Module quiz</h3><p>' + qs + ' questions</p></div></div></a>' : '') +
        (fc ? '<a class="card" href="#/review/session?src=module:' + mod.id + '"><div class="module"><div class="icon">🃏</div><div class="body"><h3>Flashcards</h3><p>' + fc + ' cards</p></div></div></a>' : '') +
        tr.map((t) => '<a class="card" href="#/train/' + t.id + '"><div class="module"><div class="icon">' + t.icon + '</div><div class="body"><h3>' + t.title + '</h3><p>' + t.desc + '</p></div></div></a>').join('') +
      '</div>'
    );
  });

  /* ---------------------------------------------------------------- lesson */
  route(/^\/lesson\/([\w-]+)$/, function (m) {
    const l = S.index.lesson[m[1]];
    if (!l) return (location.hash = '#/learn');
    const mod = l.module;
    const idx = mod.lessons.indexOf(l);
    const all = lessonsAll();
    const next = all[all.indexOf(l) + 1];
    const tr = l.trainer && trainerById(l.trainer);
    const learned = !!st.lessons[l.id];
    const checkQs = U.shuffle(S.questions.filter((q) => q.m === mod.id)).slice(0, 3);
    setView(
      crumbs([['Learn', '#/learn'], [mod.title, '#/module/' + mod.id], ['Lesson ' + (idx + 1)]]) +
      '<h1>' + l.title + '</h1>' +
      '<p class="muted">Tap <b>Hard?</b> on any card you find tricky — it goes into your bookmarks for extra drilling.</p>' +
      l.cards.map((c, i) => '<article class="card lcard"><div class="lhead"><div><span class="chip">' + (i + 1) + '/' + l.cards.length + '</span><h3>' + c.t + '</h3></div>' + S.bmButton(c.id) + '</div>' + S.renderCardBody(c) + '</article>').join('') +
      (tr ? '<a class="card" href="#/train/' + tr.id + '" style="border:2px solid var(--sea-2)"><div class="module"><div class="icon">' + tr.icon + '</div><div class="body"><h3>Try it: ' + tr.title + '</h3><p>' + tr.desc + '</p></div><span class="chip sea">Play</span></div></a>' : '') +
      (checkQs.length ? '<div class="section-title"><h2>Quick check</h2><span class="muted">' + checkQs.length + ' questions</span></div><div id="qc"></div>' : '') +
      '<div class="card center"><p class="mb0">' + (learned ? '✅ You marked this lesson as learned. Its flashcards are in your review deck.' : 'Read every card? Mark it learned — its <b>' + l.flashIds.length + ' flashcards</b> join your spaced-repetition deck.') + '</p>' +
        '<div class="row mt2" style="justify-content:center">' + (learned ? '' : '<button class="btn" id="learnBtn">Mark as learned · +20 XP</button>') +
        (next ? '<a class="btn secondary" href="#/lesson/' + next.id + '">Next: ' + U.esc(next.title) + ' →</a>' : '<a class="btn secondary" href="#/quiz">Go to quizzes →</a>') + '</div></div>'
    );
    if (checkQs.length) {
      const box = document.getElementById('qc');
      checkQs.forEach((q) => { const d = document.createElement('div'); d.className = 'card'; box.appendChild(d); renderQuestion(d, q, { practice: true, onAnswer: (ok) => { if (ok) S.addXP(5, false); } }); });
    }
    const lb = document.getElementById('learnBtn');
    if (lb) lb.onclick = function () {
      st.lessons[l.id] = U.today();
      l.flashIds.forEach((id) => { if (!st.srs[id]) st.srs[id] = { box: 0, due: U.today() }; });
      S.save();
      S.addXP(20, 'Lesson learned');
      U.confetti(30);
      const p = moduleProgress(mod);
      if (p.done === p.total) setTimeout(() => { U.toast('🏅 Module complete: ' + mod.title, 'xp'); U.confetti(80); }, 700);
      go();
    };
  });

  /* ================================================================ TRAIN */
  // Trainers planned but not built yet — shown as "coming soon" on the Train tab.
  const PLANNED_TRAINERS = [
    ['🪢', 'Knot trainer', 'Watch each knot form step by step, then test yourself on which knot to use.'],
    ['📯', 'Sound signals', 'Hear the horn and bell signals and name them.'],
    ['🌊', 'Tide lab', 'Rule of twelfths, depth under the keel, bridges and drying heights.'],
    ['📐', 'Course to steer & compass', 'Vector triangles and true ↔ magnetic ↔ compass drills.'],
    ['🌦️', 'Weather lab', 'Beaufort sea states and Buys Ballot’s law.'],
    ['📻', 'Mayday builder', 'Put a Mayday call in the right order and practise the phonetic alphabet.']
  ];
  route(/^\/train$/, function () {
    setView(
      '<h1>Trainers</h1><p class="muted">Interactive drills — the fastest way to make the hard stuff stick.</p>' +
      '<div class="grid two">' + S.trainers.map((t) => { const r = st.trainers[t.id]; return '<a class="card trainer-card" href="#/train/' + t.id + '"><div class="row between"><span class="icon">' + t.icon + '</span>' + (r ? '<span class="chip ok">played ' + r.plays + '×' + (r.best ? ' · best ' + r.best : '') + '</span>' : '<span class="chip">new</span>') + '</div><h3>' + t.title + '</h3><p>' + t.desc + '</p></a>'; }).join('') + '</div>' +
      '<div class="section-title"><h2>Coming soon</h2></div>' +
      '<div class="grid two">' + PLANNED_TRAINERS.map((t) => '<div class="card trainer-card flat" style="opacity:.6"><div class="row between"><span class="icon">' + t[0] + '</span><span class="chip">soon</span></div><h3>' + t[1] + '</h3><p>' + t[2] + '</p></div>').join('') + '</div>'
    );
  });
  route(/^\/train\/([\w-]+)$/, function (m, params) {
    const t = trainerById(m[1]);
    if (!t) return (location.hash = '#/train');
    setView(crumbs([['Trainers', '#/train'], [t.title]]) + '<h1>' + t.icon + ' ' + t.title + '</h1><p class="muted">' + t.desc + '</p><div id="trainer"></div>');
    return t.render(document.getElementById('trainer'), params);
  });

  /* ================================================================ REVIEW (flashcards) */
  route(/^\/review$/, function () {
    const due = S.flashDueCount();
    const total = S.allFlashIds().length;
    const inDeck = Object.keys(st.srs).length;
    const mastered = S.srs.mastered();
    setView(
      '<h1>Review</h1><p class="muted">Spaced repetition: cards you know come back less often, cards you miss come back tomorrow.</p>' +
      '<div class="card"><div class="row between"><div><h2 class="mb0">' + due + ' due today</h2><small>' + inDeck + ' cards in your deck · ' + mastered + ' mastered · ' + total + ' total</small></div>' +
      (due ? '<a class="btn" href="#/review/session?src=due">Start review</a>' : '<a class="btn secondary" href="#/review/session?src=new">Learn 10 new cards</a>') + '</div></div>' +
      '<div class="grid two">' +
        '<a class="card" href="#/bookmarks"><div class="module"><div class="icon">🔖</div><div class="body"><h3>Hard to remember</h3><p>' + S.bm.count() + ' bookmarked items</p></div></div></a>' +
        '<a class="card" href="#/review/session?src=bm"><div class="module"><div class="icon">🎯</div><div class="body"><h3>Drill bookmarks</h3><p>Flip through everything you marked “Hard”</p></div></div></a>' +
        '<a class="card" href="#/review/session?src=all"><div class="module"><div class="icon">🎲</div><div class="body"><h3>Random 20</h3><p>Mixed cards from the whole syllabus</p></div></div></a>' +
      '</div>' +
      '<div class="section-title"><h2>By module</h2></div>' +
      '<div class="card">' + S.modules.map((m) => { const n = m.lessons.reduce((a, l) => a + l.flashIds.length, 0); return '<a class="lesson-item" href="#/review/session?src=module:' + m.id + '"><span class="num" style="background:transparent;font-size:1.2rem">' + m.icon + '</span><span class="t">' + m.title + '</span><small>' + n + ' cards</small></a>'; }).join('') + '</div>'
    );
  });

  route(/^\/review\/session$/, function (m, params) {
    const src = params.get('src') || 'due';
    let items = [];
    let title = 'Review';
    if (src === 'due') { items = U.shuffle(Object.keys(S.index.flash).filter((id) => st.srs[id] && st.srs[id].due <= U.today())); title = 'Due cards'; }
    else if (src === 'new') {
      const learnedFirst = Object.keys(S.index.flash).filter((id) => !st.srs[id]);
      items = learnedFirst.slice(0, 10); title = 'New cards';
    }
    else if (src === 'all') { items = U.shuffle(Object.keys(S.index.flash)).slice(0, 20); title = 'Random 20'; }
    else if (src.indexOf('module:') === 0) { const mod = S.index.module[src.slice(7)]; items = U.shuffle(mod.lessons.flatMap((l) => l.flashIds)); title = mod.title; }
    else if (src === 'bm') { items = S.bm.ids().filter((id) => S.resolve(id)); title = 'Hard to remember'; }
    runFlashSession(items, title, src);
  });

  function runFlashSession(items, title, src) {
    let i = 0, good = 0, bad = 0;
    if (!items.length) {
      setView(crumbs([['Review', '#/review'], [title]]) + '<div class="card empty"><div class="big">🌊</div><p>' + (src === 'bm' ? 'No bookmarks yet. Tap <b>Hard?</b> on lesson cards, flashcards or quiz questions.' : 'No cards here right now. Learn a lesson to add cards to your deck!') + '</p><a class="btn" href="#/learn">Go to lessons</a></div>');
      return;
    }
    const render = () => {
      if (i >= items.length) {
        const xp = good * 2 + bad;
        if (xp) S.addXP(xp, 'Review done');
        U.confetti(30);
        setView(crumbs([['Review', '#/review'], [title]]) + '<div class="card center"><div class="score-big">' + good + '/' + items.length + '</div><p>remembered first time</p><div class="row" style="justify-content:center"><a class="btn" href="#/review">Back to review</a><a class="btn secondary" href="#/quiz/run?mode=quick">Quick quiz</a></div></div>');
        S.renderBadges();
        return;
      }
      const id = items[i];
      let front, back, kind, mod;
      const f = S.index.flash[id];
      if (f) { front = f.q; back = f.a; kind = 'Flashcard'; mod = f.module; }
      else { const r = S.resolve(id); front = r.title; back = r.html; kind = r.kind; mod = r.module; }
      setView(
        crumbs([['Review', '#/review'], [title]]) +
        '<div class="qmeta"><span>' + (i + 1) + ' / ' + items.length + '</span><span>' + (mod ? mod.icon + ' ' + mod.title : '') + '</span></div>' +
        '<div class="bar"><i style="width:' + Math.round((i / items.length) * 100) + '%"></i></div>' +
        '<div class="flash mt2" id="flash" role="button" tabindex="0" aria-label="Flip card"><div class="inner">' +
          '<div class="face front"><span class="tag">' + kind + ' · tap to flip</span><div class="q">' + front + '</div></div>' +
          '<div class="face back"><span class="tag">Answer</span><div class="a">' + back + '</div></div>' +
        '</div></div>' +
        '<div class="row between mt2">' + S.bmButton(id) + '<span class="muted" id="hint">Think of the answer, then flip</span></div>' +
        '<div class="grid two mt2" id="gradeBtns" style="visibility:hidden"><button class="btn danger" id="againBtn">✗ Again</button><button class="btn ok" id="gotBtn">✓ Got it</button></div>'
      );
      const card = document.getElementById('flash');
      const flip = () => { card.classList.toggle('flipped'); document.getElementById('gradeBtns').style.visibility = 'visible'; document.getElementById('hint').textContent = 'Did you remember it?'; };
      card.onclick = flip;
      card.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } };
      const grade = (ok) => { if (f) S.srs.grade(id, ok); ok ? good++ : bad++; i++; render(); };
      document.getElementById('againBtn').onclick = () => grade(false);
      document.getElementById('gotBtn').onclick = () => grade(true);
    };
    render();
  }

  /* ================================================================ BOOKMARKS */
  route(/^\/bookmarks$/, function () {
    const ids = S.bm.ids();
    const groups = {};
    ids.forEach((id) => { const r = S.resolve(id); if (!r) return; const k = r.module ? r.module.id : 'other'; (groups[k] = groups[k] || []).push([id, r]); });
    const body = ids.length
      ? S.modules.filter((m) => groups[m.id]).map((m) =>
        '<div class="section-title"><h2>' + m.icon + ' ' + m.title + '</h2><span class="muted">' + groups[m.id].length + '</span></div>' +
        groups[m.id].map(([id, r]) => '<details class="card"><summary class="row between" style="cursor:pointer;list-style:none"><span><span class="chip">' + r.kind + '</span> <b>' + r.title + '</b></span>' + S.bmButton(id, 'Hard') + '</summary><div class="mt2">' + r.html + '<p class="mt1"><a href="' + r.link + '">Open lesson →</a></p></div></details>').join('')
      ).join('')
      : '<div class="card empty"><div class="big">🔖</div><p>Nothing bookmarked yet.<br>Tap <b>Hard?</b> on any lesson card, flashcard, knot or quiz question you find tricky.</p><a class="btn" href="#/learn">Start learning</a></div>';
    setView(
      crumbs([['Review', '#/review'], ['Hard to remember']]) +
      '<div class="row between"><h1 class="mb0">🔖 Hard to remember</h1>' + (ids.length ? '<a class="btn" href="#/review/session?src=bm">Drill them</a>' : '') + '</div>' +
      '<p class="muted">Your personal list of tricky things. Drill them often; un-bookmark when they finally stick. Bookmarked quiz questions also appear in <a href="#/quiz/run?mode=bm">their own quiz</a>.</p>' + body
    );
    view.querySelectorAll('[data-bm]').forEach((b) => b.setAttribute('data-fixed-label', '1'));
  });

  /* ================================================================ QUIZ */
  route(/^\/quiz$/, function () {
    const hist = st.history.filter((h) => h.kind === 'mock').slice(-5);
    const weak = weakQuestions().length;
    setView(
      '<h1>Quiz</h1><p class="muted">' + S.questions.length + ' questions written from the syllabus, each with an explanation. The real exam uses short written answers and chartwork — these drills build the knowledge behind them.</p>' +
      '<div class="grid two">' +
        '<a class="card" href="#/quiz/run?mode=quick"><div class="module"><div class="icon">⚡</div><div class="body"><h3>Quick 10</h3><p>Random mix with instant feedback</p></div></div></a>' +
        '<a class="card" href="#/quiz/run?mode=mock"><div class="module"><div class="icon">📝</div><div class="body"><h3>Mock exam</h3><p>40 questions · 45 min · scored at the end</p></div></div></a>' +
        '<a class="card" href="#/quiz/run?mode=weak"><div class="module"><div class="icon">🎯</div><div class="body"><h3>Weak spots</h3><p>' + (weak ? weak + ' questions you got wrong' : 'Questions you get wrong appear here') + '</p></div></div></a>' +
        '<a class="card" href="#/quiz/run?mode=bm"><div class="module"><div class="icon">🔖</div><div class="body"><h3>Bookmarked questions</h3><p>' + S.bm.ids().filter((id) => S.index.question[id]).length + ' marked “Hard”</p></div></div></a>' +
      '</div>' +
      (hist.length ? '<div class="section-title"><h2>Recent mock exams</h2></div><div class="card">' + hist.reverse().map((h) => '<div class="lesson-item"><span class="num" style="width:auto;padding:0 10px;border-radius:10px;background:' + (h.score >= 70 ? 'var(--ok)' : 'var(--accent)') + ';color:#fff">' + h.score + '%</span><span class="t">' + h.d + '</span></div>').join('') + '</div>' : '') +
      '<div class="section-title"><h2>By module</h2></div>' +
      '<div class="card">' + S.modules.map((m) => { const n = S.questions.filter((q) => q.m === m.id).length; return n ? '<a class="lesson-item" href="#/quiz/run?mode=module&m=' + m.id + '"><span class="num" style="background:transparent;font-size:1.2rem">' + m.icon + '</span><span class="t">' + m.title + '</span><small>' + n + ' Q</small></a>' : ''; }).join('') + '</div>' +
      '<a class="card" href="#/exam"><div class="module"><div class="icon">🎓</div><div class="body"><h3>About the real exam</h3><p>Format, what you may bring, how it is graded, and exam tips</p></div></div></a>'
    );
  });

  function weakQuestions() {
    return S.questions.filter((q) => { const s = st.qstats[q.id]; return s && (s.last === false || s.w > s.r); });
  }

  function renderQuestion(el, q, opts) {
    opts = opts || {};
    const options = U.shuffle(q.o.map((text, i) => ({ text, correct: i === q.a })));
    el.innerHTML =
      '<div class="row between" style="align-items:flex-start"><div class="big-q" style="flex:1">' + q.q + '</div>' + S.bmButton(q.id) + '</div>' +
      '<div class="qopts">' + options.map((o, i) => '<button class="qopt" data-i="' + i + '">' + o.text + '</button>').join('') + '</div><div class="fb"></div>';
    let answered = false;
    el.querySelectorAll('.qopt').forEach((b) => {
      b.onclick = function () {
        if (answered) return;
        answered = true;
        const o = options[+b.dataset.i];
        const s = st.qstats[q.id] || { r: 0, w: 0 };
        o.correct ? s.r++ : s.w++;
        s.last = o.correct;
        st.qstats[q.id] = s;
        S.save();
        if (opts.practice) {
          el.querySelectorAll('.qopt').forEach((bb) => { bb.disabled = true; const oo = options[+bb.dataset.i]; if (oo.correct) bb.classList.add('correct'); });
          if (!o.correct) b.classList.add('wrong');
          el.querySelector('.fb').innerHTML = '<div class="feedback ' + (o.correct ? 'ok' : 'bad') + '">' + (o.correct ? '✓ Correct!' : '✗ Not quite.') + (q.x ? '<span class="detail">' + q.x + '</span>' : '') + (o.correct ? '' : '<span class="detail muted">Tip: tap <b>Hard?</b> to bookmark this one.</span>') + '</div>';
        } else {
          el.querySelectorAll('.qopt').forEach((bb) => { bb.disabled = true; });
          b.classList.add('chosen');
        }
        if (opts.onAnswer) opts.onAnswer(o.correct, o);
      };
    });
  }
  S.renderQuestion = renderQuestion;

  route(/^\/quiz\/run$/, function (m, params) {
    const mode = params.get('mode') || 'quick';
    let qs = [], title = 'Quick 10', mock = false;
    if (mode === 'quick') qs = U.shuffle(S.questions).slice(0, 10);
    else if (mode === 'module') { const mod = S.index.module[params.get('m')]; qs = U.shuffle(S.questions.filter((q) => q.m === mod.id)).slice(0, 15); title = mod.title; }
    else if (mode === 'weak') { qs = U.shuffle(weakQuestions()).slice(0, 15); title = 'Weak spots'; }
    else if (mode === 'bm') { qs = U.shuffle(S.bm.ids().map((id) => S.index.question[id]).filter(Boolean)); title = 'Bookmarked questions'; }
    else if (mode === 'mock') {
      mock = true; title = 'Mock exam';
      // weight towards the exam’s heavy topics
      const weights = { rules: 6, lights: 6, buoyage: 5, safety: 4, radio: 3, tides: 4, weather: 3, chartwork: 2, compass: 2, charts: 2, basics: 1, ropes: 1, anchor: 1, passage: 0, world: 0 };
      Object.keys(weights).forEach((k) => { qs = qs.concat(U.shuffle(S.questions.filter((q) => q.m === k)).slice(0, weights[k])); });
      qs = U.shuffle(qs);
    }
    if (!qs.length) {
      setView(crumbs([['Quiz', '#/quiz'], [title]]) + '<div class="card empty"><div class="big">🎯</div><p>No questions here yet. ' + (mode === 'weak' ? 'Answer some quizzes first — anything you get wrong lands here.' : 'Bookmark questions with <b>Hard?</b> while you quiz.') + '</p><a class="btn" href="#/quiz/run?mode=quick">Quick 10</a></div>');
      return;
    }
    let i = 0, score = 0;
    const answers = [];
    let timerId = null;
    const endAt = mock ? Date.now() + 45 * 60 * 1000 : 0;
    const finish = () => {
      clearInterval(timerId);
      const pct = Math.round((score / qs.length) * 100);
      const xp = mock ? score * 4 + (pct >= 70 ? 30 : 0) : score * 3;
      if (xp) S.addXP(xp, title);
      st.history.push({ d: U.today(), kind: mock ? 'mock' : mode, score: pct });
      if (st.history.length > 100) st.history.shift();
      S.save();
      if (pct >= 70) U.confetti(80);
      const wrong = answers.filter((a) => !a.ok);
      setView(
        crumbs([['Quiz', '#/quiz'], [title]]) +
        '<div class="card center"><div class="score-big">' + pct + '%</div><p>' + score + ' of ' + qs.length + ' correct</p><p class="muted">' +
        (pct >= 85 ? 'Excellent — exam ready on this material! ⛵' : pct >= 70 ? 'Good work — tidy up the misses below.' : pct >= 50 ? 'Getting there. Review the misses and bookmark the tricky ones.' : 'Keep at it — revisit the lessons, then try again.') + '</p>' +
        '<div class="row" style="justify-content:center"><a class="btn" href="#/quiz/run?mode=' + mode + (params.get('m') ? '&m=' + params.get('m') : '') + '">Again</a><a class="btn secondary" href="#/quiz">Quiz menu</a></div></div>' +
        (wrong.length ? '<div class="section-title"><h2>Review your misses</h2><span class="muted">' + wrong.length + '</span></div>' + wrong.map((a) => '<div class="card"><div class="row between" style="align-items:flex-start"><b style="flex:1">' + a.q.q + '</b>' + S.bmButton(a.q.id) + '</div><p class="mt1 mb0"><span class="chip bad">You: ' + a.chosen + '</span></p><p class="mt1 mb0"><span class="chip ok">Answer: ' + a.q.o[a.q.a] + '</span></p>' + (a.q.x ? '<p class="mt1 mb0 muted">' + a.q.x + '</p>' : '') + '</div>').join('') : '')
      );
    };
    const render = () => {
      if (i >= qs.length) return finish();
      const q = qs[i];
      const mod = S.index.module[q.m];
      setView(
        crumbs([['Quiz', '#/quiz'], [title]]) +
        '<div class="qmeta"><span>Question ' + (i + 1) + ' / ' + qs.length + '</span><span>' + (mock ? '⏱ <span class="timer" id="timer"></span>' : mod.icon + ' ' + mod.title) + '</span></div>' +
        '<div class="bar"><i style="width:' + Math.round((i / qs.length) * 100) + '%"></i></div>' +
        '<div class="card mt2" id="qcard"></div><div class="row" style="justify-content:flex-end"><button class="btn" id="nextBtn" disabled>' + (i + 1 === qs.length ? 'Finish' : 'Next →') + '</button></div>'
      );
      renderQuestion(document.getElementById('qcard'), q, {
        practice: !mock,
        onAnswer: (ok, o) => { if (ok) score++; answers.push({ q, ok, chosen: o.text }); const nb = document.getElementById('nextBtn'); nb.disabled = false; if (mock) setTimeout(() => { i++; render(); }, 350); }
      });
      document.getElementById('nextBtn').onclick = () => { i++; render(); };
      tick();
    };
    const tick = () => {
      if (!mock) return;
      const el = document.getElementById('timer');
      const left = Math.max(0, endAt - Date.now());
      if (el) el.textContent = Math.floor(left / 60000) + ':' + String(Math.floor((left % 60000) / 1000)).padStart(2, '0');
      if (left <= 0) { U.toast('Time’s up!'); finish(); }
    };
    if (mock) timerId = setInterval(tick, 1000);
    render();
    return () => clearInterval(timerId);
  });

  /* ================================================================ EXAM INFO */
  route(/^\/exam$/, function () {
    setView(
      crumbs([['Quiz', '#/quiz'], ['About the exam']]) +
      '<h1>🎓 The Day Skipper theory exam</h1>' +
      '<div class="card"><h2>Format</h2><ul><li><b>Two papers</b>: a <b>General</b> paper (short written answers on seamanship, safety, collision regulations, buoyage, lights, weather, tides) and a <b>Chartwork / navigation</b> paper (plotting and calculations on training charts).</li><li>Typically about <b>90 minutes each</b> in a classroom (training providers report around 120 minutes each when sat online).</li><li>It is <b>open-book</b> for reference material: the <b>RYA Training Almanac</b>, <b>RYA Training Charts</b> (3 & 4), a plotter, dividers, pencil, rubber and calculator. No personal notes.</li></ul><p class="muted mb0">Details can vary between training centres and syllabus updates — confirm with your RYA school.</p></div>' +
      '<div class="card"><h2>How it is marked</h2><p>There is no published percentage pass mark. Your instructor grades the papers (e.g. Good / Average / Fair / Poor). <b>Average or better passes</b>. Below that, you get feedback and can re-sit the questions. The key difference examiners look for: a small slip vs an <b>error in principle</b>.</p></div>' +
      '<div class="card"><h2>Exam tips</h2><ul>' +
        '<li>Read every question twice. Underline what it actually asks (true or magnetic? height or time? springs or neaps?).</li>' +
        '<li><b>Show your working</b> — method marks matter.</li>' +
        '<li>Tide tables in the almanac are in <b>UT</b> — add 1 hour for BST when the question is in summer time.</li>' +
        '<li>Decide springs/neaps from the <b>range</b>, and use the right tidal curve.</li>' +
        '<li>Chart bearings are <b>true</b>; steering and hand-bearing compass are <b>magnetic/compass</b> — convert with variation (and deviation).</li>' +
        '<li>Label every plot with time and log; use the standard arrows (1 water, 2 ground, 3 tide).</li>' +
        '<li>Measure distance on the <b>latitude</b> scale.</li>' +
        '<li>For a course to steer: <b>tide first, then boat speed</b>; then apply leeway into the wind.</li>' +
        '<li>Know the Rule 18 order, every light & shape combination, fog signals, cardinal marks and the Mayday sequence <b>by heart</b>.</li>' +
      '</ul></div>' +
      '<div class="card"><h2>A study plan that works</h2><ol><li>One lesson a day (about 20 minutes) and mark it learned.</li><li>Do your due flashcards every day — even 5 minutes keeps the streak alive.</li><li>Bookmark anything tricky and drill your bookmarks twice a week.</li><li>Use the trainers for lights, buoys, give-way and tides until they’re automatic.</li><li>From two weeks before the exam: a mock exam every other day, and practise chartwork on the training charts with the almanac.</li></ol><p class="mb0">The RYA expects at least <b>40 hours</b> of study for the course.</p></div>' +
      '<div class="card"><h2>After the theory</h2><p class="mb0">The theory certificate doesn’t expire. Next comes the <b>Day Skipper Practical</b> course on a yacht — the practical certificate is what lets you skipper and apply for an ICC to charter abroad.</p></div>'
    );
  });

  /* ================================================================ SOURCES */
  route(/^\/sources$/, function () {
    const src = [
      ['COLREGs / IRPCS full text (International rules)', 'https://en.wikisource.org/wiki/International_Regulations_for_Preventing_Collisions_at_Sea'],
      ['Met Office — marine forecast glossary', 'https://weather.metoffice.gov.uk/guides/coast-and-sea/glossary'],
      ['Met Office — Beaufort wind force scale', 'https://weather.metoffice.gov.uk/guides/coast-and-sea/beaufort-scale'],
      ['GOV.UK — GMDSS VHF DSC procedures for small boat users (Mayday, Pan-Pan)', 'https://www.gov.uk/government/publications/gmdss-sea-areas-and-procedures-for-small-boat-users/gmdss-vhf-dsc-procedures-for-small-boat-users'],
      ['GOV.UK — Maritime Safety Information leaflet', 'https://www.gov.uk/government/publications/maritime-safety-information-leaflet/maritime-safety-information-leaflet'],
      ['RYA — Maydays and Pan-Pan', 'https://www.rya.org.uk/blog/maydays-and-pan-pan'],
      ['RYA — Man overboard', 'https://www.rya.org.uk/water-safety/man-overboard'],
      ['RYA — Lifejackets', 'https://www.rya.org.uk/blog/everything-you-need-to-know-about-lifejackets'],
      ['RYA — Cold water shock', 'https://www.rya.org.uk/water-safety/cold-water-shock-safety/cold-water-shock/'],
      ['RYA — Distress flares', 'https://www.rya.org.uk/water-safety/safety-equipment/distress-flares/'],
      ['RYA — Electronic visual distress signals', 'https://www.rya.org.uk/water-safety/safety-equipment/electronic-visual-distress-signals/'],
      ['RYA — Liferafts', 'https://www.rya.org.uk/water-safety/safety-equipment/liferaft/'],
      ['RYA — 406 MHz EPIRB & PLB', 'https://www.rya.org.uk/water-safety/safety-equipment/406-mhz-epirb-plb/'],
      ['RYA — Fire safety on boats', 'https://www.rya.org.uk/water-safety/boat-safety-and-maintenance/fire-safety-on-boats/'],
      ['RYA — Gas safety on boats', 'https://www.rya.org.uk/water-safety/gas-safety/gas-safety-on-boats/'],
      ['RYA — Carbon monoxide', 'https://www.rya.org.uk/water-safety/carbon-monoxide-safety/carbon-monoxide/'],
      ['RYA — SOLAS V regulations', 'https://www.rya.org.uk/regulations/solas-v-regulations/'],
      ['Wikipedia — Cardinal mark (IALA)', 'https://en.wikipedia.org/wiki/Cardinal_mark'],
      ['Wikipedia — Lateral mark (IALA regions)', 'https://en.wikipedia.org/wiki/Lateral_mark'],
      ['Wikipedia — Light characteristic', 'https://en.wikipedia.org/wiki/Light_characteristic'],
      ['Wikipedia — Emergency wreck buoy', 'https://en.wikipedia.org/wiki/Emergency_wreck_buoy'],
      ['IALA buoyage overview (regions & marks)', 'https://ialacolreg.com/en/iala'],
      ['PZSC — Chart datum & height definitions', 'https://pzsc.org.uk/shorebased/datum/'],
      ['Sailing Issues — tides & tidal streams course', 'https://sailingissues.com/navcourse7.html'],
      ['Wikipedia — Rule of twelfths', 'https://en.wikipedia.org/wiki/Rule_of_twelfths'],
      ['Wikipedia — Point of sail', 'https://en.wikipedia.org/wiki/Point_of_sail'],
      ['Animated Knots by Grog (watch every knot tied)', 'https://www.animatedknots.com/boating-knots'],
      ['Yachting Monthly — Helicopter rescue at sea', 'https://www.yachtingmonthly.com/sailing-skills/helicopter-rescue-at-sea-30559'],
      ['Day Skipper syllabus summaries (training providers)', 'https://classic-sailing.com/article/rya-day-skipper-theory-syllabus/'],
      ['Day Skipper exam format (training provider)', 'https://www.sailingcourseonline.co.uk/blog/day-skipper-theory-exam/']
    ];
    setView(
      crumbs([['Home', '#/'], ['Sources']]) +
      '<h1>Sources</h1><p class="muted">Every rule, number and definition in Saily was checked against these references (December 2026). Where sources disagreed, the official text (COLREGs, Met Office, HM Coastguard / GOV.UK, RYA) was followed.</p>' +
      '<div class="card"><ol class="src-list">' + src.map((s) => '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + '</a></li>').join('') + '</ol></div>' +
      '<div class="card"><h2>Important</h2><p class="mb0">Saily is an independent study aid and is not affiliated with or endorsed by the RYA. Regulations, broadcast times and channels change — always check your current almanac, charts, Notices to Mariners and local rules before you sail.</p></div>'
    );
  });

  /* ================================================================ SETTINGS */
  route(/^\/settings$/, function () {
    const s = st.settings;
    setView(
      crumbs([['Home', '#/'], ['Settings']]) + '<h1>Settings</h1>' +
      '<div class="card stack"><div><label class="field" for="examDate">Exam date</label><input type="date" id="examDate" value="' + (st.examDate || '') + '"></div>' +
      '<div><label class="field">Theme</label><div class="seg" id="themeSeg">' + ['auto', 'light', 'dark'].map((t) => '<button data-v="' + t + '" class="' + (s.theme === t ? 'on' : '') + '">' + t[0].toUpperCase() + t.slice(1) + '</button>').join('') + '</div></div>' +
      '<div><label class="field">Default buoyage region for trainers</label><div class="seg" id="regionSeg">' + ['A', 'B'].map((t) => '<button data-v="' + t + '" class="' + (s.region === t ? 'on' : '') + '">Region ' + t + '</button>').join('') + '</div></div>' +
      '<div><label class="field">Sound in trainers</label><div class="seg" id="soundSeg"><button data-v="1" class="' + (s.sound ? 'on' : '') + '">On</button><button data-v="0" class="' + (!s.sound ? 'on' : '') + '">Off</button></div></div></div>' +
      '<div class="card"><h2>Your progress</h2><p>' + st.xp + ' XP · ' + Object.keys(st.lessons).length + ' lessons · ' + Object.keys(st.srs).length + ' cards in deck · ' + S.bm.count() + ' bookmarks · best streak ' + (st.streak.best || 0) + ' days</p>' +
      '<p class="muted">Progress is saved on this device only. To move it between your phone and computer, export a backup here and import it on the other device.</p>' +
      '<div class="row"><button class="btn secondary" id="exportBtn">⬇ Export backup</button><label class="btn secondary" for="importFile">⬆ Import backup</label><input type="file" id="importFile" accept="application/json,.json" hidden></div>' +
      '<hr><button class="btn danger small" id="resetBtn">Reset all progress</button></div>' +
      '<div class="card"><h2>Install on your phone</h2><p class="mb0">Open Saily in your phone’s browser, then use <b>Add to Home Screen</b> (Safari: Share → Add to Home Screen; Chrome: ⋮ → Install app). It then works offline — perfect on board.</p></div>'
    );
    document.getElementById('examDate').onchange = (e) => { st.examDate = e.target.value; S.save(); U.toast('Exam date saved'); };
    const seg = (id, fn) => document.getElementById(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; document.querySelectorAll('#' + id + ' button').forEach((x) => x.classList.toggle('on', x === b)); fn(b.dataset.v); S.save(); });
    seg('themeSeg', (v) => { s.theme = v; S.applyTheme(); });
    seg('regionSeg', (v) => { s.region = v; });
    seg('soundSeg', (v) => { s.sound = v === '1'; });
    document.getElementById('exportBtn').onclick = () => {
      const blob = new Blob([S.exportData()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'saily-backup-' + U.today() + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    document.getElementById('importFile').onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { S.importData(r.result); S.applyTheme(); U.toast('Backup imported ✓'); go(); } catch (err) { U.toast('Could not import: ' + err.message); } };
      r.readAsText(f);
    };
    document.getElementById('resetBtn').onclick = () => { if (confirm('Delete all progress, bookmarks and flashcard history on this device? This cannot be undone.')) { S.resetData(); S.applyTheme(); U.toast('Progress reset'); go(); } };
  });

  /* ================================================================ boot */
  go();
  // Offline support when hosted (e.g. GitHub Pages). Skipped on localhost so edits show up immediately while developing.
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if ('serviceWorker' in navigator && location.protocol === 'https:' && !isLocal) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
