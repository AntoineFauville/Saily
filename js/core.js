/* Saily core: namespace, utilities, persistent state, XP, streaks, bookmarks, spaced repetition. */
(function () {
  'use strict';
  const S = (window.Saily = window.Saily || {});
  S.modules = [];
  S.questions = [];
  S.trainers = [];
  S.figs = {};

  /* ------------------------------------------------------------------ utils */
  const U = (S.util = {});
  U.$ = (sel, root) => (root || document).querySelector(sel);
  U.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  U.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  U.shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  U.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  U.rand = (min, max) => min + Math.random() * (max - min);
  U.randInt = (min, max) => Math.floor(U.rand(min, max + 1));
  U.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  U.norm360 = (d) => ((d % 360) + 360) % 360;
  U.norm180 = (d) => { d = U.norm360(d); return d > 180 ? d - 360 : d; };
  U.deg3 = (d) => String(Math.round(U.norm360(d)) % 360).padStart(3, '0') + '°';
  U.rad = (d) => (d * Math.PI) / 180;
  U.ymd = (d) => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  U.today = () => U.ymd(new Date());
  U.addDays = (ymd, n) => { const [y, m, d] = ymd.split('-').map(Number); const dt = new Date(y, m - 1, d); dt.setDate(dt.getDate() + n); return U.ymd(dt); };
  U.daysBetween = (a, b) => { const p = (s) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); }; return Math.round((p(b) - p(a)) / 86400000); };
  U.hhmm = (mins) => { mins = ((Math.round(mins) % 1440) + 1440) % 1440; return String(Math.floor(mins / 60)).padStart(2, '0') + String(mins % 60).padStart(2, '0'); };
  U.fmt1 = (n) => (Math.round(n * 10) / 10).toFixed(1);
  U.svgEl = (tag, attrs) => { const el = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in attrs || {}) el.setAttribute(k, attrs[k]); return el; };
  U.debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  U.toast = function (msg, kind) {
    const box = document.getElementById('toast');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast' + (kind ? ' ' + kind : '');
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => { el.style.transition = 'opacity .3s'; el.style.opacity = '0'; }, 1900);
    setTimeout(() => el.remove(), 2300);
  };

  U.confetti = function (n) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#13a3b6', '#e8893a', '#f2c12e', '#179a4c', '#d62839', '#ffffff'];
    for (let i = 0; i < (n || 40); i++) {
      const c = document.createElement('i');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = U.pick(colors);
      c.style.animationDelay = Math.random() * 0.5 + 's';
      c.style.animationDuration = 1.2 + Math.random() * 1.2 + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 3200);
    }
  };

  /* ------------------------------------------------------------------ state */
  const KEY = 'saily.v1';
  const defaults = () => ({
    v: 1,
    xp: 0,
    streak: { count: 0, best: 0, last: null },
    lessons: {},      // lessonId -> date learned
    bookmarks: {},    // itemId -> {t: timestamp, note}
    srs: {},          // flashId -> {box, due}
    qstats: {},       // questionId -> {r, w, last}
    trainers: {},     // trainerId -> {plays, best}
    settings: { theme: 'auto', region: 'A', sound: true },
    examDate: '',
    history: []       // [{d, kind, score}]
  });
  let state = defaults();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      state = Object.assign(defaults(), saved);
      state.settings = Object.assign(defaults().settings, saved.settings || {});
      state.streak = Object.assign(defaults().streak, saved.streak || {});
    }
  } catch (e) { /* storage unavailable: run in memory */ }
  S.state = state;
  S.save = function () { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } };
  S.exportData = () => JSON.stringify(state, null, 2);
  S.importData = function (json) {
    const d = JSON.parse(json);
    if (!d || typeof d !== 'object' || !('xp' in d)) throw new Error('Not a Saily backup file');
    Object.keys(state).forEach((k) => delete state[k]);
    Object.assign(state, defaults(), d);
    S.save();
  };
  S.resetData = function () { Object.keys(state).forEach((k) => delete state[k]); Object.assign(state, defaults()); S.save(); };

  /* ------------------------------------------------------------------ theme */
  S.applyTheme = function () {
    const t = state.settings.theme;
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
  };
  S.applyTheme();

  /* ------------------------------------------------------------------ XP & levels */
  S.levels = [
    { xp: 0, name: 'Landlubber', icon: '🏝️' },
    { xp: 120, name: 'Deckhand', icon: '🧽' },
    { xp: 350, name: 'Bosun', icon: '🪢' },
    { xp: 750, name: 'First Mate', icon: '🧭' },
    { xp: 1400, name: 'Skipper', icon: '⛵' },
    { xp: 2400, name: 'Salty Skipper', icon: '🌊' },
    { xp: 3800, name: 'Old Sea Dog', icon: '⚓' }
  ];
  S.levelInfo = function () {
    let i = 0;
    while (i + 1 < S.levels.length && state.xp >= S.levels[i + 1].xp) i++;
    const cur = S.levels[i], next = S.levels[i + 1];
    const pct = next ? Math.round(((state.xp - cur.xp) / (next.xp - cur.xp)) * 100) : 100;
    return { index: i, cur, next, pct };
  };
  S.addXP = function (n, reason) {
    const before = S.levelInfo().index;
    state.xp += n;
    S.touchStreak();
    S.save();
    if (reason !== false) U.toast('+' + n + ' XP' + (reason ? ' · ' + reason : ''), 'xp');
    const after = S.levelInfo();
    if (after.index > before) {
      setTimeout(() => { U.toast('New rank: ' + after.cur.icon + ' ' + after.cur.name + '!', 'xp'); U.confetti(60); }, 600);
    }
    if (S.renderTopStats) S.renderTopStats();
  };
  S.touchStreak = function () {
    const t = U.today();
    const st = state.streak;
    if (st.last === t) return;
    if (st.last && U.daysBetween(st.last, t) === 1) st.count += 1;
    else st.count = 1;
    st.best = Math.max(st.best || 0, st.count);
    st.last = t;
  };
  S.streakAlive = function () {
    const st = state.streak;
    if (!st.last) return 0;
    const gap = U.daysBetween(st.last, U.today());
    return gap <= 1 ? st.count : 0;
  };

  /* ------------------------------------------------------------------ bookmarks ("hard to remember") */
  S.bm = {
    has: (id) => !!state.bookmarks[id],
    toggle(id) {
      if (state.bookmarks[id]) { delete state.bookmarks[id]; U.toast('Removed from “hard to remember”'); }
      else { state.bookmarks[id] = { t: Date.now() }; U.toast('🔖 Bookmarked as hard to remember'); }
      S.save();
      if (S.renderBadges) S.renderBadges();
      return !!state.bookmarks[id];
    },
    remove(id) { delete state.bookmarks[id]; S.save(); if (S.renderBadges) S.renderBadges(); },
    ids: () => Object.keys(state.bookmarks).sort((a, b) => state.bookmarks[b].t - state.bookmarks[a].t),
    count: () => Object.keys(state.bookmarks).length
  };
  S.bmButton = function (id, label) {
    const on = S.bm.has(id);
    return '<button class="bm" type="button" data-bm="' + U.esc(id) + '" aria-pressed="' + on + '" title="Mark as hard to remember">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg><span>' + (label || (on ? 'Hard' : 'Hard?')) + '</span></button>';
  };
  document.addEventListener('click', function (e) {
    const b = e.target.closest('[data-bm]');
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    const on = S.bm.toggle(b.getAttribute('data-bm'));
    U.$$('[data-bm="' + CSS.escape(b.getAttribute('data-bm')) + '"]').forEach((el) => {
      el.setAttribute('aria-pressed', String(on));
      const sp = el.querySelector('span');
      if (sp && !el.hasAttribute('data-fixed-label')) sp.textContent = on ? 'Hard' : 'Hard?';
    });
  });

  /* ------------------------------------------------------------------ spaced repetition (Leitner) */
  const INTERVALS = [0, 1, 3, 7, 16, 35]; // days for box 0..5
  S.srs = {
    get: (id) => state.srs[id] || null,
    isDue(id) { const r = state.srs[id]; return !r || r.due <= U.today(); },
    isNew: (id) => !state.srs[id],
    grade(id, good) {
      const r = state.srs[id] || { box: 0, due: U.today() };
      r.box = good ? Math.min(5, r.box + 1) : 0;
      r.due = U.addDays(U.today(), good ? INTERVALS[r.box] : 0);
      state.srs[id] = r;
      S.save();
    },
    dueList(ids) { return ids.filter((id) => state.srs[id] && state.srs[id].due <= U.today()); },
    mastered: () => Object.values(state.srs).filter((r) => r.box >= 4).length
  };

  /* ------------------------------------------------------------------ registries (filled after content loads) */
  S.index = { lesson: {}, card: {}, flash: {}, question: {}, module: {} };
  S.buildIndex = function () {
    const I = S.index;
    S.modules.forEach((m, mi) => {
      m.n = mi + 1;
      I.module[m.id] = m;
      m.lessons.forEach((l, li) => {
        l.module = m;
        l.n = li + 1;
        I.lesson[l.id] = l;
        (l.cards || []).forEach((c, ci) => {
          c.id = c.id || l.id + '-c' + (ci + 1);
          c.lesson = l;
          I.card[c.id] = c;
        });
        l.flashIds = [];
        (l.flash || []).forEach((f, fi) => {
          const id = l.id + '-f' + (fi + 1);
          I.flash[id] = { id, q: f[0], a: f[1], lesson: l, module: m };
          l.flashIds.push(id);
        });
      });
    });
    S.questions.forEach((q) => { I.question[q.id] = q; });
  };
  S.allFlashIds = () => Object.keys(S.index.flash);
  S.flashDueCount = function () {
    // due = reviewed cards whose date has come + up to 10 new cards from learned lessons
    let due = 0;
    Object.keys(S.index.flash).forEach((id) => { const r = state.srs[id]; if (r && r.due <= U.today()) due++; });
    return due;
  };

  /* resolve any bookmarkable id into something displayable */
  S.resolve = function (id) {
    const I = S.index;
    if (I.card[id]) { const c = I.card[id]; return { kind: 'Lesson card', title: c.t, html: S.renderCardBody(c), module: c.lesson.module, link: '#/lesson/' + c.lesson.id }; }
    if (I.flash[id]) { const f = I.flash[id]; return { kind: 'Flashcard', title: f.q, html: '<p>' + f.a + '</p>', module: f.module, link: '#/lesson/' + f.lesson.id }; }
    if (I.question[id]) { const q = I.question[id]; return { kind: 'Quiz question', title: q.q, html: '<p><b>Answer:</b> ' + q.o[q.a] + '</p>' + (q.x ? '<p class="muted">' + q.x + '</p>' : ''), module: I.module[q.m], link: '#/quiz' }; }
    if (id.indexOf('knot:') === 0 && S.knotInfo) { const k = S.knotInfo(id.slice(5)); if (k) return { kind: 'Knot', title: k.name, html: '<p>' + k.use + '</p>', module: I.module.ropes, link: '#/train/knots' }; }
    return null;
  };
  S.renderCardBody = function (c) {
    let h = '<div class="content">' + c.b + '</div>';
    if (c.fig && S.figs[c.fig]) h += '<figure class="fig">' + S.figs[c.fig]() + (c.cap ? '<figcaption>' + c.cap + '</figcaption>' : '') + '</figure>';
    if (c.m) h += '<div class="hook"><b>Remember it:</b> ' + c.m + '</div>';
    if (c.w) h += '<div class="warn"><b>Safety:</b> ' + c.w + '</div>';
    return h;
  };

  /* ------------------------------------------------------------------ trainer registry */
  S.registerTrainer = function (t) { S.trainers.push(t); };
  S.recordTrainer = function (id, score) {
    const r = state.trainers[id] || { plays: 0, best: 0 };
    r.plays++;
    if (typeof score === 'number') r.best = Math.max(r.best, score);
    state.trainers[id] = r;
    S.save();
  };

  /* ------------------------------------------------------------------ small audio helper (horn / bell / beep) */
  let actx = null;
  S.audio = {
    ctx() {
      if (!actx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; actx = new AC(); }
      if (actx.state === 'suspended') actx.resume();
      return actx;
    },
    horn(start, dur, freq) {
      const c = S.audio.ctx(); if (!c) return;
      const t0 = c.currentTime + start;
      const g = c.createGain();
      const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.35, t0 + 0.05);
      g.gain.setValueAtTime(0.35, t0 + dur - 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      [freq || 150, (freq || 150) * 1.5].forEach((fr, i) => {
        const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fr;
        const og = c.createGain(); og.gain.value = i ? 0.5 : 1;
        o.connect(og); og.connect(f);
        o.start(t0); o.stop(t0 + dur + 0.05);
      });
      f.connect(g); g.connect(c.destination);
    },
    bell(start, freq, vol) {
      const c = S.audio.ctx(); if (!c) return;
      const t0 = c.currentTime + start;
      [1, 2.76, 5.4].forEach((m, i) => {
        const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = (freq || 880) * m;
        const g = c.createGain();
        g.gain.setValueAtTime((vol || 0.25) / (i + 1), t0);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.2 / (i + 1));
        o.connect(g); g.connect(c.destination);
        o.start(t0); o.stop(t0 + 1.3);
      });
    },
    stopAll() { if (actx) { actx.close(); actx = null; } }
  };
})();
