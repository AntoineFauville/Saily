/* Access gate: the app only starts after the right access code is entered.
   Only a one-way fingerprint (hash) of the code is stored here, never the code itself.
   Note: this keeps casual visitors out of the public site; it is not strong security. */
(function () {
  'use strict';
  const S = window.Saily;
  const SHA = '32b445addae29eca18de1e08ba1dbba9df83a9aa0bf456c62e4e4e7e3f555071';
  const DJB = '6d463c26'; // fallback fingerprint for browsers without crypto.subtle
  const KEY = 'saily.access';
  const queue = [];
  let open = false;
  try { open = localStorage.getItem(KEY) === SHA; } catch (e) { /* storage blocked: ask every time */ }

  const norm = (s) => String(s || '').trim().toLowerCase().replace(/\s+/g, '');
  const djb2 = (s) => { let h = 5381; for (const ch of s) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0; return h.toString(16); };
  async function matches(code) {
    try {
      if (window.crypto && crypto.subtle && window.TextEncoder) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code));
        return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('') === SHA;
      }
    } catch (e) { /* fall through */ }
    return djb2(code) === DJB;
  }

  S.whenUnlocked = (fn) => { if (open) fn(); else queue.push(fn); };
  S.lockApp = () => { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } location.hash = '#/'; location.reload(); };

  if (open) { document.documentElement.classList.remove('locked'); return; }

  const gate = document.createElement('div');
  gate.id = 'gate';
  gate.innerHTML =
    '<form class="gate-card" autocomplete="off">' +
      '<svg viewBox="0 0 32 32" aria-hidden="true" class="gate-logo"><path d="M16 3 L16 24 L5 24 Z" fill="currentColor"/><path d="M18 7 L18 24 L27 24 Z" fill="currentColor" opacity=".6"/><path d="M3 26 Q16 31 29 26" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>' +
      '<h1>Saily</h1><p>Day Skipper companion — private crew access</p>' +
      '<label for="gateCode" class="field">Access code</label>' +
      '<input id="gateCode" type="password" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Enter the code" required>' +
      '<button class="btn block" type="submit">Come aboard ⛵</button>' +
      '<p class="gate-err" id="gateErr" role="alert"></p>' +
    '</form>';
  document.body.appendChild(gate);
  const input = gate.querySelector('#gateCode'), err = gate.querySelector('#gateErr'), card = gate.querySelector('.gate-card');
  setTimeout(() => input.focus(), 50);
  gate.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (await matches(norm(input.value))) {
      try { localStorage.setItem(KEY, SHA); } catch (er) { /* ignore */ }
      open = true;
      gate.remove();
      document.documentElement.classList.remove('locked');
      queue.splice(0).forEach((fn) => fn());
    } else {
      err.textContent = 'That’s not the right code — ask your skipper.';
      card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
      input.select();
    }
  });
})();
