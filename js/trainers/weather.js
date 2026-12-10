/* Trainer: Weather lab — Beaufort sea states, Buys Ballot's law, Met Office forecast terms. */
(function () {
  'use strict';
  const S = window.Saily, U = S.util;
  // Met Office Beaufort scale: force, name, knots, probable wave height (m), sea
  const BF = [
    [0, 'Calm', '<1', 0, 'Sea like a mirror'], [1, 'Light air', '1–3', 0.1, 'Ripples, no foam crests'], [2, 'Light breeze', '4–6', 0.2, 'Small wavelets, crests do not break'],
    [3, 'Gentle breeze', '7–10', 0.6, 'Large wavelets, crests begin to break; scattered white horses'], [4, 'Moderate breeze', '11–16', 1.0, 'Small waves becoming longer; fairly frequent white horses'],
    [5, 'Fresh breeze', '17–21', 2.0, 'Moderate waves, many white horses, chance of some spray'], [6, 'Strong breeze', '22–27', 3.0, 'Large waves, white foam crests everywhere, some spray'],
    [7, 'Near gale', '28–33', 4.0, 'Sea heaps up, white foam blown in streaks'], [8, 'Gale', '34–40', 5.5, 'Moderately high waves, crests break into spindrift'],
    [9, 'Severe gale', '41–47', 7.0, 'High waves, dense streaks of foam, spray may affect visibility'], [10, 'Storm', '48–55', 9.0, 'Very high waves, sea surface looks white'],
    [11, 'Violent storm', '56–63', 11.5, 'Exceptionally high waves'], [12, 'Hurricane force', '64+', 14, 'Air filled with foam and spray, sea completely white']
  ];
  const ADVICE = ['Drifting — motor or wait for wind.', 'Barely sailing. Light-air sails, patience.', 'Gentle sailing, full sail.', 'Lovely sailing, full sail.', 'Ideal sailing — the boat comes alive.', 'Lively. Many yachts take a first reef; lifejackets on, clip on when needed.', 'Hard work: reef well. Uncomfortable for new crew and children — many skippers stay in harbour. Strong-wind warning inshore.', 'Serious for a small yacht. Stay in a safe harbour.', 'GALE — stay in harbour. At sea: deep reefs or storm sails, everyone clipped on.', 'Dangerous for yachts.', 'Survival conditions.', 'Survival conditions.', 'Survival conditions.'];
  const PTS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const ptName = (d) => PTS[Math.round(U.norm360(d) / 45) % 8];

  function render(el) {
    let raf = null;
    const stopAnim = () => { if (raf) cancelAnimationFrame(raf); raf = null; };
    el.innerHTML = '<div class="seg scroll" id="wmode"><button data-m="bf" class="on">🌊 Beaufort</button><button data-m="bb">🧭 Buys Ballot</button><button data-m="terms">📻 Forecast terms</button></div><div id="wbody" class="mt2"></div>';
    const body = el.querySelector('#wbody');
    el.querySelector('#wmode').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; U.$$('#wmode button', el).forEach((x) => x.classList.toggle('on', x === b)); stopAnim(); ({ bf: beaufort, bb: buys, terms })[b.dataset.m](); });

    function beaufort() {
      body.innerHTML = '<div class="stage"><svg id="bfSvg" viewBox="0 0 400 230" aria-label="Sea state"></svg></div>' +
        '<div class="slider-row mt1"><label for="bfF">Wind force (Beaufort)</label><output id="bfOut"></output><input type="range" id="bfF" min="0" max="12" step="1" value="4"></div>' +
        '<div class="card flat mt1" id="bfInfo"></div>' +
        '<div class="card flat"><h3>Quick test</h3><div id="bfQ"></div></div>';
      const svg = body.querySelector('#bfSvg'), inp = body.querySelector('#bfF');
      let F = 4, t = 0, last = performance.now();
      const info = () => { const b = BF[F]; body.querySelector('#bfOut').textContent = 'F' + F; body.querySelector('#bfInfo').innerHTML = '<h3 class="mb0">Force ' + F + ' — ' + b[1] + '</h3><p class="mb0"><b>' + b[2] + ' knots</b> · probable waves ~' + b[3] + ' m</p><p class="muted">' + b[4] + '</p><div class="note">' + ADVICE[F] + '</div>' + (F >= 8 ? '<div class="warn">Gale warning: Force 8 or more (or gusts 43 kn+).</div>' : ''); };
      inp.oninput = () => { F = +inp.value; info(); };
      info();
      const frame = (now) => {
        const dt = (now - last) / 1000; last = now; t += dt;
        const amp = Math.min(46, 3 + BF[F][3] * 3.2), wl = 60 + F * 9, speed = 20 + F * 6;
        const sky = ['#bfe3f7', '#bfe3f7', '#b8def4', '#b0d8f0', '#a6d0ea', '#9bc4e0', '#8fb5d2', '#7d9fbb', '#6d889f', '#5e7488', '#4e6072', '#435161', '#3a4552'][F];
        const sea = ['#2f86b8', '#2f86b8', '#2c80b0', '#2a78a6', '#28709b', '#266a92', '#255f82', '#245674', '#224c66', '#204359', '#1e3b4d', '#1c3444', '#1a2e3c'][F];
        let d = 'M0 230 L0 140';
        for (let x = 0; x <= 400; x += 8) d += ' L' + x + ' ' + (140 - amp * Math.sin((x + t * speed) / wl * 2 * Math.PI) * (0.6 + 0.4 * Math.sin((x * 0.013) + t * 0.5))).toFixed(1);
        d += ' L400 230 Z';
        let caps = '';
        const nCaps = F < 3 ? 0 : F === 3 ? 2 : F === 4 ? 5 : F * 2;
        for (let i = 0; i < nCaps; i++) { const x = ((i * 97 + t * speed * 1.3) % 420) - 10; const y = 140 - amp * Math.sin((x + t * speed) / wl * 2 * Math.PI) * 0.9; caps += '<path d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' q8 -6 16 0" stroke="#fff" stroke-width="' + (F > 7 ? 4 : 2.5) + '" fill="none" opacity=".9"/>'; }
        let streaks = '';
        if (F >= 7) for (let i = 0; i < (F - 6) * 6; i++) { const x = ((i * 53 + t * 140) % 440) - 20, y = 150 + (i * 17) % 70; streaks += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + 30) + '" y2="' + (y + 1) + '" stroke="#fff" stroke-width="1.5" opacity=".5"/>'; }
        const by = 140 - amp * Math.sin((200 + t * speed) / wl * 2 * Math.PI) * 0.8, heel = Math.min(28, F * 3.5);
        const sailH = F <= 4 ? 70 : F === 5 ? 58 : F === 6 ? 46 : F === 7 ? 34 : 24;
        const boat = '<g transform="translate(200 ' + (by - 8).toFixed(1) + ') rotate(' + heel + ')"><path d="M-30 0 L30 0 L22 12 L-22 12 Z" fill="#f5f5f5" stroke="#333"/><line x1="0" y1="0" x2="0" y2="-78" stroke="#333" stroke-width="2.5"/><path d="M-2 ' + (-6 - sailH) + ' L-2 -6 L-26 -6 Z" fill="#fff" stroke="#999"/><path d="M2 ' + (-4 - sailH * 0.9) + ' L2 -4 L' + (F >= 7 ? 12 : 24) + ' -4 Z" fill="#fff" stroke="#999"/></g>';
        svg.innerHTML = '<rect width="400" height="230" fill="' + sky + '"/>' + (F >= 6 ? '<rect width="400" height="90" fill="#3b4a5a" opacity="' + ((F - 5) * 0.08) + '"/>' : '') + '<path d="' + d + '" fill="' + sea + '"/>' + caps + streaks + boat +
          '<text x="12" y="24" font-size="14" font-weight="800" fill="#0b2545">F' + F + ' · ' + BF[F][2] + ' kn</text>';
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
      const q = () => {
        const b = U.pick(BF.slice(1, 11));
        const opts = U.shuffle([b].concat(U.shuffle(BF.filter((x) => x[0] !== b[0] && x[0] > 0 && x[0] < 12)).slice(0, 3)));
        const box = body.querySelector('#bfQ');
        box.innerHTML = '<p class="mb0">Wind <b>' + b[2] + ' knots</b> — which force?</p><div class="answer-grid">' + opts.map((o) => '<button class="qopt" data-f="' + o[0] + '">F' + o[0] + ' ' + o[1] + '</button>').join('') + '</div><div id="bfFb"></div>';
        box.querySelectorAll('.qopt').forEach((x) => { x.onclick = () => { const ok = +x.dataset.f === b[0]; box.querySelectorAll('.qopt').forEach((y) => { y.disabled = true; if (+y.dataset.f === b[0]) y.classList.add('correct'); }); if (!ok) x.classList.add('wrong'); box.querySelector('#bfFb').innerHTML = '<div class="row mt1"><button class="btn small" id="bfNext">Next →</button></div>'; box.querySelector('#bfNext').onclick = q; if (ok) S.addXP(2, false); }; });
      };
      q();
    }

    function buys() {
      let hemi = 'N', wind = 225;
      body.innerHTML = '<div class="seg" id="bbH"><button data-h="N" class="on">Northern hemisphere</button><button data-h="S">Southern hemisphere</button></div>' +
        '<div class="stage mt1"><svg id="bbSvg" viewBox="0 0 400 320" aria-label="Buys Ballot diagram"></svg></div>' +
        '<div class="slider-row mt1"><label for="bbW">Wind direction (where it blows FROM)</label><output id="bbOut"></output><input type="range" id="bbW" min="0" max="359" step="15" value="225"></div>' +
        '<div class="note" id="bbTxt"></div><div class="card flat"><h3>Test yourself</h3><div id="bbQ"></div></div>';
      const svg = body.querySelector('#bbSvg');
      const draw = () => {
        const cx = 200, cy = 165, R = 120, low = U.norm360(wind + (hemi === 'N' ? 90 : -90));
        const p = (a, r) => [cx + r * Math.sin(U.rad(a)), cy - r * Math.cos(U.rad(a))];
        const [wx, wy] = p(wind, R + 10), [wx2, wy2] = p(wind, 30);
        const [lx, ly] = p(low, R - 10), [hx, hy] = p(low + 180, R - 10);
        const face = U.norm360(wind + 180);
        let s = '<defs><marker id="bbA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0b2545"/></marker></defs><rect width="400" height="320" fill="#eaf6fc"/>';
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#9fb6c9" stroke-dasharray="4 4"/>';
        PTS.forEach((n, i) => { const [x, y] = p(i * 45, R + 28); s += '<text x="' + x + '" y="' + (y + 4) + '" font-size="12" font-weight="800" text-anchor="middle" fill="#56677b">' + n + '</text>'; });
        s += '<line x1="' + wx + '" y1="' + wy + '" x2="' + wx2 + '" y2="' + wy2 + '" stroke="#0b2545" stroke-width="4" marker-end="url(#bbA)"/>';
        s += '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + face + ')"><circle r="12" fill="#e8893a"/><circle cy="-10" r="5" fill="#0b2545"/><line x1="-16" y1="0" x2="16" y2="0" stroke="#e8893a" stroke-width="6" stroke-linecap="round"/></g>';
        s += '<text x="' + lx + '" y="' + (ly + 12) + '" font-size="38" font-weight="900" text-anchor="middle" fill="#d62839">L</text><text x="' + hx + '" y="' + (hy + 12) + '" font-size="30" font-weight="900" text-anchor="middle" fill="#1f5fd1">H</text>';
        svg.innerHTML = s;
        body.querySelector('#bbOut').textContent = ptName(wind) + ' (' + String(wind).padStart(3, '0') + '°)';
        body.querySelector('#bbTxt').innerHTML = 'Wind from the <b>' + ptName(wind) + '</b>. Stand with your back to it (you face ' + ptName(face) + '): in the <b>' + (hemi === 'N' ? 'northern' : 'southern') + '</b> hemisphere the low is on your <b>' + (hemi === 'N' ? 'LEFT' : 'RIGHT') + '</b> — to the <b>' + ptName(low) + '</b>.';
      };
      body.querySelector('#bbW').oninput = (e) => { wind = +e.target.value; draw(); };
      body.querySelector('#bbH').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; hemi = b.dataset.h; U.$$('#bbH button', body).forEach((x) => x.classList.toggle('on', x === b)); draw(); });
      draw();
      const q = () => {
        const w = U.randInt(0, 7) * 45, h = U.pick(['N', 'S']), low = U.norm360(w + (h === 'N' ? 90 : -90));
        const box = body.querySelector('#bbQ');
        box.innerHTML = '<p class="mb0">' + (h === 'N' ? 'Northern' : 'Southern') + ' hemisphere, wind from the <b>' + ptName(w) + '</b>. Where is the low pressure?</p><div class="answer-grid">' + PTS.map((n) => '<button class="qopt" data-p="' + n + '">' + n + '</button>').join('') + '</div><div id="bbFb"></div>';
        box.querySelectorAll('.qopt').forEach((x) => { x.onclick = () => { const ok = x.dataset.p === ptName(low); box.querySelectorAll('.qopt').forEach((y) => { y.disabled = true; if (y.dataset.p === ptName(low)) y.classList.add('correct'); }); if (!ok) x.classList.add('wrong'); box.querySelector('#bbFb').innerHTML = '<p class="muted mt1 mb0">Back to the ' + ptName(w) + ' wind → low on your ' + (h === 'N' ? 'left' : 'right') + ' = ' + ptName(low) + '.</p><div class="row mt1"><button class="btn small" id="bbNext">Next →</button></div>'; box.querySelector('#bbNext').onclick = q; if (ok) S.addXP(2, false); }; });
      };
      q();
    }

    let tScore = 0, tTotal = 0;
    function terms() {
      const gens = [
        () => { const k = U.pick([['Imminent', 'Within 6 hours of issue'], ['Soon', '6 to 12 hours from issue'], ['Later', 'More than 12 hours from issue']]); return ['In a gale warning, “' + k[0] + '” means…', k[1], ['Within 6 hours of issue', '6 to 12 hours from issue', 'More than 12 hours from issue', 'Within 24 hours of issue'], 'Imminent < 6 h · Soon 6–12 h · Later > 12 h.']; },
        () => { const k = U.pick([['Very poor', 'Less than 1000 metres'], ['Poor', '1000 metres to 2 miles'], ['Moderate', '2 to 5 miles'], ['Good', 'More than 5 miles']]); return ['Visibility “' + k[0] + '” means…', k[1], ['Less than 1000 metres', '1000 metres to 2 miles', '2 to 5 miles', 'More than 5 miles'], 'Very poor < 1000 m · Poor 1000 m–2 M · Moderate 2–5 M · Good > 5 M.']; },
        () => { const k = U.pick([['Slight', '0.5 to 1.25 m'], ['Moderate', '1.25 to 2.5 m'], ['Rough', '2.5 to 4 m'], ['Very rough', '4 to 6 m'], ['Smooth', 'Less than 0.5 m']]); return ['Sea state “' + k[0] + '” means waves of…', k[1], ['Less than 0.5 m', '0.5 to 1.25 m', '1.25 to 2.5 m', '2.5 to 4 m', '4 to 6 m'].filter((x, i, a) => a.indexOf(x) === i).slice(0, 5), 'Smooth < 0.5 · slight 0.5–1.25 · moderate 1.25–2.5 · rough 2.5–4 · very rough 4–6 m.']; },
        () => { const k = U.pick([['Gale', 'Force 8'], ['Severe gale', 'Force 9'], ['Storm', 'Force 10'], ['Violent storm', 'Force 11']]); return ['A “' + k[0] + '” is…', k[1], ['Force 7', 'Force 8', 'Force 9', 'Force 10', 'Force 11'], 'Gale F8 · severe gale F9 · storm F10 · violent storm F11 · hurricane force F12.']; },
        () => { const a = U.randInt(0, 7) * 45, cw = Math.random() < 0.5, b = U.norm360(a + (cw ? 45 : -45) * U.randInt(1, 2)); return ['The wind changes from ' + ptName(a) + ' to ' + ptName(b) + '. It has…', cw ? 'Veered (clockwise)' : 'Backed (anticlockwise)', ['Veered (clockwise)', 'Backed (anticlockwise)'], 'Veering = clockwise change; backing = anticlockwise.']; },
        () => { const k = U.pick([['Falling slowly', '0.1 to 1.5 hPa in 3 hours'], ['Falling quickly', '3.6 to 6 hPa in 3 hours'], ['Falling very rapidly', 'More than 6 hPa in 3 hours']]); return ['Pressure “' + k[0] + '” means…', k[1], ['0.1 to 1.5 hPa in 3 hours', '1.6 to 3.5 hPa in 3 hours', '3.6 to 6 hPa in 3 hours', 'More than 6 hPa in 3 hours'], 'Slowly 0.1–1.5 · (no word) 1.6–3.5 · quickly 3.6–6 · very rapidly > 6 hPa per 3 h.']; }
      ];
      const [q, a, opts, why] = U.pick(gens)();
      const o = U.shuffle(opts.includes(a) ? opts : opts.concat([a]));
      body.innerHTML = '<div class="qmeta"><span>Score ' + tScore + '/' + tTotal + '</span><span>Met Office definitions</span></div><p class="big-q">' + q + '</p><div class="qopts">' + o.map((x) => '<button class="qopt">' + x + '</button>').join('') + '</div><div id="tFb"></div>';
      body.querySelectorAll('.qopt').forEach((x) => { x.onclick = () => { const ok = x.textContent === a; tTotal++; if (ok) tScore++; body.querySelectorAll('.qopt').forEach((y) => { y.disabled = true; if (y.textContent === a) y.classList.add('correct'); }); if (!ok) x.classList.add('wrong'); body.querySelector('#tFb').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓ Correct' : '✗ ' + a) + '<span class="detail">' + why + '</span></div><div class="row mt1"><button class="btn" id="tNext">Next →</button></div>'; body.querySelector('#tNext').onclick = terms; if (ok && tScore % 8 === 0) S.addXP(8, 'Forecast terms'); S.recordTrainer('weather', tScore); }; });
    }
    beaufort();
    return stopAnim;
  }

  S.registerTrainer({ id: 'weather', icon: '🌦️', title: 'Weather lab', desc: 'See each Beaufort force on the water, find the low with Buys Ballot’s law (both hemispheres), and master forecast terms.', render });
})();
