/* Trainer: Sound signals (COLREGs Rules 32–35) — listen, see the pattern, name the signal. */
(function () {
  'use strict';
  const S = window.Saily, U = S.util;
  // S = short blast (~1 s), L = prolonged blast (4–6 s), ~ = 2 s pause, BELL = rapid bell 5 s, AGROUND = 3 strokes + bell + 3 strokes
  const SIG = [
    { id: 's1', pat: 'S', meaning: 'I am altering my course to starboard', ctx: 'Power vessel, in sight of another (Rule 34)' },
    { id: 's2', pat: 'SS', meaning: 'I am altering my course to port', ctx: 'Power vessel, in sight (Rule 34)' },
    { id: 's3', pat: 'SSS', meaning: 'I am operating astern propulsion', ctx: 'Power vessel, in sight (Rule 34)' },
    { id: 's5', pat: 'SSSSS', meaning: 'I doubt you are taking enough action to avoid collision', ctx: 'Any vessel, in sight (Rule 34(d))' },
    { id: 'l1', pat: 'L', meaning: 'Power vessel making way in fog (every 2 min) — or nearing a blind bend', ctx: 'Rule 35(a) / Rule 34(e)' },
    { id: 'l2', pat: 'L~L', meaning: 'Power vessel underway but stopped, in fog (every 2 min)', ctx: 'Rule 35(b)' },
    { id: 'lss', pat: 'LSS', meaning: 'Sailing, fishing, NUC, RAM, CBD, towing or pushing — in fog (every 2 min)', ctx: 'Rule 35(c) · Morse “D”' },
    { id: 'lsss', pat: 'LSSS', meaning: 'Vessel being towed, in fog', ctx: 'Rule 35(e) · Morse “B”' },
    { id: 'lls', pat: 'LLS', meaning: 'Narrow channel: I intend to overtake you on your starboard side', ctx: 'Rule 34(c)' },
    { id: 'llss', pat: 'LLSS', meaning: 'Narrow channel: I intend to overtake you on your port side', ctx: 'Rule 34(c)' },
    { id: 'lsls', pat: 'LSLS', meaning: 'Agreement — you may overtake me', ctx: 'Rule 34(c)(ii) · Morse “C”' },
    { id: 'ssss', pat: 'SSSS', meaning: 'Pilot vessel identity (added to her fog signal)', ctx: 'Rule 35(k) · Morse “H”' },
    { id: 'sls', pat: 'SLS', meaning: 'Vessel at anchor warning an approaching vessel (fog)', ctx: 'Rule 35(g) · Morse “R”' },
    { id: 'bell', pat: 'BELL', meaning: 'Vessel at anchor in fog (rapid bell ~5 s, every minute)', ctx: 'Rule 35(g)' },
    { id: 'aground', pat: 'AGROUND', meaning: 'Vessel aground in fog (3 strokes, rapid bell, 3 strokes)', ctx: 'Rule 35(h)' }
  ];
  const SHORT = 1.0, LONG = 4.5, GAP = 1.0;

  // timeline: [{kind:'S'|'L'|'BELL'|'STROKE', start, dur}]
  function timeline(pat) {
    const t = []; let at = 0;
    if (pat === 'BELL') { t.push({ kind: 'BELL', start: 0, dur: 5 }); return t; }
    if (pat === 'AGROUND') {
      for (let i = 0; i < 3; i++) t.push({ kind: 'STROKE', start: i * 1.0, dur: 0.3 });
      t.push({ kind: 'BELL', start: 3.6, dur: 5 });
      for (let i = 0; i < 3; i++) t.push({ kind: 'STROKE', start: 9.2 + i * 1.0, dur: 0.3 });
      return t;
    }
    for (const ch of pat) {
      if (ch === '~') { at += 1.0; continue; }
      const d = ch === 'S' ? SHORT : LONG;
      t.push({ kind: ch, start: at, dur: d });
      at += d + GAP;
    }
    return t;
  }
  const morse = (pat) => pat === 'BELL' ? '🔔 rapid ringing ~5 s' : pat === 'AGROUND' ? '🔔 · · · then rapid ringing then · · ·' : pat.replace(/~/g, ' ').split('').map((c) => (c === 'S' ? '·' : c === 'L' ? '—' : ' ')).join(' ');

  function render(el) {
    const timers = [];
    const clearTimers = () => { timers.forEach(clearTimeout); timers.length = 0; S.audio.stopAll(); };
    let score = 0, total = 0;
    const soundOn = () => S.state.settings.sound !== false;

    function barsHTML(pat) {
      const tl = timeline(pat);
      const end = Math.max.apply(null, tl.map((b) => b.start + b.dur));
      return '<div class="sigbars" style="position:relative;height:34px;border-radius:8px;background:var(--surface-3);overflow:hidden">' +
        tl.map((b, i) => '<i data-b="' + i + '" style="position:absolute;top:7px;height:20px;border-radius:6px;left:' + ((b.start / end) * 100).toFixed(2) + '%;width:' + Math.max(1.2, (b.dur / end) * 100).toFixed(2) + '%;background:' + (b.kind === 'BELL' || b.kind === 'STROKE' ? '#c9a227' : 'var(--muted)') + ';opacity:.45;transition:opacity .1s"></i>').join('') + '</div>';
    }
    function play(pat, box) {
      clearTimers();
      const tl = timeline(pat);
      tl.forEach((b, i) => {
        if (soundOn()) {
          if (b.kind === 'S' || b.kind === 'L') S.audio.horn(b.start, b.dur, 150);
          else if (b.kind === 'STROKE') S.audio.bell(b.start, 880, 0.35);
          else if (b.kind === 'BELL') for (let k = 0; k < b.dur / 0.16; k++) S.audio.bell(b.start + k * 0.16, 880, 0.18);
        }
        if (box) {
          timers.push(setTimeout(() => { const bar = box.querySelector('[data-b="' + i + '"]'); if (bar) { bar.style.opacity = '1'; bar.style.background = b.kind === 'S' || b.kind === 'L' ? 'var(--sea)' : '#e8a317'; } }, b.start * 1000));
          timers.push(setTimeout(() => { const bar = box.querySelector('[data-b="' + i + '"]'); if (bar) bar.style.opacity = '.45'; }, (b.start + b.dur) * 1000));
        }
      });
    }

    el.innerHTML = '<div class="seg scroll" id="smode"><button data-m="quiz" class="on">🎧 Listen & name it</button><button data-m="list">📖 All signals</button></div>' +
      (soundOn() ? '' : '<div class="warn mt1">Sound is switched off in Settings — you’ll see the blast pattern only.</div>') +
      '<p class="muted mt1" style="font-size:.85rem">Short blast ≈ 1 s · prolonged blast 4–6 s. Turn your phone’s volume up (and the silent switch off).</p><div id="sbody"></div>';
    const body = el.querySelector('#sbody');
    el.querySelector('#smode').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; U.$$('#smode button', el).forEach((x) => x.classList.toggle('on', x === b)); clearTimers(); b.dataset.m === 'list' ? list() : quiz(); });

    function quiz() {
      const sig = U.pick(SIG);
      const opts = U.shuffle([sig].concat(U.shuffle(SIG.filter((x) => x.id !== sig.id)).slice(0, 3)));
      body.innerHTML = '<div class="qmeta"><span>Score ' + score + '/' + total + '</span></div><div class="card flat center"><button class="btn" id="splay">▶ Play the signal</button><div class="mt2" id="sbars">' + barsHTML(sig.pat) + '</div></div>' +
        '<p class="big-q">What does it mean?</p><div class="qopts">' + opts.map((o) => '<button class="qopt" data-id="' + o.id + '">' + o.meaning + '</button>').join('') + '</div><div id="sfb"></div>';
      body.querySelector('#splay').onclick = () => play(sig.pat, body.querySelector('#sbars'));
      play(sig.pat, body.querySelector('#sbars'));
      body.querySelectorAll('.qopt').forEach((b) => {
        b.onclick = () => {
          const ok = b.dataset.id === sig.id; total++; if (ok) score++;
          body.querySelectorAll('.qopt').forEach((x) => { x.disabled = true; if (x.dataset.id === sig.id) x.classList.add('correct'); });
          if (!ok) b.classList.add('wrong');
          body.querySelector('#sfb').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓ Correct!' : '✗ ' + sig.meaning) + '<span class="detail"><b style="font-size:1.2rem;letter-spacing:.2em">' + morse(sig.pat) + '</b> — ' + sig.ctx + '</span></div><div class="row mt1"><button class="btn" id="snext">Next signal →</button></div>';
          body.querySelector('#snext').onclick = quiz;
          if (ok && score % 6 === 0) S.addXP(10, 'Sound signals');
          S.recordTrainer('sounds', score);
        };
      });
    }
    function list() {
      body.innerHTML = '<div class="stack">' + SIG.map((s) => '<div class="card flat"><div class="row between"><b style="font-size:1.1rem;letter-spacing:.15em">' + morse(s.pat) + '</b><button class="btn small secondary" data-p="' + s.id + '">▶ Play</button></div><p class="mb0 mt1">' + s.meaning + '</p><small>' + s.ctx + '</small><div class="mt1" id="bars-' + s.id + '">' + barsHTML(s.pat) + '</div></div>').join('') + '</div>' +
        '<div class="note mt2"><b>Memory trick:</b> read fog signals as Morse letters — sailing/fishing/restricted = <b>D</b> (—··), towed = <b>B</b> (—···), anchored warning = <b>R</b> (·—·), pilot = <b>H</b> (····).</div>';
      body.querySelectorAll('[data-p]').forEach((b) => { b.onclick = () => { const s = SIG.find((x) => x.id === b.dataset.p); play(s.pat, body.querySelector('#bars-' + s.id)); }; });
    }
    quiz();
    return clearTimers;
  }

  S.registerTrainer({ id: 'sounds', icon: '📯', title: 'Sound signals', desc: 'Hear the horn and bell signals — manoeuvring, overtaking, fog, anchored, aground — and name them.', render });
})();
