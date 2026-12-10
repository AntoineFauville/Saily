/* Trainer: Night lights & day shapes — identify vessels from what you would actually see (COLREGs Part C). */
(function () {
  'use strict';
  const S = window.Saily, U = S.util;

  // Light colours. mh = masthead lights [{x,h}], ar = all-round lights [{c,x,h}], side/stern/tow flags, tri = tricolour.
  // x: position along the hull (-1 stern … +1 bow); h: height (0 deck … 1 top)
  const V = [
    { id: 'power', name: 'Power-driven vessel under 50 m', mh: [{ x: 0.35, h: 0.62 }], side: 1, stern: 1, rule: 'Rule 23', tip: 'One white masthead light over sidelights. Under way, making way.' },
    { id: 'power50', name: 'Power-driven vessel 50 m or more', mh: [{ x: 0.55, h: 0.55 }, { x: -0.35, h: 0.78 }], side: 1, stern: 1, rule: 'Rule 23', tip: 'Two masthead lights — the after one higher. Their spacing tells you her heading.' },
    { id: 'sail', name: 'Sailing vessel', side: 1, stern: 1, rule: 'Rule 25', tip: 'Sidelights and sternlight only — no white masthead light. Any white light above the coloured ones means an engine is running.' },
    { id: 'tri', name: 'Sailing vessel under 20 m (tricolour)', tri: { x: 0.05, h: 0.95 }, rule: 'Rule 25(b)', tip: 'One tricolour lantern at the masthead: red/green/white sectors. Never used when motoring.' },
    { id: 'sailrg', name: 'Sailing vessel (optional red over green)', ar: [{ c: 'R', x: 0.05, h: 0.95 }, { c: 'G', x: 0.05, h: 0.85 }], side: 1, stern: 1, rule: 'Rule 25(c)', tip: '“Red over green, sailing machine.”' },
    { id: 'tow', name: 'Power vessel towing (tow under 200 m)', mh: [{ x: 0.45, h: 0.55 }, { x: 0.45, h: 0.67 }], side: 1, stern: 1, tow: 1, rule: 'Rule 24', tip: 'Two masthead lights in a vertical line; yellow towing light above the sternlight. Never pass between tug and tow.' },
    { id: 'towlong', name: 'Power vessel towing (tow over 200 m)', mh: [{ x: 0.45, h: 0.55 }, { x: 0.45, h: 0.67 }, { x: 0.45, h: 0.79 }], side: 1, stern: 1, tow: 1, rule: 'Rule 24', tip: 'Three masthead lights in a vertical line = tow longer than 200 m. Diamond shape by day.' },
    { id: 'trawl', name: 'Vessel trawling (making way)', ar: [{ c: 'G', x: 0.2, h: 0.8 }, { c: 'W', x: 0.2, h: 0.68 }], side: 1, stern: 1, rule: 'Rule 26(b)', tip: '“Green over white — trawling tonight.” Sailing and power vessels keep clear.' },
    { id: 'fish', name: 'Vessel fishing, not trawling (making way)', ar: [{ c: 'R', x: 0.2, h: 0.8 }, { c: 'W', x: 0.2, h: 0.68 }], side: 1, stern: 1, rule: 'Rule 26(c)', tip: '“Red over white — fishing at night.” Beware nets and lines.' },
    { id: 'nuc', name: 'Not under command (making way)', ar: [{ c: 'R', x: 0.1, h: 0.85 }, { c: 'R', x: 0.1, h: 0.73 }], side: 1, stern: 1, rule: 'Rule 27(a)', tip: '“Red over red, the captain is dead.” With sidelights she is still moving through the water.' },
    { id: 'nucstop', name: 'Not under command (not making way)', ar: [{ c: 'R', x: 0.1, h: 0.85 }, { c: 'R', x: 0.1, h: 0.73 }], rule: 'Rule 27(a)', tip: 'Red over red with NO sidelights or sternlight: she is stopped in the water.' },
    { id: 'ram', name: 'Restricted in ability to manoeuvre (making way)', ar: [{ c: 'R', x: 0.0, h: 0.95 }, { c: 'W', x: 0.0, h: 0.84 }, { c: 'R', x: 0.0, h: 0.73 }], mh: [{ x: 0.55, h: 0.55 }], side: 1, stern: 1, rule: 'Rule 27(b)', tip: 'Red-white-red: restricted by her work (cable laying, servicing a buoy…). Keep clear.' },
    { id: 'cbd', name: 'Constrained by her draught', ar: [{ c: 'R', x: 0.05, h: 0.97 }, { c: 'R', x: 0.05, h: 0.87 }, { c: 'R', x: 0.05, h: 0.77 }], mh: [{ x: 0.55, h: 0.55 }, { x: -0.35, h: 0.72 }], side: 1, stern: 1, rule: 'Rule 28', tip: 'Three reds in a vertical line: a deep ship confined to the channel. Do not impede her.' },
    { id: 'pilot', name: 'Pilot vessel on duty (making way)', ar: [{ c: 'W', x: 0.15, h: 0.8 }, { c: 'R', x: 0.15, h: 0.68 }], side: 1, stern: 1, rule: 'Rule 29', tip: '“White over red, pilot ahead.”' },
    { id: 'anchor', name: 'Vessel at anchor (under 50 m)', ar: [{ c: 'W', x: 0.6, h: 0.55 }], rule: 'Rule 30', tip: 'A single all-round white light — could also be a small power boat under 7 m. One ball by day.' },
    { id: 'anchor50', name: 'Vessel at anchor (50 m or more)', ar: [{ c: 'W', x: 0.75, h: 0.6 }, { c: 'W', x: -0.8, h: 0.4 }], rule: 'Rule 30', tip: 'Two all-round whites: the forward one higher. No sidelights.' },
    { id: 'aground', name: 'Vessel aground', ar: [{ c: 'R', x: 0.05, h: 0.85 }, { c: 'R', x: 0.05, h: 0.73 }, { c: 'W', x: 0.75, h: 0.6 }, { c: 'W', x: -0.8, h: 0.4 }], rule: 'Rule 30(d)', tip: 'Anchor lights PLUS red over red: aground. Keep well away — it’s shallow there!' },
    { id: 'hover', name: 'Hovercraft (air-cushion vessel)', mh: [{ x: 0.35, h: 0.6 }], side: 1, stern: 1, ar: [{ c: 'Yf', x: -0.1, h: 0.8 }], rule: 'Rule 23(b)', tip: 'Power-driven lights plus an all-round flashing yellow light.' },
    { id: 'mines', name: 'Vessel engaged in mine clearance', mh: [{ x: 0.5, h: 0.55 }], side: 1, stern: 1, ar: [{ c: 'G', x: 0.2, h: 0.92 }, { c: 'G', x: 0.2, h: 0.72, dx: -1 }, { c: 'G', x: 0.2, h: 0.72, dx: 1 }], rule: 'Rule 27(f)', tip: 'Three all-round greens (or three balls): keep at least 1000 m away.' }
  ];
  // Day shapes (top → bottom), drawn at the foremast
  const SHAPES = [
    { id: 'anchor', name: 'Vessel at anchor', shapes: ['ball'], tip: 'One ball, forward where best seen.' },
    { id: 'nuc', name: 'Not under command', shapes: ['ball', 'ball'], tip: 'Two balls in a vertical line.' },
    { id: 'aground', name: 'Vessel aground', shapes: ['ball', 'ball', 'ball'], tip: 'Three balls: “one = anchored, two = broken, three = stuck”.' },
    { id: 'ram', name: 'Restricted in ability to manoeuvre', shapes: ['ball', 'diamond', 'ball'], tip: 'Ball-diamond-ball.' },
    { id: 'cbd', name: 'Constrained by her draught', shapes: ['cyl'], tip: 'A cylinder.' },
    { id: 'fish', name: 'Vessel engaged in fishing', shapes: ['coneDown', 'coneUp'], tip: 'Two cones with points together — an hourglass.' },
    { id: 'motorsail', name: 'Sailing vessel under power (motor-sailing)', shapes: ['coneDown'], sail: true, tip: 'A cone, point down — she counts as a power-driven vessel.' },
    { id: 'towlong', name: 'Towing, tow longer than 200 m', shapes: ['diamond'], tip: 'A diamond (on tug and tow).' },
    { id: 'diving', name: 'Small vessel with divers down', shapes: ['flagA'], tip: 'Rigid replica of code flag A, at least 1 m high. Keep clear and slow.' },
    { id: 'mines', name: 'Vessel engaged in mine clearance', shapes: ['ball', 'ball3'], tip: 'Three balls (one at the masthead, one at each yardarm) — keep 1000 m away.' }
  ];
  const ASPECTS = { ahead: 'heading straight towards you', port: 'showing you her port side', stbd: 'showing you her starboard side', astern: 'heading away from you (you see her stern)' };
  const COL = { W: '#fffbe6', R: '#ff3b3b', G: '#2bd46a', Y: '#ffd21f', Yf: '#ffd21f' };

  // the colours you would actually see from this aspect — used to avoid offering look-alike answers
  const signature = (v, aspect) => lightsFor(v, aspect).map((l) => l[2]).sort().join(',');
  function nightSVG(v, aspect, silhouette) {
    const hor = 175, cx = 200, L = 120;
    const lights = lightsFor(v, aspect);
    let s = '<svg viewBox="0 0 400 230" role="img" aria-label="Vessel lights at night"><defs><filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '<linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#020814"/><stop offset="1" stop-color="#0b1c33"/></linearGradient></defs>' +
      '<rect width="400" height="230" fill="url(#nsky)"/><rect y="' + hor + '" width="400" height="55" fill="#030b16"/>' +
      [30, 90, 150, 260, 330, 370].map((x, i) => '<circle cx="' + x + '" cy="' + (20 + (i * 37) % 70) + '" r="1" fill="#fff" opacity=".5"/>').join('');
    if (silhouette) s += hullSVG(aspect, cx, hor, L, '#1a2b44', v);
    lights.forEach((l) => {
      const flash = l[2] === 'Yf';
      s += '<circle cx="' + l[0].toFixed(1) + '" cy="' + l[1].toFixed(1) + '" r="6" fill="' + COL[l[2]] + '" filter="url(#glow)">' + (flash ? '<animate attributeName="opacity" values="1;0;1" dur=".5s" repeatCount="indefinite"/>' : '') + '</circle>';
    });
    return s + '<path d="M0 ' + (hor + 18) + ' Q100 ' + (hor + 12) + ' 200 ' + (hor + 18) + ' T400 ' + (hor + 18) + '" stroke="#163050" fill="none"/></svg>';
  }
  function lightsFor(v, aspect) {
    const hor = 175, cx = 200, L = 120, Hh = 130;
    const side = aspect === 'port' || aspect === 'stbd';
    const dir = aspect === 'stbd' ? 1 : -1; // bow to the right when she shows her starboard side
    const lights = [];
    const at = (x, h, dx) => side ? [cx + dir * x * L, hor - h * Hh] : [cx + (dx || 0) * 26 + (aspect === 'ahead' ? 1 : -1) * x * 6, hor - h * Hh];
    (v.mh || []).forEach((m) => { if (aspect !== 'astern') lights.push([...at(m.x, m.h), 'W']); });
    if (v.side) {
      if (aspect === 'ahead') { lights.push([cx + 34, hor - 0.3 * Hh, 'R'], [cx - 34, hor - 0.3 * Hh, 'G']); }
      if (aspect === 'port') lights.push([...at(0.25, 0.3), 'R']);
      if (aspect === 'stbd') lights.push([...at(0.25, 0.3), 'G']);
    }
    if (v.stern && aspect === 'astern') lights.push([cx, hor - 0.25 * Hh, 'W']);
    if (v.tow && aspect === 'astern') lights.push([cx, hor - 0.37 * Hh, 'Y']);
    if (v.tri) {
      const [x, y] = at(v.tri.x, v.tri.h);
      if (aspect === 'ahead') lights.push([x + 5, y, 'R'], [x - 5, y, 'G']);
      else lights.push([x, y, aspect === 'port' ? 'R' : aspect === 'stbd' ? 'G' : 'W']);
    }
    (v.ar || []).forEach((a) => {
      const [x, y] = at(a.x, a.h, side ? 0 : a.dx); // yardarm lights line up behind each other when seen from the side
      if (side && a.dx === 1) return;
      lights.push([x, y, a.c]);
    });
    return lights;
  }
  function hullSVG(aspect, cx, hor, L, color, v) {
    if (aspect === 'port' || aspect === 'stbd') {
      const d = aspect === 'stbd' ? 1 : -1, bow = cx + d * L * 1.05, stern = cx - d * L;
      return '<path d="M' + stern + ' ' + (hor - 30) + ' L' + (cx + d * L * 0.75) + ' ' + (hor - 30) + ' L' + bow + ' ' + (hor - 38) + ' L' + (cx + d * L * 0.85) + ' ' + hor + ' L' + stern + ' ' + hor + ' Z" fill="' + color + '"/>' +
        '<rect x="' + (cx - d * L * 0.6 - 24) + '" y="' + (hor - 62) + '" width="48" height="32" fill="' + color + '"/>' +
        '<line x1="' + (cx + d * L * 0.2) + '" y1="' + (hor - 30) + '" x2="' + (cx + d * L * 0.2) + '" y2="' + (hor - 125) + '" stroke="' + color + '" stroke-width="3"/>';
    }
    return '<path d="M' + (cx - 40) + ' ' + (hor - 30) + ' L' + (cx + 40) + ' ' + (hor - 30) + ' L' + (cx + 30) + ' ' + hor + ' L' + (cx - 30) + ' ' + hor + ' Z" fill="' + color + '"/><rect x="' + (cx - 22) + '" y="' + (hor - 60) + '" width="44" height="30" fill="' + color + '"/><line x1="' + cx + '" y1="' + (hor - 60) + '" x2="' + cx + '" y2="' + (hor - 128) + '" stroke="' + color + '" stroke-width="3"/>';
  }
  function daySVG(sh) {
    const hor = 175, cx = 200;
    let s = '<svg viewBox="0 0 400 230" role="img" aria-label="Vessel day shapes"><defs><linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd0f0"/><stop offset="1" stop-color="#e6f4fc"/></linearGradient></defs><rect width="400" height="230" fill="url(#dsky)"/><rect y="' + hor + '" width="400" height="55" fill="#2f7fb0"/>';
    if (sh.sail) {
      s += '<path d="M120 ' + (hor - 10) + ' L290 ' + (hor - 10) + ' L272 ' + (hor + 6) + ' L140 ' + (hor + 6) + ' Z" fill="#f5f5f5" stroke="#333"/><line x1="200" y1="' + (hor - 10) + '" x2="200" y2="30" stroke="#333" stroke-width="3"/><path d="M196 36 L196 ' + (hor - 16) + ' L132 ' + (hor - 16) + ' Z" fill="#fff" stroke="#999"/><path d="M204 40 L204 ' + (hor - 14) + ' L276 ' + (hor - 14) + ' Z" fill="#fff" stroke="#999"/>';
    } else {
      s += '<path d="M70 ' + (hor - 24) + ' L300 ' + (hor - 24) + ' L340 ' + (hor - 34) + ' L320 ' + (hor + 6) + ' L80 ' + (hor + 6) + ' Z" fill="#3d4a5c"/><rect x="90" y="' + (hor - 62) + '" width="60" height="38" fill="#e9eef3" stroke="#3d4a5c"/><line x1="230" y1="' + (hor - 24) + '" x2="230" y2="22" stroke="#333" stroke-width="3"/><line x1="214" y1="70" x2="246" y2="70" stroke="#333" stroke-width="2"/>';
    }
    const mx = sh.sail ? 216 : 230;
    let y = sh.sail ? 70 : 36;
    sh.shapes.forEach((k) => {
      if (k === 'ball') s += '<circle cx="' + mx + '" cy="' + (y + 10) + '" r="10" fill="#111"/>';
      if (k === 'ball3') s += '<circle cx="' + (mx - 34) + '" cy="' + (y + 18) + '" r="9" fill="#111"/><circle cx="' + (mx + 34) + '" cy="' + (y + 18) + '" r="9" fill="#111"/>';
      if (k === 'diamond') s += '<path d="M' + mx + ' ' + y + ' L' + (mx + 11) + ' ' + (y + 12) + ' L' + mx + ' ' + (y + 24) + ' L' + (mx - 11) + ' ' + (y + 12) + ' Z" fill="#111"/>';
      if (k === 'cyl') s += '<rect x="' + (mx - 9) + '" y="' + y + '" width="18" height="26" rx="2" fill="#111"/>';
      if (k === 'coneUp') s += '<path d="M' + (mx - 11) + ' ' + (y + 20) + ' L' + (mx + 11) + ' ' + (y + 20) + ' L' + mx + ' ' + y + ' Z" fill="#111"/>';
      if (k === 'coneDown') s += '<path d="M' + (mx - 11) + ' ' + y + ' L' + (mx + 11) + ' ' + y + ' L' + mx + ' ' + (y + 20) + ' Z" fill="#111"/>';
      if (k === 'flagA') s += '<path d="M' + mx + ' ' + y + ' h26 v28 h-26 z" fill="#fff" stroke="#333"/><path d="M' + (mx + 26) + ' ' + y + ' h30 l-12 14 l12 14 h-30 z" fill="#1f4fbf" stroke="#333"/>';
      y += k === 'ball3' ? 0 : 26;
    });
    return s + '</svg>';
  }

  function render(el) {
    let mode = 'night', score = 0, total = 0, streak = 0, cur = null;
    el.innerHTML =
      '<div class="seg scroll" id="lmode"><button data-m="night" class="on">🌙 Night lights quiz</button><button data-m="day">☀️ Day shapes quiz</button><button data-m="explore">🔎 Explore</button></div>' +
      '<div id="lbody" class="mt2"></div>';
    const body = el.querySelector('#lbody');
    el.querySelector('#lmode').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; mode = b.dataset.m; U.$$('#lmode button', el).forEach((x) => x.classList.toggle('on', x === b)); start(); });

    function start() { if (mode === 'explore') return explore(); next(); }

    function next() {
      if (mode === 'night') {
        const v = U.pick(V);
        const stationary = !v.side && !v.tri;
        // from astern, plain power/sail/tricolour vessels show a single white light — indistinguishable, so never ask those
        const ambiguousAstern = ['power', 'power50', 'sail', 'tri'].includes(v.id);
        const aspect = U.pick(stationary ? ['port', 'stbd', 'ahead'] : ambiguousAstern ? ['ahead', 'port', 'stbd'] : ['ahead', 'port', 'stbd', 'astern']);
        const label = (x, a) => x.name + ((!x.side && !x.tri) ? '' : ' — ' + ASPECTS[a]);
        const correct = label(v, aspect), sig = signature(v, aspect);
        const opts = new Set([correct]);
        const cands = [];
        if (!stationary) Object.keys(ASPECTS).filter((a) => a !== aspect).forEach((a) => cands.push([v, a]));
        V.filter((x) => x.id !== v.id).forEach((x) => cands.push([x, aspect]));
        U.shuffle(cands).forEach(([x, a]) => { if (opts.size < 4 && signature(x, a) !== sig) opts.add(label(x, a)); });
        cur = { v, aspect, correct, opts: U.shuffle([...opts]) };
        body.innerHTML = scoreLine() + '<div class="stage night">' + nightSVG(v, aspect, false) + '</div>' +
          '<p class="big-q">What do you see?</p><div class="qopts">' + cur.opts.map((o, i) => '<button class="qopt" data-i="' + i + '">' + o + '</button>').join('') + '</div><div id="lfb"></div>';
      } else {
        const sh = U.pick(SHAPES);
        const opts = U.shuffle([sh.name].concat(U.shuffle(SHAPES.filter((x) => x.id !== sh.id)).slice(0, 3).map((x) => x.name)));
        cur = { sh, correct: sh.name, opts };
        body.innerHTML = scoreLine() + '<div class="stage">' + daySVG(sh) + '</div><p class="big-q">What does this day shape mean?</p><div class="qopts">' + opts.map((o, i) => '<button class="qopt" data-i="' + i + '">' + o + '</button>').join('') + '</div><div id="lfb"></div>';
      }
      body.querySelectorAll('.qopt').forEach((b) => { b.onclick = () => answer(b); });
    }
    function scoreLine() { return '<div class="qmeta"><span>Score ' + score + '/' + total + '</span><span>🔥 streak ' + streak + '</span></div>'; }
    function answer(b) {
      const chosen = cur.opts[+b.dataset.i], ok = chosen === cur.correct;
      total++; if (ok) { score++; streak++; } else streak = 0;
      body.querySelectorAll('.qopt').forEach((x) => { x.disabled = true; if (cur.opts[+x.dataset.i] === cur.correct) x.classList.add('correct'); });
      if (!ok) b.classList.add('wrong');
      const info = cur.v || cur.sh;
      let extra = '';
      if (cur.v) extra = '<div class="stage night mt1">' + nightSVG(cur.v, cur.aspect, true) + '</div><p class="muted" style="font-size:.85rem">Same lights with the hull outline drawn in.</p>';
      body.querySelector('#lfb').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓ Correct!' : '✗ It’s: ' + cur.correct) + '<span class="detail">' + (info.rule ? '<b>' + info.rule + '.</b> ' : '') + info.tip + '</span></div>' + extra +
        '<div class="row mt1"><button class="btn" id="lnext">Next →</button></div>';
      body.querySelector('#lnext').onclick = next;
      if (ok && streak > 0 && streak % 5 === 0) { S.addXP(10, streak + ' in a row!'); U.confetti(30); }
      S.recordTrainer('lights', score);
    }

    function explore() {
      body.innerHTML = '<div class="card flat"><label class="field" for="lv">Vessel</label><select id="lv">' + V.map((v) => '<option value="' + v.id + '">' + v.name + '</option>').join('') + '</select>' +
        '<div class="seg scroll mt1" id="lasp">' + Object.keys(ASPECTS).map((a, i) => '<button data-a="' + a + '" class="' + (i === 0 ? 'on' : '') + '">' + { ahead: 'From ahead', port: 'Port side', stbd: 'Starboard side', astern: 'From astern' }[a] + '</button>').join('') + '</div>' +
        '<label class="row mt1" style="gap:8px"><input type="checkbox" id="lsil" checked> Show hull outline</label></div>' +
        '<div class="stage night mt1" id="lstage"></div><div class="note" id="ltip"></div>' +
        '<h3 class="mt2">Day shapes</h3><div class="grid two">' + SHAPES.map((s) => '<div class="card flat" style="padding:8px"><div class="stage">' + daySVG(s) + '</div><p class="mb0 mt1"><b>' + s.name + '</b><br><span class="muted">' + s.tip + '</span></p></div>').join('') + '</div>';
      let asp = 'ahead';
      const draw = () => { const v = V.find((x) => x.id === body.querySelector('#lv').value); body.querySelector('#lstage').innerHTML = nightSVG(v, asp, body.querySelector('#lsil').checked); body.querySelector('#ltip').innerHTML = '<b>' + v.rule + ':</b> ' + v.tip + ' <span class="muted">(Seen ' + ASPECTS[asp] + '.)</span>'; };
      body.querySelector('#lv').onchange = draw; body.querySelector('#lsil').onchange = draw;
      body.querySelector('#lasp').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; asp = b.dataset.a; U.$$('#lasp button', body).forEach((x) => x.classList.toggle('on', x === b)); draw(); });
      draw();
    }
    start();
  }

  S.registerTrainer({ id: 'lights', icon: '💡', title: 'Night lights & day shapes', desc: 'What is that ship and which way is it going? Identify vessels from their lights at night and shapes by day.', render });
})();
