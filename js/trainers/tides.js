/* Trainer: Tide lab — rule of twelfths visualised, depth/clearance, and randomised exam-style tidal problems. */
(function () {
  'use strict';
  const S = window.Saily, U = S.util;
  const TW = [0, 1, 3, 6, 9, 11, 12]; // cumulative twelfths at each hour
  const frac = (h) => { h = U.clamp(h, 0, 6); const i = Math.floor(h); if (i >= 6) return 1; return (TW[i] + (TW[i + 1] - TW[i]) * (h - i)) / 12; };
  // inverse: hours after LW for a given fraction of the range
  const hoursFor = (f) => { const tw = f * 12; for (let i = 0; i < 6; i++) if (tw <= TW[i + 1]) return i + (tw - TW[i]) / (TW[i + 1] - TW[i]); return 6; };
  const hm = (m) => U.hhmm(m);
  const r1 = (x) => Math.round(x * 10) / 10;
  const num = (s) => { const n = parseFloat(String(s || '').replace(',', '.')); return isNaN(n) ? null : n; };
  const timeNum = (s) => { const m = String(s || '').replace(/\D/g, ''); if (m.length < 3) return null; const v = +m.padStart(4, '0'); return Math.floor(v / 100) * 60 + (v % 100); };

  function render(el) {
    el.innerHTML = '<div class="seg scroll" id="tmode"><button data-m="lab" class="on">📈 Rule of twelfths</button><button data-m="prob">🧮 Problems</button></div><div id="tbody" class="mt2"></div>';
    const body = el.querySelector('#tbody');
    el.querySelector('#tmode').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; U.$$('#tmode button', el).forEach((x) => x.classList.toggle('on', x === b)); b.dataset.m === 'lab' ? lab() : problem(); });

    function lab() {
      const LWt = U.randInt(5, 10) * 60 + U.pick([0, 15, 30, 45]), LWh = r1(U.rand(0.4, 1.4)), HWh = r1(U.rand(3.6, 5.6));
      const range = r1(HWh - LWh);
      body.innerHTML = '<div class="card flat"><p class="mb0">Low water <b>' + hm(LWt) + '</b> · <b>' + LWh.toFixed(1) + ' m</b> → High water <b>' + hm(LWt + 360) + '</b> · <b>' + HWh.toFixed(1) + ' m</b>. Range <b>' + range.toFixed(1) + ' m</b>, so 1/12 = <b>' + (range / 12).toFixed(2) + ' m</b>.</p></div>' +
        '<div class="stage mt1"><svg id="tg" viewBox="0 0 400 230" aria-label="Tidal curve"></svg></div>' +
        '<div class="slider-row mt1"><label for="tt">Time</label><output id="ttOut"></output><input type="range" id="tt" min="0" max="360" step="5" value="150"></div>' +
        '<div class="grid two mt1"><div><label class="field" for="cd">Charted depth (m) — negative = dries</label><input type="text" inputmode="decimal" id="cd" value="1.2"></div><div><label class="field" for="dr">Your draught (m)</label><input type="text" inputmode="decimal" id="dr" value="1.8"></div></div>' +
        '<div class="stage mt1"><svg id="tb" viewBox="0 0 400 170" aria-label="Boat over the seabed"></svg></div><div class="note" id="tTxt"></div>';
      const g = body.querySelector('#tg'), b = body.querySelector('#tb');
      const X = (m) => 40 + (m / 360) * 340, Yh = (h) => 200 - (h / 6) * 180;
      const draw = () => {
        const m = +body.querySelector('#tt').value, hrs = m / 60;
        const h = LWh + range * frac(hrs);
        let s = '<rect width="400" height="230" fill="#f4f9fd"/>';
        for (let i = 0; i <= 6; i++) s += '<line x1="' + X(i * 60) + '" x2="' + X(i * 60) + '" y1="20" y2="200" stroke="#d6e0ea"/><text x="' + X(i * 60) + '" y="216" font-size="10" text-anchor="middle" fill="#56677b">' + hm(LWt + i * 60) + '</text>';
        for (let i = 0; i <= 6; i++) s += '<text x="32" y="' + (Yh(i) + 3) + '" font-size="10" text-anchor="end" fill="#56677b">' + i + 'm</text><line x1="40" x2="380" y1="' + Yh(i) + '" y2="' + Yh(i) + '" stroke="#eef3f8"/>';
        [1, 2, 3, 3, 2, 1].forEach((tw, i) => { const y0 = Yh(LWh + range * TW[i] / 12), y1 = Yh(LWh + range * TW[i + 1] / 12); s += '<rect x="' + (X(i * 60) + 6) + '" y="' + y1 + '" width="' + (X(60) - X(0) - 12) + '" height="' + (y0 - y1) + '" fill="#13a3b6" opacity="' + (0.12 + tw * 0.08) + '"/><text x="' + X(i * 60 + 30) + '" y="' + ((y0 + y1) / 2 + 4) + '" font-size="11" font-weight="800" text-anchor="middle" fill="#0b2545">' + tw + '/12</text>'; });
        let d = ''; for (let k = 0; k <= 360; k += 5) d += (k ? ' L' : 'M') + X(k).toFixed(1) + ' ' + Yh(LWh + range * frac(k / 60)).toFixed(1);
        s += '<path d="' + d + '" fill="none" stroke="#0c7c8a" stroke-width="2.5"/><line x1="' + X(m) + '" x2="' + X(m) + '" y1="20" y2="200" stroke="#e8893a" stroke-width="2"/><circle cx="' + X(m) + '" cy="' + Yh(h) + '" r="5" fill="#e8893a"/>';
        s += '<text x="' + Math.min(X(m) + 8, 300) + '" y="' + (Yh(h) - 8) + '" font-size="12" font-weight="800" fill="#e8893a">' + h.toFixed(2) + ' m</text>';
        g.innerHTML = s;
        body.querySelector('#ttOut').textContent = hm(LWt + m) + ' (LW+' + Math.floor(m / 60) + 'h' + String(m % 60).padStart(2, '0') + ')';
        // boat over seabed: datum at y=120
        const cd = num(body.querySelector('#cd').value) || 0, dr = num(body.querySelector('#dr').value) || 0;
        const depth = cd + h, clear = depth - dr;
        const sc = 18, datum = 110, sea = datum - h * sc, bed = datum + cd * sc;
        let t = '<rect width="400" height="170" fill="#eaf6fc"/><rect y="' + sea + '" width="400" height="' + (170 - sea) + '" fill="#9fd0ea"/>';
        t += '<line x1="0" x2="400" y1="' + datum + '" y2="' + datum + '" stroke="#56677b" stroke-dasharray="5 4"/><text x="396" y="' + (datum - 4) + '" font-size="10" text-anchor="end" fill="#56677b">chart datum</text>';
        t += '<rect y="' + bed + '" width="400" height="' + (170 - bed) + '" fill="#c8a96a"/>';
        t += '<g transform="translate(170 ' + sea + ')"><path d="M-50 -10 L50 -10 L40 4 L-40 4Z" fill="#fff" stroke="#333"/><rect x="-5" y="4" width="10" height="' + Math.max(0, dr * sc - 4) + '" fill="#333"/></g>';
        t += '<line x1="280" x2="280" y1="' + sea + '" y2="' + bed + '" stroke="#0b2545" stroke-width="2"/><text x="286" y="' + ((sea + bed) / 2 + 4) + '" font-size="11" font-weight="700" fill="#0b2545">depth ' + depth.toFixed(1) + ' m</text>';
        b.innerHTML = t;
        body.querySelector('#tTxt').innerHTML = 'Height of tide = LW ' + LWh.toFixed(1) + ' m + ' + (frac(hrs) * 12).toFixed(1) + '/12 of the ' + range.toFixed(1) + ' m range ≈ <b>' + h.toFixed(2) + ' m</b>. Depth = charted ' + cd.toFixed(1) + ' + tide ' + h.toFixed(2) + ' = <b>' + depth.toFixed(2) + ' m</b>. ' + (clear >= 0 ? 'Clearance under the keel <b>' + clear.toFixed(2) + ' m</b>' + (clear < 0.5 ? ' — tight! Most skippers want at least 0.5 m.' : '.') : '<b style="color:#d62839">Aground! You are ' + (-clear).toFixed(2) + ' m short.</b>');
      };
      ['tt', 'cd', 'dr'].forEach((id) => body.querySelector('#' + id).addEventListener('input', draw));
      draw();
      body.insertAdjacentHTML('beforeend', '<div class="row mt1"><button class="btn secondary" id="tNew">New tide</button></div><p class="muted" style="font-size:.85rem">The rule of twelfths assumes about 6 hours from LW to HW and a regular curve. Use the almanac’s tidal curves for real planning — and never in places with odd tides like the Solent.</p>');
      body.querySelector('#tNew').onclick = lab;
    }

    let score = 0, total = 0;
    function problem() {
      const LWt = U.randInt(5, 11) * 60 + U.pick([0, 10, 20, 30, 40, 50]), LWh = r1(U.rand(0.4, 1.2)), HWh = r1(U.rand(3.6, 5.4)), range = r1(HWh - LWh);
      const gens = [
        () => { const k = U.randInt(1, 5); const h = LWh + range * TW[k] / 12; return { q: 'LW <b>' + hm(LWt) + '</b> ' + LWh.toFixed(1) + ' m, HW <b>' + hm(LWt + 360) + '</b> ' + HWh.toFixed(1) + ' m. Using the rule of twelfths, what is the height of tide at <b>' + hm(LWt + k * 60) + '</b>?', unit: 'm', ans: h, tol: 0.1, how: 'Range ' + range.toFixed(1) + ' m → 1/12 = ' + (range / 12).toFixed(2) + ' m. After ' + k + ' h the tide has risen ' + TW[k] + '/12 = ' + (range * TW[k] / 12).toFixed(2) + ' m. Height = ' + LWh.toFixed(1) + ' + ' + (range * TW[k] / 12).toFixed(2) + ' = <b>' + h.toFixed(2) + ' m</b>.' }; },
        () => { const cd = r1(U.rand(0.3, 2.5)), hot = r1(U.rand(0.8, 3.5)), dr = r1(U.rand(1.2, 2.0)); const a = cd + hot - dr; return { q: 'Charted depth <b>' + cd.toFixed(1) + ' m</b>, height of tide <b>' + hot.toFixed(1) + ' m</b>, your draught <b>' + dr.toFixed(1) + ' m</b>. Clearance under the keel?', unit: 'm', ans: a, tol: 0.05, how: 'Depth = ' + cd.toFixed(1) + ' + ' + hot.toFixed(1) + ' = ' + (cd + hot).toFixed(1) + ' m. Minus draught ' + dr.toFixed(1) + ' = <b>' + a.toFixed(1) + ' m</b>.' }; },
        () => { const dry = r1(U.rand(0.5, 2.2)), hot = r1(dry + U.rand(0.5, 2.5)); return { q: 'A sandbank has a drying height of <b>' + dry.toFixed(1) + ' m</b> (underlined on the chart). Height of tide <b>' + hot.toFixed(1) + ' m</b>. Depth of water over the bank?', unit: 'm', ans: hot - dry, tol: 0.05, how: 'Over a drying area: depth = height of tide − drying height = ' + hot.toFixed(1) + ' − ' + dry.toFixed(1) + ' = <b>' + (hot - dry).toFixed(1) + ' m</b>.' }; },
        () => { const cd = r1(U.rand(0.2, 1.0)), dr = r1(U.rand(1.3, 1.9)), cl = 0.5; const need = r1(dr + cl - cd); if (need <= LWh + 0.2 || need >= HWh - 0.2) return null; const f = (need - LWh) / range, hrs = hoursFor(f), t = LWt + hrs * 60; return { q: 'LW <b>' + hm(LWt) + '</b> ' + LWh.toFixed(1) + ' m, HW <b>' + hm(LWt + 360) + '</b> ' + HWh.toFixed(1) + ' m. A bar has charted depth <b>' + cd.toFixed(1) + ' m</b>. Draught <b>' + dr.toFixed(1) + ' m</b>, you want <b>0.5 m</b> under the keel. Using the rule of twelfths, what is the earliest time you can cross on the rising tide?', unit: 'hhmm', ans: t, tol: 10, time: true, how: 'Height needed = draught + clearance − charted depth = ' + dr.toFixed(1) + ' + 0.5 − ' + cd.toFixed(1) + ' = ' + need.toFixed(1) + ' m. Rise needed above LW = ' + (need - LWh).toFixed(2) + ' m = ' + (f * 12).toFixed(1) + '/12 of the range. Cumulative twelfths 1, 3, 6, 9, 11, 12 → about ' + Math.floor(hrs) + ' h ' + Math.round((hrs % 1) * 60) + ' min after LW = <b>' + hm(t) + '</b>.' }; },
        () => { const cl = r1(U.rand(8, 14)), hat = r1(U.rand(4.6, 5.8)), hot = r1(U.rand(1.5, hat - 0.3)), air = r1(cl + U.rand(-0.5, 2.0)); const actual = cl + hat - hot; return { q: 'A bridge has a charted clearance of <b>' + cl.toFixed(1) + ' m</b> above HAT. HAT is <b>' + hat.toFixed(1) + ' m</b>, the height of tide now is <b>' + hot.toFixed(1) + ' m</b>. Your air draught is <b>' + air.toFixed(1) + ' m</b>. What is the gap between your masthead and the bridge? (negative = you hit it)', unit: 'm', ans: actual - air, tol: 0.05, how: 'Actual clearance = charted clearance + (HAT − height of tide) = ' + cl.toFixed(1) + ' + (' + hat.toFixed(1) + ' − ' + hot.toFixed(1) + ') = ' + actual.toFixed(1) + ' m. Minus air draught ' + air.toFixed(1) + ' = <b>' + (actual - air).toFixed(1) + ' m</b>.' }; },
        () => { const sp = r1(U.rand(3.8, 5.0)), np = r1(U.rand(1.6, 2.4)), today = r1(Math.random() < 0.5 ? sp - U.rand(0, 0.6) : np + U.rand(0, 0.6)); const springs = Math.abs(today - sp) < Math.abs(today - np); return { q: 'Mean spring range <b>' + sp.toFixed(1) + ' m</b>, mean neap range <b>' + np.toFixed(1) + ' m</b>. Today’s range is <b>' + today.toFixed(1) + ' m</b>. Which tidal curve / stream column do you use?', choices: ['Springs', 'Neaps'], ans: springs ? 'Springs' : 'Neaps', how: 'Today’s range ' + today.toFixed(1) + ' m is closer to the ' + (springs ? 'spring' : 'neap') + ' range — use the <b>' + (springs ? 'springs' : 'neaps') + '</b> curve (interpolate if it’s near the middle).' }; },
        () => { const t = U.randInt(5, 18) * 60 + U.randInt(0, 59), diff = U.pick([-45, -35, -25, -15, 10, 20, 30, 40]); const ans = t + diff + 60; return { q: 'HW at the standard port is <b>' + hm(t) + ' UT</b>. The HW time difference for your secondary port is <b>' + (diff > 0 ? '+' : '−') + String(Math.abs(diff)).padStart(4, '0') + '</b>. British Summer Time is in force. What is HW at the secondary port, in BST?', unit: 'hhmm', ans, tol: 1, time: true, how: hm(t) + ' ' + (diff > 0 ? '+ ' : '− ') + Math.abs(diff) + ' min = ' + hm(t + diff) + ' UT, then <b>+1 hour for BST</b> = <b>' + hm(ans) + '</b>.' }; }
      ];
      let p = null; while (!p) p = U.pick(gens)();
      body.innerHTML = '<div class="qmeta"><span>Score ' + score + '/' + total + '</span><span>Exam-style</span></div><div class="card flat"><p class="big-q mb0">' + p.q + '</p></div>' +
        (p.choices ? '<div class="qopts">' + p.choices.map((c) => '<button class="qopt">' + c + '</button>').join('') + '</div>' : '<div class="row mt1"><input type="text" inputmode="decimal" id="pa" placeholder="' + (p.time ? 'hhmm' : '0.0') + '" style="width:130px"><span>' + (p.time ? '(24-h clock)' : p.unit) + '</span><button class="btn" id="pc">Check</button><button class="btn ghost" id="ps">Show working</button></div>') + '<div id="pfb"></div>';
      const finish = (ok) => { total++; if (ok) score++; body.querySelector('#pfb').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓ Correct!' : '✗ Not quite.') + '<span class="detail">' + p.how + '</span></div><div class="row mt1"><button class="btn" id="pn">Next problem →</button></div>'; body.querySelector('#pn').onclick = problem; if (ok) S.addXP(4, false); S.recordTrainer('tides', score); };
      if (p.choices) body.querySelectorAll('.qopt').forEach((b) => { b.onclick = () => { body.querySelectorAll('.qopt').forEach((x) => { x.disabled = true; if (x.textContent === p.ans) x.classList.add('correct'); }); if (b.textContent !== p.ans) b.classList.add('wrong'); finish(b.textContent === p.ans); }; });
      else {
        const check = () => { const v = p.time ? timeNum(body.querySelector('#pa').value) : num(body.querySelector('#pa').value); if (v == null) return; finish(Math.abs(v - p.ans) <= p.tol + 1e-9); };
        body.querySelector('#pc').onclick = check;
        body.querySelector('#pa').addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
        body.querySelector('#ps').onclick = () => { total++; body.querySelector('#pfb').innerHTML = '<div class="note"><b>Working:</b> ' + p.how + '</div><div class="row mt1"><button class="btn" id="pn">Next problem →</button></div>'; body.querySelector('#pn').onclick = problem; };
      }
    }
    lab();
  }

  S.registerTrainer({ id: 'tides', icon: '🌊', title: 'Tide lab', desc: 'Watch the rule of twelfths at work with a boat over the seabed, then solve exam-style tidal height, clearance, bar, bridge and BST problems.', render });
})();
