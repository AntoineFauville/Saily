/* Trainer: Points of sail & sail trim simulator (top-down boat, wind from the top). */
(function () {
  'use strict';
  const S = window.Saily, U = S.util;

  const pointName = (twa) => twa < 40 ? 'No-go zone' : twa < 55 ? 'Close-hauled' : twa < 80 ? 'Close reach' : twa < 100 ? 'Beam reach' : twa < 150 ? 'Broad reach' : 'Run';
  const ideal = (twa) => U.clamp((twa - 20) / 1.75, 4, 88);
  const polar = (twa) => {
    const pts = [[0, 0], [38, 0], [42, 3.8], [50, 5.4], [60, 6.0], [90, 6.8], [120, 6.6], [150, 5.6], [180, 4.8]];
    for (let i = 1; i < pts.length; i++) if (twa <= pts[i][0]) { const [a0, v0] = pts[i - 1], [a1, v1] = pts[i]; return v0 + ((twa - a0) / (a1 - a0)) * (v1 - v0); }
    return 4.8;
  };

  const MISSIONS = [
    { text: 'Sail on a <b>beam reach</b> on <b>starboard tack</b> with the sail trimmed well (no flapping, no stalling).', ok: (s) => s.twa >= 80 && s.twa <= 100 && s.rel > 0 && s.trim === 'good' },
    { text: '<b>Head up</b> to <b>close-hauled</b> (still starboard tack) and sheet in to keep the sail drawing.', ok: (s) => s.twa >= 42 && s.twa <= 55 && s.rel > 0 && s.trim === 'good' },
    { text: '<b>Tack!</b> Turn the bow through the wind and sail close-hauled on <b>port tack</b>.', ok: (s) => s.twa >= 42 && s.twa <= 55 && s.rel < 0 && s.trim === 'good' },
    { text: '<b>Bear away</b> to a <b>broad reach</b> on port tack — ease the sheet as you turn.', ok: (s) => s.twa >= 115 && s.twa <= 150 && s.rel < 0 && s.trim === 'good' },
    { text: '<b>Run</b> dead downwind (wind from behind, 165°+) with the sail eased right out.', ok: (s) => s.twa >= 165 && s.trim === 'good' },
    { text: 'Do a <b>controlled gybe</b>: centre the mainsheet first (sheet in), then turn the stern through the wind onto starboard tack.', event: 'goodGybe' },
    { text: 'Point straight into the wind and stop — you are <b>“in irons”</b>.', ok: (s) => s.twa < 20 && s.speed < 0.6 },
    { text: 'Get out of irons: <b>bear away</b> onto a <b>close reach</b> on either tack and trim the sail.', ok: (s) => s.twa >= 55 && s.twa <= 80 && s.trim === 'good' && s.speed > 3 }
  ];

  function render(el) {
    const st = { heading: 90, sheet: 40, speed: 5, missionIdx: 0, hold: 0, lastRel: null, t: 0 };
    el.innerHTML =
      '<div class="mission" id="mission"></div>' +
      '<div class="stage mt1" style="background:#0e4b6b"><svg id="sailSvg" viewBox="0 0 400 400" aria-label="Sailing simulator"></svg></div>' +
      '<div class="status-line" id="status"></div>' +
      '<div class="controls">' +
        '<div class="ctrl-buttons"><button class="btn secondary" id="headUp">⤴ Head up</button><button class="btn secondary" id="bearAway">⤵ Bear away</button></div>' +
        '<div class="slider-row"><label for="hdg">Heading (wind is from 000°)</label><output id="hdgOut"></output><input type="range" id="hdg" min="0" max="359" step="1"></div>' +
        '<div class="ctrl-buttons"><button class="btn secondary" id="sheetIn">Sheet in ⟵</button><button class="btn secondary" id="sheetOut">⟶ Ease out</button></div>' +
        '<div class="slider-row"><label for="sheet">Mainsheet (in ↔ out)</label><output id="sheetOut2"></output><input type="range" id="sheet" min="0" max="90" step="1"></div>' +
      '</div>' +
      '<div class="card mt2 flat"><h3>How to read it</h3><ul class="mb0"><li>The <b>jib telltales</b> (top-right box) behave like real ones: windward one lifting → <b>bear away or sheet in</b>; leeward one stalling → <b>head up or ease</b>.</li><li><b>Head up</b> = turn towards the wind. <b>Bear away</b> = turn away from it. The buttons always do the right thing for your tack.</li><li>The boom always swings to the side <b>away</b> from the wind. The tack is named after the side the wind comes over.</li></ul></div>';

    const svg = el.querySelector('#sailSvg');
    const hdg = el.querySelector('#hdg'), sheet = el.querySelector('#sheet');
    hdg.value = st.heading; sheet.value = st.sheet;
    hdg.oninput = () => { st.heading = +hdg.value; };
    sheet.oninput = () => { st.sheet = +sheet.value; };
    const rel = () => U.norm180(0 - st.heading); // wind angle on the bow: + = from starboard
    const turn = (d) => { st.heading = U.norm360(st.heading + d); hdg.value = Math.round(st.heading); };
    el.querySelector('#headUp').onclick = () => { const r = rel(); if (Math.abs(r) < 2) return; turn(r > 0 ? 8 : -8); };
    el.querySelector('#bearAway').onclick = () => { const r = rel(); if (Math.abs(r) > 178) return; turn(r > 0 ? -8 : 8); };
    el.querySelector('#sheetIn').onclick = () => { st.sheet = U.clamp(st.sheet - 6, 0, 90); sheet.value = st.sheet; };
    el.querySelector('#sheetOut').onclick = () => { st.sheet = U.clamp(st.sheet + 6, 0, 90); sheet.value = st.sheet; };
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft') { turn(-4); e.preventDefault(); } else if (e.key === 'ArrowRight') { turn(4); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { st.sheet = U.clamp(st.sheet - 4, 0, 90); sheet.value = st.sheet; e.preventDefault(); }
      else if (e.key === 'ArrowDown') { st.sheet = U.clamp(st.sheet + 4, 0, 90); sheet.value = st.sheet; e.preventDefault(); }
    };
    document.addEventListener('keydown', onKey);

    // static scene: wind streaks
    let streaks = '';
    for (let i = 0; i < 26; i++) streaks += '<line class="wstreak" data-x="' + U.rand(10, 390).toFixed(0) + '" data-y="' + U.rand(0, 400).toFixed(0) + '" stroke="rgba(255,255,255,.28)" stroke-width="1.5" stroke-linecap="round"/>';
    svg.innerHTML =
      '<defs><marker id="sArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fff"/></marker></defs>' +
      '<g id="streaks">' + streaks + '</g>' +
      '<g id="waves"></g>' +
      '<line x1="200" y1="8" x2="200" y2="46" stroke="#fff" stroke-width="3" marker-end="url(#sArr)"/><text x="210" y="24" fill="#fff" font-size="13" font-weight="800">WIND</text>' +
      '<path id="nogo" fill="rgba(214,40,57,.18)"/>' +
      '<g id="boat" transform="translate(200 220)">' +
        '<path d="M0 -62 C24 -30 26 22 17 58 L-17 58 C-26 22 -24 -30 0 -62 Z" fill="#f7f4ee" stroke="#0b2545" stroke-width="2"/>' +
        '<path d="M-11 30 L11 30 L12 52 L-12 52 Z" fill="#d9d2c3"/>' +
        '<path id="jib" fill="#e8893a" fill-opacity=".75" stroke="#7a3d0c" stroke-width="1.2"/>' +
        '<path id="main" fill="#13a3b6" fill-opacity=".75" stroke="#0b2545" stroke-width="1.2"/>' +
        '<line id="boom" stroke="#0b2545" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="0" cy="-14" r="4" fill="#0b2545"/>' +
      '</g>' +
      '<g transform="translate(286 58)"><rect width="104" height="78" rx="10" fill="rgba(7,20,38,.75)"/><text x="52" y="15" fill="#fff" font-size="10" text-anchor="middle" font-weight="700">JIB TELLTALES</text>' +
        '<text x="8" y="38" fill="#cfe" font-size="9">windward</text><path id="ttW" stroke="#ff5a5a" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<text x="8" y="64" fill="#cfe" font-size="9">leeward</text><path id="ttL" stroke="#3ddc84" stroke-width="3" fill="none" stroke-linecap="round"/></g>' +
      '<g transform="translate(8 58)"><rect width="168" height="58" rx="10" fill="rgba(7,20,38,.75)"/><text id="posName" x="84" y="24" fill="#fff" font-size="14" text-anchor="middle" font-weight="800"></text><text id="speedTxt" x="84" y="45" fill="#ffd36b" font-size="12" text-anchor="middle" font-weight="700"></text></g>';

    const $ = (id) => svg.querySelector('#' + id);
    const nogo = $('nogo');
    { const r = 175, cx = 200, cy = 220; const p = (a) => [cx + r * Math.sin(U.rad(a)), cy - r * Math.cos(U.rad(a))]; const [x1, y1] = p(-40), [x2, y2] = p(40); nogo.setAttribute('d', 'M' + cx + ' ' + cy + 'L' + x1 + ' ' + y1 + 'A' + r + ' ' + r + ' 0 0 1 ' + x2 + ' ' + y2 + 'Z'); }
    const streakEls = U.$$('.wstreak', svg);
    const statusEl = el.querySelector('#status'), missionEl = el.querySelector('#mission');

    const showMission = () => {
      const m = MISSIONS[st.missionIdx];
      missionEl.className = 'mission';
      missionEl.innerHTML = m ? '🎯 Mission ' + (st.missionIdx + 1) + '/' + MISSIONS.length + ': ' + m.text : '🏆 All missions complete! Keep playing freely, or <button class="btn small" id="restartM">restart missions</button>';
      const rb = missionEl.querySelector('#restartM'); if (rb) rb.onclick = () => { st.missionIdx = 0; showMission(); };
    };
    const completeMission = () => {
      missionEl.className = 'mission done';
      missionEl.innerHTML = '✅ Mission complete!';
      S.addXP(8, 'Mission');
      st.missionIdx++;
      st.hold = 0;
      if (st.missionIdx >= MISSIONS.length) { U.confetti(70); S.recordTrainer('sail', MISSIONS.length); }
      setTimeout(showMission, 1300);
    };
    showMission();

    let raf, last = performance.now();
    const frame = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000); last = now; st.t += dt;
      const r = rel(), twa = Math.abs(r);
      // tack / gybe events
      if (st.lastRel !== null && Math.sign(r) !== Math.sign(st.lastRel) && r !== 0) {
        if (Math.abs(st.lastRel) < 90) U.toast('Tacked! Now on ' + (r > 0 ? 'starboard' : 'port') + ' tack');
        else {
          if (st.sheet <= 25) { U.toast('Controlled gybe ✓ — now on ' + (r > 0 ? 'starboard' : 'port') + ' tack'); const m = MISSIONS[st.missionIdx]; if (m && m.event === 'goodGybe' && r > 0) completeMission(); }
          else U.toast('💥 Crash gybe! The boom flew across. Centre the mainsheet before gybing.');
        }
      }
      st.lastRel = r;
      const sideSign = r > 0 ? -1 : 1; // boom goes to leeward
      const boomAbs = Math.min(st.sheet, Math.max(0, twa));
      const boom = sideSign * Math.min(boomAbs, 88);
      const err = boomAbs - ideal(twa);
      let trim;
      if (twa < 40) trim = 'luff';
      else if (err > 12 || twa - boomAbs < 6) trim = 'luff';
      else if (err < -12) trim = 'stall';
      else trim = 'good';
      const eff = trim === 'good' ? 1 - Math.pow(err / 30, 2) * 0.3 : trim === 'luff' ? Math.max(0, 0.35 - (err - 12) / 100) : Math.max(0.2, 0.75 + (err + 12) / 80);
      const target = polar(twa) * (twa < 40 ? 0 : eff);
      st.speed += (target - st.speed) * Math.min(1, dt * 0.8);
      st.twa = twa; st.rel = r; st.trim = trim;

      // draw boat
      $('boat').setAttribute('transform', 'translate(200 220) rotate(' + st.heading + ')');
      const L = 64, mY = -14;
      const bx = L * Math.sin(U.rad(boom)), by = mY + L * Math.cos(U.rad(boom));
      $('boom').setAttribute('x1', 0); $('boom').setAttribute('y1', mY); $('boom').setAttribute('x2', bx.toFixed(1)); $('boom').setAttribute('y2', by.toFixed(1));
      const drawSail = (x0, y0, x1, y1, belly, flap) => {
        const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
        const len = Math.hypot(x1 - x0, y1 - y0) || 1;
        const nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
        const lee = boom >= 0 ? 1 : -1; // bulge to leeward
        if (flap) {
          let d = 'M' + x0 + ' ' + y0;
          for (let k = 1; k <= 8; k++) {
            const f = k / 8; const amp = Math.sin(st.t * 22 + k * 1.7) * 5 * Math.sin(Math.PI * f);
            d += ' L' + (x0 + (x1 - x0) * f + nx * amp).toFixed(1) + ' ' + (y0 + (y1 - y0) * f + ny * amp).toFixed(1);
          }
          return d + ' Z';
        }
        const k = nx * lee > 0 ? 1 : -1; // choose the normal that points to leeward (the boom side)
        const cx = mx + nx * belly * k, cy = my + ny * belly * k;
        return 'M' + x0 + ' ' + y0 + ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Z';
      };
      const flap = trim === 'luff';
      $('main').setAttribute('d', drawSail(0, mY, bx, by, trim === 'stall' ? 4 : 10, flap));
      $('main').setAttribute('fill', flap ? '#cfe9ee' : trim === 'stall' ? '#7fb6c0' : '#13a3b6');
      const jAbs = Math.min(boomAbs * 0.92 + 4, twa, 80), jb = sideSign * jAbs;
      const JL = 46, jx = JL * Math.sin(U.rad(jb)), jy = -58 + JL * Math.cos(U.rad(jb));
      $('jib').setAttribute('d', drawSail(0, -58, jx, jy, trim === 'stall' ? 3 : 8, flap));
      $('jib').setAttribute('fill', flap ? '#f6d7b8' : '#e8893a');

      // telltales
      const tt = (id, y, mode) => {
        let d = 'M60 ' + y;
        for (let k = 1; k <= 6; k++) {
          const x = 60 + k * 6;
          let yy = y;
          if (mode === 'lift') yy = y - k * 1.6 + Math.sin(st.t * 18 + k) * 3;
          else if (mode === 'stall') yy = y + k * 2.2 + Math.sin(st.t * 6 + k) * 1.2;
          else yy = y + Math.sin(st.t * 10 + k) * 0.6;
          d += ' L' + x + ' ' + yy.toFixed(1);
        }
        $(id).setAttribute('d', d);
      };
      tt('ttW', 35, trim === 'luff' ? 'lift' : 'stream');
      tt('ttL', 61, trim === 'stall' ? 'stall' : trim === 'luff' ? 'lift' : 'stream');

      // wind streaks flow downwards
      streakEls.forEach((s) => {
        let y = +s.dataset.y + dt * 120; if (y > 410) y -= 420;
        s.dataset.y = y; const x = +s.dataset.x;
        s.setAttribute('x1', x); s.setAttribute('x2', x); s.setAttribute('y1', y); s.setAttribute('y2', y + 16);
      });

      $('posName').textContent = pointName(twa) + (twa < 40 && st.speed < 0.6 ? ' — in irons' : '');
      $('speedTxt').textContent = 'Speed ' + st.speed.toFixed(1) + ' kn · ' + Math.round(twa) + '° off wind';
      el.querySelector('#hdgOut').textContent = U.deg3(st.heading);
      el.querySelector('#sheetOut2').textContent = Math.round(st.sheet) + '°';

      // status
      const tackTxt = Math.abs(r) < 1 || Math.abs(r) > 179 ? 'Head/dead downwind' : r > 0 ? 'Starboard tack' : 'Port tack';
      const trimTxt = twa < 40 ? '<span class="chip bad">No-go zone — bear away!</span>' : trim === 'luff' ? '<span class="chip bad">Sail flapping (luffing) → sheet in or bear away</span>' : trim === 'stall' ? '<span class="chip accent">Over-sheeted (stalled) → ease or head up</span>' : '<span class="chip ok">Trim: good ✓</span>';
      const runWarn = twa > 165 ? '<span class="chip accent">Dead run: watch for an accidental gybe — rig a preventer</span>' : '';
      const html = '<span class="chip sea">' + pointName(twa) + '</span><span class="chip">' + tackTxt + '</span>' + trimTxt + runWarn;
      if (statusEl._last !== html) { statusEl.innerHTML = html; statusEl._last = html; }

      // missions
      const m = MISSIONS[st.missionIdx];
      if (m && m.ok && missionEl.className !== 'mission done') {
        if (m.ok(st)) { st.hold += dt; if (st.hold > 1.2) completeMission(); } else st.hold = 0;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('keydown', onKey); };
  }

  S.registerTrainer({ id: 'sail', icon: '⛵', title: 'Points of Sail & Trim', desc: 'Steer a yacht, trim the sails and read the telltales. Complete the missions: tack, gybe, escape irons.', render });
})();
