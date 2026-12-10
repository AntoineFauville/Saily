/* Saily figures: inline SVG diagrams for lessons, buoy drawings and light-rhythm timing shared with trainers. */
(function () {
  'use strict';
  const S = window.Saily;
  const F = S.figs;
  const C = {
    text: 'fill:var(--text)', muted: 'fill:var(--muted)', line: 'stroke:var(--text)', mline: 'stroke:var(--muted)',
    sea: 'fill:var(--sea-soft)', surf: 'fill:var(--surface)', port: '#d62839', stbd: '#179a4c', yel: '#f2c12e', blk: '#1b1f24', blue: '#1f5fd1'
  };
  const T = (x, y, s, o) => {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 12) + '" text-anchor="' + (o.anchor || 'middle') + '" font-weight="' + (o.weight || 600) + '" style="' + (o.style || C.text) + '"' + (o.extra || '') + '>' + s + '</text>';
  };
  const svg = (vb, inner, label) => '<svg viewBox="' + vb + '" role="img" aria-label="' + (label || 'diagram') + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  const arrowDefs = (id, color) => '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="' + color + '"/></marker></defs>';
  S.figHelpers = { T, svg, arrowDefs, C };

  /* ---------------------------------------------------------------- boat parts (side view) */
  F.boatParts = () => svg('0 0 420 300',
    '<rect x="0" y="230" width="420" height="70" style="' + C.sea + '"/>' +
    '<path d="M60 222 L360 222 Q350 250 300 258 L120 258 Q78 250 60 222 Z" style="fill:var(--surface-3);stroke:var(--text)" stroke-width="2"/>' +
    '<path d="M200 258 L190 296 L232 296 L240 258 Z" style="fill:var(--muted)"/>' +
    '<path d="M110 256 L100 286 L118 286 L126 256 Z" style="fill:var(--muted)"/>' +
    '<line x1="210" y1="222" x2="210" y2="28" style="' + C.line + '" stroke-width="4"/>' +
    '<line x1="210" y1="190" x2="110" y2="196" style="' + C.line + '" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M206 36 L206 186 L114 191 Z" style="fill:var(--sea-2);opacity:.55"/>' +
    '<path d="M214 40 L214 200 L340 216 Z" style="fill:var(--accent);opacity:.5"/>' +
    '<line x1="210" y1="30" x2="352" y2="220" style="' + C.mline + '" stroke-width="1.5"/>' +
    '<line x1="210" y1="30" x2="64" y2="222" style="' + C.mline + '" stroke-width="1.5"/>' +
    '<line x1="200" y1="60" x2="188" y2="222" style="' + C.mline + '" stroke-width="1.2" stroke-dasharray="4 3"/>' +
    '<path d="M74 222 L74 206 L120 206" style="' + C.mline + ';fill:none" stroke-width="2"/>' +
    T(380, 214, 'Bow', { anchor: 'end' }) + T(30, 214, 'Stern', { anchor: 'start' }) +
    T(222, 20, 'Mast', { anchor: 'start' }) + T(300, 120, 'Forestay', { anchor: 'start' }) + T(118, 110, 'Backstay', { anchor: 'end' }) +
    T(150, 150, 'Mainsail') + T(262, 180, 'Jib / genoa') + T(150, 210, 'Boom') + T(176, 120, 'Shroud', { anchor: 'end', size: 11 }) +
    T(254, 292, 'Keel', { anchor: 'start' }) + T(96, 280, 'Rudder', { anchor: 'end' }) + T(92, 202, 'Cockpit', { anchor: 'middle', size: 11 }) +
    T(390, 246, 'waterline', { anchor: 'end', size: 10, style: C.muted }),
    'Side view of a yacht with labelled parts');

  /* ---------------------------------------------------------------- directions on board */
  F.directions = () => svg('0 0 360 300',
    arrowDefs('arD', 'var(--muted)') +
    '<path d="M180 40 C215 80 222 150 214 240 L146 240 C138 150 145 80 180 40 Z" style="fill:var(--surface-3);stroke:var(--text)" stroke-width="2"/>' +
    '<rect x="160" y="200" width="40" height="34" rx="6" style="fill:var(--surface);stroke:var(--muted)"/>' +
    '<circle cx="180" cy="120" r="5" style="fill:var(--text)"/>' +
    '<circle cx="140" cy="140" r="9" fill="' + C.port + '"/><circle cx="220" cy="140" r="9" fill="' + C.stbd + '"/>' +
    T(180, 30, 'BOW · ahead ↑') + T(180, 266, 'STERN · astern ↓') +
    T(96, 136, 'PORT', { anchor: 'end', style: 'fill:' + C.port }) + T(96, 152, '(left, red)', { anchor: 'end', size: 11, style: C.muted }) +
    T(264, 136, 'STARBOARD', { anchor: 'start', style: 'fill:' + C.stbd }) + T(264, 152, '(right, green)', { anchor: 'start', size: 11, style: C.muted }) +
    '<line x1="230" y1="120" x2="330" y2="120" style="' + C.mline + '" stroke-dasharray="4 3" marker-end="url(#arD)"/>' + T(300, 112, 'abeam', { size: 11, style: C.muted }) +
    '<line x1="180" y1="250" x2="180" y2="290" style="' + C.mline + '" marker-end="url(#arD)"/>' +
    T(180, 186, 'aft ↓', { size: 11, style: C.muted }) + T(180, 92, 'forward ↑', { size: 11, style: C.muted }),
    'Top view of a yacht: bow, stern, port and starboard');

  /* ---------------------------------------------------------------- sail parts */
  F.sailParts = () => svg('0 0 320 300',
    '<path d="M110 20 L110 260 L270 260 Z" style="fill:var(--sea-2);opacity:.35;stroke:var(--text)" stroke-width="2"/>' +
    '<line x1="104" y1="10" x2="104" y2="280" style="' + C.line + '" stroke-width="5"/>' +
    T(110, 14, 'Head') + T(84, 276, 'Tack', { anchor: 'end' }) + T(282, 276, 'Clew', { anchor: 'start' }) +
    T(96, 150, 'Luff', { anchor: 'end' }) + T(96, 166, '(front edge)', { anchor: 'end', size: 10, style: C.muted }) +
    T(206, 130, 'Leech', { anchor: 'start' }) + T(206, 146, '(back edge)', { anchor: 'start', size: 10, style: C.muted }) +
    T(190, 284, 'Foot (bottom edge)') +
    '<circle cx="110" cy="20" r="5" fill="#e8893a"/><circle cx="110" cy="260" r="5" fill="#e8893a"/><circle cx="270" cy="260" r="5" fill="#e8893a"/>',
    'Parts of a sail');

  /* ---------------------------------------------------------------- points of sail */
  F.pointsOfSail = () => {
    const cx = 210, cy = 200, R = 140;
    let s = arrowDefs('arW', 'var(--text)');
    const sector = (a1, a2, r, style) => {
      const p = (a) => [cx + r * Math.sin(S.util.rad(a)), cy - r * Math.cos(S.util.rad(a))];
      const [x1, y1] = p(a1), [x2, y2] = p(a2);
      return '<path d="M' + cx + ' ' + cy + ' L' + x1 + ' ' + y1 + ' A' + r + ' ' + r + ' 0 0 1 ' + x2 + ' ' + y2 + ' Z" style="' + style + '"/>';
    };
    s += sector(-45, 45, R + 8, 'fill:#d62839;opacity:.16');
    s += '<line x1="' + cx + '" y1="6" x2="' + cx + '" y2="48" style="' + C.line + '" stroke-width="3" marker-end="url(#arW)"/>' + T(cx + 8, 20, 'WIND', { anchor: 'start', weight: 800 });
    const pts = [[45, 'Close-hauled'], [70, 'Close reach'], [95, 'Beam reach'], [135, 'Broad reach'], [175, 'Run']];
    const boat = (a, side) => {
      const ang = a * side;
      const x = cx + (R - 20) * Math.sin(S.util.rad(ang)), y = cy - (R - 20) * Math.cos(S.util.rad(ang));
      // sail: boom angle relative to boat, on leeward side
      // boats on the right half have the wind on their port side, so the boom swings out to starboard (+x)
      const boomRel = Math.min(85, Math.max(6, (a - 25) / 1.75)) * (side > 0 ? 1 : -1);
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ')">' +
        '<path d="M0 -15 C6 -6 6 8 4 14 L-4 14 C-6 8 -6 -6 0 -15 Z" style="fill:var(--surface);stroke:var(--text)" stroke-width="1.5"/>' +
        '<line x1="0" y1="-4" x2="' + (18 * Math.sin(S.util.rad(boomRel))).toFixed(1) + '" y2="' + (-4 + 18 * Math.cos(S.util.rad(boomRel))).toFixed(1) + '" stroke="#0c7c8a" stroke-width="3" stroke-linecap="round"/></g>';
    };
    pts.forEach(([a, name]) => {
      s += boat(a, 1) + boat(a, -1);
      const lx = cx + (R + 26) * Math.sin(S.util.rad(a)), ly = cy - (R + 26) * Math.cos(S.util.rad(a));
      s += T(lx, ly + 4, name, { anchor: 'start', size: 11 }) + T(2 * cx - lx, ly + 4, name, { anchor: 'end', size: 11 });
    });
    s += T(cx, cy - 18, 'No-go zone', { style: 'fill:#d62839', size: 12 }) + T(cx, cy - 4, '≈45° each side', { size: 10, style: C.muted });
    s += T(cx + 70, cy + 40, 'PORT TACK', { style: C.muted, size: 11, weight: 800 }) + T(cx + 70, cy + 54, 'wind over port side', { style: C.muted, size: 10 });
    s += T(cx - 70, cy + 40, 'STARBOARD TACK', { style: C.muted, size: 11, weight: 800 }) + T(cx - 70, cy + 54, 'wind over starboard side', { style: C.muted, size: 10 });
    return svg('-62 0 544 370', s, 'Points of sail around the wind');
  };

  /* ---------------------------------------------------------------- navigation light arcs */
  F.lightArcs = () => {
    const cx = 180, cy = 170;
    const arc = (a1, a2, r, color, op) => {
      const p = (a) => [cx + r * Math.sin(S.util.rad(a)), cy - r * Math.cos(S.util.rad(a))];
      const [x1, y1] = p(a1), [x2, y2] = p(a2);
      const large = ((a2 - a1 + 360) % 360) > 180 ? 1 : 0;
      return '<path d="M' + cx + ' ' + cy + ' L' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="' + color + '" opacity="' + op + '"/>';
    };
    let s = '';
    s += arc(-112.5, 112.5, 150, '#9fb3c8', 0.35);
    s += arc(0, 112.5, 110, C.stbd, 0.55) + arc(-112.5, 0, 110, C.port, 0.55);
    s += arc(112.5, 247.5, 110, '#cfd8e3', 0.7);
    s += '<path d="M180 140 C190 152 192 175 188 200 L172 200 C168 175 170 152 180 140 Z" style="fill:var(--surface);stroke:var(--text)" stroke-width="2"/>';
    s += T(180, 22, 'Masthead light (white) 225°', { size: 12 });
    s += T(340, 150, 'Starboard', { anchor: 'start', style: 'fill:' + C.stbd }) + T(340, 164, 'green 112.5°', { anchor: 'start', size: 11, style: 'fill:' + C.stbd });
    s += T(20, 150, 'Port', { anchor: 'end', style: 'fill:' + C.port }) + T(20, 164, 'red 112.5°', { anchor: 'end', size: 11, style: 'fill:' + C.port });
    s += T(180, 322, 'Sternlight (white) 135°', { size: 12 });
    s += T(340, 236, '22.5° abaft', { anchor: 'start', size: 10, style: C.muted }) + T(340, 248, 'the beam', { anchor: 'start', size: 10, style: C.muted });
    return svg('-78 0 516 340', s, 'Arcs of visibility of masthead, side and stern lights');
  };

  /* ---------------------------------------------------------------- overtaking sector */
  F.overtaking = () => {
    const cx = 180, cy = 120;
    const p = (a, r) => [cx + r * Math.sin(S.util.rad(a)), cy - r * Math.cos(S.util.rad(a))];
    const [x1, y1] = p(112.5, 150), [x2, y2] = p(247.5, 150);
    return svg('0 0 360 290',
      '<path d="M' + cx + ' ' + cy + ' L' + x1 + ' ' + y1 + ' A150 150 0 0 1 ' + x2 + ' ' + y2 + ' Z" style="fill:var(--accent);opacity:.25"/>' +
      '<path d="M180 92 C190 104 192 126 188 150 L172 150 C168 126 170 104 180 92 Z" style="fill:var(--surface);stroke:var(--text)" stroke-width="2"/>' +
      '<line x1="40" y1="120" x2="320" y2="120" style="' + C.mline + '" stroke-dasharray="4 4"/>' + T(326, 124, 'beam', { anchor: 'start', size: 11, style: C.muted }) +
      T(180, 230, 'Overtaking zone', { weight: 800 }) + T(180, 246, 'more than 22.5° abaft the beam', { size: 11, style: C.muted }) + T(180, 262, '(at night you’d only see her sternlight)', { size: 11, style: C.muted }),
      'Overtaking sector more than 22.5 degrees abaft the beam');
  };

  /* ---------------------------------------------------------------- mooring lines */
  F.mooringLines = () => svg('0 0 420 230',
    '<rect x="0" y="170" width="420" height="60" style="fill:var(--surface-3)"/>' + T(210, 214, 'PONTOON', { style: C.muted, weight: 800 }) +
    '<path d="M330 120 C300 92 160 92 100 100 L100 150 C160 158 300 158 330 120 Z" style="fill:var(--surface);stroke:var(--text)" stroke-width="2"/>' +
    T(338, 124, 'Bow', { anchor: 'start', size: 11, style: C.muted }) + T(94, 124, 'Stern', { anchor: 'end', size: 11, style: C.muted }) +
    '<line x1="320" y1="130" x2="400" y2="176" stroke="#e8893a" stroke-width="3"/>' + T(398, 162, 'Bow line', { anchor: 'end', size: 11 }) +
    '<line x1="106" y1="146" x2="24" y2="176" stroke="#e8893a" stroke-width="3"/>' + T(26, 162, 'Stern line', { anchor: 'start', size: 11 }) +
    '<line x1="300" y1="146" x2="190" y2="176" stroke="#13a3b6" stroke-width="3"/>' + T(262, 190, 'Bow (fore) spring', { size: 10 }) +
    '<line x1="130" y1="148" x2="228" y2="176" stroke="#13a3b6" stroke-width="3"/>' + T(160, 190, 'Stern (aft) spring', { size: 10 }) +
    T(210, 40, 'Springs stop the boat surging forward & aft;', { size: 11, style: C.muted }) + T(210, 56, 'bow & stern lines hold her in to the pontoon.', { size: 11, style: C.muted }),
    'Mooring lines: bow line, stern line, fore spring and aft spring');

  /* ---------------------------------------------------------------- anchor scope */
  F.scope = () => svg('0 0 420 220',
    '<rect x="0" y="40" width="420" height="180" style="' + C.sea + '"/>' +
    '<path d="M0 196 Q120 186 220 198 T420 192 L420 220 L0 220 Z" fill="#c8a96a" opacity=".7"/>' +
    '<path d="M330 34 L400 34 Q396 48 380 50 L346 50 Q334 46 330 34 Z" style="fill:var(--surface);stroke:var(--text)" stroke-width="2"/>' +
    '<path d="M332 42 Q250 150 90 193" style="fill:none;stroke:var(--text)" stroke-width="3" stroke-dasharray="6 3"/>' +
    '<path d="M70 190 L92 194 M80 184 L84 200" style="' + C.line + '" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="408" y1="40" x2="408" y2="194" style="' + C.mline + '" stroke-dasharray="3 3"/>' + T(404, 120, 'depth', { anchor: 'end', size: 11 }) +
    T(200, 106, 'scope = length of chain/rope let out', { size: 12 }) + T(200, 124, 'chain ≥ 4 × depth · rope ≥ 6 × depth', { size: 12, weight: 800, style: 'fill:var(--sea)' }),
    'Anchor scope diagram');

  /* ---------------------------------------------------------------- compass ladder */
  F.compassLadder = () => svg('0 0 360 250',
    arrowDefs('arL', 'var(--sea)') +
    ['True', 'Variation', 'Magnetic', 'Deviation', 'Compass'].map((w, i) => {
      const y = 30 + i * 46;
      const box = i % 2 === 0;
      return (box ? '<rect x="110" y="' + (y - 18) + '" width="140" height="32" rx="10" style="fill:var(--surface-3);stroke:var(--line)"/>' : '') +
        T(180, y + 4, w, { size: box ? 15 : 12, weight: box ? 800 : 600, style: box ? C.text : C.muted });
    }).join('') +
    '<line x1="80" y1="30" x2="80" y2="214" style="stroke:var(--sea)" stroke-width="3" marker-end="url(#arL)"/>' +
    T(72, 110, 'Going DOWN', { anchor: 'end', size: 11 }) + T(72, 124, '(chart → steer)', { anchor: 'end', size: 10, style: C.muted }) + T(72, 140, 'ADD West', { anchor: 'end', size: 12, weight: 800, style: 'fill:var(--sea)' }) + T(72, 154, 'subtract East', { anchor: 'end', size: 11, style: 'fill:var(--sea)' }) +
    '<line x1="280" y1="214" x2="280" y2="30" style="stroke:#e8893a" stroke-width="3" marker-end="url(#arL)"/>' +
    T(288, 110, 'Going UP', { anchor: 'start', size: 11 }) + T(288, 124, '(compass → chart)', { anchor: 'start', size: 10, style: C.muted }) + T(288, 140, 'ADD East', { anchor: 'start', size: 12, weight: 800, style: 'fill:#e8893a' }) + T(288, 154, '(CADET)', { anchor: 'start', size: 11, style: 'fill:#e8893a' }),
    'True Variation Magnetic Deviation Compass ladder');

  /* ---------------------------------------------------------------- chartwork symbols */
  F.chartSymbols = () => {
    const arrows = (x1, y, x2, n) => {
      let s = '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" style="' + C.line + '" stroke-width="2"/>';
      const mid = (x1 + x2) / 2;
      for (let i = 0; i < n; i++) { const x = mid - 6 + i * 8; s += '<path d="M' + (x - 6) + ' ' + (y - 6) + ' L' + x + ' ' + y + ' L' + (x - 6) + ' ' + (y + 6) + '" style="fill:none;' + C.line + '" stroke-width="2"/>'; }
      return s;
    };
    return svg('0 0 420 250',
      arrows(20, 30, 150, 1) + T(165, 34, 'Water track (course steered + leeway)', { anchor: 'start', size: 12 }) +
      arrows(20, 70, 150, 2) + T(165, 74, 'Ground track (COG) — actual path', { anchor: 'start', size: 12 }) +
      arrows(20, 110, 150, 3) + T(165, 114, 'Tidal stream (set & drift)', { anchor: 'start', size: 12 }) +
      '<circle cx="84" cy="152" r="10" style="fill:none;' + C.line + '" stroke-width="2"/><circle cx="84" cy="152" r="2" style="' + C.text + '"/>' + T(165, 156, 'Fix (observed position) + time', { anchor: 'start', size: 12 }) +
      '<path d="M74 200 L94 200 L84 183 Z" style="fill:none;' + C.line + '" stroke-width="2"/><circle cx="84" cy="194" r="2" style="' + C.text + '"/>' + T(165, 196, 'Estimated Position (EP)', { anchor: 'start', size: 12 }) +
      '<line x1="60" y1="234" x2="108" y2="234" style="' + C.line + '" stroke-width="2"/><line x1="84" y1="224" x2="84" y2="244" style="' + C.line + '" stroke-width="2"/>' + T(165, 238, 'Dead Reckoning position (DR)', { anchor: 'start', size: 12 }),
      'Chartwork plotting symbols');
  };

  /* ---------------------------------------------------------------- course to steer triangle */
  F.ctsTriangle = () => svg('0 0 420 260',
    arrowDefs('arT', 'var(--text)') +
    '<circle cx="50" cy="220" r="6" style="' + C.text + '"/>' + T(42, 244, 'A (start)', { anchor: 'start', size: 12 }) +
    '<circle cx="380" cy="40" r="6" fill="#e8893a"/>' + T(376, 26, 'B (destination)', { anchor: 'end', size: 12 }) +
    '<line x1="50" y1="220" x2="380" y2="40" style="' + C.mline + '" stroke-dasharray="5 4"/>' + T(250, 110, '① Ground track A→B', { anchor: 'start', size: 12 }) +
    '<line x1="50" y1="220" x2="150" y2="236" stroke="#1f5fd1" stroke-width="3" marker-end="url(#arT)"/>' + T(110, 252, '② Tide vector (1 hr)', { size: 12, style: 'fill:#1f5fd1' }) +
    '<line x1="150" y1="236" x2="268" y2="101" stroke="#0c7c8a" stroke-width="3" marker-end="url(#arT)"/>' + T(220, 190, '③ Boat speed (1 hr)', { anchor: 'start', size: 12, style: 'fill:#0c7c8a' }) + T(220, 206, '= COURSE TO STEER', { anchor: 'start', size: 12, weight: 800, style: 'fill:#0c7c8a' }) +
    '<path d="M50 220 L268 101" stroke="#e8893a" stroke-width="3"/>' + T(120, 150, '④ Speed over ground', { anchor: 'end', size: 12, style: 'fill:#e8893a' }),
    'Course to steer vector triangle');

  /* ---------------------------------------------------------------- tide levels */
  F.tideLevels = () => {
    const lv = [['HAT', 40], ['MHWS', 64], ['MHWN', 92], ['MLWN', 172], ['MLWS', 200], ['LAT ≈ Chart Datum', 224]];
    let s = '<rect x="0" y="120" width="420" height="104" style="' + C.sea + '"/>';
    s += '<path d="M0 290 L0 260 Q60 250 120 262 L180 266 L180 290 Z" fill="#c8a96a" opacity=".8"/>';
    s += '<path d="M180 290 L180 266 Q230 262 260 270 L420 276 L420 290 Z" fill="#c8a96a" opacity=".8"/>';
    s += '<path d="M330 290 L330 196 Q350 186 372 196 L372 290 Z" fill="#8b6b3a"/>';
    lv.forEach(([n, y]) => { s += '<line x1="0" y1="' + y + '" x2="420" y2="' + y + '" style="' + C.mline + '" stroke-dasharray="4 4"/>' + T(4, y - 4, n, { anchor: 'start', size: 11, weight: 700 }); });
    s += '<line x1="0" y1="120" x2="420" y2="120" stroke="#13a3b6" stroke-width="3"/>' + T(416, 114, 'water level now', { anchor: 'end', size: 11, style: 'fill:var(--sea)' });
    s += '<path d="M120 120 L200 120 Q196 136 180 140 L140 140 Q124 136 120 120 Z" style="fill:var(--surface);stroke:var(--text)" stroke-width="2"/><path d="M156 140 L162 164 L170 140 Z" style="' + C.text + '"/>';
    s += '<line x1="230" y1="224" x2="230" y2="264" stroke="#0c7c8a" stroke-width="2"/>' + T(236, 248, 'charted depth', { anchor: 'start', size: 11 });
    s += '<line x1="260" y1="120" x2="260" y2="224" stroke="#e8893a" stroke-width="2"/>' + T(266, 160, 'height of tide', { anchor: 'start', size: 11, style: 'fill:#e8893a' });
    s += '<line x1="352" y1="224" x2="352" y2="196" stroke="#d62839" stroke-width="2"/>' + T(348, 186, 'drying height', { anchor: 'end', size: 11, style: 'fill:#d62839' });
    return svg('0 0 420 290', s, 'Tidal levels and chart datum');
  };

  /* ---------------------------------------------------------------- depression & fronts (N hemisphere) */
  F.fronts = () => svg('0 0 420 280',
    arrowDefs('arF', 'var(--muted)') +
    '<ellipse cx="170" cy="130" rx="60" ry="42" style="fill:none;' + C.mline + '"/><ellipse cx="170" cy="130" rx="110" ry="80" style="fill:none;' + C.mline + '"/><ellipse cx="170" cy="130" rx="160" ry="116" style="fill:none;' + C.mline + '"/>' +
    T(170, 138, 'L', { size: 28, weight: 900, style: 'fill:#d62839' }) +
    '<path d="M190 140 Q260 150 330 120" fill="none" stroke="#d62839" stroke-width="4"/>' +
    [0, 1, 2, 3].map((i) => { const x = 210 + i * 32; return '<circle cx="' + x + '" cy="' + (146 - i * 5) + '" r="7" fill="#d62839"/>'; }).join('') +
    '<path d="M190 140 Q200 210 150 262" fill="none" stroke="#1f5fd1" stroke-width="4"/>' +
    [0, 1, 2].map((i) => { const y = 172 + i * 30, x = 197 - i * 13; return '<path d="M' + x + ' ' + y + ' l12 4 l-6 10 z" fill="#1f5fd1"/>'; }).join('') +
    T(330, 106, 'Warm front', { size: 12, style: 'fill:#d62839' }) + T(110, 250, 'Cold front', { size: 12, style: 'fill:#1f5fd1' }) + T(264, 210, 'Warm sector', { size: 12, style: C.muted }) +
    '<path d="M90 70 A110 80 0 0 0 60 160" fill="none" style="' + C.mline + '" stroke-width="2" marker-end="url(#arF)"/>' + T(40, 60, 'Winds circulate', { anchor: 'start', size: 11, style: C.muted }) + T(40, 74, 'anticlockwise (N. hem.)', { anchor: 'start', size: 11, style: C.muted }),
    'Depression with warm and cold fronts');

  /* ---------------------------------------------------------------- three-point fix */
  F.fix = () => svg('0 0 420 250',
    '<path d="M0 0 L140 0 Q120 60 70 90 Q30 120 0 120 Z" style="fill:var(--chart-land);stroke:var(--muted)"/>' +
    '<path d="M300 0 L420 0 L420 90 Q360 70 300 0 Z" style="fill:var(--chart-land);stroke:var(--muted)"/>' +
    '<circle cx="60" cy="40" r="6" style="' + C.text + '"/>' + T(60, 28, 'Church', { size: 11 }) +
    '<circle cx="380" cy="40" r="6" style="' + C.text + '"/>' + T(380, 28, 'Lighthouse', { size: 11 }) +
    '<circle cx="18" cy="150" r="6" style="' + C.text + '"/>' + T(22, 170, 'Headland', { anchor: 'start', size: 11 }) +
    '<line x1="60" y1="40" x2="270" y2="230" stroke="#0c7c8a" stroke-width="2"/>' +
    '<line x1="380" y1="40" x2="140" y2="232" stroke="#0c7c8a" stroke-width="2"/>' +
    '<line x1="18" y1="150" x2="400" y2="190" stroke="#0c7c8a" stroke-width="2"/>' +
    '<path d="M199 166 L215 181 L189 176 Z" fill="#e8893a" opacity=".7"/>' +
    T(250, 150, '“Cocked hat”', { anchor: 'start', size: 12, weight: 800, style: 'fill:#e8893a' }) + T(250, 166, 'assume you are at the corner', { anchor: 'start', size: 11, style: C.muted }) + T(250, 180, 'nearest to danger', { anchor: 'start', size: 11, style: C.muted }),
    'Three-point fix with cocked hat');

  /* ---------------------------------------------------------------- chart danger symbols */
  F.chartDangers = () => svg('0 0 420 200',
    // rock awash at CD
    '<g transform="translate(50 50)"><line x1="-10" y1="0" x2="10" y2="0" style="' + C.line + '" stroke-width="2"/><line x1="0" y1="-10" x2="0" y2="10" style="' + C.line + '" stroke-width="2"/>' +
    '<circle cx="-6" cy="-6" r="1.8" style="' + C.text + '"/><circle cx="6" cy="-6" r="1.8" style="' + C.text + '"/><circle cx="-6" cy="6" r="1.8" style="' + C.text + '"/><circle cx="6" cy="6" r="1.8" style="' + C.text + '"/></g>' +
    T(50, 82, 'Rock awash at', { size: 11 }) + T(50, 96, 'chart datum', { size: 11 }) +
    // drying rock
    '<g transform="translate(160 50)" style="' + C.line + '" stroke-width="2"><line x1="-10" y1="0" x2="10" y2="0"/><line x1="0" y1="-10" x2="0" y2="10"/><line x1="-7" y1="-7" x2="7" y2="7"/><line x1="-7" y1="7" x2="7" y2="-7"/></g>' + T(176, 46, '(1₂)', { anchor: 'start', size: 11 }) +
    T(160, 82, 'Rock that covers', { size: 11 }) + T(160, 96, '& uncovers (dries 1.2 m)', { size: 11 }) +
    // underwater rock dangerous
    '<g transform="translate(280 50)"><circle r="14" style="fill:#bfe3f2;stroke:var(--text)" stroke-width="1.5" stroke-dasharray="2 2"/><line x1="-8" y1="0" x2="8" y2="0" style="' + C.line + '" stroke-width="2"/><line x1="0" y1="-8" x2="0" y2="8" style="' + C.line + '" stroke-width="2"/></g>' +
    T(280, 82, 'Underwater rock,', { size: 11 }) + T(280, 96, 'dangerous to navigation', { size: 11 }) +
    // wreck
    '<g transform="translate(380 50)"><ellipse rx="20" ry="12" style="fill:#bfe3f2;stroke:var(--text)" stroke-width="1.5" stroke-dasharray="2 2"/><line x1="-14" y1="0" x2="14" y2="0" style="' + C.line + '" stroke-width="2"/><line x1="-6" y1="-6" x2="-6" y2="6" style="' + C.line + '" stroke-width="2"/><line x1="2" y1="-6" x2="2" y2="6" style="' + C.line + '" stroke-width="2"/><line x1="10" y1="-5" x2="10" y2="5" style="' + C.line + '" stroke-width="2"/></g>' +
    T(380, 82, 'Dangerous wreck,', { size: 11 }) + T(380, 96, 'depth unknown', { size: 11 }) +
    '<text x="50" y="150" font-size="18" font-weight="700" text-anchor="middle" style="' + C.text + '">3₅</text>' + T(50, 176, 'Depth 3.5 m below CD', { size: 11 }) +
    '<text x="160" y="150" font-size="18" font-weight="700" text-anchor="middle" text-decoration="underline" style="' + C.text + '">0₄</text>' + T(160, 176, 'Dries 0.4 m above CD', { size: 11 }) +
    '<text x="280" y="152" font-size="16" font-weight="700" text-anchor="middle" style="fill:#a0287a">⚓</text>' + T(280, 176, 'Anchorage', { size: 11 }) +
    T(380, 150, 'S · M · R · Wd', { size: 13, weight: 800 }) + T(380, 176, 'sand · mud · rock · weed', { size: 11 }),
    'Common chart symbols for dangers and depths');

  /* ---------------------------------------------------------------- buoys */
  let clipN = 0;
  const BODY = {
    can: 'M30 142 L70 142 L70 84 L30 84 Z',
    cone: 'M26 142 L74 142 L58 86 L42 86 Z',
    pillar: 'M24 142 L76 142 L72 126 L62 126 L59 60 L41 60 L38 126 L28 126 Z',
    sphere: 'M50 142 m-30 0 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0 Z'
  };
  const BODY_TOP = { can: 84, cone: 86, pillar: 60, sphere: 112 };
  const topmark = {
    can: (c) => '<rect x="40" y="24" width="20" height="20" fill="' + c + '"/>',
    coneUp: (c, y) => '<path d="M38 ' + (y + 18) + ' L62 ' + (y + 18) + ' L50 ' + y + ' Z" fill="' + c + '"/>',
    coneDown: (c, y) => '<path d="M38 ' + y + ' L62 ' + y + ' L50 ' + (y + 18) + ' Z" fill="' + c + '"/>',
    sphere: (c, y) => '<circle cx="50" cy="' + y + '" r="8" fill="' + c + '"/>',
    x: (c) => '<path d="M40 22 L60 42 M60 22 L40 42" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>',
    cross: (c) => '<path d="M50 20 L50 44 M38 32 L62 32" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>'
  };
  // band specs: array of [colour, fraction] top→bottom, or {vstripes:[c1,c2], n}
  S.buoyDefs = {
    port: { A: { shape: 'can', bands: [[C.port, 1]], top: 'can', tc: C.port }, B: { shape: 'can', bands: [[C.stbd, 1]], top: 'can', tc: C.stbd } },
    stbd: { A: { shape: 'cone', bands: [[C.stbd, 1]], top: 'coneUp', tc: C.stbd }, B: { shape: 'cone', bands: [[C.port, 1]], top: 'coneUp', tc: C.port } },
    prefStbd: { A: { shape: 'can', bands: [[C.port, .34], [C.stbd, .33], [C.port, .33]], top: 'can', tc: C.port }, B: { shape: 'can', bands: [[C.stbd, .34], [C.port, .33], [C.stbd, .33]], top: 'can', tc: C.stbd } },
    prefPort: { A: { shape: 'cone', bands: [[C.stbd, .34], [C.port, .33], [C.stbd, .33]], top: 'coneUp', tc: C.stbd }, B: { shape: 'cone', bands: [[C.port, .34], [C.stbd, .33], [C.port, .33]], top: 'coneUp', tc: C.port } },
    N: { shape: 'pillar', bands: [[C.blk, .5], [C.yel, .5]], top: 'N' },
    E: { shape: 'pillar', bands: [[C.blk, .34], [C.yel, .33], [C.blk, .33]], top: 'E' },
    S: { shape: 'pillar', bands: [[C.yel, .5], [C.blk, .5]], top: 'S' },
    W: { shape: 'pillar', bands: [[C.yel, .34], [C.blk, .33], [C.yel, .33]], top: 'W' },
    isolated: { shape: 'pillar', bands: [[C.blk, .34], [C.port, .33], [C.blk, .33]], top: 'twoSpheres' },
    safe: { shape: 'pillar', vstripes: [C.port, '#ffffff'], n: 4, top: 'sphereRed' },
    special: { shape: 'pillar', bands: [[C.yel, 1]], top: 'x' },
    wreck: { shape: 'pillar', vstripes: [C.blue, C.yel], n: 6, top: 'cross' }
  };
  S.buoyLights = {
    port: { A: 'Fl R 4s', B: 'Fl G 4s' },
    stbd: { A: 'Fl G 5s', B: 'Fl R 5s' },
    prefStbd: { A: 'Fl(2+1) R 10s', B: 'Fl(2+1) G 10s' },
    prefPort: { A: 'Fl(2+1) G 10s', B: 'Fl(2+1) R 10s' },
    N: 'VQ', E: 'VQ(3) 5s', S: 'VQ(6)+LFl 10s', W: 'VQ(9) 10s',
    isolated: 'Fl(2) 5s', safe: 'LFl 10s', special: 'Fl Y 5s', wreck: 'Al.Bu.Y 3s'
  };
  S.buoySVG = function (kind, region, opts) {
    opts = opts || {};
    let d = S.buoyDefs[kind];
    if (d.A) d = d[region || 'A'];
    const id = 'bclip' + (++clipN);
    const body = BODY[d.shape];
    const topY = BODY_TOP[d.shape];
    let fill = '';
    if (d.vstripes) {
      const n = d.n, w = 60 / n;
      for (let i = 0; i < n; i++) fill += '<rect x="' + (20 + i * w) + '" y="' + (topY - 2) + '" width="' + (w + 0.5) + '" height="' + (146 - topY) + '" fill="' + d.vstripes[i % 2] + '"/>';
    } else {
      let y = topY;
      const H = 142 - topY;
      d.bands.forEach(([c, f]) => { fill += '<rect x="18" y="' + y + '" width="64" height="' + (H * f + 0.5) + '" fill="' + c + '"/>'; y += H * f; });
    }
    let tm = '';
    const B = C.blk;
    switch (d.top) {
      case 'can': tm = topmark.can(d.tc); break;
      case 'coneUp': tm = topmark.coneUp(d.tc, 24); break;
      case 'N': tm = topmark.coneUp(B, 8) + topmark.coneUp(B, 30); break;
      case 'S': tm = topmark.coneDown(B, 8) + topmark.coneDown(B, 30); break;
      case 'E': tm = topmark.coneUp(B, 8) + topmark.coneDown(B, 28); break;
      case 'W': tm = topmark.coneDown(B, 10) + topmark.coneUp(B, 28); break;
      case 'twoSpheres': tm = topmark.sphere(B, 20) + topmark.sphere(B, 38); break;
      case 'sphereRed': tm = topmark.sphere(C.port, 32); break;
      case 'x': tm = topmark.x(C.yel); break;
      case 'cross': tm = topmark.cross(C.yel); break;
    }
    const pole = '<line x1="50" y1="' + topY + '" x2="50" y2="' + (d.top === 'N' || d.top === 'S' || d.top === 'E' || d.top === 'W' || d.top === 'twoSpheres' ? 46 : 44) + '" stroke="#555" stroke-width="3"/>';
    const light = opts.light ? '<circle class="buoy-light" cx="50" cy="' + (opts.lightY || 4) + '" r="7" fill="transparent"/>' : '';
    // light sky backdrop so black topmarks and bands stay visible in dark mode
    const inner = '<defs><clipPath id="' + id + '"><path d="' + body + '"/></clipPath></defs>' +
      (opts.noBg ? '' : '<rect x="1" y="' + (opts.light ? -7 : 1) + '" width="98" height="' + (opts.light ? 176 : 168) + '" rx="12" fill="#e4f0f7"/>') +
      (opts.noWater ? '' : '<path d="M1 142 Q25 136 50 142 T99 142 L99 157 Q99 169 87 169 L13 169 Q1 169 1 157 Z" fill="#a9d6ea"/>') +
      pole + '<g clip-path="url(#' + id + ')">' + fill + '</g><path d="' + body + '" fill="none" stroke="#333" stroke-width="1.5"/>' + tm + light +
      '<path d="M8 146 Q29 140 50 146 T92 146" fill="none" stroke="#13a3b6" stroke-width="2" opacity=".6"/>';
    if (opts.group) return inner;
    return '<svg viewBox="0 ' + (opts.light ? -8 : 0) + ' 100 ' + (opts.light ? 178 : 170) + '" class="buoy" role="img" aria-label="' + (opts.label || kind + ' buoy') + '">' + inner + '</svg>';
  };

  /* ---------------------------------------------------------------- light rhythm patterns */
  // returns {segs:[{on, d, c}], period}
  S.lightPattern = function (code) {
    code = code.trim();
    const colors = { R: '#ff3b3b', G: '#2bd46a', W: '#fffbe6', Y: '#ffd21f', Bu: '#3b82ff' };
    let col = 'W';
    const pm = code.match(/(\d+(?:\.\d+)?)s\b/);
    const period = pm ? parseFloat(pm[1]) : null;
    const segs = [];
    const on = (d, c) => segs.push({ on: true, d, c: colors[c || col] });
    const off = (d) => segs.push({ on: false, d });
    const fill = () => { const used = segs.reduce((a, s) => a + s.d, 0); if (period && period > used) off(period - used); };
    if (/^Al\.Bu\.Y/.test(code)) { on(1, 'Bu'); off(0.5); on(1, 'Y'); off(0.5); return { segs, period: 3 }; }
    const cm = code.replace(/\d+(\.\d+)?s\b/, '').match(/\b(R|G|W|Y)\b/);
    if (cm) col = cm[1];
    let m;
    if ((m = code.match(/^(V?Q)\((\d+)\)\+LFl/))) {
      const q = m[1] === 'VQ' ? [0.2, 0.3] : [0.3, 0.7];
      for (let i = 0; i < +m[2]; i++) { on(q[0]); off(q[1]); }
      on(2); fill();
    } else if ((m = code.match(/^(V?Q)\((\d+)\)/))) {
      const q = m[1] === 'VQ' ? [0.2, 0.3] : [0.3, 0.7];
      for (let i = 0; i < +m[2]; i++) { on(q[0]); off(q[1]); }
      fill();
    } else if ((m = code.match(/^(V?Q)\b/))) {
      const q = m[1] === 'VQ' ? [0.2, 0.3] : [0.3, 0.7];
      on(q[0]); off(q[1]);
    } else if ((m = code.match(/^Fl\((\d+)\+(\d+)\)/))) {
      for (let i = 0; i < +m[1]; i++) { on(0.4); off(0.8); }
      off(1.4);
      for (let i = 0; i < +m[2]; i++) { on(0.4); off(0.8); }
      fill();
    } else if ((m = code.match(/^Fl\((\d+)\)/))) {
      for (let i = 0; i < +m[1]; i++) { on(0.4); off(0.8); }
      fill();
    } else if (/^LFl/.test(code)) { on(2); fill(); }
    else if (/^Fl\b/.test(code)) { on(0.5); fill(); }
    else if (/^Iso/.test(code)) { on(period / 2); off(period / 2); }
    else if ((m = code.match(/^Oc\((\d+)\)/))) {
      for (let i = 0; i < +m[1]; i++) { on(i === 0 ? 0 : 1.2); off(0.8); }
      segs.shift();
      const used = segs.reduce((a, s) => a + s.d, 0); on(period - used);
    } else if (/^Oc/.test(code)) { on(period * 0.75); off(period * 0.25); }
    else if (/^Mo\(A\)/.test(code)) { on(0.5); off(0.5); on(1.5); fill(); }
    else if (/^F\b/.test(code)) { on(1); }
    return { segs, period: segs.reduce((a, s) => a + s.d, 0) };
  };
  // animate an SVG/HTML element's fill with a light code; returns stop()
  S.animateLight = function (el, code, opts) {
    opts = opts || {};
    const p = S.lightPattern(code);
    let stopped = false, timer = null, i = 0;
    const step = () => {
      if (stopped) return;
      const s = p.segs[i % p.segs.length];
      const color = s.on ? s.c : (opts.offColor || 'transparent');
      if (el.tagName === 'circle' || el instanceof SVGElement) { el.setAttribute('fill', color); el.style.filter = s.on ? 'drop-shadow(0 0 6px ' + s.c + ')' : 'none'; }
      else { el.style.background = color; el.style.boxShadow = s.on ? '0 0 18px 6px ' + s.c : 'none'; }
      i++;
      timer = setTimeout(step, s.d * 1000);
    };
    step();
    return () => { stopped = true; clearTimeout(timer); };
  };

  /* ---------------------------------------------------------------- cardinal overview figure */
  F.cardinals = () => {
    const g = (kind, x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + S.buoySVG(kind, 'A', { group: true }) + '</g>';
    return svg('0 0 400 470',
      '<circle cx="200" cy="232" r="36" fill="#d62839" opacity=".2"/><text x="200" y="241" font-size="24" text-anchor="middle">⚠️</text>' + T(200, 286, 'DANGER', { size: 12, weight: 800, style: 'fill:#d62839' }) +
      g('N', 156, 2, 0.88) + T(200, 168, 'NORTH — pass north of it', { size: 12, weight: 700 }) +
      g('W', 6, 160, 0.88) + T(50, 324, 'WEST', { size: 12, weight: 700 }) +
      g('E', 306, 160, 0.88) + T(350, 324, 'EAST', { size: 12, weight: 700 }) +
      g('S', 156, 318, 0.88) + T(200, 310, 'SOUTH — pass south of it', { size: 12, weight: 700 }),
      'Cardinal marks placed around a danger');
  };
  F.lateralA = () => svg('0 0 340 190',
    '<g transform="translate(20 0)">' + S.buoySVG('port', 'A', { group: true }) + '</g>' + '<g transform="translate(200 0)">' + S.buoySVG('stbd', 'A', { group: true }) + '</g>' +
    T(70, 184, 'Port-hand: red can', { size: 12, style: 'fill:' + C.port }) + T(250, 184, 'Starboard-hand: green cone', { size: 12, style: 'fill:' + C.stbd }),
    'IALA Region A lateral marks');
  F.lateralB = () => svg('0 0 340 190',
    '<g transform="translate(20 0)">' + S.buoySVG('port', 'B', { group: true }) + '</g>' + '<g transform="translate(200 0)">' + S.buoySVG('stbd', 'B', { group: true }) + '</g>' +
    T(70, 184, 'Port-hand: green can', { size: 12, style: 'fill:' + C.stbd }) + T(250, 184, 'Starboard-hand: red cone', { size: 12, style: 'fill:' + C.port }),
    'IALA Region B lateral marks');
  F.otherMarks = () => svg('0 0 420 200',
    ['isolated', 'safe', 'special', 'wreck'].map((k, i) => '<g transform="translate(' + (i * 105 + 2) + ' 0)">' + S.buoySVG(k, 'A', { group: true }) + '</g>').join('') +
    T(52, 192, 'Isolated danger', { size: 11 }) + T(157, 192, 'Safe water', { size: 11 }) + T(262, 192, 'Special', { size: 11 }) + T(367, 192, 'Emergency wreck', { size: 11 }),
    'Isolated danger, safe water, special and emergency wreck marks');
  F.prefChannel = () => svg('0 0 340 190',
    '<g transform="translate(20 0)">' + S.buoySVG('prefStbd', 'A', { group: true }) + '</g>' + '<g transform="translate(200 0)">' + S.buoySVG('prefPort', 'A', { group: true }) + '</g>' +
    T(70, 176, 'Preferred channel', { size: 11 }) + T(70, 189, 'to STARBOARD', { size: 11, weight: 800 }) + T(250, 176, 'Preferred channel', { size: 11 }) + T(250, 189, 'to PORT', { size: 11, weight: 800 }),
    'Region A preferred channel marks');

  /* ---------------------------------------------------------------- sailing give-way illustration */
  F.portStarboard = () => svg('0 0 420 220',
    arrowDefs('arPS', 'var(--text)') +
    '<line x1="210" y1="4" x2="210" y2="40" style="' + C.line + '" stroke-width="3" marker-end="url(#arPS)"/>' + T(218, 18, 'WIND', { anchor: 'start', weight: 800 }) +
    '<g transform="translate(120 130) rotate(60)"><path d="M0 -26 C10 -10 10 14 7 24 L-7 24 C-10 14 -10 -10 0 -26 Z" style="fill:var(--surface);stroke:var(--text)" stroke-width="2"/><line x1="0" y1="-6" x2="14" y2="18" stroke="#0c7c8a" stroke-width="4" stroke-linecap="round"/></g>' +
    '<g transform="translate(300 130) rotate(-60)"><path d="M0 -26 C10 -10 10 14 7 24 L-7 24 C-10 14 -10 -10 0 -26 Z" style="fill:var(--surface);stroke:var(--text)" stroke-width="2"/><line x1="0" y1="-6" x2="-14" y2="18" stroke="#e8893a" stroke-width="4" stroke-linecap="round"/></g>' +
    T(120, 186, 'PORT tack', { weight: 800 }) + T(120, 202, 'wind over port side → GIVES WAY', { size: 11, style: 'fill:#d62839' }) +
    T(300, 186, 'STARBOARD tack', { weight: 800 }) + T(300, 202, 'stands on', { size: 11, style: 'fill:#179a4c' }),
    'Port tack boat gives way to starboard tack boat');
})();
