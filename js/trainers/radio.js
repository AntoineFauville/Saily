/* Trainer: VHF radio — build a MAYDAY / PAN-PAN in the right order, choose the right call, phonetic spelling. */
(function () {
  'use strict';
  const S = window.Saily, U = S.util;
  const PHON = { A: 'Alfa', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo', F: 'Foxtrot', G: 'Golf', H: 'Hotel', I: 'India', J: 'Juliett', K: 'Kilo', L: 'Lima', M: 'Mike', N: 'November', O: 'Oscar', P: 'Papa', Q: 'Quebec', R: 'Romeo', S: 'Sierra', T: 'Tango', U: 'Uniform', V: 'Victor', W: 'Whiskey', X: 'X-ray', Y: 'Yankee', Z: 'Zulu', 0: 'Zero', 1: 'One', 2: 'Two', 3: 'Tree', 4: 'Fower', 5: 'Fife', 6: 'Six', 7: 'Seven', 8: 'Ait', 9: 'Niner' };
  const BOATS = ['Blue Heron', 'Kestrel', 'Sea Breeze', 'Morning Star', 'Puffin', 'Silver Tern', 'Wanderer', 'Curlew'];
  const DISTRESS = [
    ['I am taking water fast and sinking', 'I require immediate assistance', 'Abandoning to the liferaft. EPIRB activated.'],
    ['I am on fire and it is out of control', 'I require immediate assistance', 'All crew in lifejackets, preparing the liferaft.'],
    ['Man overboard, not recovered', 'I require immediate assistance', 'Casualty wearing a lifejacket with a light. MOB position marked.'],
    ['I am dismasted and drifting onto rocks', 'I require immediate assistance', 'Anchor not holding. Red flares available.'],
    ['Crew member collapsed, not breathing', 'I require immediate medical assistance', 'CPR in progress.']
  ];
  const URGENCY = [
    ['Engine failure, drifting slowly 3 miles offshore, no immediate danger', 'I request a tow'],
    ['Crew member with a suspected broken arm', 'I request medical advice'],
    ['Steering failure, under sail in moderate conditions', 'I request a vessel to stand by'],
    ['Fouled propeller, anchored safely off the beach', 'I request a tow into harbour']
  ];
  const WHICH = [
    ['Your yacht is sinking and the crew are about to abandon to the liferaft.', 'MAYDAY'],
    ['A crew member has fallen overboard and you cannot see them.', 'MAYDAY'],
    ['There is a fire below that you cannot put out.', 'MAYDAY'],
    ['Your engine has failed in light winds 5 miles offshore; you are in no immediate danger.', 'PAN-PAN'],
    ['A crew member has a deep cut that needs medical advice, but is stable.', 'PAN-PAN'],
    ['You have lost your rudder in open water, the weather is fair.', 'PAN-PAN'],
    ['You pass a large floating container that is a danger to other vessels.', 'SÉCURITÉ'],
    ['The Coastguard is about to broadcast a gale warning.', 'SÉCURITÉ'],
    ['A navigation buoy at a harbour entrance is unlit.', 'SÉCURITÉ'],
    ['You want to book a berth at the marina.', 'Routine call (marina channel)'],
    ['You want to check your radio is working.', 'Routine call (radio check)'],
    ['Your yacht has hit a rock and is holed; water is rising faster than the pumps can cope.', 'MAYDAY']
  ];
  const mmsi = () => '235 ' + String(U.randInt(0, 999)).padStart(3, '0') + ' ' + String(U.randInt(0, 999)).padStart(3, '0');
  const callsign = () => 'M' + 'ABCDEFGHJKLMNPRSTUVWXYZ'.charAt(U.randInt(0, 22)) + 'ABCDEFGHJKLMNPRSTUVWXYZ'.charAt(U.randInt(0, 22)) + U.randInt(2, 9);
  const pos = () => '50°' + String(U.randInt(0, 59)).padStart(2, '0') + '′.' + U.randInt(0, 9) + 'N 001°' + String(U.randInt(0, 59)).padStart(2, '0') + '′.' + U.randInt(0, 9) + 'W';

  function render(el) {
    let mode = 'mayday';
    el.innerHTML = '<div class="seg scroll" id="rmode"><button data-m="mayday" class="on">🆘 Build a MAYDAY</button><button data-m="pan">⚠️ Build a PAN-PAN</button><button data-m="which">❓ Which call?</button><button data-m="spell">🔤 Phonetics</button></div><div id="rbody" class="mt2"></div>';
    const body = el.querySelector('#rbody');
    el.querySelector('#rmode').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; mode = b.dataset.m; U.$$('#rmode button', el).forEach((x) => x.classList.toggle('on', x === b)); start(); });
    const speak = (text) => { try { if (!('speechSynthesis' in window)) return; window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/°/g, ' degrees ').replace(/′/g, ' minutes ')); u.lang = 'en-GB'; u.rate = 0.95; window.speechSynthesis.speak(u); } catch (e) { /* ignore */ } };

    function start() { if (mode === 'mayday' || mode === 'pan') builder(mode); else if (mode === 'which') which(); else spell(); }

    function builder(kind) {
      const name = U.pick(BOATS), cs = callsign(), id = mmsi(), p = pos(), n = U.randInt(2, 6);
      let parts, scenario;
      if (kind === 'mayday') {
        const d = U.pick(DISTRESS);
        scenario = 'You are skipper of <b>' + name + '</b> (call sign ' + cs + ', MMSI ' + id + ') with ' + n + ' people on board at ' + p + '. Situation: <b>' + d[0].toLowerCase() + '</b>. You have already sent the DSC distress alert.';
        parts = [
          ['MAYDAY, MAYDAY, MAYDAY', 'M — MAYDAY ×3'],
          ['THIS IS ' + name + ', ' + name + ', ' + name + ', call sign ' + cs + ', MMSI ' + id, 'I — Identify: name ×3, call sign, MMSI'],
          ['MAYDAY ' + name + ', call sign ' + cs + ', MMSI ' + id, 'MAYDAY + name and identity once more'],
          ['My position is ' + p, 'P — Position'],
          [d[0], 'D — nature of Distress'],
          [d[1], 'A — Assistance required'],
          [n + ' persons on board', 'N — Number of people'],
          [d[2], 'I — other useful Information'],
          ['OVER', 'O — Over']
        ];
      } else {
        const d = U.pick(URGENCY);
        scenario = 'You are skipper of <b>' + name + '</b> (call sign ' + cs + ', MMSI ' + id + '), ' + n + ' on board at ' + p + '. Situation: <b>' + d[0].toLowerCase() + '</b>.';
        parts = [
          ['PAN-PAN, PAN-PAN, PAN-PAN', 'PAN-PAN ×3'],
          ['ALL STATIONS, ALL STATIONS, ALL STATIONS', 'Who you are calling ×3'],
          ['THIS IS ' + name + ', ' + name + ', ' + name + ', call sign ' + cs + ', MMSI ' + id, 'Identify: name ×3, call sign, MMSI'],
          ['My position is ' + p, 'Position'],
          [d[0], 'The problem'],
          [d[1], 'The help you need'],
          [n + ' persons on board', 'Number of people'],
          ['OVER', 'Over']
        ];
      }
      const order = U.shuffle(parts.map((_, i) => i));
      let next = 0, mistakes = 0;
      const draw = () => {
        body.innerHTML = '<div class="card flat"><p class="mb0">' + scenario + '</p></div>' +
          '<p class="big-q mt2">Tap the parts of your ' + (kind === 'mayday' ? 'MAYDAY' : 'PAN-PAN') + ' call in order:</p>' +
          '<ol class="order-list" id="built">' + parts.slice(0, next).map((pt) => '<li class="good"><span class="grow">' + pt[0] + '</span></li>').join('') + '</ol>' +
          (next < parts.length ? '<div class="qopts mt2" id="pool">' + order.filter((i) => i >= next).map((i) => '<button class="qopt" data-i="' + i + '">' + parts[i][0] + '</button>').join('') + '</div>' : '') +
          '<div id="rfb"></div>';
        body.querySelectorAll('#pool .qopt').forEach((b) => {
          b.onclick = () => {
            const i = +b.dataset.i;
            if (i === next) { next++; draw(); if (next === parts.length) done(); }
            else { mistakes++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); body.querySelector('#rfb').innerHTML = '<div class="feedback bad">Not yet — what comes next? <span class="detail">' + (kind === 'mayday' ? 'Remember <b>MIPDANIO</b>: Mayday · Identify · Position · Distress · Assistance · Number · Information · Over.' : 'Pan-Pan ×3 · All stations ×3 · This is… · position · problem · help needed · people · Over.') + ' Next: <b>' + parts[next][1] + '</b>.</span></div>'; }
          };
        });
      };
      const done = () => {
        const full = parts.map((pt) => pt[0]).join('. ');
        body.querySelector('#rfb').innerHTML = '<div class="feedback ok">' + (mistakes ? '✓ Complete, with ' + mistakes + ' slip' + (mistakes > 1 ? 's' : '') + '.' : '🏆 Perfect call — word-perfect order!') + '<span class="detail">' + parts.map((pt) => '<b>' + pt[1] + '</b>').join(' → ') + '</span></div>' +
          '<div class="row mt1">' + ('speechSynthesis' in window ? '<button class="btn secondary" id="rsay">🔊 Hear it read out</button>' : '') + '<button class="btn" id="ragain">New scenario →</button></div>';
        const say = body.querySelector('#rsay'); if (say) say.onclick = () => speak(full);
        body.querySelector('#ragain').onclick = () => builder(kind);
        S.addXP(mistakes ? 5 : 12, kind === 'mayday' ? 'Mayday call' : 'Pan-Pan call');
        if (!mistakes) U.confetti(40);
        S.recordTrainer('radio', mistakes ? 0 : 1);
      };
      draw();
    }

    let wScore = 0, wTotal = 0;
    function which() {
      const [txt, ans] = U.pick(WHICH);
      const opts = ['MAYDAY', 'PAN-PAN', 'SÉCURITÉ', ans.indexOf('Routine') === 0 ? ans : 'Routine call (marina channel)'];
      body.innerHTML = '<div class="qmeta"><span>Score ' + wScore + '/' + wTotal + '</span></div><div class="card flat"><p class="big-q mb0">' + txt + '</p></div><p>Which call do you make?</p><div class="qopts">' + opts.map((o) => '<button class="qopt" data-o="' + o + '">' + o + '</button>').join('') + '</div><div id="rfb"></div>';
      body.querySelectorAll('.qopt').forEach((b) => {
        b.onclick = () => {
          const ok = b.dataset.o === ans; wTotal++; if (ok) wScore++;
          body.querySelectorAll('.qopt').forEach((x) => { x.disabled = true; if (x.dataset.o === ans) x.classList.add('correct'); });
          if (!ok) b.classList.add('wrong');
          const why = { MAYDAY: 'Grave and imminent danger to the vessel or a person, needing immediate assistance.', 'PAN-PAN': 'Urgent and serious, but not grave and imminent danger.', 'SÉCURITÉ': 'A safety message — navigation or weather information for everyone.' }[ans] || 'Not an emergency: call on the working channel (after a short call on Ch 16 if needed), low power.';
          body.querySelector('#rfb').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓ ' : '✗ ') + ans + '<span class="detail">' + why + '</span></div><div class="row mt1"><button class="btn" id="rnext">Next →</button></div>';
          body.querySelector('#rnext').onclick = which;
        };
      });
    }

    function spell() {
      const word = U.pick([callsign(), U.pick(BOATS).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 6), 'MAYDAY', 'SAILY', 'MMSI' + U.randInt(10, 99)]);
      let i = 0, errors = 0;
      const step = () => {
        if (i >= word.length) {
          body.querySelector('#rfb').innerHTML = '<div class="feedback ok">' + (errors ? '✓ Spelled with ' + errors + ' slip(s).' : '🏆 Perfect!') + '<span class="detail">' + word.split('').map((c) => PHON[c]).join(' · ') + '</span></div><div class="row mt1">' + ('speechSynthesis' in window ? '<button class="btn secondary" id="rsay">🔊 Hear it</button>' : '') + '<button class="btn" id="rnext">Next word →</button></div>';
          const say = body.querySelector('#rsay'); if (say) say.onclick = () => speak(word.split('').map((c) => PHON[c]).join(', '));
          body.querySelector('#rnext').onclick = spell;
          if (!errors) S.addXP(4, false);
          return;
        }
        const c = word[i];
        const pool = Object.keys(PHON).filter((k) => isNaN(+c) ? isNaN(+k) : !isNaN(+k));
        const opts = U.shuffle([c].concat(U.shuffle(pool.filter((k) => k !== c)).slice(0, 3)));
        body.querySelector('#rq').innerHTML = '<p class="big-q">Say “<b>' + c + '</b>”:</p><div class="answer-grid">' + opts.map((o) => '<button class="qopt" data-c="' + o + '">' + PHON[o] + '</button>').join('') + '</div>';
        body.querySelectorAll('#rq .qopt').forEach((b) => { b.onclick = () => { if (b.dataset.c === c) { i++; body.querySelector('#rw').innerHTML = word.split('').map((ch, k) => k < i ? '<span class="chip ok">' + PHON[ch] + '</span>' : '<span class="chip">' + ch + '</span>').join(' '); step(); } else { errors++; b.classList.add('wrong'); } }; });
      };
      body.innerHTML = '<div class="card flat center"><p class="muted mb0">Spell this on the radio:</p><h2 class="mb0" style="letter-spacing:.2em">' + word + '</h2><div class="row mt1" id="rw" style="justify-content:center">' + word.split('').map((ch) => '<span class="chip">' + ch + '</span>').join(' ') + '</div></div><div id="rq" class="mt1"></div><div id="rfb"></div>' +
        '<details class="card mt2"><summary><b>Full phonetic alphabet</b></summary><div class="phon mt1">' + Object.keys(PHON).map((k) => '<div><b>' + k + '</b>' + PHON[k] + '</div>').join('') + '</div></details>';
      step();
    }
    start();
    return () => { try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { /* ignore */ } };
  }

  S.registerTrainer({ id: 'radio', icon: '📻', title: 'Mayday builder', desc: 'Put a MAYDAY or PAN-PAN together in the right order, pick the right call for the situation, and spell with the phonetic alphabet.', render });
})();
