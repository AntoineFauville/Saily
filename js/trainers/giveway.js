/* Trainer: Who gives way? — random encounters judged by COLREG Rules 12–18 (overtaking first, then Rule 18 rank, then 12/14/15). */
(function () {
  'use strict';
  const S = window.Saily, U = S.util;

  const TYPES = {
    power: { name: 'power-driven vessel', rank: 0 },
    sail: { name: 'sailing vessel', rank: 1 },
    fishing: { name: 'vessel trawling', rank: 2, label: 'Trawler (2 cones / green over white)' },
    cbd: { name: 'vessel constrained by her draught', rank: 3, label: 'Big ship, constrained by draught (cylinder)' },
    ram: { name: 'vessel restricted in her ability to manoeuvre', rank: 4, label: 'Restricted in ability to manoeuvre (ball-diamond-ball)' },
    nuc: { name: 'vessel not under command', rank: 5, label: 'Not under command (2 balls)' }
  };
  const OWN = { x: 200, y: 230 };
  const vec = (a) => [Math.sin(U.rad(a)), -Math.cos(U.rad(a))]; // screen vector for a direction (0 = up)

  function scenario() {
    for (let tries = 0; tries < 200; tries++) {
      const ownType = Math.random() < 0.6 ? 'sail' : 'power';
      const otherType = U.pick(['sail', 'sail', 'power', 'power', 'fishing', 'nuc', 'ram', 'cbd']);
      const cat = U.pick(['headon', 'crossStbd', 'crossPort', 'crossStbd', 'crossPort', 'overtaking', 'overtakenBy']);
      let theta, r, h;
      if (cat === 'headon') { theta = U.rand(-4, 4); r = 150; h = U.norm360(180 + U.rand(-4, 4)); }
      else if (cat === 'crossStbd' || cat === 'crossPort') {
        theta = (cat === 'crossStbd' ? 1 : -1) * U.rand(30, 75); r = U.rand(140, 170);
        const p = [OWN.x + r * Math.sin(U.rad(theta)), OWN.y - r * Math.cos(U.rad(theta))];
        const target = [OWN.x, OWN.y - U.rand(40, 110)];
        h = U.norm360(Math.atan2(target[0] - p[0], -(target[1] - p[1])) * 180 / Math.PI);
      } else if (cat === 'overtaking') { theta = U.rand(-12, 12); r = U.rand(85, 110); h = U.norm360(U.rand(-12, 12)); }
      else { theta = U.norm360(180 + U.rand(-30, 30)); r = U.rand(95, 120); h = U.norm360(U.rand(-10, 10)); }
      // dashed heading lines are drawn in proportion to speed, so overtaking is visible
      const other = { type: otherType, x: OWN.x + r * Math.sin(U.rad(theta)), y: OWN.y - r * Math.cos(U.rad(theta)), h, spd: cat === 'overtaking' ? 0.45 : cat === 'overtakenBy' ? 1.5 : 1 };
      const own = { type: ownType, x: OWN.x, y: OWN.y, h: 0, spd: cat === 'overtakenBy' ? 0.5 : 1 };
      if (other.y < 30 || other.y > 400 || other.x < 30 || other.x > 370) continue;
      if (otherType !== 'sail' && otherType !== 'power' && (cat === 'overtakenBy')) continue; // keep special vessels sensible
      // wind: sailing vessels must be able to sail their heading (not inside ±45°)
      let wind = null;
      if (ownType === 'sail' || otherType === 'sail') {
        for (let k = 0; k < 60; k++) {
          const w = U.randInt(0, 359);
          const okOwn = ownType !== 'sail' || Math.abs(U.norm180(w - own.h)) >= 50;
          const okOther = otherType !== 'sail' || Math.abs(U.norm180(w - other.h)) >= 50;
          if (okOwn && okOther) { wind = w; break; }
        }
        if (wind == null) continue;
      }
      return { own, other, cat, wind, theta };
    }
    return null;
  }
  const tackOf = (v, wind) => (U.norm180(wind - v.h) > 0 ? 'starboard' : 'port');

  function decide(sc) {
    const { own, other, cat, wind } = sc;
    const ot = TYPES[other.type], ow = TYPES[own.type];
    if (cat === 'overtaking') return { who: 'me', rule: 'Rule 13 — Overtaking', why: 'You are coming up from astern of her (more than 22.5° abaft her beam), so you are the overtaking vessel. The overtaking vessel always keeps clear — whatever type either vessel is.' };
    if (cat === 'overtakenBy') return { who: 'them', rule: 'Rule 13 — Overtaking', why: 'She is coming up from more than 22.5° abaft your beam: she is overtaking you and must keep clear — even if you are a power vessel and she is under sail. Hold your course and speed.' };
    if (own.type !== other.type) {
      const lower = ow.rank < ot.rank ? 'me' : 'them';
      const cbd = other.type === 'cbd' && lower === 'me';
      return { who: lower, rule: 'Rule 18 — Responsibilities between vessels', why: (lower === 'me' ? 'A ' + ow.name + ' keeps out of the way of a ' + ot.name + '.' : 'A ' + ot.name + ' keeps out of the way of a ' + ow.name + '.') + (cbd ? ' (Strictly: you must avoid impeding her safe passage — keep well clear early.)' : '') + ' Order: NUC › RAM › CBD › fishing › sailing › power.' };
    }
    if (own.type === 'sail') {
      const tOwn = tackOf(own, wind), tOther = tackOf(other, wind);
      if (tOwn !== tOther) return { who: tOwn === 'port' ? 'me' : 'them', rule: 'Rule 12(a)(i) — Sailing vessels on different tacks', why: 'You are on ' + tOwn + ' tack, she is on ' + tOther + ' tack. The vessel on PORT tack keeps out of the way.' };
      const up = vec(wind), sOwn = own.x * up[0] + own.y * up[1], sOther = other.x * up[0] + other.y * up[1];
      return { who: sOwn > sOther ? 'me' : 'them', rule: 'Rule 12(a)(ii) — Same tack', why: 'Both on ' + tOwn + ' tack. The WINDWARD vessel (the one nearer the wind) keeps out of the way — ' + (sOwn > sOther ? 'that’s you.' : 'that’s her.') };
    }
    if (cat === 'headon') return { who: 'both', rule: 'Rule 14 — Head-on', why: 'Two power-driven vessels meeting head-on: BOTH alter course to starboard and pass port-to-port.' };
    if (cat === 'crossStbd') return { who: 'me', rule: 'Rule 15 — Crossing', why: 'She is on your starboard side, so you are the give-way vessel. Alter to starboard and pass astern of her. (“If to starboard red appear, ’tis your duty to keep clear.”)' };
    return { who: 'them', rule: 'Rule 15 — Crossing', why: 'She has you on her starboard side, so she gives way. You are the stand-on vessel: keep your course and speed (Rule 17), but be ready to act if she doesn’t.' };
  }

  function vesselSVG(v, wind, label, isOwn) {
    const col = isOwn ? '#0c7c8a' : '#e8893a';
    let g = '<g transform="translate(' + v.x.toFixed(1) + ' ' + v.y.toFixed(1) + ')">';
    // heading line
    const hv = vec(v.h);
    const len = 70 * (v.spd || 1);
    g += '<line x1="0" y1="0" x2="' + (hv[0] * len).toFixed(1) + '" y2="' + (hv[1] * len).toFixed(1) + '" stroke="' + col + '" stroke-width="2" stroke-dasharray="5 5"/>';
    g += '<g transform="rotate(' + v.h + ')">';
    if (v.type === 'sail') {
      g += '<path d="M0 -24 C9 -10 9 12 6 20 L-6 20 C-9 12 -9 -10 0 -24 Z" fill="#fff" stroke="#0b2545" stroke-width="2"/>';
      const boomSide = U.norm180(wind - v.h) > 0 ? -1 : 1; // boom to leeward
      const ang = Math.min(80, Math.max(12, (Math.abs(U.norm180(wind - v.h)) - 25) / 1.75)) * boomSide;
      g += '<line x1="0" y1="-6" x2="' + (22 * Math.sin(U.rad(ang))).toFixed(1) + '" y2="' + (-6 + 22 * Math.cos(U.rad(ang))).toFixed(1) + '" stroke="' + col + '" stroke-width="4" stroke-linecap="round"/>';
    } else if (v.type === 'power') {
      g += '<path d="M0 -24 C10 -14 10 14 9 20 L-9 20 C-10 14 -10 -14 0 -24 Z" fill="#fff" stroke="#0b2545" stroke-width="2"/><rect x="-6" y="-6" width="12" height="12" rx="2" fill="#9fb3c8"/>';
    } else {
      const big = v.type === 'cbd' ? 1.5 : 1.2;
      g += '<g transform="scale(' + big + ')"><path d="M0 -26 C11 -14 11 16 10 22 L-10 22 C-11 16 -11 -14 0 -26 Z" fill="#4b5a6e" stroke="#0b2545" stroke-width="1.6"/><rect x="-6" y="4" width="12" height="10" fill="#cfd8e3"/></g>';
    }
    g += '</g>';
    g += '<text x="0" y="' + (isOwn ? 44 : -34) + '" text-anchor="middle" font-size="12" font-weight="800" fill="' + col + '" paint-order="stroke" stroke="#eaf6fc" stroke-width="4">' + label + '</text></g>';
    return g;
  }

  function render(el) {
    let score = 0, total = 0, streak = 0;
    el.innerHTML = '<div id="gwBody"></div><div class="card flat mt2"><h3>The order to think in</h3><ol class="mb0"><li><b>Overtaking?</b> The overtaking vessel keeps clear (Rule 13) — always.</li><li><b>Different kinds of vessel?</b> Rule 18: NUC › RAM › CBD › fishing › sailing › power. Lower keeps clear.</li><li><b>Two sailing vessels?</b> Rule 12: port tack gives way; same tack, windward gives way.</li><li><b>Two power vessels?</b> Head-on: both turn to starboard (Rule 14). Crossing: the one with the other on her starboard side gives way (Rule 15).</li></ol></div>';
    const body = el.querySelector('#gwBody');
    function next() {
      const sc = scenario();
      if (!sc) return next();
      const d = decide(sc);
      const ownLabel = 'YOU — ' + (sc.own.type === 'sail' ? 'under sail (' + tackOf(sc.own, sc.wind) + ' tack)' : 'motoring');
      const oT = sc.other.type;
      const otherLabel = oT === 'sail' ? 'Yacht under sail' : oT === 'power' ? 'Motor vessel' : TYPES[oT].label;
      let windSvg = '';
      if (sc.wind != null) {
        const wv = vec(sc.wind); // arrow pointing downwind from the upwind side
        const cx = 60, cy = 60;
        windSvg = '<g><line x1="' + (cx + wv[0] * 28) + '" y1="' + (cy + wv[1] * 28) + '" x2="' + (cx - wv[0] * 28) + '" y2="' + (cy - wv[1] * 28) + '" stroke="#0b2545" stroke-width="3" marker-end="url(#gwA)"/><text x="' + cx + '" y="' + (cy + 46) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#0b2545">WIND</text></g>';
      }
      const svg = '<svg viewBox="0 0 400 420" role="img" aria-label="Encounter between two vessels"><defs><marker id="gwA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0b2545"/></marker></defs>' +
        '<rect width="400" height="420" fill="#cfe8f6"/>' + [60, 140, 220, 300, 380].map((y) => '<path d="M0 ' + y + ' q25 -6 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#b5dcef" stroke-width="2"/>').join('') +
        windSvg + vesselSVG(sc.other, sc.wind, otherLabel, false) + vesselSVG(sc.own, sc.wind, ownLabel, true) + '</svg>';
      const opts = [['me', 'I give way'], ['them', 'She gives way — I stand on'], ['both', 'Both alter course to starboard']];
      body.innerHTML = '<div class="qmeta"><span>Score ' + score + '/' + total + '</span><span>🔥 ' + streak + '</span></div><div class="stage">' + svg + '</div>' +
        '<p class="big-q">You (teal) and the other vessel (orange) are on a collision course. Who gives way?</p><div class="qopts">' + opts.map((o) => '<button class="qopt" data-w="' + o[0] + '">' + o[1] + '</button>').join('') + '</div><div id="gwFb"></div>';
      body.querySelectorAll('.qopt').forEach((b) => {
        b.onclick = () => {
          const ok = b.dataset.w === d.who; total++; if (ok) { score++; streak++; } else streak = 0;
          body.querySelectorAll('.qopt').forEach((x) => { x.disabled = true; if (x.dataset.w === d.who) x.classList.add('correct'); });
          if (!ok) b.classList.add('wrong');
          const action = d.who === 'me' ? 'Act <b>early and substantially</b> (Rule 16) — a big, obvious alteration, usually to starboard, passing astern of her.' : d.who === 'them' ? 'Stand on: <b>keep your course and speed</b> (Rule 17), keep watching the bearing, and act if she doesn’t give way (5 short blasts if in doubt).' : 'Turn clearly to starboard so each sees the other’s red light.';
          body.querySelector('#gwFb').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓ Correct — ' : '✗ ') + d.rule + '<span class="detail">' + d.why + '</span><span class="detail">' + action + '</span></div><div class="row mt1"><button class="btn" id="gwNext">Next encounter →</button></div>';
          body.querySelector('#gwNext').onclick = next;
          if (ok && streak > 0 && streak % 5 === 0) { S.addXP(10, streak + ' right in a row'); U.confetti(30); }
          S.recordTrainer('giveway', score);
        };
      });
    }
    next();
  }

  S.registerTrainer({ id: 'giveway', icon: '🚦', title: 'Who gives way?', desc: 'Random encounters at sea — sail, power, fishing, NUC, overtaking. Decide who keeps clear, with the rule explained.', render });
})();
