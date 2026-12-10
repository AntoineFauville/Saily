/* Trainer: Compass & vectors — T/V/M/D/C conversion drills (incl. deviation card & rose) and a live course-to-steer triangle. */
(function () {
  'use strict';
  const S = window.Saily, U = S.util;
  const d3 = (d) => String(Math.round(U.norm360(d)) % 360).padStart(3, '0') + '°';
  const ew = (v) => Math.abs(v) + '°' + (v >= 0 ? 'E' : 'W'); // +E, −W
  const num = (s) => { const n = parseFloat(String(s || '').replace(',', '.')); return isNaN(n) ? null : n; };

  function ladder(T, varE, M, devE, C) {
    const cell = (k, v, hl) => '<div style="display:flex;justify-content:space-between;padding:6px 10px;border-radius:8px;background:' + (hl ? 'var(--sea-soft)' : 'var(--surface-2)') + '"><b>' + k + '</b><span>' + v + '</span></div>';
    return '<div class="stack" style="max-width:320px">' + cell('True', T == null ? '—' : d3(T), true) + cell('Variation', varE == null ? '—' : ew(varE)) + cell('Magnetic', M == null ? '—' : d3(M), true) + cell('Deviation', devE == null ? '—' : ew(devE)) + cell('Compass', C == null ? '—' : d3(C), true) + '</div><p class="muted mt1 mb0" style="font-size:.85rem">Down the ladder (T→C): add West, subtract East. Up (C→T): add East, subtract West — <b>CADET</b>.</p>';
  }

  function render(el) {
    el.innerHTML = '<div class="seg scroll" id="cmode"><button data-m="drill" class="on">🧭 Conversion drill</button><button data-m="vec">📐 Vector playground</button></div><div id="cbody" class="mt2"></div>';
    const body = el.querySelector('#cbody');
    el.querySelector('#cmode').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; U.$$('#cmode button', el).forEach((x) => x.classList.toggle('on', x === b)); b.dataset.m === 'drill' ? drill() : vectors(); });

    let score = 0, total = 0;
    function drill() {
      const T = U.randInt(0, 359), varE = U.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 7, 12]), devE = U.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      const M = U.norm360(T - varE), C = U.norm360(M - devE);
      const card = [0, 45, 90, 135, 180, 225, 270, 315].map((h) => [h, U.pick([-4, -3, -2, -1, 0, 1, 2, 3, 4])]);
      const kinds = [
        () => ({ q: 'Course <b>' + d3(T) + 'T</b>, variation <b>' + ew(varE) + '</b>. Magnetic course?', ans: M, lad: [T, varE, M, null, null] }),
        () => ({ q: 'Hand-bearing compass reads <b>' + d3(M) + 'M</b>, variation <b>' + ew(varE) + '</b>. True bearing to plot?', ans: T, lad: [T, varE, M, null, null] }),
        () => ({ q: 'Steering <b>' + d3(C) + 'C</b>. Deviation <b>' + ew(devE) + '</b>, variation <b>' + ew(varE) + '</b>. True course?', ans: T, lad: [T, varE, M, devE, C] }),
        () => ({ q: 'You want to make good <b>' + d3(T) + 'T</b> (no tide). Variation <b>' + ew(varE) + '</b>, deviation on that heading <b>' + ew(devE) + '</b>. Compass course to steer?', ans: C, lad: [T, varE, M, devE, C] }),
        () => { const yr = new Date().getFullYear(), base = U.randInt(2012, yr - 2), deg = U.randInt(3, 6), min = U.pick([0, 10, 15, 20, 30, 40, 45, 50]), ch = U.pick([5, 6, 7, 8, 9, 10, 12]), totalMin = deg * 60 + min - (yr - base) * ch; return { q: 'The compass rose says <b>VAR ' + deg + '°' + String(min).padStart(2, '0') + '′W ' + base + ' (' + ch + '′E)</b>. What is the variation in ' + yr + ', to the nearest degree West? (enter degrees)', ans: Math.round(totalMin / 60), plain: true, how: (yr - base) + ' years × ' + ch + '′ = ' + (yr - base) * ch + '′ less westerly → ' + Math.floor(totalMin / 60) + '°' + String(((totalMin % 60) + 60) % 60).padStart(2, '0') + '′W ≈ <b>' + Math.round(totalMin / 60) + '°W</b>.' }; },
        () => { const [h, dv] = U.pick(card), Mv = U.norm360(h + dv), Tv = U.norm360(Mv + varE); return { q: 'Deviation card below. You steer <b>' + d3(h) + 'C</b>; variation <b>' + ew(varE) + '</b>. What is your true course?', ans: Tv, card, lad: [Tv, varE, Mv, dv, h] }; }
      ];
      const p = U.pick(kinds)();
      body.innerHTML = '<div class="qmeta"><span>Score ' + score + '/' + total + '</span><span>E = +, W = − going up</span></div><div class="card flat"><p class="big-q mb0">' + p.q + '</p>' +
        (p.card ? '<div class="table-wrap mt1"><table><tr><th>Compass heading</th>' + p.card.map((c) => '<td><b>' + d3(c[0]) + '</b></td>').join('') + '</tr><tr><th>Deviation</th>' + p.card.map((c) => '<td>' + (c[1] === 0 ? '0°' : ew(c[1])) + '</td>').join('') + '</tr></table></div>' : '') + '</div>' +
        '<div class="row mt1"><input type="text" inputmode="numeric" id="ca" placeholder="' + (p.plain ? 'deg' : '000') + '" style="width:110px"><span>' + (p.plain ? '°W' : '°') + '</span><button class="btn" id="cc">Check</button></div><div id="cfb"></div>';
      const check = () => {
        const v = num(body.querySelector('#ca').value); if (v == null) return;
        const ok = p.plain ? v === p.ans : Math.abs(U.norm180(v - p.ans)) < 0.5;
        total++; if (ok) score++;
        body.querySelector('#cfb').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓ Correct!' : '✗ Answer: ' + (p.plain ? p.ans + '°W' : d3(p.ans))) + (p.how ? '<span class="detail">' + p.how + '</span>' : '') + '</div>' + (p.lad ? '<div class="mt1">' + ladder.apply(null, p.lad) + '</div>' : '') + '<div class="row mt1"><button class="btn" id="cn">Next →</button></div>';
        body.querySelector('#cn').onclick = drill;
        if (ok && score % 6 === 0) S.addXP(8, 'Compass drill');
        S.recordTrainer('cts', score);
      };
      body.querySelector('#cc').onclick = check;
      body.querySelector('#ca').addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
    }

    function vectors() {
      const st = { trk: 60, set: 150, rate: 1.5, spd: 5 };
      body.innerHTML = '<div class="stage"><svg id="vSvg" viewBox="0 0 400 360" aria-label="Course to steer vector triangle"></svg></div>' +
        '<div class="controls">' +
        [['trk', 'Ground track wanted (°T)', 0, 359, 5], ['set', 'Tide set — flowing towards (°T)', 0, 359, 5], ['rate', 'Tide rate (kn)', 0, 3, 0.1], ['spd', 'Boat speed (kn)', 2, 8, 0.5]].map((s) => '<div class="slider-row"><label for="v' + s[0] + '">' + s[1] + '</label><output id="o' + s[0] + '"></output><input type="range" id="v' + s[0] + '" min="' + s[2] + '" max="' + s[3] + '" step="' + s[4] + '" value="' + st[s[0]] + '"></div>').join('') +
        '</div><div class="note mt1" id="vTxt"></div>';
      const svg = body.querySelector('#vSvg');
      const draw = () => {
        const K = 34, A = [200, 200];
        const v = (a, r) => [Math.sin(U.rad(a)) * r, -Math.cos(U.rad(a)) * r];
        const t = v(st.set, st.rate), g = v(st.trk, 1);
        const dot = g[0] * t[0] + g[1] * t[1], disc = dot * dot - (st.rate * st.rate - st.spd * st.spd);
        let s = '<defs><marker id="vA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#333"/></marker></defs><rect width="400" height="360" fill="#f4f9fd"/>';
        for (let i = 0; i <= 400; i += K) s += '<line x1="' + i + '" x2="' + i + '" y1="0" y2="360" stroke="#e3edf5"/>';
        for (let i = 0; i <= 360; i += K) s += '<line y1="' + i + '" y2="' + i + '" x1="0" x2="400" stroke="#e3edf5"/>';
        s += '<text x="390" y="18" text-anchor="end" font-size="11" fill="#56677b">N ↑ · 1 square = 1 mile</text>';
        const gEnd = [A[0] + g[0] * 9 * K, A[1] + g[1] * 9 * K];
        s += '<line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + gEnd[0] + '" y2="' + gEnd[1] + '" stroke="#c2410c" stroke-width="2" stroke-dasharray="6 4"/>';
        const T = [A[0] + t[0] * K, A[1] + t[1] * K];
        s += '<line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + T[0] + '" y2="' + T[1] + '" stroke="#1f5fd1" stroke-width="3" marker-end="url(#vA)"/>';
        let txt;
        if (disc < 0 || st.spd <= 0) {
          txt = '<b style="color:#d62839">No solution:</b> the tide is too strong across your track for this boat speed — you cannot make good this track. Wait for the tide to ease or choose another route.';
        } else {
          const sog = dot + Math.sqrt(disc);
          if (sog <= 0) txt = '<b style="color:#d62839">The tide is stronger than your boat speed against this track — you’d go backwards over the ground.</b>';
          else {
            const P = [A[0] + g[0] * sog * K, A[1] + g[1] * sog * K];
            const cts = U.norm360(Math.atan2(P[0] - T[0], -(P[1] - T[1])) * 180 / Math.PI);
            s += '<circle cx="' + T[0] + '" cy="' + T[1] + '" r="' + st.spd * K + '" fill="none" stroke="#0c7c8a" stroke-dasharray="3 6" opacity=".5"/>';
            s += '<line x1="' + T[0] + '" y1="' + T[1] + '" x2="' + P[0] + '" y2="' + P[1] + '" stroke="#0b2545" stroke-width="3" marker-end="url(#vA)"/>';
            s += '<line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + P[0] + '" y2="' + P[1] + '" stroke="#c2410c" stroke-width="3" marker-end="url(#vA)"/><circle cx="' + P[0] + '" cy="' + P[1] + '" r="5" fill="#0c7c8a"/>';
            const off = U.norm180(cts - st.trk);
            txt = 'Course to steer <b>' + d3(cts) + 'T</b> (' + Math.abs(off).toFixed(0) + '° ' + (off < 0 ? 'to port of' : 'to starboard of') + ' the track, into the tide). Speed over ground <b>' + sog.toFixed(1) + ' kn</b>' + (sog > st.spd ? ' — the tide is helping.' : sog < st.spd ? ' — the tide is slowing you.' : '.') +
              '<br><span class="muted">Blue = tide (1 h), dark = water track you steer (1 h at boat speed), orange = ground track. Then apply leeway and variation for the helm.</span>';
          }
        }
        s += '<circle cx="' + A[0] + '" cy="' + A[1] + '" r="5" fill="#0b2545"/>';
        svg.innerHTML = s;
        ['trk', 'set', 'rate', 'spd'].forEach((k) => { body.querySelector('#o' + k).textContent = k === 'trk' || k === 'set' ? d3(st[k]) : (+st[k]).toFixed(1) + ' kn'; });
        body.querySelector('#vTxt').innerHTML = txt;
      };
      ['trk', 'set', 'rate', 'spd'].forEach((k) => { body.querySelector('#v' + k).oninput = (e) => { st[k] = +e.target.value; draw(); }; });
      draw();
    }
    drill();
  }

  S.registerTrainer({ id: 'cts', icon: '📐', title: 'Compass & vectors', desc: 'Drill True ↔ Magnetic ↔ Compass conversions (rose, deviation card) and play with a live course-to-steer triangle.', render });
})();
