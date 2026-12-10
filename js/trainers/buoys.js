/* Trainer: IALA buoyage (Regions A & B) — name the mark, which way to pass, night light rhythms, which region. */
(function () {
  'use strict';
  const S = window.Saily, U = S.util;

  const T = {
    port: { name: 'Port-hand lateral mark', short: 'Port-hand' },
    stbd: { name: 'Starboard-hand lateral mark', short: 'Starboard-hand' },
    prefStbd: { name: 'Preferred channel to starboard', short: 'Pref. channel to starboard' },
    prefPort: { name: 'Preferred channel to port', short: 'Pref. channel to port' },
    N: { name: 'North cardinal', short: 'North cardinal' },
    E: { name: 'East cardinal', short: 'East cardinal' },
    S: { name: 'South cardinal', short: 'South cardinal' },
    W: { name: 'West cardinal', short: 'West cardinal' },
    isolated: { name: 'Isolated danger mark', short: 'Isolated danger' },
    safe: { name: 'Safe water mark', short: 'Safe water' },
    special: { name: 'Special mark', short: 'Special' },
    wreck: { name: 'Emergency wreck marking buoy', short: 'Emergency wreck' }
  };
  const KINDS = Object.keys(T);
  const LATERAL = ['port', 'stbd', 'prefStbd', 'prefPort'];
  const PASS = {
    toPort: 'Leave it on my PORT side (to my left)',
    toStbd: 'Leave it on my STARBOARD side (to my right)',
    N: 'Pass to the NORTH of it', E: 'Pass to the EAST of it', S: 'Pass to the SOUTH of it', W: 'Pass to the WEST of it',
    isolated: 'Either side, but give it a good berth — the danger is right under it',
    safe: 'Safe water all round — I can pass either side',
    special: 'Check the chart — it marks a special area or feature',
    wreck: 'Keep well clear — it marks a new, possibly uncharted wreck'
  };
  const passFor = (kind, entering) => {
    if (kind === 'port' || kind === 'prefStbd') return entering ? 'toPort' : 'toStbd';
    if (kind === 'stbd' || kind === 'prefPort') return entering ? 'toStbd' : 'toPort';
    return kind === 'N' || kind === 'E' || kind === 'S' || kind === 'W' ? kind : kind;
  };
  const why = (kind, region, entering) => {
    const r = region === 'A' ? 'In Region A port-hand marks are RED cans, starboard-hand marks GREEN cones.' : 'In Region B the colours swap: port-hand marks are GREEN cans, starboard-hand marks RED cones (“red right returning”).';
    const dir = entering ? 'Entering harbour (the direction of buoyage), ' : 'LEAVING harbour everything reverses: ';
    switch (kind) {
      case 'port': return r + ' ' + dir + 'a port-hand mark is left to ' + (entering ? 'port.' : 'starboard.');
      case 'stbd': return r + ' ' + dir + 'a starboard-hand mark is left to ' + (entering ? 'starboard.' : 'port.');
      case 'prefStbd': return 'Main colour and can shape = a port-hand mark with a band: the preferred (main) channel is to starboard. ' + dir + 'treat it as a port-hand mark.';
      case 'prefPort': return 'Main colour and cone shape = a starboard-hand mark with a band: the preferred channel is to port. ' + dir + 'treat it as a starboard-hand mark.';
      case 'N': case 'E': case 'S': case 'W': return 'Cardinal marks: the safe water is on the NAMED side. The cones point to where the black is.';
      case 'isolated': return 'Black with red bands, two black balls: a small danger with navigable water all round. Don’t pass close.';
      case 'safe': return 'Red and white vertical stripes with a red ball: safe water all round — often a landfall or mid-channel mark.';
      case 'special': return 'Yellow with a yellow X: a special area (spoil ground, racing mark, cable, outfall…). Read the chart.';
      case 'wreck': return 'Blue and yellow vertical stripes with a yellow upright cross: a new wreck, until permanent marks are laid.';
    }
  };
  const lightOf = (kind, region) => { const l = S.buoyLights[kind]; return typeof l === 'string' ? l : l[region]; };
  const PLACES = [
    ['United Kingdom', 'A'], ['France', 'A'], ['Spain', 'A'], ['Greece', 'A'], ['Croatia', 'A'], ['Turkey', 'A'], ['Egypt (Red Sea)', 'A'], ['South Africa', 'A'], ['India', 'A'], ['Thailand', 'A'], ['Australia', 'A'], ['New Zealand', 'A'], ['Greenland', 'A'], ['Guam', 'A'],
    ['USA (mainland)', 'B'], ['Canada', 'B'], ['Mexico', 'B'], ['Bahamas', 'B'], ['Cuba', 'B'], ['Jamaica', 'B'], ['Puerto Rico', 'B'], ['Brazil', 'B'], ['Argentina', 'B'], ['Chile', 'B'], ['Japan', 'B'], ['South Korea', 'B'], ['Philippines', 'B'], ['Hawaii', 'B'], ['Taiwan', 'B']
  ];

  function render(el) {
    let mode = 'name', score = 0, total = 0, stopLight = null;
    const stop = () => { if (stopLight) { stopLight(); stopLight = null; } };
    el.innerHTML =
      '<div class="seg scroll" id="bmode"><button data-m="name" class="on">🏷️ Name the mark</button><button data-m="pass">↔️ Which way?</button><button data-m="night">🌙 Night lights</button><button data-m="region">🌍 A or B?</button><button data-m="gallery">📖 Gallery</button></div>' +
      '<div id="bbody" class="mt2"></div>';
    const body = el.querySelector('#bbody');
    el.querySelector('#bmode').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; mode = b.dataset.m; U.$$('#bmode button', el).forEach((x) => x.classList.toggle('on', x === b)); next(); });

    const scoreLine = () => '<div class="qmeta"><span>Score ' + score + '/' + total + '</span><span>' + ({ name: 'Name the mark', pass: 'Which way?', night: 'Night lights', region: 'A or B?' }[mode] || '') + '</span></div>';
    function ask(stageHtml, question, options, correctIdx, explain) {
      body.innerHTML = scoreLine() + stageHtml + '<p class="big-q">' + question + '</p><div class="qopts">' + options.map((o, i) => '<button class="qopt" data-i="' + i + '">' + o + '</button>').join('') + '</div><div id="bfb"></div>';
      body.querySelectorAll('.qopt').forEach((b) => {
        b.onclick = () => {
          const ok = +b.dataset.i === correctIdx; total++; if (ok) score++;
          body.querySelectorAll('.qopt').forEach((x) => { x.disabled = true; if (+x.dataset.i === correctIdx) x.classList.add('correct'); });
          if (!ok) b.classList.add('wrong');
          body.querySelector('#bfb').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓ Correct!' : '✗ Answer: ' + options[correctIdx]) + '<span class="detail">' + explain + '</span></div><div class="row mt1"><button class="btn" id="bnext">Next →</button></div>';
          body.querySelector('#bnext').onclick = next;
          if (ok && score % 8 === 0) S.addXP(10, 'Buoyage');
          S.recordTrainer('buoys', score);
        };
      });
    }
    const optionsWith = (correct, pool, n) => { const o = U.shuffle([correct].concat(U.shuffle(pool.filter((p) => p !== correct)).slice(0, (n || 4) - 1))); return { o, i: o.indexOf(correct) }; };
    const buoyStage = (kind, region, light) => '<div class="stage" style="display:flex;justify-content:center;padding:12px;background:linear-gradient(#cfe8f6,#eaf6fc)"><div style="width:150px">' + S.buoySVG(kind, region, { light, label: 'buoy' }) + '</div></div>';

    function next() {
      stop();
      if (mode === 'gallery') return gallery();
      if (mode === 'name') {
        const kind = U.pick(KINDS), region = LATERAL.includes(kind) ? U.pick(['A', 'B']) : 'A';
        const { o, i } = optionsWith(T[kind].name, KINDS.map((k) => T[k].name));
        ask(buoyStage(kind, region) + (LATERAL.includes(kind) ? '<p class="center mt1"><span class="chip accent">IALA Region ' + region + '</span></p>' : ''), 'What mark is this?', o, i, why(kind, region, true));
      } else if (mode === 'pass') {
        const kind = U.pick(KINDS), region = U.pick(['A', 'B']), entering = Math.random() < 0.7;
        const correct = PASS[passFor(kind, entering)];
        const { o, i } = optionsWith(correct, Object.values(PASS));
        ask(buoyStage(kind, region) + '<p class="center mt1"><span class="chip accent">Region ' + region + '</span> <span class="chip sea">' + (entering ? '⬆ Entering harbour from sea' : '⬇ Leaving harbour, heading out to sea') + '</span></p>', 'You meet this mark. How do you pass it?', o, i, why(kind, region, entering));
      } else if (mode === 'night') {
        const kind = U.pick(KINDS), region = U.pick(['A', 'B']), code = lightOf(kind, region);
        const pool = KINDS.map((k) => T[k].name);
        const { o, i } = optionsWith(T[kind].name, pool);
        ask('<div class="stage night" style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:200px"><div id="lamp" style="width:22px;height:22px;border-radius:50%;transition:none"></div><p class="mt2 mb0" style="color:#9db0c6;font-size:.85rem">Watch, count the flashes and time the period</p></div>' + (LATERAL.includes(kind) ? '<p class="center mt1"><span class="chip accent">IALA Region ' + region + '</span></p>' : ''),
          'Which mark shows this light?', o, i, 'The light is <b>' + code + '</b>. ' + why(kind, region, true));
        stopLight = S.animateLight(body.querySelector('#lamp'), code, { offColor: '#0d1a2b' });
      } else if (mode === 'region') {
        const [place, reg] = U.pick(PLACES);
        ask('<div class="card flat center"><div class="big">🌍</div><h2 class="mb0">' + place + '</h2></div>', 'Which IALA buoyage region?', ['Region A — red to port entering', 'Region B — red right returning'], reg === 'A' ? 0 : 1,
          reg === 'B' ? 'Region B: the Americas (incl. the Caribbean and Hawaii), Japan, South Korea, the Philippines and Taiwan.' : 'Region A: everywhere else — Europe, Africa, Middle East, India, most of Asia, Australia & NZ' + (place === 'Greenland' || place === 'Guam' ? ' — and ' + place + ' is a known exception that uses Region A.' : '.'));
      }
    }

    function gallery() {
      let region = S.state.settings.region || 'A';
      const draw = () => {
        stop();
        const stops = [];
        body.innerHTML = '<div class="seg" id="greg"><button data-r="A" class="' + (region === 'A' ? 'on' : '') + '">Region A</button><button data-r="B" class="' + (region === 'B' ? 'on' : '') + '">Region B</button></div>' +
          '<p class="muted mt1">' + (region === 'A' ? 'Europe, Africa, Asia (except Japan, S. Korea, Philippines, Taiwan), Australia & NZ.' : 'The Americas incl. Caribbean & Hawaii, Japan, South Korea, Philippines, Taiwan.') + ' Lights flash in real time.</p>' +
          '<div class="grid three">' + KINDS.map((k) => '<div class="card flat center" style="padding:10px"><div style="max-width:110px;margin:0 auto">' + S.buoySVG(k, region, { light: true }) + '</div><b style="font-size:.9rem">' + T[k].short + '</b><br><code style="font-size:.75rem">' + lightOf(k, region) + '</code></div>').join('') + '</div>';
        body.querySelectorAll('.buoy-light').forEach((c, idx) => stops.push(S.animateLight(c, lightOf(KINDS[idx], region))));
        stopLight = () => stops.forEach((f) => f());
        body.querySelector('#greg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; region = b.dataset.r; draw(); });
      };
      draw();
    }
    next();
    return stop;
  }

  S.registerTrainer({ id: 'buoys', icon: '🛟', title: 'Buoyage A & B', desc: 'Name the mark, choose which side to pass (entering or leaving, Region A or B), read flashing lights, and know where each region applies.', render });
})();
