/* Trainer: Knots — step-by-step animated knot diagrams with correct over/under crossings, plus a "which knot?" quiz.
   Each rope is a list of control points [x, y, z] (z = depth: + towards you, − away). The engine smooths them,
   finds every crossing, and draws the strand with the higher z on top. Rails hide rope that passes behind them. */
(function () {
  'use strict';
  const S = window.Saily, U = S.util;
  const STYLE = {
    gold: { body: '#e9b44c', line: '#5a3e0e', tex: '#b9852a' },
    red: { body: '#e0574f', line: '#6e1d1b', tex: '#a8322c' },
    blue: { body: '#3a7bd5', line: '#16365f', tex: '#2a5ea8' }
  };
  const SEG = 10; // samples per control-point span

  /* ---------------- geometry */
  function smooth(pts) {
    const P = [pts[0]].concat(pts, [pts[pts.length - 1]]), out = [];
    for (let i = 1; i < P.length - 2; i++) {
      for (let k = 0; k < SEG; k++) {
        const t = k / SEG, t2 = t * t, t3 = t2 * t;
        out.push([0, 1, 2].map((j) => 0.5 * ((2 * P[i][j]) + (-P[i - 1][j] + P[i + 1][j]) * t + (2 * P[i - 1][j] - 5 * P[i][j] + 4 * P[i + 1][j] - P[i + 2][j]) * t2 + (-P[i - 1][j] + 3 * P[i][j] - 3 * P[i + 1][j] + P[i + 2][j]) * t3)));
      }
    }
    out.push(pts[pts.length - 1].slice());
    return out;
  }
  function prepRope(r) {
    const s = smooth(r.pts), cum = [0];
    for (let i = 1; i < s.length; i++) cum.push(cum[i - 1] + Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]));
    return { s, cum, total: cum[cum.length - 1], w: r.w || 12, st: STYLE[r.color || 'gold'], ctrl: (i) => cum[Math.min(s.length - 1, i * SEG)] };
  }
  function segX(a, b, c, d) {
    const den = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
    if (Math.abs(den) < 1e-9) return null;
    const t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / den;
    const u = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / den;
    return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? [t, u] : null;
  }
  function crossings(ropes) {
    const out = [];
    for (let a = 0; a < ropes.length; a++) for (let b = a; b < ropes.length; b++) {
      const A = ropes[a], B = ropes[b];
      for (let i = 0; i < A.s.length - 1; i++) for (let j = (a === b ? i + 4 : 0); j < B.s.length - 1; j++) {
        const hit = segX(A.s[i], A.s[i + 1], B.s[j], B.s[j + 1]);
        if (!hit) continue;
        const za = A.s[i][2] + (A.s[i + 1][2] - A.s[i][2]) * hit[0], zb = B.s[j][2] + (B.s[j + 1][2] - B.s[j][2]) * hit[1];
        const sa = A.cum[i] + (A.cum[i + 1] - A.cum[i]) * hit[0], sb = B.cum[j] + (B.cum[j + 1] - B.cum[j]) * hit[1];
        if (Math.abs(za - zb) < 0.15 && a !== b) continue; // same depth = ropes just lying side by side, not a real crossing
        const over = za >= zb ? { r: a, s: sa, z: za } : { r: b, s: sb, z: zb };
        const under = za >= zb ? { r: b, s: sb } : { r: a, s: sa };
        out.push({ over, under });
      }
    }
    return out;
  }
  // points of rope between arc lengths a..b
  function sub(R, a, b) {
    a = Math.max(0, a); b = Math.min(R.total, b);
    if (b - a < 0.5) return null;
    const pts = [];
    const at = (s) => { let lo = 0, hi = R.cum.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (R.cum[m] <= s) lo = m; else hi = m; } const f = (s - R.cum[lo]) / ((R.cum[hi] - R.cum[lo]) || 1); return [R.s[lo][0] + (R.s[hi][0] - R.s[lo][0]) * f, R.s[lo][1] + (R.s[hi][1] - R.s[lo][1]) * f, lo]; };
    const p0 = at(a), p1 = at(b);
    pts.push(p0);
    for (let i = p0[2] + 1; i <= p1[2]; i++) pts.push(R.s[i]);
    pts.push(p1);
    return pts;
  }
  const dOf = (pts) => 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
  function strand(R, a, b, cap) {
    const pts = sub(R, a, b); if (!pts) return '';
    const d = dOf(pts), w = R.w, c = cap || 'butt';
    return '<path d="' + d + '" fill="none" stroke="' + R.st.line + '" stroke-width="' + (w + 3) + '" stroke-linecap="' + c + '" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + R.st.body + '" stroke-width="' + w + '" stroke-linecap="' + c + '" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + R.st.tex + '" stroke-width="' + (w * 0.45).toFixed(1) + '" stroke-dasharray="3 7" stroke-dashoffset="' + a.toFixed(1) + '" stroke-linecap="butt" opacity=".7"/>';
  }
  // split a rope's revealed part into runs where z < 0 (behind) and z >= 0 (in front)
  function runs(R, upto, back) {
    const out = []; let start = null;
    for (let i = 0; i < R.s.length; i++) {
      if (R.cum[i] > upto) break;
      const isBack = R.s[i][2] < -0.08; // small negative wobble from the spline counts as "in front"
      if (isBack === back && start === null) start = Math.max(0, R.cum[i] - 1);
      if (isBack !== back && start !== null) { out.push([start, R.cum[i] + 1]); start = null; }
    }
    if (start !== null) out.push([start, upto]);
    return out;
  }

  /* ---------------- knot library */
  const KNOTS = [
    {
      id: 'eight', name: 'Figure of eight', use: 'Stopper knot in the end of sheets and halyards so they can’t run out through a block or fairlead.',
      tip: 'Doesn’t jam, unties easily even after being pulled hard against a block.', mnemonic: 'It looks like an “8”.',
      link: 'https://www.animatedknots.com/figure-8-knot',
      ropes: [{ pts: [[395, 200, 0], [360, 200, 0.5], [332, 200, 1], [300, 200, 0], [270, 200, -1], [232, 200, 0], [190, 200, 1], [150, 198, 0.5], [112, 168, 0], [118, 110, 0], [185, 84, 0], [240, 110, 0], [256, 150, -1], [270, 200, 1], [288, 238, 0], [322, 236, 0], [332, 200, -1], [322, 163, 0], [290, 151, 0.5], [256, 150, 1], [222, 158, 0], [198, 180, -0.5], [190, 200, -1], [183, 236, -0.3], [178, 272, 0]] }],
      steps: [[0, 7, 'Lead the rope out — the part on the right is the <b>standing part</b> (where the load comes from).'], [0, 13, 'Bring the end round in a loop and back <b>over</b> the standing part.'], [0, 17, 'Take the end <b>under</b> and around the standing part.'], [0, 24, 'Now pass the end <b>down through the first loop</b>.'], [0, 24, 'Pull both ends tight — it forms an “8”. Leave a short tail.']]
    },
    {
      id: 'bowline', name: 'Bowline', use: 'A fixed loop that won’t slip or jam: jib sheet to the clew, a loop over a bollard, a rescue loop.',
      tip: 'Can’t be tied or untied while loaded, and can shake loose when it isn’t loaded — leave a good tail.', mnemonic: '“The rabbit comes up out of the hole, runs round the back of the tree, and goes back down the hole.”',
      link: 'https://www.animatedknots.com/bowline-knot', vb: '95 0 230 300',
      // classic layout: standing part from the top, small "hole" below the collar, big eye hanging down, tail inside the eye
      ropes: [{ pts: [[200, 4, 0], [200, 40, 0.3], [200, 78, 1], [200, 100, 0], [200, 118, -1], [200, 146, -1], [202, 166, 0], [214, 186, 1], [242, 186, 1], [262, 160, 0], [258, 132, 0], [238, 118, -1], [200, 118, 1], [176, 116, -1], [156, 135, 0], [150, 190, 0], [205, 288, 0], [262, 250, 0], [262, 215, 0], [242, 186, -1], [238, 150, 0], [238, 118, 1], [232, 92, 0], [216, 80, -0.5], [200, 78, -1], [180, 82, -0.5], [170, 98, 0], [176, 116, 1], [190, 132, 0.5], [200, 146, 1], [214, 160, 0], [214, 186, -1], [218, 220, 0], [220, 250, 0]] }],
      steps: [[0, 12, 'Make a small loop — the “rabbit hole” — with the working side <b>on top</b> of the standing part (the “tree”).'], [0, 18, 'Leave enough rope to make the big loop the size you need.'], [0, 22, 'The rabbit comes <b>up out of the hole</b>…'], [0, 26, '…runs round <b>behind the tree</b> (the standing part)…'], [0, 33, '…and goes <b>back down the hole</b>.'], [0, 33, 'Hold the end against the loop and pull the standing part to tighten.']]
    },
    {
      id: 'rt2hh', name: 'Round turn & two half hitches', use: 'Tying to a ring, post, rail or mooring buoy — can be tied and released while the line is under load.',
      tip: 'The round turn takes the strain while you tie the hitches. The two half hitches form a clove hitch around the standing part.', mnemonic: 'Round turn <b>holds</b>, half hitches <b>lock</b>.',
      link: 'https://www.animatedknots.com/round-turn-two-half-hitches-knot',
      textSteps: ['Pass the end round the ring, post or rail <b>twice</b> — that’s the <b>round turn</b>. It takes the strain, so you can hold the load while you finish.', 'Bring the end round the <b>standing part</b> and tuck it through, between itself and the standing part — the first half hitch. Pull it snug.', 'Make a <b>second half hitch</b> the same way, further along, going round in the <b>same direction</b>.', 'Slide the hitches up against the round turn and pull tight. The two half hitches together form a clove hitch round the standing part.', 'To release under load: undo the hitches — the round turn still holds the weight while you ease the line.']
    },
    {
      id: 'clove', name: 'Clove hitch', use: 'Quick temporary hitch — hanging a fender on a rail, briefly tying to a post.',
      tip: 'Can slip or roll when the pull keeps changing direction. Never trust it alone to hold the boat.', mnemonic: 'Two turns that cross in an <b>X</b>, with the end tucked under the X.',
      link: 'https://www.animatedknots.com/clove-hitch-knot-rope-end', vb: '95 70 190 200',
      bars: [[30, 120, 370, 120, 14]],
      ropes: [{ pts: [[150, 292, 0.3], [150, 230, 0.3], [151, 170, 0.4], [152, 140, 0.6], [164, 120, 1], [178, 100, 1], [186, 97, 0], [192, 112, -1], [200, 128, -1], [206, 141, 0], [192, 122, 1.6], [172, 104, 1.6], [158, 97, 0], [146, 112, -1], [136, 128, -1], [128, 141, 0], [134, 127, 0.5], [160, 126, 0.5], [196, 126, 0.5], [224, 127, 0.4], [238, 150, 0.2], [238, 220, 0.2], [238, 292, 0.2]] }],
      steps: [[0, 9, 'Pass the end round the rail.'], [0, 11, 'Bring it back <b>across</b> the first turn (over it) — this makes the X…'], [0, 15, '…and round the rail a second time.'], [0, 22, 'Tuck the end <b>under the X</b> and pull both parts tight.']]
    },
    {
      id: 'sheet', name: 'Sheet bend', use: 'Joining two ropes — especially of different thickness. The thicker rope makes the bight.',
      tip: 'Use a double sheet bend (an extra turn) for very different sizes or slippery rope. Both tails should end up on the same side.', mnemonic: 'It’s a bowline’s twin — same shape, joining two ropes.',
      link: 'https://www.animatedknots.com/sheet-bend-knot',
      ropes: [
        { color: 'blue', w: 15, pts: [[24, 122, 0], [120, 120, 0], [200, 120, 0], [248, 122, 0], [278, 134, 0], [289, 152, 0], [278, 170, 0], [248, 182, 0], [200, 182, 0], [120, 182, 0], [24, 180, 0]] },
        { color: 'red', w: 10, pts: [[395, 152, 0], [330, 152, -0.5], [288, 152, -1], [250, 152, 0.5], [228, 151, 1], [215, 150, 1], [205, 122, 1], [198, 95, 0], [184, 104, -0.5], [172, 122, -1], [168, 150, -1], [172, 182, -1], [182, 210, 0], [198, 200, 0.5], [205, 182, 1], [215, 165, 0], [228, 151, -1], [245, 135, -0.3], [262, 128, 0]] }
      ],
      steps: [[0, 10, 'Make a <b>bight</b> (U-shape) in the thicker rope (blue).'], [1, 5, 'Bring the thinner rope (red) <b>up through the bight</b> from behind.'], [1, 13, 'Take it round <b>behind both parts</b> of the bight…'], [1, 18, '…and tuck it <b>under itself</b> — between itself and the bight.'], [1, 18, 'Pull tight. Check both short ends are on the same side.']]
    },
    {
      id: 'reef', name: 'Reef knot', use: 'Tying reef points / sail ties around a bundled sail — two ends of the same line, binding something.',
      tip: 'NEVER use it to join two ropes that will take a load — it can capsize and slip. Use a sheet bend.', mnemonic: '“Left over right and under, right over left and under.” Wrong way round = a granny knot.',
      link: 'https://www.animatedknots.com/reef-knot',
      ropes: [
        { color: 'red', pts: [[20, 108, 0], [140, 108, 0], [215, 112, 0], [258, 128, 0], [272, 150, 0], [258, 172, 0], [215, 188, 0], [140, 192, 0], [20, 192, 0]] },
        { color: 'blue', pts: [[392, 134, 0], [300, 134, -0.5], [262, 134, -1], [200, 134, 0], [150, 136, 0], [132, 150, 0], [150, 164, 0], [200, 166, 0], [262, 166, 1], [300, 166, 0.5], [392, 166, 0]] }
      ],
      steps: [[0, 8, 'One rope forms a <b>bight</b> (U-shape) — red.'], [1, 4, 'The other (blue) passes <b>under</b> the red bight on one side…'], [1, 10, '…round inside it, and back <b>over</b> the red bight on the other side. The two bights hook together.'], [1, 10, 'Each rope’s two parts lie side by side, and both short ends are on the same side — a true reef knot. To tie it with two ends: <b>left over right and under, right over left and under</b>.']]
    },
    {
      id: 'rolling', name: 'Rolling hitch', use: 'Gripping another rope, a spar or a rail when the pull is ALONG it — e.g. taking the load off a riding turn on a winch, or attaching a snubber to anchor chain.',
      tip: 'The pull must be in line with the rope or pole, or it slips. Won’t hold on very slippery rope (Dyneema).', mnemonic: 'Two turns <b>crossing towards the load</b>, then a hitch on the other side.',
      link: 'https://www.animatedknots.com/rolling-hitch-knot',
      textSteps: ['Take a turn round the rope or spar, crossing over the standing part on the side the pull will come from.', 'Take a second turn, riding over the first — still working towards the load side.', 'Bring the end across to the other side (away from the load).', 'Finish with a half hitch on that side, tucking the end under itself.', 'Pull it tight and test it: the turns should grip when the load comes on along the rope.']
    },
    {
      id: 'cleat', name: 'Cleating a line', use: 'Securing a mooring line or halyard to a cleat.',
      tip: 'Finish with a locking hitch only where you won’t need to release fast — never on a sheet.', mnemonic: 'Far horn first, round the base, figure-of-eight, then (maybe) lock.',
      link: 'https://www.animatedknots.com/cleat-hitch-knot-dock-line',
      textSteps: ['Lead the line to the <b>far horn</b> first (not the near one) and take it round the base of the cleat.', 'Cross over the top of the cleat and pass the line under the other horn.', 'Cross back over the top — a <b>figure of eight</b>. Do at least two crossings.', 'For a mooring line or halyard, finish with a <b>locking hitch</b>: twist a loop so the end lies under its own turn, and drop it over the horn.', 'Don’t add a full round turn before the figure-eights — it can jam under load.']
    }
  ];
  S.knotInfo = (id) => KNOTS.find((k) => k.id === id);

  /* ---------------- render a knot scene at a given progress */
  function makeScene(k) {
    const ropes = k.ropes.map(prepRope), X = crossings(ropes), bars = k.bars || [];
    const offsets = []; let acc = 0; ropes.forEach((r) => { offsets.push(acc); acc += r.total; });
    return { k, ropes, X, bars, offsets, total: acc, stepAt: (st) => offsets[st[0]] + ropes[st[0]].ctrl(st[1]) };
  }
  function drawScene(sc, G) {
    const R = sc.ropes.map((r, i) => U.clamp(G - sc.offsets[i], 0, r.total));
    let back = '', front = '', backSn = '', frontSn = '';
    const L = 14;
    let caps = '';
    sc.ropes.forEach((r, i) => {
      if (R[i] <= 0) return;
      // all pieces use flat ends so they join seamlessly; real rope ends get a rounded cap drawn separately
      runs(r, R[i], true).forEach(([a, b]) => { back += strand(r, a, b, 'butt'); });
      runs(r, R[i], false).forEach(([a, b]) => { front += strand(r, a, b, 'butt'); });
      [0, R[i]].forEach((s, k) => {
        const p = sub(r, k ? s - 1 : 0, k ? s : 1); if (!p) return;
        const q = k ? p[p.length - 1] : p[0];
        caps += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="' + (r.w / 2 + 0.6) + '" fill="' + r.st.body + '" stroke="' + r.st.line + '" stroke-width="1.5"/>';
      });
    });
    sc.X.forEach((c) => {
      const ro = sc.ropes[c.over.r], Ro = R[c.over.r];
      if (Ro <= c.over.s - L + 1) return;
      const sn = strand(ro, c.over.s - L, Math.min(Ro, c.over.s + L));
      if (c.over.z < 0) backSn += sn; else frontSn += sn;
    });
    let bars = '';
    sc.bars.forEach((b) => {
      bars += '<line x1="' + b[0] + '" y1="' + b[1] + '" x2="' + b[2] + '" y2="' + b[3] + '" stroke="#5b6573" stroke-width="' + (b[4] * 2 + 2) + '" stroke-linecap="round"/>' +
        '<line x1="' + b[0] + '" y1="' + b[1] + '" x2="' + b[2] + '" y2="' + b[3] + '" stroke="url(#barGrad)" stroke-width="' + (b[4] * 2) + '" stroke-linecap="round"/>';
    });
    // working-end marker while tying
    let tip = '';
    for (let i = sc.ropes.length - 1; i >= 0; i--) {
      if (R[i] > 0 && R[i] < sc.ropes[i].total - 0.5) { const p = sub(sc.ropes[i], R[i] - 1, R[i]); if (p) { const q = p[p.length - 1]; tip = '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="9" fill="none" stroke="#13a3b6" stroke-width="2.5"/>'; } break; }
    }
    return '<defs><linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dee5"/><stop offset=".5" stop-color="#aab3bf"/><stop offset="1" stop-color="#7d8794"/></linearGradient></defs>' +
      '<rect x="-100" y="-100" width="600" height="500" fill="#f4f1ea"/>' + back + backSn + bars + front + frontSn + caps + tip;
  }

  function render(el, params) {
    let raf = null, current = null, stepIdx = 0, G = 0;
    const stop = () => { if (raf) cancelAnimationFrame(raf); raf = null; };
    el.innerHTML = '<div class="seg scroll" id="kmode"><button data-m="learn" class="on">🪢 Learn the knots</button><button data-m="quiz">❓ Which knot?</button></div><div id="kbody" class="mt2"></div>';
    const body = el.querySelector('#kbody');
    el.querySelector('#kmode').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; U.$$('#kmode button', el).forEach((x) => x.classList.toggle('on', x === b)); stop(); b.dataset.m === 'learn' ? learn(current ? current.id : 'eight') : quiz(); });

    function learn(id) {
      const k = KNOTS.find((x) => x.id === id) || KNOTS[0];
      current = k; stepIdx = 0; G = 0;
      body.innerHTML = '<div class="seg scroll" id="kpick">' + KNOTS.map((x) => '<button data-k="' + x.id + '" class="' + (x.id === k.id ? 'on' : '') + '">' + x.name + '</button>').join('') + '</div>' +
        '<div class="card mt1"><div class="row between" style="align-items:flex-start"><div><h2 class="mb0">' + k.name + '</h2><p class="mb0 muted">' + k.use + '</p></div>' + S.bmButton('knot:' + k.id) + '</div></div>' +
        (k.ropes ? '<div class="stage"><svg id="ksvg" viewBox="' + (k.vb || '0 0 400 300') + '" aria-label="' + k.name + ' diagram"></svg></div>' +
          '<div class="row mt1"><button class="btn secondary" id="kprev">◀ Back</button><button class="btn" id="knext">Next step ▶</button><button class="btn ghost" id="kplay">⟳ Replay all</button></div>' : '<div class="note">This one is easiest to learn from a moving demonstration — follow the steps below with a piece of rope, then watch it tied on Animated Knots.</div>') +
        '<ol class="steps mt1" id="ksteps">' + (k.ropes ? k.steps.map((s) => '<li>' + s[2] + '</li>') : k.textSteps.map((s) => '<li>' + s + '</li>')).join('') + '</ol>' +
        '<div class="hook"><b>Remember it:</b> ' + k.mnemonic + '</div><div class="warn"><b>Watch out:</b> ' + k.tip + '</div>' +
        '<p class="mt1"><a href="' + k.link + '" target="_blank" rel="noopener">▶ Watch it tied (Animated Knots)</a> · best of all: practise with a real rope until you can tie it with your eyes closed.</p>';
      body.querySelector('#kpick').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; stop(); learn(b.dataset.k); });
      if (!k.ropes) return;
      const sc = makeScene(k), svg = body.querySelector('#ksvg');
      const lis = U.$$('#ksteps li', body);
      const mark = () => lis.forEach((li, i) => { li.classList.toggle('on', i === stepIdx); li.classList.toggle('past', i < stepIdx); });
      const animateTo = (target) => {
        stop();
        const from = G, t0 = performance.now(), dur = Math.min(2200, 500 + Math.abs(target - from) * 3);
        const tick = (now) => {
          const f = Math.min(1, (now - t0) / dur), e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
          G = from + (target - from) * e;
          svg.innerHTML = drawScene(sc, G);
          if (f < 1) raf = requestAnimationFrame(tick); else raf = null;
        };
        raf = requestAnimationFrame(tick);
      };
      const goStep = (i) => { stepIdx = U.clamp(i, 0, k.steps.length - 1); mark(); animateTo(sc.stepAt(k.steps[stepIdx])); if (stepIdx === k.steps.length - 1) S.recordTrainer('knots', 0); };
      body.querySelector('#knext').onclick = () => { if (stepIdx < k.steps.length - 1) goStep(stepIdx + 1); else { G = 0; goStep(0); } };
      body.querySelector('#kprev').onclick = () => goStep(stepIdx - 1);
      body.querySelector('#kplay').onclick = () => { G = 0; stepIdx = k.steps.length - 1; mark(); animateTo(sc.total); };
      lis.forEach((li, i) => { li.style.cursor = 'pointer'; li.onclick = () => goStep(i); });
      svg.innerHTML = drawScene(sc, 0);
      goStep(0);
    }

    let score = 0, total = 0;
    const QS = [
      ['Put a stopper in the end of a jib sheet', 'eight'], ['Make a fixed loop to drop over a bollard', 'bowline'], ['Tie the jib sheet to the clew of the sail', 'bowline'],
      ['Tie to a mooring ring so you can release it under load', 'rt2hh'], ['Hang a fender on the guardrail for a short stop', 'clove'], ['Join two ropes of different thickness', 'sheet'],
      ['Tie reef points around a bundled sail', 'reef'], ['Take the strain off a riding turn on a winch', 'rolling'], ['Secure a mooring line to a deck cleat', 'cleat'],
      ['Attach a snubber line to the anchor chain', 'rolling'], ['Make a rescue loop to go round someone’s chest', 'bowline'], ['Stop a halyard disappearing up the mast', 'eight']
    ];
    function quiz() {
      const [q, a] = U.pick(QS);
      const opts = U.shuffle([a].concat(U.shuffle(KNOTS.map((k) => k.id).filter((x) => x !== a)).slice(0, 3)));
      body.innerHTML = '<div class="qmeta"><span>Score ' + score + '/' + total + '</span></div><div class="card flat"><p class="big-q mb0">Which knot would you use to: ' + q.toLowerCase() + '?</p></div><div class="qopts">' + opts.map((o) => '<button class="qopt" data-k="' + o + '">' + S.knotInfo(o).name + '</button>').join('') + '</div><div id="kfb"></div>';
      body.querySelectorAll('.qopt').forEach((b) => {
        b.onclick = () => {
          const ok = b.dataset.k === a; total++; if (ok) score++;
          body.querySelectorAll('.qopt').forEach((x) => { x.disabled = true; if (x.dataset.k === a) x.classList.add('correct'); });
          if (!ok) b.classList.add('wrong');
          const k = S.knotInfo(a);
          body.querySelector('#kfb').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓ ' : '✗ ') + k.name + '<span class="detail">' + k.use + '</span></div><div class="row mt1"><button class="btn" id="kn">Next →</button><button class="btn secondary" id="ksee">See how to tie it</button></div>';
          body.querySelector('#kn').onclick = quiz;
          body.querySelector('#ksee').onclick = () => { U.$$('#kmode button', el).forEach((x) => x.classList.toggle('on', x.dataset.m === 'learn')); learn(a); };
          if (ok && score % 6 === 0) S.addXP(8, 'Knots');
        };
      });
    }
    learn(params && params.get && params.get('k') ? params.get('k') : 'eight');
    return stop;
  }

  S.registerTrainer({ id: 'knots', icon: '🪢', title: 'Knot trainer', desc: 'Step-by-step animated knots with correct over/under crossings — figure of eight, bowline, round turn & two half hitches, clove hitch, sheet bend, reef knot — plus a “which knot?” quiz.', render });
})();
