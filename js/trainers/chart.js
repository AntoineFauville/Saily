/* Trainer: Chart Room — traditional paper-chart navigation on a fictional training chart.
   Skills: read & plot positions, dividers & latitude scale, plotter bearings, variation,
   3-point fix, DR/EP with leeway & tide, course to steer. All maths is in nautical miles on a
   local flat (Mercator-like) projection so measurements on the chart are self-consistent. */
(function () {
  'use strict';
  const S = window.Saily, U = S.util;

  /* ================================================================ geometry */
  // Chart covers 50°00'.0N–50°18'.0N and 001°12'.0W–001°36'.0W. Latitudes/longitudes below are MINUTES (50°xx'N, 001°yy'W).
  const LAT_S = 0, LAT_N = 18, LON_W = 36, LON_E = 12;
  const K = 48;                              // px per minute of latitude = px per nautical mile
  const COS = Math.cos(U.rad(50.15));
  const KX = K * COS;                        // px per minute of longitude
  const M = 46;                              // border width for the scales
  const W = Math.round((LON_W - LON_E) * KX + 2 * M), H = (LAT_N - LAT_S) * K + 2 * M;
  const X = (lon) => M + (LON_W - lon) * KX;
  const Y = (lat) => M + (LAT_N - lat) * K;
  const fromXY = (x, y) => ({ lat: LAT_N - (y - M) / K, lon: LON_W - (x - M) / KX });
  const east = (a, b) => (a.lon - b.lon) * COS;
  const north = (a, b) => b.lat - a.lat;
  const dist = (a, b) => Math.hypot(east(a, b), north(a, b));
  const bearing = (a, b) => U.norm360((Math.atan2(east(a, b), north(a, b)) * 180) / Math.PI);
  const move = (p, brg, d) => ({ lat: p.lat + d * Math.cos(U.rad(brg)), lon: p.lon - (d * Math.sin(U.rad(brg))) / COS });
  const r01 = (p) => ({ lat: Math.round(p.lat * 10) / 10, lon: Math.round(p.lon * 10) / 10 });
  const fmtMin = (m) => { const r = Math.round(m * 10) / 10, w = Math.floor(r + 1e-9); return String(w).padStart(2, '0') + '′.' + Math.round((r - w) * 10); };
  const fmtPos = (p) => '50°' + fmtMin(p.lat) + 'N  001°' + fmtMin(p.lon) + 'W';
  const deg3 = (d) => String(Math.round(U.norm360(d)) % 360).padStart(3, '0') + '°';
  const hhmm = (m) => U.hhmm(m);

  /* variation printed on the rose: 2°30'W 2021 (8'E) — i.e. decreasing 8' a year */
  const YEAR = new Date().getFullYear();
  const VAR_MIN = 150 - (YEAR - 2021) * 8;          // minutes West
  const VAR = Math.round(VAR_MIN / 60);              // whole degrees West, used in all exercises
  const varText = (Math.floor(VAR_MIN / 60)) + '°' + String(VAR_MIN % 60).padStart(2, '0') + '′W';

  /* ================================================================ chart content */
  const MAINLAND = [[18.8, 37], [15.8, 37], [15.8, 36], [15.6, 33], [16.2, 31], [15.4, 28.5], [16.4, 26.5], [16.8, 25.2], [17.6, 24.6], [17.6, 23.4], [16.8, 22.8], [16.2, 21], [15.6, 18.5], [16.0, 16], [15.2, 13.5], [15.0, 11], [18.8, 11]];
  const ISLAND = [[9.6, 20.5], [9.2, 18.4], [8.0, 17.0], [6.4, 16.6], [4.8, 17.6], [3.8, 19.6], [3.6, 22.0], [3.9, 23.6], [5.0, 24.2], [6.8, 23.8], [8.4, 22.6], [9.4, 21.6]];
  const LANDS = [MAINLAND, ISLAND];
  const ROCKS = [[6.3, 15.7], [6.0, 15.95], [2.8, 20.3], [2.6, 19.8], [11.0, 31.0]];
  const ROSE = { lat: 6.0, lon: 31.5, r: 104 };
  const FEATURES = [
    { id: 'khead', name: 'Kestrel Head lighthouse', label: 'Kestrel Hd', lat: 3.9, lon: 23.6, kind: 'light', lt: 'Fl(3) 15s 28m 16M', mark: true },
    { id: 'wpoint', name: 'West Point lighthouse', label: 'West Pt', lat: 15.4, lon: 28.5, kind: 'light', lt: 'Iso 4s 18m 10M', mark: true },
    { id: 'spire', name: 'the church spire', label: 'Spire', lat: 17.0, lon: 30.6, kind: 'church', mark: true },
    { id: 'tower', name: 'the tower', label: 'Tower', lat: 16.7, lon: 16.8, kind: 'tower', mark: true },
    { id: 'mast', name: 'the radio mast', label: 'Radio mast', lat: 7.3, lon: 19.2, kind: 'mast', mark: true },
    { id: 'fairway', name: 'the Saily Fairway safe-water buoy', label: 'Fairway', lat: 12.4, lon: 24.0, kind: 'safe', lt: 'LFl 10s' },
    { id: 'black', name: 'Black Rock isolated-danger mark', label: 'Black Rk', lat: 11.0, lon: 31.0, kind: 'isolated', lt: 'Fl(2) 5s' },
    { id: 'sisters', name: 'The Sisters east-cardinal buoy', label: 'Sisters', lat: 6.2, lon: 14.7, kind: 'E', lt: 'VQ(3) 5s' },
    { id: 'hound', name: 'Hound Ledge south-cardinal buoy', label: 'Hound', lat: 2.1, lon: 20.0, kind: 'S', lt: 'Q(6)+LFl 15s' },
    { id: 'p1', name: 'the No.1 port-hand buoy', label: 'No.1', lat: 13.9, lon: 24.8, kind: 'port', lt: 'Fl R 4s' },
    { id: 's2', name: 'the No.2 starboard-hand buoy', label: 'No.2', lat: 13.9, lon: 23.2, kind: 'stbd', lt: 'Fl G 4s' },
    { id: 'p3', name: 'the No.3 port-hand buoy', label: 'No.3', lat: 15.3, lon: 24.8, kind: 'port', lt: 'Fl(2) R 6s' },
    { id: 's4', name: 'the No.4 starboard-hand buoy', label: 'No.4', lat: 15.3, lon: 23.2, kind: 'stbd', lt: 'Fl(2) G 6s' },
    { id: 'wreck', name: 'the wreck', label: 'Wk', lat: 12.6, lon: 15.4, kind: 'wreck' }
  ];
  const LANDMARKS = FEATURES.filter((f) => f.mark);
  const BUOYS = FEATURES.filter((f) => ['safe', 'isolated', 'E', 'S', 'port', 'stbd'].includes(f.kind));
  // Tidal diamonds: rows HW-6 … HW+6 → [direction °T, spring rate kn, neap rate kn], referred to HW PORT SAILY
  const DIAMONDS = {
    A: { lat: 10.2, lon: 19.0, rows: [[262, 1.4, 0.7], [264, 1.0, 0.5], [270, 0.3, 0.1], [78, 0.8, 0.4], [80, 1.6, 0.8], [82, 2.2, 1.1], [84, 2.0, 1.0], [86, 1.4, 0.7], [90, 0.6, 0.3], [255, 0.4, 0.2], [258, 1.2, 0.6], [260, 1.8, 0.9], [262, 1.7, 0.8]] },
    B: { lat: 3.0, lon: 27.5, rows: [[215, 1.0, 0.5], [218, 0.6, 0.3], [40, 0.2, 0.1], [42, 0.9, 0.4], [45, 1.5, 0.7], [48, 1.8, 0.9], [50, 1.6, 0.8], [52, 1.0, 0.5], [210, 0.3, 0.1], [212, 0.9, 0.4], [214, 1.4, 0.7], [216, 1.6, 0.8], [215, 1.3, 0.6]] }
  };
  const hourLabel = (h) => (h === 0 ? 'HW' : 'HW' + (h > 0 ? '+' : '−') + Math.abs(h));

  /* ---------------- land distance (nm) for depths and for keeping exercises in open water */
  const toNM = (p) => [-p.lon * COS, p.lat];
  function inPoly(p, poly) {
    const [x, y] = toNM(p); let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = toNM({ lat: poly[i][0], lon: poly[i][1] }), [xj, yj] = toNM({ lat: poly[j][0], lon: poly[j][1] });
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  }
  function segD(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay; const t = U.clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(px - ax - t * dx, py - ay - t * dy); }
  function landDist(p) {
    let d = Infinity;
    for (const poly of LANDS) {
      if (inPoly(p, poly)) return -1;
      const [px, py] = toNM(p);
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [ax, ay] = toNM({ lat: poly[j][0], lon: poly[j][1] }), [bx, by] = toNM({ lat: poly[i][0], lon: poly[i][1] });
        d = Math.min(d, segD(px, py, ax, ay, bx, by));
      }
    }
    for (const r of ROCKS) d = Math.min(d, dist(p, { lat: r[0], lon: r[1] }) + 0.05);
    return d;
  }
  const inChart = (p, pad) => p.lat > LAT_S + (pad || 0.5) && p.lat < LAT_N - (pad || 0.5) && p.lon < LON_W - (pad || 0.5) * 1.4 && p.lon > LON_E + (pad || 0.5) * 1.4;
  const nearRose = (p) => Math.hypot((X(p.lon) - X(ROSE.lon)), (Y(p.lat) - Y(ROSE.lat))) < ROSE.r + 30;
  function randWater(minLand, latRange) {
    for (let i = 0; i < 800; i++) {
      const p = r01({ lat: U.rand(latRange ? latRange[0] : 1, latRange ? latRange[1] : 14.6), lon: U.rand(13.4, 34.6) });
      if (landDist(p) >= minLand && !nearRose(p) && inChart(p, 0.8)) return p;
    }
    return { lat: 12.0, lon: 27.0 };
  }
  function pathClear(a, b, clearance) {
    for (let i = 0; i <= 24; i++) { const p = { lat: a.lat + ((b.lat - a.lat) * i) / 24, lon: a.lon + ((b.lon - a.lon) * i) / 24 }; if (landDist(p) < clearance || !inChart(p, 0.3)) return false; }
    return true;
  }
  function depthAt(p) {
    const d = landDist(p);
    if (d < 0) return null;
    if (d < 0.12) return -1;
    return d <= 0.9 ? 1 + d * 10 : Math.min(48, 10 + (d - 0.9) * 8);
  }

  /* ================================================================ chart drawing */
  const MAG = '#a0287a';
  const ptsAttr = (poly) => poly.map((q) => X(q[1]).toFixed(1) + ',' + Y(q[0]).toFixed(1)).join(' ');
  function rng(seed) { return function () { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  function buoySym(f) {
    const x = X(f.lon), y = Y(f.lat);
    let s = '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')">';
    const pillar = (bands) => { let g = '', y0 = -14; const h = 12 / bands.length; bands.forEach((c) => { g += '<rect x="-3" y="' + y0 + '" width="6" height="' + (h + 0.3) + '" fill="' + c + '"/>'; y0 += h; }); return g + '<rect x="-3" y="-14" width="6" height="12" fill="none" stroke="#222" stroke-width=".6"/>'; };
    const cone = (y0, up) => '<path d="M-3 ' + (up ? y0 : y0 - 4) + ' L3 ' + (up ? y0 : y0 - 4) + ' L0 ' + (up ? y0 - 4 : y0) + 'Z" fill="#111"/>';
    switch (f.kind) {
      case 'port': s += '<rect x="-3.5" y="-11" width="7" height="9" fill="#d62839" stroke="#222" stroke-width=".6"/>'; break;
      case 'stbd': s += '<path d="M-4.5 -2 L4.5 -2 L0 -13 Z" fill="#179a4c" stroke="#222" stroke-width=".6"/>'; break;
      case 'safe': s += '<circle cy="-8" r="5.5" fill="#fff" stroke="#222" stroke-width=".6"/><path d="M0 -13.5 A5.5 5.5 0 0 1 0 -2.5 Z" fill="#d62839"/><circle cy="-17" r="2.2" fill="#d62839"/>'; break;
      case 'isolated': s += pillar(['#111', '#d62839', '#111']) + '<circle cy="-17" r="1.8" fill="#111"/><circle cy="-21" r="1.8" fill="#111"/>'; break;
      case 'E': s += pillar(['#111', '#f2c12e', '#111']) + cone(-16, true) + cone(-17, false); break;
      case 'S': s += pillar(['#f2c12e', '#111']) + cone(-16, false) + cone(-20, false); break;
    }
    s += '<circle r="1.8" fill="none" stroke="#222" stroke-width=".8"/>';
    if (f.lt) s += '<path d="M0 0 Q7 -5 10 -16 Q2 -12 0 0Z" fill="' + MAG + '" opacity=".55"/>';
    s += '</g>';
    return s;
  }
  function landmarkSym(f) {
    const x = X(f.lon), y = Y(f.lat);
    let s = '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')">';
    if (f.kind === 'light') s += '<path d="M0 0 Q9 -6 14 -22 Q3 -16 0 0Z" fill="' + MAG + '" opacity=".6"/><path d="M0 -5 L1.5 -1.5 L5 0 L1.5 1.5 L0 5 L-1.5 1.5 L-5 0 L-1.5 -1.5Z" fill="#111"/>';
    if (f.kind === 'church') s += '<circle r="3.2" fill="none" stroke="#111" stroke-width="1.2"/><path d="M0 -3.2 V-11 M-3 -8 H3" stroke="#111" stroke-width="1.4"/>';
    if (f.kind === 'tower') s += '<rect x="-3.5" y="-3.5" width="7" height="7" fill="none" stroke="#111" stroke-width="1.3"/><circle r="1" fill="#111"/>';
    if (f.kind === 'mast') s += '<circle r="3" fill="none" stroke="#111" stroke-width="1.2"/><path d="M0 -3 V-14 M-4 -10 L0 -14 L4 -10" stroke="#111" stroke-width="1.2" fill="none"/>';
    s += '</g>';
    return s;
  }

  function buildChart() {
    const parts = [];
    parts.push('<defs><clipPath id="chartClip"><rect x="' + M + '" y="' + M + '" width="' + (W - 2 * M) + '" height="' + (H - 2 * M) + '"/></clipPath>' +
      '<marker id="cArr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>');
    parts.push('<rect width="' + W + '" height="' + H + '" fill="#fbf8ef"/>');
    parts.push('<g clip-path="url(#chartClip)"><rect x="' + M + '" y="' + M + '" width="' + (W - 2 * M) + '" height="' + (H - 2 * M) + '" fill="#fcfeff"/>');
    // depth bands (10 m, 5 m, drying) as wide strokes under the land
    LANDS.forEach((poly) => { parts.push('<polygon points="' + ptsAttr(poly) + '" fill="#d6edf8" stroke="#d6edf8" stroke-width="' + (2 * 0.9 * K) + '" stroke-linejoin="round"/>'); });
    LANDS.forEach((poly) => { parts.push('<polygon points="' + ptsAttr(poly) + '" fill="#b4dcef" stroke="#b4dcef" stroke-width="' + (2 * 0.4 * K) + '" stroke-linejoin="round"/>'); });
    LANDS.forEach((poly) => { parts.push('<polygon points="' + ptsAttr(poly) + '" fill="none" stroke="#7fa7c4" stroke-width=".8" stroke-dasharray="3 3" transform=""/>'); });
    LANDS.forEach((poly) => { parts.push('<polygon points="' + ptsAttr(poly) + '" fill="#b9d6a6" stroke="#b9d6a6" stroke-width="' + (2 * 0.12 * K) + '" stroke-linejoin="round"/>'); });
    ROCKS.forEach((r) => { parts.push('<circle cx="' + X(r[1]) + '" cy="' + Y(r[0]) + '" r="16" fill="#b4dcef"/><circle cx="' + X(r[1]) + '" cy="' + Y(r[0]) + '" r="11" fill="none" stroke="#333" stroke-width=".7" stroke-dasharray="2 2"/>'); });
    // graticule every 2'
    for (let lat = LAT_S + 2; lat < LAT_N; lat += 2) parts.push('<line x1="' + M + '" x2="' + (W - M) + '" y1="' + Y(lat) + '" y2="' + Y(lat) + '" stroke="#7d98b3" stroke-width="' + (lat % 6 ? 0.5 : 0.9) + '" opacity=".55"/>');
    for (let lon = LON_E + 2; lon < LON_W; lon += 2) parts.push('<line y1="' + M + '" y2="' + (H - M) + '" x1="' + X(lon) + '" x2="' + X(lon) + '" stroke="#7d98b3" stroke-width="' + (lon % 6 ? 0.5 : 0.9) + '" opacity=".55"/>');
    // land
    LANDS.forEach((poly) => { parts.push('<polygon points="' + ptsAttr(poly) + '" fill="#f1dfa6" stroke="#6b5a2e" stroke-width="1.4" stroke-linejoin="round"/>'); });
    // soundings
    const rand = rng(7);
    for (let lat = 0.7; lat < LAT_N - 0.4; lat += 1.05) {
      for (let lon = LON_W - 0.8; lon > LON_E + 0.6; lon -= 1.45) {
        const p = { lat: lat + (rand() - 0.5) * 0.5, lon: lon + (rand() - 0.5) * 0.7 };
        const dpt = depthAt(p);
        if (dpt == null || dpt < 0 || nearRose(p)) { rand(); continue; }
        if (FEATURES.some((f) => dist(f, p) < 0.9) || Object.values(DIAMONDS).some((d) => dist(d, p) < 0.8)) { rand(); continue; }
        if (p.lat < 1.9 && p.lon < 21 && p.lon > 12.5) continue; // title block
        const v = Math.max(0.6, dpt + (rand() - 0.5) * 1.6);
        const whole = Math.floor(v), tenth = Math.round((v - whole) * 10) % 10;
        parts.push('<text x="' + X(p.lon).toFixed(1) + '" y="' + Y(p.lat).toFixed(1) + '" font-size="11" fill="#2b3f55" text-anchor="middle" font-style="italic">' + whole + (v < 21 && tenth ? '<tspan font-size="8" dy="3">' + tenth + '</tspan>' : '') + '</text>');
      }
    }
    // rocks symbols
    ROCKS.forEach((r) => { const x = X(r[1]), y = Y(r[0]); parts.push('<path d="M' + (x - 5) + ' ' + y + 'H' + (x + 5) + 'M' + x + ' ' + (y - 5) + 'V' + (y + 5) + 'M' + (x - 3.5) + ' ' + (y - 3.5) + 'L' + (x + 3.5) + ' ' + (y + 3.5) + 'M' + (x - 3.5) + ' ' + (y + 3.5) + 'L' + (x + 3.5) + ' ' + (y - 3.5) + '" stroke="#222" stroke-width="1.2"/>'); });
    // wreck
    { const f = FEATURES.find((q) => q.id === 'wreck'); const x = X(f.lon), y = Y(f.lat); parts.push('<ellipse cx="' + x + '" cy="' + y + '" rx="15" ry="9" fill="#b4dcef" stroke="#333" stroke-width=".7" stroke-dasharray="2 2"/><path d="M' + (x - 10) + ' ' + y + 'H' + (x + 10) + 'M' + (x - 5) + ' ' + (y - 5) + 'V' + (y + 5) + 'M' + x + ' ' + (y - 5) + 'V' + (y + 5) + 'M' + (x + 5) + ' ' + (y - 4) + 'V' + (y + 4) + '" stroke="#222" stroke-width="1.2"/>'); }
    // names
    const label = (lat, lon, txt, o) => parts.push('<text x="' + X(lon) + '" y="' + Y(lat) + '" font-size="' + ((o && o.size) || 11) + '" fill="' + ((o && o.color) || '#222') + '" text-anchor="' + ((o && o.anchor) || 'middle') + '"' + (o && o.italic ? ' font-style="italic"' : '') + ' font-weight="' + ((o && o.weight) || 600) + '">' + txt + '</text>');
    label(17.9, 26.6, 'PORT SAILY', { size: 14, weight: 800, color: '#5b4a1f' });
    label(17.25, 24.0, 'Saily Hbr', { size: 10, italic: true, color: '#2b3f55' });
    label(6.1, 20.6, 'KESTREL', { size: 13, weight: 800, color: '#5b4a1f' });
    label(5.6, 20.6, 'ISLAND', { size: 13, weight: 800, color: '#5b4a1f' });
    label(6.75, 16.1, 'The Sisters', { size: 10, italic: true, anchor: 'end' });
    label(3.3, 20.0, 'Hound Ledge', { size: 10, italic: true });
    label(11.5, 31.0, 'Black Rk', { size: 10, italic: true });
    label(12.15, 15.4, 'Wk', { size: 10, italic: true });
    FEATURES.forEach((f) => {
      if (f.mark) parts.push(landmarkSym(f)); else if (f.kind !== 'wreck') parts.push(buoySym(f));
      if (f.lt) label(f.lat - 0.38, f.lon + (f.kind === 'stbd' ? -0.2 : 0.2), (f.kind === 'light' ? f.label + ' ' : '') + f.lt, { size: 9, italic: true, color: MAG, anchor: f.kind === 'stbd' ? 'start' : 'end' });
      else if (f.mark) label(f.lat - 0.38, f.lon, f.label, { size: 10 });
    });
    // tidal diamonds
    Object.keys(DIAMONDS).forEach((k) => { const d = DIAMONDS[k], x = X(d.lon), y = Y(d.lat); parts.push('<path d="M' + x + ' ' + (y - 10) + 'L' + (x + 8) + ' ' + y + 'L' + x + ' ' + (y + 10) + 'L' + (x - 8) + ' ' + y + 'Z" fill="none" stroke="' + MAG + '" stroke-width="1.6"/><text x="' + x + '" y="' + (y + 4) + '" font-size="10" font-weight="800" fill="' + MAG + '" text-anchor="middle">' + k + '</text>'); });
    // compass rose (true outer ring, magnetic inner ring)
    {
      const cx = X(ROSE.lon), cy = Y(ROSE.lat), R = ROSE.r, r2 = R - 34;
      let g = '<g><circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + MAG + '" stroke-width="1"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r2 + '" fill="none" stroke="' + MAG + '" stroke-width=".8"/>';
      for (let a = 0; a < 360; a++) {
        const len = a % 10 === 0 ? 9 : a % 5 === 0 ? 6 : 3;
        const s = Math.sin(U.rad(a)), c = Math.cos(U.rad(a));
        g += '<line x1="' + (cx + s * R) + '" y1="' + (cy - c * R) + '" x2="' + (cx + s * (R - len)) + '" y2="' + (cy - c * (R - len)) + '" stroke="' + MAG + '" stroke-width="' + (a % 10 ? 0.5 : 0.9) + '"/>';
        if (a % 30 === 0) g += '<text x="' + (cx + s * (R - 17)) + '" y="' + (cy - c * (R - 17) + 3.5) + '" font-size="9" fill="' + MAG + '" text-anchor="middle" font-weight="700">' + String(a).padStart(3, '0') + '</text>';
      }
      const vr = -VAR_MIN / 60; // westerly: magnetic north lies to the west of true
      for (let a = 0; a < 360; a += 5) {
        const aa = a + vr, s = Math.sin(U.rad(aa)), c = Math.cos(U.rad(aa)); const len = a % 30 === 0 ? 8 : 4;
        g += '<line x1="' + (cx + s * r2) + '" y1="' + (cy - c * r2) + '" x2="' + (cx + s * (r2 - len)) + '" y2="' + (cy - c * (r2 - len)) + '" stroke="' + MAG + '" stroke-width=".6"/>';
      }
      g += '<path d="M' + cx + ' ' + (cy - R + 1) + ' l-5 12 h10z" fill="' + MAG + '"/>';
      const ms = Math.sin(U.rad(vr)), mc = Math.cos(U.rad(vr));
      g += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + ms * (r2 - 2)) + '" y2="' + (cy - mc * (r2 - 2)) + '" stroke="' + MAG + '" stroke-width="1.2"/>';
      g += '<text x="' + cx + '" y="' + (cy + 4) + '" font-size="9" fill="' + MAG + '" text-anchor="middle" font-weight="700">VAR 2°30′W 2021 (8′E)</text>';
      g += '<text x="' + (cx + ms * (r2 - 12)) + '" y="' + (cy - mc * (r2 - 12) + 3) + '" font-size="8" fill="' + MAG + '" text-anchor="middle">M</text></g>';
      parts.push(g);
    }
    // title block
    parts.push('<g><rect x="' + X(20.8) + '" y="' + Y(1.95) + '" width="' + (X(12.4) - X(20.8)) + '" height="' + (Y(0.15) - Y(1.95)) + '" fill="#fffdf6" stroke="#555" stroke-width=".8"/>' +
      '<text x="' + X(16.6) + '" y="' + (Y(1.95) + 15) + '" font-size="11" font-weight="800" text-anchor="middle" fill="#222">SAILY TRAINING CHART</text>' +
      '<text x="' + X(16.6) + '" y="' + (Y(1.95) + 29) + '" font-size="8.5" text-anchor="middle" fill="#b00">FICTIONAL — NOT FOR NAVIGATION</text>' +
      '<text x="' + X(16.6) + '" y="' + (Y(1.95) + 42) + '" font-size="8" text-anchor="middle" fill="#333">Depths in metres below chart datum</text>' +
      '<text x="' + X(16.6) + '" y="' + (Y(1.95) + 53) + '" font-size="8" text-anchor="middle" fill="#333">Heights above MHWS · Datum WGS84</text>' +
      '<text x="' + X(16.6) + '" y="' + (Y(1.95) + 64) + '" font-size="8" text-anchor="middle" fill="#333">Tidal streams referred to HW Port Saily</text></g>');
    parts.push('</g>'); // end clip
    // border scales
    parts.push(scales());
    return parts.join('');
  }

  function scales() {
    let s = '<rect x="' + M + '" y="' + M + '" width="' + (W - 2 * M) + '" height="' + (H - 2 * M) + '" fill="none" stroke="#222" stroke-width="1.2"/>';
    s += '<rect x="' + (M - 14) + '" y="' + (M - 14) + '" width="' + (W - 2 * M + 28) + '" height="' + (H - 2 * M + 28) + '" fill="none" stroke="#222" stroke-width="1"/>';
    // latitude scales (left & right): alternate minute bands + tenth ticks
    for (let lat = LAT_S; lat < LAT_N; lat++) {
      const y0 = Y(lat + 1), h = K;
      [M - 14, W - M].forEach((x) => { s += '<rect x="' + x + '" y="' + y0 + '" width="14" height="' + h + '" fill="' + (lat % 2 ? '#222' : '#fff') + '" stroke="#222" stroke-width=".6"/>'; });
      for (let t = 1; t < 10; t++) {
        const y = Y(lat + t / 10), len = t === 5 ? 9 : 5;
        s += '<line x1="' + M + '" x2="' + (M - len) + '" y1="' + y + '" y2="' + y + '" stroke="' + (lat % 2 ? '#fff' : '#222') + '" stroke-width=".8"/>';
        s += '<line x1="' + (W - M) + '" x2="' + (W - M + len) + '" y1="' + y + '" y2="' + y + '" stroke="' + (lat % 2 ? '#fff' : '#222') + '" stroke-width=".8"/>';
      }
      if (lat > LAT_S) ['left', 'right'].forEach((side) => { s += '<text x="' + (side === 'left' ? M - 17 : W - M + 17) + '" y="' + (Y(lat) + 3.5) + '" font-size="10" text-anchor="' + (side === 'left' ? 'end' : 'start') + '" fill="#222" font-weight="700">' + String(lat).padStart(2, '0') + '′</text>'; });
    }
    s += '<text x="' + (M - 17) + '" y="' + (M - 18) + '" font-size="10" text-anchor="end" fill="#222" font-weight="800">50°N</text>';
    // longitude scales (top & bottom)
    for (let lon = LON_E; lon < LON_W; lon++) {
      const x0 = X(lon + 1), w = KX;
      [M - 14, H - M].forEach((y) => { s += '<rect x="' + x0 + '" y="' + y + '" width="' + w + '" height="14" fill="' + (lon % 2 ? '#222' : '#fff') + '" stroke="#222" stroke-width=".6"/>'; });
      for (let t = 1; t < 10; t++) {
        const x = X(lon + t / 10), len = t === 5 ? 9 : 5;
        s += '<line y1="' + M + '" y2="' + (M - len) + '" x1="' + x + '" x2="' + x + '" stroke="' + (lon % 2 ? '#fff' : '#222') + '" stroke-width=".8"/>';
        s += '<line y1="' + (H - M) + '" y2="' + (H - M + len) + '" x1="' + x + '" x2="' + x + '" stroke="' + (lon % 2 ? '#fff' : '#222') + '" stroke-width=".8"/>';
      }
      if (lon > LON_E && lon % 2 === 0) { s += '<text x="' + X(lon) + '" y="' + (M - 19) + '" font-size="10" text-anchor="middle" fill="#222" font-weight="700">' + lon + '′</text><text x="' + X(lon) + '" y="' + (H - M + 27) + '" font-size="10" text-anchor="middle" fill="#222" font-weight="700">' + lon + '′</text>'; }
    }
    s += '<text x="' + (W - M + 4) + '" y="' + (M - 18) + '" font-size="10" text-anchor="start" fill="#222" font-weight="800">001°W</text>';
    return s;
  }

  /* ================================================================ construction drawing */
  function chevrons(a, b, n, color) {
    const mx = (X(a.lon) + X(b.lon)) / 2, my = (Y(a.lat) + Y(b.lat)) / 2;
    const ang = Math.atan2(Y(b.lat) - Y(a.lat), X(b.lon) - X(a.lon));
    let s = '';
    for (let i = 0; i < n; i++) {
      const off = (i - (n - 1) / 2) * 7;
      const cx = mx + Math.cos(ang) * off, cy = my + Math.sin(ang) * off;
      const p1 = [cx - Math.cos(ang - 0.5) * 9, cy - Math.sin(ang - 0.5) * 9], p2 = [cx - Math.cos(ang + 0.5) * 9, cy - Math.sin(ang + 0.5) * 9];
      s += '<path d="M' + p1[0] + ' ' + p1[1] + 'L' + cx + ' ' + cy + 'L' + p2[0] + ' ' + p2[1] + '" fill="none" stroke="' + color + '" stroke-width="2"/>';
    }
    return s;
  }
  const D = {
    line: (a, b, o) => { o = o || {}; const c = o.color || '#0b2545'; return '<line x1="' + X(a.lon) + '" y1="' + Y(a.lat) + '" x2="' + X(b.lon) + '" y2="' + Y(b.lat) + '" stroke="' + c + '" stroke-width="' + (o.w || 1.8) + '"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/>' + (o.arrows ? chevrons(a, b, o.arrows, c) : ''); },
    fix: (p, t, c) => '<circle cx="' + X(p.lon) + '" cy="' + Y(p.lat) + '" r="8" fill="none" stroke="' + (c || '#0b2545') + '" stroke-width="2"/><circle cx="' + X(p.lon) + '" cy="' + Y(p.lat) + '" r="2" fill="' + (c || '#0b2545') + '"/>' + (t ? D.text(p, t, 12, -12) : ''),
    ep: (p, t) => { const x = X(p.lon), y = Y(p.lat); return '<path d="M' + (x - 9) + ' ' + (y + 6) + 'L' + (x + 9) + ' ' + (y + 6) + 'L' + x + ' ' + (y - 10) + 'Z" fill="none" stroke="#c2410c" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="2" fill="#c2410c"/>' + (t ? D.text(p, t, 12, -12, '#c2410c') : ''); },
    dr: (p, t, brg) => { const x = X(p.lon), y = Y(p.lat), a = U.rad(brg); const dx = Math.cos(a) * 9, dy = Math.sin(a) * 9; return '<line x1="' + (x - dx) + '" y1="' + (y - dy) + '" x2="' + (x + dx) + '" y2="' + (y + dy) + '" stroke="#0b2545" stroke-width="2.2"/>' + (t ? D.text(p, t, 10, 16) : ''); },
    text: (p, t, dx, dy, c) => '<text x="' + (X(p.lon) + dx) + '" y="' + (Y(p.lat) + dy) + '" font-size="11" font-weight="700" fill="' + (c || '#0b2545') + '" paint-order="stroke" stroke="#fff" stroke-width="3">' + t + '</text>',
    ring: (p, c) => '<circle cx="' + X(p.lon) + '" cy="' + Y(p.lat) + '" r="16" fill="none" stroke="' + (c || '#e8893a') + '" stroke-width="3"><animate attributeName="r" values="12;22;12" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;.3;1" dur="1.6s" repeatCount="indefinite"/></circle>',
    tap: (p, c) => { const x = X(p.lon), y = Y(p.lat); return '<g stroke="' + (c || '#e8893a') + '" stroke-width="2.5"><line x1="' + (x - 10) + '" y1="' + y + '" x2="' + (x + 10) + '" y2="' + y + '"/><line x1="' + x + '" y1="' + (y - 10) + '" x2="' + x + '" y2="' + (y + 10) + '"/></g>'; },
    toScales: (p) => {
      const c = '#e8893a';
      return '<line x1="' + (M - 14) + '" x2="' + (W - M + 14) + '" y1="' + Y(p.lat) + '" y2="' + Y(p.lat) + '" stroke="' + c + '" stroke-width="1.5" stroke-dasharray="6 4"/>' +
        '<line y1="' + (M - 14) + '" y2="' + (H - M + 14) + '" x1="' + X(p.lon) + '" x2="' + X(p.lon) + '" stroke="' + c + '" stroke-width="1.5" stroke-dasharray="6 4"/>';
    },
    // a short arc (as swung with dividers) centred on c, radius rNm, crossing point p
    arc: (c, rNm, p) => {
      const r = rNm * K, cx = X(c.lon), cy = Y(c.lat);
      const th = Math.atan2(Y(p.lat) - cy, X(p.lon) - cx), a1 = th - 0.3, a2 = th + 0.3;
      return '<path d="M' + (cx + r * Math.cos(a1)) + ' ' + (cy + r * Math.sin(a1)) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r * Math.cos(a2)) + ' ' + (cy + r * Math.sin(a2)) + '" fill="none" stroke="#0c7c8a" stroke-width="2"/>' +
        '<circle cx="' + X(p.lon) + '" cy="' + Y(p.lat) + '" r="4.5" fill="#0c7c8a"/>';
    }
  };

  /* ================================================================ answer checking */
  const num = (s) => { if (s == null) return null; const n = parseFloat(String(s).trim().replace(',', '.')); return isNaN(n) ? null : n; };
  const near = (v, t, tol) => v != null && Math.abs(v - t) <= tol + 1e-9;
  const angNear = (v, t, tol) => v != null && Math.abs(U.norm180(v - t)) <= tol + 1e-9;
  const timeNum = (s) => { const m = String(s || '').replace(/\D/g, ''); if (m.length < 3) return null; const v = +m.padStart(4, '0'); const hh = Math.floor(v / 100), mm = v % 100; return mm > 59 || hh > 23 ? null : hh * 60 + mm; };
  const LATLON = [{ k: 'lat', pre: '50°', post: '′ N', ph: 'e.g. 09.4' }, { k: 'lon', pre: '001°', post: '′ W', ph: 'e.g. 21.7' }];
  const posCheck = (target, tol) => (v) => {
    const la = num(v.lat), lo = num(v.lon);
    const okLa = near(la, target.lat, tol), okLo = near(lo, target.lon, tol);
    return { ok: okLa && okLo, msg: okLa && !okLo ? 'Latitude ✓. Longitude is off — read it on the TOP or BOTTOM scale (minutes of longitude are shorter than minutes of latitude).' : !okLa && okLo ? 'Longitude ✓. Latitude is off — read it on the LEFT or RIGHT scale.' : 'Not quite. Run a line along the parallel to the side scale for latitude, and along the meridian to the top/bottom scale for longitude.' };
  };
  const VARIN = [{ k: 'v', pre: '', post: '°', ph: 'deg', w: 70 }, { k: 'ew', select: ['W', 'E'] }];
  const varCheck = (v) => { const n = num(v.v); const ok = near(n, Math.abs(VAR), 0.5) && v.ew === (VAR >= 0 ? 'W' : 'E'); return { ok, msg: ok ? '' : 'Read the rose: 2°30′W in 2021, changing 8′E (i.e. getting smaller) each year. Work out the years since 2021 × 8′ and subtract, then round to the nearest degree.' }; };
  const varExplain = () => 'Years since 2021: ' + (YEAR - 2021) + ' × 8′ = ' + (YEAR - 2021) * 8 + '′ less westerly → ' + varText + ' → <b>' + VAR + '°W</b> to the nearest degree.';
  const tideRow = (key, h, springs) => { const r = DIAMONDS[key].rows[h + 6]; return { set: r[0], rate: springs ? r[1] : r[2] }; };

  /* ================================================================ missions */
  const MISSIONS = [
    { id: 'explore', icon: '🔎', title: 'Explore', make: () => ({ intro: 'Tap anywhere on the chart to see its position, the charted depth and the bearing & distance of the nearest landmark. Pinch or use the buttons to zoom; drag to pan.', steps: [] }) },
    {
      id: 'position', icon: '📍', title: 'Read a position',
      make() {
        const f = U.pick(FEATURES.filter((q) => q.id !== 'wreck'));
        return {
          intro: 'Positions are given as latitude (read on the side scales) then longitude (read on the top/bottom scales), to a tenth of a minute.',
          steps: [{
            html: 'What is the position of <b>' + f.name + '</b>? It’s circled on the chart. (Use the dot at the base of the symbol.)',
            focus: f, mark: D.ring(f), inputs: LATLON, check: posCheck(f, 0.15),
            reveal: () => ({ draw: D.toScales(f), text: fmtPos(f) }),
            tip: 'Each minute on the scale is split into 10 small ticks (0.1′). Latitude: run a straight edge horizontally to the LEFT or RIGHT scale. Longitude: vertically to the TOP or BOTTOM scale.'
          }]
        };
      }
    },
    {
      id: 'plot', icon: '✏️', title: 'Plot a position',
      make() {
        const p = randWater(0.6, [1.5, 14]);
        let lm, b, d, q;
        for (let i = 0; i < 200; i++) { lm = U.pick(LANDMARKS); b = U.randInt(0, 359); d = Math.round(U.rand(1.5, 4.5) * 10) / 10; q = move(lm, U.norm360(b + 180), d); if (landDist(q) > 0.4 && inChart(q, 0.8) && !nearRose(q)) break; }
        return {
          intro: 'Plotting is the reverse of reading: find the latitude on the side scale and the longitude on the top/bottom scale, then mark where they cross.',
          steps: [
            { html: 'Plot this position: <b>' + fmtPos(p) + '</b>. Tap the chart where it is, then press Check.', tap: true, check: (v, t) => ({ ok: t && dist(t, p) <= 0.25, msg: t ? 'You are ' + dist(t, p).toFixed(2) + ' M away. Re-check the scales.' : 'Tap the chart first.' }), after: () => D.fix(p, ''), reveal: () => ({ draw: D.toScales(p) + D.fix(p, ''), text: 'Here it is — follow the dashed lines from the scales.' }), tip: 'Zoom in on the scale to count the 0.1′ ticks, then zoom back to the area.' },
            {
              html: 'Now a position from a landmark: <b>' + lm.label + ' bears ' + deg3(b) + 'T, ' + d + ' M</b> from you. Plot your position.',
              tap: true, check: (v, t) => ({ ok: t && dist(t, q) <= 0.3, msg: t ? 'Off by ' + dist(t, q).toFixed(2) + ' M. Remember: the bearing is FROM you TO the landmark — so you lie on the reciprocal (' + deg3(b + 180) + ') from it.' : 'Tap the chart first.' }),
              after: () => D.line(lm, q, { color: '#0c7c8a', w: 1.4, dash: '6 4' }) + D.fix(q, ''),
              reveal: () => ({ draw: D.line(lm, q, { color: '#0c7c8a', w: 1.4 }) + D.fix(q, ''), text: 'Draw the reciprocal ' + deg3(b + 180) + 'T from ' + lm.label + ' and step off ' + d + ' M with the dividers.' }),
              tip: 'Bearing ' + deg3(b) + ' to the landmark means you are on the opposite side: reciprocal = bearing ± 180°.'
            }
          ]
        };
      }
    },
    {
      id: 'distance', icon: '📏', title: 'Distance & time',
      make() {
        let a, b;
        for (let i = 0; i < 300; i++) { [a, b] = U.shuffle(FEATURES.filter((f) => f.id !== 'wreck')).slice(0, 2); const d0 = dist(a, b); if (d0 > 2.5 && d0 < 9.5) break; }
        const d = dist(a, b), v = U.pick([4, 5, 6]);
        return {
          intro: '1 minute of LATITUDE = 1 nautical mile. Open the dividers between the two points, then “walk” them to the latitude scale at about the same latitude.',
          steps: [
            {
              html: 'How far is it from <b>' + a.label + '</b> to <b>' + b.label + '</b>?', focus: a, mark: D.ring(a) + D.ring(b, '#0c7c8a'),
              inputs: [{ k: 'd', post: 'M', ph: 'miles' }], tools: [{ kind: 'dividers', a, b }],
              check: (v0) => ({ ok: near(num(v0.d), d, 0.2), msg: 'Not quite. Use the dividers, then read the span on the LATITUDE scale (side), never the longitude scale.' }),
              reveal: () => ({ draw: D.line(a, b, { color: '#0c7c8a', w: 1.2, dash: '4 4' }), text: d.toFixed(1) + ' M' }),
              tip: 'Each black/white band on the side scale is 1′ = 1 M; the small ticks are 0.1 M.'
            },
            {
              html: 'At <b>' + v + ' knots</b>, how many minutes will the trip take?', inputs: [{ k: 't', post: 'min', ph: 'minutes' }],
              check: (v0) => ({ ok: near(num(v0.t), (d / v) * 60, 3), msg: 'Time (hours) = distance ÷ speed. Then × 60 for minutes.' }),
              reveal: () => ({ text: d.toFixed(1) + ' ÷ ' + v + ' = ' + (d / v).toFixed(2) + ' h ≈ <b>' + Math.round((d / v) * 60) + ' min</b>' })
            }
          ]
        };
      }
    },
    {
      id: 'bearing', icon: '🧭', title: 'Bearings & variation',
      make() {
        let a, b;
        for (let i = 0; i < 300; i++) { [a, b] = U.shuffle(FEATURES.filter((f) => f.id !== 'wreck')).slice(0, 2); const d0 = dist(a, b); if (d0 > 2.5 && d0 < 10) break; }
        const t = bearing(a, b);
        return {
          intro: 'Chart directions are TRUE (°T) — measured against the meridians. Your steering and hand-bearing compasses read MAGNETIC, so you apply variation from the compass rose.',
          steps: [
            {
              html: 'What is the <b>true bearing</b> from <b>' + a.label + '</b> to <b>' + b.label + '</b>? Use the plotter.', mark: D.ring(a) + D.ring(b, '#0c7c8a'),
              inputs: [{ k: 'b', post: '°T', ph: '000' }], tools: [{ kind: 'plotter', a, b }],
              check: (v) => ({ ok: angNear(num(v.b), t, 2), msg: angNear(num(v.b), t + 180, 3) ? 'That’s the reciprocal — you measured from B to A. Check which way the course runs.' : 'Not quite. Line the plotter’s edge on the two points, turn the dial until its grid lines run parallel to the meridians with N up, then read at the index.' }),
              after: () => D.line(a, b, { color: '#0b2545', arrows: 1 }),
              reveal: () => ({ draw: D.line(a, b, { color: '#0b2545', arrows: 1 }), text: deg3(t) + 'T' })
            },
            { html: 'Look at the compass rose. What is the <b>variation for ' + YEAR + '</b>, to the nearest degree?', focus: ROSE, inputs: VARIN, check: varCheck, reveal: () => ({ text: varExplain() }) },
            {
              html: 'So what is that bearing in <b>magnetic</b>?', inputs: [{ k: 'm', post: '°M', ph: '000' }],
              check: (v) => ({ ok: angNear(num(v.m), t + VAR, 1.5), msg: 'True → magnetic: ADD westerly variation (subtract easterly).' }),
              reveal: () => ({ text: deg3(t) + 'T + ' + VAR + '°W = <b>' + deg3(t + VAR) + 'M</b>' })
            },
            {
              html: 'Coming back from ' + b.label + ' to ' + a.label + ': what is the <b>reciprocal</b> true bearing?', inputs: [{ k: 'r', post: '°T', ph: '000' }],
              check: (v) => ({ ok: angNear(num(v.r), t + 180, 2), msg: 'Reciprocal = bearing ± 180°.' }), reveal: () => ({ text: deg3(t + 180) + 'T' })
            }
          ]
        };
      }
    },
    {
      id: 'fix', icon: '🎯', title: 'Three-point fix',
      make() {
        let P, trio;
        for (let i = 0; i < 400; i++) {
          P = randWater(0.8, [2.5, 14]);
          const cand = U.shuffle(LANDMARKS.filter((l) => { const dd = dist(P, l); return dd > 1.2 && dd < 9.5; }));
          if (cand.length < 3) continue;
          trio = cand.slice(0, 3);
          const ang = trio.map((l) => bearing(P, l) % 180).sort((x, y) => x - y);
          const gaps = [ang[1] - ang[0], ang[2] - ang[1], 180 - (ang[2] - ang[0])];
          if (Math.min.apply(null, gaps) >= 30) break; else trio = null;
        }
        if (!trio) trio = LANDMARKS.slice(0, 3);
        const brM = trio.map((l) => Math.round(U.norm360(bearing(P, l) + VAR)));
        const brT = brM.map((m) => U.norm360(m - VAR));
        const time = U.randInt(9, 15) * 60 + U.pick([0, 15, 30, 45]);
        const lines = () => trio.map((l, i) => { const far = move(l, brT[i] + 180, dist(P, l) + 1.6); const near0 = move(l, brT[i] + 180, Math.max(0, dist(P, l) - 1.6)); return D.line(near0, far, { color: '#0c7c8a', w: 1.6 }) + D.text(far, deg3(brT[i]) + 'T', 4, 4, '#0c7c8a'); }).join('');
        return {
          intro: 'At ' + hhmm(time) + ' you take hand-bearing compass bearings: <b>' + trio.map((l, i) => l.label + ' ' + deg3(brM[i]) + 'M').join(' · ') + '</b>. Hand-bearing compasses read magnetic — convert to true before plotting.',
          steps: [
            { html: 'First: the <b>variation for ' + YEAR + '</b> from the compass rose (nearest degree)?', focus: ROSE, inputs: VARIN, check: varCheck, reveal: () => ({ text: varExplain() }) },
            {
              html: 'Convert each bearing to <b>true</b>:', mark: trio.map((l) => D.ring(l, '#0c7c8a')).join(''),
              inputs: trio.map((l, i) => ({ k: 'b' + i, pre: l.label + ' ' + deg3(brM[i]) + 'M →', post: '°T', ph: '000' })),
              check: (v) => { const ok = trio.every((l, i) => angNear(num(v['b' + i]), brT[i], 0.6)); return { ok, msg: 'Magnetic → true: SUBTRACT westerly variation (CADET: Compass ADd East to get True).' }; },
              after: lines, reveal: () => ({ draw: lines(), text: brT.map((b0) => deg3(b0) + 'T').join(' · ') })
            },
            {
              html: 'Each line is drawn from the landmark along the reciprocal of its bearing. <b>Tap the middle of the cocked hat</b> — your fix.',
              focus: P, tap: true, check: (v, t) => ({ ok: t && dist(t, P) <= 0.35, msg: t ? 'You’re ' + dist(t, P).toFixed(2) + ' M from where the lines cross. Zoom in on the small triangle.' : 'Tap the chart first.' }),
              after: () => D.fix(P, hhmm(time)), reveal: () => ({ draw: D.fix(P, hhmm(time)), text: 'The fix is inside the small triangle (the cocked hat).' })
            },
            { html: 'Read the <b>position of your fix</b>.', focus: P, inputs: LATLON, check: posCheck(P, 0.25), reveal: () => ({ draw: D.toScales(P), text: fmtPos(P) }) }
          ]
        };
      }
    },
    {
      id: 'ep', icon: '🔺', title: 'DR & EP',
      make() {
        let F, HT, V, windPort, windFrom, WT, key, h, springs, tide, DR, EP, HW, T0;
        for (let i = 0; i < 600; i++) {
          F = randWater(0.9, [2, 13.5]); HT = U.randInt(0, 359); V = Math.round(U.rand(4.5, 6) * 10) / 10;
          windPort = Math.random() < 0.5; const rel = U.randInt(50, 120); windFrom = U.norm360(windPort ? HT - rel : HT + rel);
          WT = U.norm360(HT + (windPort ? 5 : -5));
          key = dist(F, DIAMONDS.A) < dist(F, DIAMONDS.B) ? 'A' : 'B';
          h = U.randInt(-5, 5); springs = Math.random() < 0.5; tide = tideRow(key, h, springs);
          DR = move(F, WT, V); EP = move(DR, tide.set, tide.rate);
          if (pathClear(F, DR, 0.35) && pathClear(DR, EP, 0.25) && !nearRose(EP) && inChart(EP, 0.8)) break;
        }
        T0 = U.randInt(7 * 4, 16 * 4) * 15; HW = T0 + 30 - h * 60 + U.randInt(-8, 8); // daytime, middle of the hour ≈ HW+h
        const dev = U.pick([-3, -2, -1, 1, 2, 3, 4]);
        const CC = Math.round(U.norm360(HT + VAR - dev));
        HT = U.norm360(CC + dev - VAR); WT = U.norm360(HT + (windPort ? 5 : -5)); DR = move(F, WT, V); EP = move(DR, tide.set, tide.rate);
        const log0 = Math.round(U.rand(1000, 3000) * 10) / 10, log1 = Math.round((log0 + V) * 10) / 10;
        const devTxt = Math.abs(dev) + '°' + (dev > 0 ? 'E' : 'W');
        const cardinal16 = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'][Math.round(windFrom / 22.5) % 16];
        return {
          intro: 'At <b>' + hhmm(T0) + '</b> you fixed your position (plotted ⊙). Steering <b>' + deg3(CC) + 'C</b> at about ' + V + ' kn. Deviation on this heading <b>' + devTxt + '</b>. Wind <b>' + cardinal16 + '</b>, leeway 5°. Log <b>' + log0.toFixed(1) + '</b>. HW Port Saily <b>' + hhmm(HW) + '</b>, <b>' + (springs ? 'springs' : 'neaps') + '</b>. Work out your EP at <b>' + hhmm(T0 + 60) + '</b>.',
          start: () => D.fix(F, hhmm(T0)), focus: F,
          steps: [
            { html: 'Convert the course steered <b>' + deg3(CC) + 'C</b> to <b>true</b> (deviation ' + devTxt + ', variation ' + VAR + '°W).', inputs: [{ k: 't', post: '°T', ph: '000' }], check: (v) => ({ ok: angNear(num(v.t), HT, 0.6), msg: 'Compass → magnetic: add East deviation / subtract West. Magnetic → true: add East / subtract West variation (CADET).' }), reveal: () => ({ text: deg3(CC) + 'C ' + (dev > 0 ? '+ ' : '− ') + Math.abs(dev) + '° dev = ' + deg3(CC + dev) + 'M; − ' + VAR + '° var = <b>' + deg3(HT) + 'T</b>' }) },
            { html: 'The wind is from the <b>' + cardinal16 + '</b> — on your ' + (windPort ? 'port' : 'starboard') + ' side. Leeway 5°. What is your <b>water track</b>?', inputs: [{ k: 'w', post: '°T', ph: '000' }], check: (v) => ({ ok: angNear(num(v.w), WT, 0.6), msg: 'Leeway pushes you DOWNWIND — away from the side the wind comes from.' }), after: () => D.line(F, DR, { color: '#0b2545', arrows: 1 }), reveal: () => ({ draw: D.line(F, DR, { color: '#0b2545', arrows: 1 }), text: 'Wind on the ' + (windPort ? 'port' : 'starboard') + ' side pushes you to ' + (windPort ? 'starboard (+5°)' : 'port (−5°)') + ': <b>' + deg3(WT) + 'T</b>' }) },
            { html: 'At ' + hhmm(T0 + 60) + ' the log reads <b>' + log1.toFixed(1) + '</b>. How far through the water have you gone?', inputs: [{ k: 'd', post: 'M', ph: 'miles' }], check: (v) => ({ ok: near(num(v.d), V, 0.05), msg: 'Distance run = new log reading − old log reading.' }), after: () => D.dr(DR, 'DR', WT), reveal: () => ({ draw: D.dr(DR, 'DR', WT), text: log1.toFixed(1) + ' − ' + log0.toFixed(1) + ' = <b>' + V.toFixed(1) + ' M</b>. The end of the water track is your DR.' }) },
            {
              html: 'Tidal stream for this hour: use diamond <b>◇' + key + '</b> (nearest). HW was ' + hhmm(HW) + ' and the middle of your hour is ' + hhmm(T0 + 30) + '. Give the <b>set and rate</b> (' + (springs ? 'springs' : 'neaps') + ').', focus: DIAMONDS[key],
              inputs: [{ k: 's', pre: 'Set', post: '°T', ph: '000' }, { k: 'r', pre: 'Rate', post: 'kn', ph: '0.0' }],
              check: (v) => ({ ok: angNear(num(v.s), tide.set, 0.6) && near(num(v.r), tide.rate, 0.05), msg: 'Work out how many hours before/after HW the middle of your hour is (nearest whole hour), then read that row of the ◇' + key + ' table — ' + (springs ? 'springs' : 'neaps') + ' column.' }),
              after: () => D.line(DR, EP, { color: '#1f5fd1', arrows: 3 }) + D.ep(EP, hhmm(T0 + 60)) + D.line(F, EP, { color: '#c2410c', arrows: 2, dash: '7 4', w: 1.4 }),
              reveal: () => ({ draw: D.line(DR, EP, { color: '#1f5fd1', arrows: 3 }) + D.ep(EP, hhmm(T0 + 60)), text: hhmm(T0 + 30) + ' is ' + hourLabel(h) + ' → ◇' + key + ' row ' + hourLabel(h) + ': <b>' + deg3(tide.set) + 'T ' + tide.rate.toFixed(1) + ' kn</b>' })
            },
            { html: 'The end of the tide vector is your <b>EP at ' + hhmm(T0 + 60) + '</b> (triangle). What is its position?', focus: EP, inputs: LATLON, check: posCheck(EP, 0.25), reveal: () => ({ draw: D.toScales(EP), text: fmtPos(EP) }) }
          ]
        };
      }
    },
    {
      id: 'cts', icon: '📐', title: 'Course to steer',
      make() {
        let A, B, g, V, key, h, springs, tide, Tend, s, P, CTS, D0, found = false;
        for (let i = 0; i < 800 && !found; i++) {
          A = Math.random() < 0.4 ? FEATURES.find((f) => f.id === 'fairway') : randWater(0.9, [2, 13.5]);
          D0 = U.rand(3.5, 7); B = r01(move(A, U.randInt(0, 359), D0));
          if (!(landDist(B) > 0.6 && inChart(B, 0.8) && !nearRose(B) && pathClear(A, B, 0.45))) continue;
          D0 = dist(A, B); g = bearing(A, B); V = U.pick([5, 5.5, 6]);
          const mid = { lat: (A.lat + B.lat) / 2, lon: (A.lon + B.lon) / 2 };
          key = dist(mid, DIAMONDS.A) < dist(mid, DIAMONDS.B) ? 'A' : 'B';
          h = U.randInt(-5, 5); springs = Math.random() < 0.5; tide = tideRow(key, h, springs);
          const cross = Math.abs(U.norm180(tide.set - g));
          if (tide.rate < 0.5 || cross < 35 || cross > 145) continue; // make the tide really push you sideways
          // 1-hour vector triangle
          const tE = tide.rate * Math.sin(U.rad(tide.set)), tN = tide.rate * Math.cos(U.rad(tide.set));
          const gE = Math.sin(U.rad(g)), gN = Math.cos(U.rad(g));
          const dot = gE * tE + gN * tN, disc = dot * dot - (tide.rate * tide.rate - V * V);
          if (disc < 0) continue;
          s = dot + Math.sqrt(disc);
          Tend = move(A, tide.set, tide.rate); P = move(A, g, s);
          CTS = bearing(Tend, P);
          if (s > 1.5 && pathClear(A, Tend, 0.2) && pathClear(Tend, P, 0.2)) found = true;
        }
        if (!found) return this.make();
        const windFrom = U.randInt(0, 359), rel = U.norm180(windFrom - CTS);
        const windPort = rel < 0, windLabel = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'][Math.round(windFrom / 22.5) % 16];
        const lee = Math.abs(rel) < 15 || Math.abs(rel) > 165 ? 0 : 5;
        const CTSL = U.norm360(CTS + (lee ? (windPort ? -5 : 5) : 0)), CTSM = U.norm360(CTSL + VAR);
        const T0 = U.randInt(7 * 12, 16 * 12) * 5, HW = T0 + 30 - h * 60 + U.randInt(-8, 8); // daytime departure
        const eta = T0 + (D0 / s) * 60;
        // if an hour's run goes past B, the ground track is extended beyond B to meet the arc
        const tri = () => (s > D0 ? D.line(B, P, { color: '#c2410c', w: 1.2, dash: '5 4' }) : '') + D.line(A, Tend, { color: '#1f5fd1', arrows: 3 }) + D.arc(Tend, V, P) + D.line(Tend, P, { color: '#0b2545', arrows: 1 });
        return {
          intro: 'Leave <b>' + fmtPos(A) + '</b> at <b>' + hhmm(T0) + '</b> for <b>' + fmtPos(B) + '</b>. Boat speed <b>' + V + ' kn</b>. HW Port Saily <b>' + hhmm(HW) + '</b>, <b>' + (springs ? 'springs' : 'neaps') + '</b>. Wind <b>' + windLabel + '</b>, leeway ' + (lee ? '5°' : 'negligible (wind ahead/astern)') + '. Find the compass course to steer, your speed over ground and your ETA.',
          start: () => D.fix(A, hhmm(T0)) + D.tap(B, '#c2410c') + D.text(B, 'B', 10, -8, '#c2410c'), focus: A,
          steps: [
            { html: 'Draw the <b>ground track</b> from your start to B (two arrows). What is its true bearing?', tools: [{ kind: 'plotter', a: A, b: B }], inputs: [{ k: 'g', post: '°T', ph: '000' }], check: (v) => ({ ok: angNear(num(v.g), g, 2), msg: 'Measure from the start towards B with the plotter (dial grid parallel to the meridians, N up).' }), after: () => D.line(A, B, { color: '#c2410c', arrows: 2 }), reveal: () => ({ draw: D.line(A, B, { color: '#c2410c', arrows: 2 }), text: deg3(g) + 'T, ' + D0.toFixed(1) + ' M' }) },
            {
              html: 'Tidal stream for the first hour at <b>◇' + key + '</b> — the middle of the hour is ' + hhmm(T0 + 30) + ' (HW ' + hhmm(HW) + '). Set and rate (' + (springs ? 'springs' : 'neaps') + ')?', focus: DIAMONDS[key],
              inputs: [{ k: 's', pre: 'Set', post: '°T', ph: '000' }, { k: 'r', pre: 'Rate', post: 'kn', ph: '0.0' }],
              check: (v) => ({ ok: angNear(num(v.s), tide.set, 0.6) && near(num(v.r), tide.rate, 0.05), msg: 'Nearest whole hour before/after HW, then the ◇' + key + ' row — ' + (springs ? 'springs' : 'neaps') + ' column.' }),
              after: () => D.line(A, Tend, { color: '#1f5fd1', arrows: 3 }), reveal: () => ({ draw: D.line(A, Tend, { color: '#1f5fd1', arrows: 3 }), text: hourLabel(h) + ': <b>' + deg3(tide.set) + 'T ' + tide.rate.toFixed(1) + ' kn</b> — drawn from the start for 1 hour.' })
            },
            {
              html: 'Open the dividers to <b>' + V + ' M</b> (1 hour at boat speed) and swing an arc from the <b>end of the tide vector</b> to cut the ground track. The line from the tide end to the cut is your water track: what is its bearing — the <b>course to steer (°T)</b>?',
              tools: [{ kind: 'arc', draw: () => (s > D0 ? D.line(B, P, { color: '#c2410c', w: 1.2, dash: '5 4' }) : '') + D.arc(Tend, V, P) + D.line(Tend, P, { color: '#0b2545', w: 1.4, dash: '6 4' }) }, { kind: 'plotter', a: Tend, b: P }],
              inputs: [{ k: 'c', post: '°T', ph: '000' }], check: (v) => ({ ok: angNear(num(v.c), CTS, 2), msg: 'Use “Swing the arc”, then measure the line from the tide-vector end to the cut with the plotter.' }),
              after: tri, reveal: () => ({ draw: tri(), text: '<b>' + deg3(CTS) + 'T</b>' })
            },
            lee ? { html: 'Allow for <b>leeway</b>: wind ' + windLabel + ' is on your ' + (windPort ? 'port' : 'starboard') + ' side. Course to steer allowing 5° leeway?', inputs: [{ k: 'l', post: '°T', ph: '000' }], check: (v) => ({ ok: angNear(num(v.l), CTSL, 0.6), msg: 'To counter leeway, steer INTO the wind — towards the side it comes from.' }), reveal: () => ({ text: 'Steer 5° towards the wind: <b>' + deg3(CTSL) + 'T</b>' }) } : null,
            { html: 'Convert to <b>magnetic</b> (variation ' + VAR + '°W) — the course to give the helm.', inputs: [{ k: 'm', post: '°M', ph: '000' }], check: (v) => ({ ok: angNear(num(v.m), CTSM, 0.6), msg: 'True → magnetic: ADD westerly variation.' }), reveal: () => ({ text: deg3(CTSL) + 'T + ' + VAR + '° = <b>' + deg3(CTSM) + 'M</b>' }) },
            { html: '<b>Speed over ground</b>: the distance from your start to the cut on the ground track (1 hour).', tools: [{ kind: 'dividers', a: A, b: P }], inputs: [{ k: 'sog', post: 'kn', ph: '0.0' }], check: (v) => ({ ok: near(num(v.sog), s, 0.25), msg: 'Measure start → cut with the dividers on the latitude scale.' }), reveal: () => ({ text: '<b>' + s.toFixed(1) + ' kn</b>' }) },
            { html: 'B is ' + D0.toFixed(1) + ' M away. At ' + s.toFixed(1) + ' kn over the ground, what is your <b>ETA</b> (24-hour clock)?', inputs: [{ k: 'eta', post: '', ph: 'hhmm' }], check: (v) => ({ ok: (() => { const t = timeNum(v.eta); return t != null && Math.abs(t - eta) <= 4; })(), msg: 'Time = distance ÷ SOG (hours) → minutes, added to the departure time.' }), reveal: () => ({ text: D0.toFixed(1) + ' ÷ ' + s.toFixed(1) + ' = ' + Math.round((D0 / s) * 60) + ' min → <b>' + hhmm(eta) + '</b>' }) }
          ].filter(Boolean)
        };
      }
    }
  ];

  /* ================================================================ render */
  function render(el, params) {
    el.innerHTML =
      '<div class="seg scroll" id="mSeg" style="margin-bottom:10px">' + MISSIONS.map((m) => '<button data-m="' + m.id + '">' + m.icon + ' ' + m.title + '</button>').join('') + '</div>' +
      '<div class="card" id="stepCard"></div>' +
      '<div class="stage chart-stage" id="chartStage" style="aspect-ratio:' + W + '/' + H + ';background:#fbf8ef"><svg id="chartSvg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet" aria-label="Training chart">' +
        '<g id="base">' + buildChart() + '</g><g id="cons"></g><g id="marks"></g><g id="tool"></g></svg></div>' +
      '<div class="row mt1" id="chartBar"><button class="btn secondary small" id="zIn">＋ Zoom</button><button class="btn secondary small" id="zOut">－</button><button class="btn secondary small" id="zFit">Whole chart</button><span class="muted" style="font-size:.8rem">Pinch / scroll to zoom · drag to pan · tap to plot</span></div>' +
      '<details class="card mt2"><summary><b>Tidal diamonds</b> — streams referred to HW Port Saily</summary>' + diamondTables() + '</details>' +
      '<details class="card"><summary><b>How the tools work</b></summary><ul class="mb0 mt1"><li><b>Dividers</b> measure distance: open them between two points, then walk them to the <b>latitude scale</b> (left/right edge) — 1′ of latitude = 1 nautical mile.</li><li><b>Plotter</b> (Portland/Breton type) measures true bearings: lay its edge along the line, rotate the dial until its grid lines run parallel to the meridians with N to the top, read at the index.</li><li>Symbols: ⊙ fix · △ EP · — DR · one arrow = water track, two = ground track, three = tidal stream.</li><li>The chart is fictional and for training only — not for navigation.</li></ul></details>';

    const svg = el.querySelector('#chartSvg');
    const L = { cons: svg.querySelector('#cons'), marks: svg.querySelector('#marks'), tool: svg.querySelector('#tool') };
    const vb = { x: 0, y: 0, w: W, h: H };
    const applyVB = () => svg.setAttribute('viewBox', vb.x.toFixed(1) + ' ' + vb.y.toFixed(1) + ' ' + vb.w.toFixed(1) + ' ' + vb.h.toFixed(1));
    const clampVB = () => { vb.w = U.clamp(vb.w, W / 9, W); vb.h = (vb.w * H) / W; vb.x = U.clamp(vb.x, -40, W - vb.w + 40); vb.y = U.clamp(vb.y, -40, H - vb.h + 40); };
    const zoomAt = (f, cx, cy) => { const nw = U.clamp(vb.w * f, W / 9, W); const k = nw / vb.w; vb.x = cx - (cx - vb.x) * k; vb.y = cy - (cy - vb.y) * k; vb.w = nw; clampVB(); applyVB(); };
    const focusOn = (p, w) => { if (!p) return; const cx = p.x != null ? p.x : X(p.lon), cy = p.y != null ? p.y : Y(p.lat); vb.w = w || W / 2.4; vb.h = (vb.w * H) / W; vb.x = cx - vb.w / 2; vb.y = cy - vb.h / 2; clampVB(); applyVB(); };
    const fit = () => { vb.x = 0; vb.y = 0; vb.w = W; vb.h = H; applyVB(); };
    const toSvg = (cx, cy) => { const pt = svg.createSVGPoint(); pt.x = cx; pt.y = cy; return pt.matrixTransform(svg.getScreenCTM().inverse()); };

    // pointer handling: drag = pan, pinch = zoom, short tap = plot
    const ptrs = new Map(); let gesture = null;
    svg.addEventListener('pointerdown', (e) => {
      svg.setPointerCapture(e.pointerId);
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptrs.size === 1) gesture = { mode: 'pan', sx: e.clientX, sy: e.clientY, vx: vb.x, vy: vb.y, t: Date.now(), moved: false };
      else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; gesture = { mode: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y), w: vb.w, mid: toSvg((a.x + b.x) / 2, (a.y + b.y) / 2), moved: true }; }
    });
    svg.addEventListener('pointermove', (e) => {
      if (!ptrs.has(e.pointerId) || !gesture) return;
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const rect = svg.getBoundingClientRect();
      if (gesture.mode === 'pan' && ptrs.size === 1) {
        const dx = e.clientX - gesture.sx, dy = e.clientY - gesture.sy;
        if (Math.hypot(dx, dy) > 6) gesture.moved = true;
        if (gesture.moved) { const sc = vb.w / rect.width; vb.x = gesture.vx - dx * sc; vb.y = gesture.vy - dy * sc; clampVB(); applyVB(); }
      } else if (gesture.mode === 'pinch' && ptrs.size === 2) {
        const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
        const nw = U.clamp((gesture.w * gesture.d) / d, W / 9, W); const k = nw / vb.w;
        vb.x = gesture.mid.x - (gesture.mid.x - vb.x) * k; vb.y = gesture.mid.y - (gesture.mid.y - vb.y) * k; vb.w = nw; clampVB(); applyVB();
      }
    });
    const endPtr = (e) => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.delete(e.pointerId);
      if (gesture && gesture.mode === 'pan' && !gesture.moved && Date.now() - gesture.t < 600 && e.type === 'pointerup') { const p = toSvg(e.clientX, e.clientY); onTap(fromXY(p.x, p.y)); }
      if (ptrs.size === 0) gesture = null;
      else if (ptrs.size === 1) { const [a] = [...ptrs.values()]; gesture = { mode: 'pan', sx: a.x, sy: a.y, vx: vb.x, vy: vb.y, t: 0, moved: true }; }
    };
    svg.addEventListener('pointerup', endPtr);
    svg.addEventListener('pointercancel', endPtr);
    svg.addEventListener('wheel', (e) => { e.preventDefault(); const p = toSvg(e.clientX, e.clientY); zoomAt(e.deltaY > 0 ? 1.15 : 1 / 1.15, p.x, p.y); }, { passive: false });
    el.querySelector('#zIn').onclick = () => zoomAt(1 / 1.4, vb.x + vb.w / 2, vb.y + vb.h / 2);
    el.querySelector('#zOut').onclick = () => zoomAt(1.4, vb.x + vb.w / 2, vb.y + vb.h / 2);
    el.querySelector('#zFit').onclick = fit;

    /* ---------------- mission state */
    let mission = null, data = null, stepIdx = 0, tries = 0, revealedAny = false, tapPt = null, plotterRot = 0, plotterState = null;
    const card = el.querySelector('#stepCard');

    function onTap(p) {
      if (!mission || mission.id === 'explore') {
        const dpt = depthAt(p);
        let nearest = null; LANDMARKS.forEach((l) => { if (!nearest || dist(p, l) < dist(p, nearest)) nearest = l; });
        L.marks.innerHTML = D.tap(p) + D.text(p, fmtPos(p), 12, -12, '#c2410c');
        card.querySelector('#exploreOut').innerHTML = '<p class="mb0"><b>' + fmtPos(p) + '</b></p><p class="mb0 muted">' +
          (dpt == null ? 'On land.' : dpt < 0 ? 'Drying area (uncovers at low water).' : 'Charted depth ≈ ' + dpt.toFixed(1) + ' m below chart datum.') +
          ' ' + nearest.label + ' bears ' + deg3(bearing(p, nearest)) + 'T, ' + dist(p, nearest).toFixed(1) + ' M.</p>';
        return;
      }
      const st = data.steps[stepIdx];
      if (st && st.tap) { tapPt = p; L.marks.innerHTML = D.tap(p); }
    }

    function startMission(id) {
      mission = MISSIONS.find((m) => m.id === id);
      U.$$('#mSeg button', el).forEach((b) => b.classList.toggle('on', b.dataset.m === id));
      data = mission.make();
      stepIdx = 0; tries = 0; revealedAny = false; tapPt = null;
      L.cons.innerHTML = data.start ? data.start() : '';
      L.marks.innerHTML = ''; L.tool.innerHTML = '';
      if (id === 'explore') {
        card.innerHTML = '<h3 class="mt0">🔎 Explore the chart</h3><p>' + data.intro + '</p><div id="exploreOut" class="note">Tap the chart…</div>';
        fit();
        return;
      }
      if (data.focus) focusOn(data.focus, W / 1.6); else fit();
      renderStep();
    }

    function renderStep() {
      const st = data.steps[stepIdx];
      L.tool.innerHTML = ''; plotterState = null; tapPt = null; L.marks.innerHTML = st && st.mark ? st.mark : '';
      if (!st) return finish();
      tries = 0;
      const inputs = (st.inputs || []).map((inp) => inp.select
        ? '<select data-k="' + inp.k + '" style="width:auto;min-width:64px">' + inp.select.map((o) => '<option>' + o + '</option>').join('') + '</select>'
        : '<label class="row" style="gap:6px;flex-wrap:nowrap">' + (inp.pre ? '<span style="white-space:nowrap">' + inp.pre + '</span>' : '') + '<input type="text" inputmode="decimal" autocomplete="off" data-k="' + inp.k + '" placeholder="' + (inp.ph || '') + '" style="width:' + (inp.w || 96) + 'px">' + (inp.post ? '<span>' + inp.post + '</span>' : '') + '</label>').join('');
      const tools = (st.tools || []).map((t, i) => '<button class="btn secondary small" data-tool="' + i + '">' + (t.kind === 'dividers' ? '📏 Dividers' : t.kind === 'plotter' ? '🧭 Plotter' : '⭕ Swing the arc') + '</button>').join('');
      card.innerHTML =
        '<div class="row between"><h3 class="mb0">' + mission.icon + ' ' + mission.title + '</h3><span class="chip">Step ' + (stepIdx + 1) + '/' + data.steps.length + '</span></div>' +
        (stepIdx === 0 ? '<p class="mt1">' + data.intro + '</p>' : '') +
        '<p class="mt1 mb0"><b>' + (stepIdx + 1) + '.</b> ' + st.html + '</p>' +
        (st.tap ? '<p class="muted mb0" style="font-size:.85rem">Tap the chart to place your mark (zoom in for accuracy), then Check.</p>' : '') +
        (inputs ? '<div class="row mt1" style="gap:10px">' + inputs + '</div>' : '') +
        (tools ? '<div class="row mt1">' + tools + '</div>' : '') +
        '<div id="plotterCtl" class="mt1"></div>' +
        '<div class="row mt1"><button class="btn" id="checkBtn">Check</button><button class="btn ghost" id="revealBtn">Show me</button>' + (st.tip ? '<button class="btn ghost" id="tipBtn">💡 Tip</button>' : '') + '</div>' +
        '<div id="stepFb"></div>';
      if (st.focus) focusOn(st.focus, W / 1.8);
      card.querySelector('#checkBtn').onclick = check;
      card.querySelector('#revealBtn').onclick = reveal;
      const tb = card.querySelector('#tipBtn'); if (tb) tb.onclick = () => fb('note', st.tip);
      card.querySelectorAll('[data-tool]').forEach((b) => { b.onclick = () => useTool(st.tools[+b.dataset.tool]); });
      card.querySelectorAll('input').forEach((i) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); }));
    }

    function fb(kind, html) { card.querySelector('#stepFb').innerHTML = '<div class="' + (kind === 'note' ? 'note' : 'feedback ' + kind) + '">' + html + '</div>'; }
    function values() { const v = {}; card.querySelectorAll('[data-k]').forEach((i) => { v[i.dataset.k] = i.value; }); return v; }

    function check() {
      const st = data.steps[stepIdx];
      const r = st.check(values(), tapPt);
      if (r.ok) {
        if (st.after) L.cons.innerHTML += st.after();
        L.tool.innerHTML = ''; plotterState = null;
        fb('ok', '✓ Correct!' + (st.reveal ? '<span class="detail">' + st.reveal().text + '</span>' : ''));
        card.querySelector('#checkBtn').textContent = stepIdx + 1 < data.steps.length ? 'Next step →' : 'Finish';
        card.querySelector('#checkBtn').onclick = () => { stepIdx++; renderStep(); };
        card.querySelector('#revealBtn').remove();
      } else {
        tries++;
        fb('bad', '✗ ' + r.msg + (tries >= 2 ? '<span class="detail">Stuck? Press <b>Show me</b>.</span>' : ''));
      }
    }
    function reveal() {
      const st = data.steps[stepIdx];
      revealedAny = true;
      const r = st.reveal ? st.reveal() : { text: '' };
      if (r.draw) L.cons.innerHTML += r.draw;
      else if (st.after) L.cons.innerHTML += st.after();
      L.tool.innerHTML = '';
      fb('note', '<b>Answer:</b> ' + r.text);
      card.querySelector('#checkBtn').textContent = stepIdx + 1 < data.steps.length ? 'Next step →' : 'Finish';
      card.querySelector('#checkBtn').onclick = () => { stepIdx++; renderStep(); };
      card.querySelector('#revealBtn').remove();
    }
    function finish() {
      const xp = revealedAny ? 5 : 15;
      S.addXP(xp, mission.title);
      S.recordTrainer('chart', 0);
      if (!revealedAny) U.confetti(40);
      card.innerHTML = '<h3 class="mt0">' + (revealedAny ? '✅ Exercise complete' : '🏆 Perfect — no help needed!') + '</h3><p>' + (revealedAny ? 'Try another one without “Show me” to lock it in.' : 'That’s exam-standard chartwork. Every exercise is randomised — do a few more.') + '</p>' +
        '<div class="row"><button class="btn" id="againBtn">New ' + mission.title.toLowerCase() + ' exercise</button><button class="btn secondary" id="fitBtn">View whole chart</button></div>';
      card.querySelector('#againBtn').onclick = () => startMission(mission.id);
      card.querySelector('#fitBtn').onclick = fit;
    }

    /* ---------------- tools */
    function useTool(t) {
      if (t.kind === 'dividers') return dividers(t.a, t.b);
      if (t.kind === 'plotter') return plotter(t.a, t.b);
      if (t.kind === 'arc') { L.cons.innerHTML += t.draw(); U.toast('Arc swung — now measure the line to the cut with the plotter'); }
    }
    function dividers(a, b) {
      const ax = X(a.lon), ay = Y(a.lat), bx = X(b.lon), by = Y(b.lat);
      const legs = (x1, y1, x2, y2, label, flip) => {
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, len = Math.hypot(x2 - x1, y2 - y1), sg = flip ? -1 : 1;
        const nx = (sg * -(y2 - y1)) / (len || 1), ny = (sg * (x2 - x1)) / (len || 1), hgt = Math.max(40, len * 0.55);
        const hx = mx + nx * hgt, hy = my + ny * hgt;
        return '<g><line x1="' + hx + '" y1="' + hy + '" x2="' + x1 + '" y2="' + y1 + '" stroke="#555" stroke-width="3.5" stroke-linecap="round"/><line x1="' + hx + '" y1="' + hy + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#555" stroke-width="3.5" stroke-linecap="round"/>' +
          '<circle cx="' + hx + '" cy="' + hy + '" r="6" fill="#c9a227" stroke="#555" stroke-width="2"/><circle cx="' + x1 + '" cy="' + y1 + '" r="2.5" fill="#e8893a"/><circle cx="' + x2 + '" cy="' + y2 + '" r="2.5" fill="#e8893a"/>' + (label || '') + '</g>';
      };
      L.tool.innerHTML = legs(ax, ay, bx, by);
      focusOn({ x: (ax + bx) / 2, y: (ay + by) / 2 }, Math.min(W, Math.max(W / 3, Math.hypot(bx - ax, by - ay) * 2.2)));
      const ctl = card.querySelector('#plotterCtl');
      ctl.innerHTML = '<button class="btn secondary small" id="walkBtn">↔ Walk the dividers to the latitude scale</button>';
      ctl.querySelector('#walkBtn').onclick = () => {
        const dnm = dist(a, b), midLat = U.clamp((a.lat + b.lat) / 2, LAT_S + dnm / 2 + 0.1, LAT_N - dnm / 2 - 0.1);
        const sx = M - 7, y1 = Y(midLat + dnm / 2), y2 = Y(midLat - dnm / 2);
        L.tool.innerHTML = legs(sx, y1, sx, y2, '', true) + '<line x1="' + (sx - 12) + '" x2="' + (sx + 30) + '" y1="' + y1 + '" y2="' + y1 + '" stroke="#e8893a" stroke-width="1.5"/><line x1="' + (sx - 12) + '" x2="' + (sx + 30) + '" y1="' + y2 + '" y2="' + y2 + '" stroke="#e8893a" stroke-width="1.5"/>';
        focusOn({ x: sx + 60, y: (y1 + y2) / 2 }, Math.max(W / 4, (Math.abs(y2 - y1) * 1.5 * W) / H));
        ctl.innerHTML = '<p class="muted mb0" style="font-size:.85rem">Count the minutes (bands) and tenths (ticks) between the two orange lines on the scale: 1′ = 1 M.</p>';
      };
    }
    function plotter(a, b) {
      const ax = X(a.lon), ay = Y(a.lat), bx = X(b.lon), by = Y(b.lat);
      const brg = bearing(a, b);
      plotterRot = U.randInt(25, 70) * (Math.random() < 0.5 ? 1 : -1);
      const draw = () => {
        const cx = (ax + bx) / 2, cy = (ay + by) / 2, ang = Math.atan2(by - ay, bx - ax) * 180 / Math.PI; // screen angle of the course line
        const aligned = Math.abs(U.norm180(plotterRot)) < 1.5;
        const reading = U.norm360(brg - plotterRot);
        const R = 44;
        let dial = '';
        for (let d = 0; d < 360; d += 5) { const s = Math.sin(U.rad(d)), c = Math.cos(U.rad(d)), len = d % 10 ? 4 : 7; dial += '<line x1="' + s * R + '" y1="' + (-c * R) + '" x2="' + s * (R - len) + '" y2="' + (-c * (R - len)) + '" stroke="#0b2545" stroke-width=".8"/>'; if (d % 30 === 0) dial += '<text x="' + s * (R - 14) + '" y="' + (-c * (R - 14) + 3) + '" font-size="7.5" text-anchor="middle" fill="#0b2545" font-weight="700">' + String(d).padStart(3, '0') + '</text>'; }
        for (let gx = -30; gx <= 30; gx += 10) dial += '<line x1="' + gx + '" y1="-28" x2="' + gx + '" y2="28" stroke="' + (aligned ? '#179a4c' : '#d62839') + '" stroke-width="' + (gx ? 0.6 : 1.4) + '" opacity=".8"/>';
        dial += '<path d="M0 -30 l-4 8 h8z" fill="' + (aligned ? '#179a4c' : '#d62839') + '"/><text x="0" y="-33" font-size="8" text-anchor="middle" font-weight="800" fill="' + (aligned ? '#179a4c' : '#d62839') + '">N</text>';
        const body = '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + ang + ')"><rect x="-120" y="-48" width="240" height="96" rx="8" fill="rgba(255,255,255,.55)" stroke="#0b2545" stroke-width="1.2"/>' +
          '<line x1="-120" y1="0" x2="120" y2="0" stroke="#0b2545" stroke-width=".6" stroke-dasharray="3 3"/><path d="M78 -6 L92 0 L78 6" fill="none" stroke="#e8893a" stroke-width="2"/></g>';
        const dialG = '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + plotterRot + ')"><circle r="' + R + '" fill="rgba(255,255,255,.85)" stroke="#0b2545" stroke-width="1.2"/>' + dial + '</g>';
        // index mark: where the course direction crosses the dial rim
        const ix = cx + Math.cos(U.rad(ang)) * (R + 6), iy = cy + Math.sin(U.rad(ang)) * (R + 6);
        const idx = '<g><path d="M' + ix + ' ' + iy + ' l' + (Math.cos(U.rad(ang + 150)) * 10) + ' ' + (Math.sin(U.rad(ang + 150)) * 10) + ' M' + ix + ' ' + iy + ' l' + (Math.cos(U.rad(ang - 150)) * 10) + ' ' + (Math.sin(U.rad(ang - 150)) * 10) + '" stroke="#e8893a" stroke-width="3" stroke-linecap="round"/>' +
          '<text x="' + (ix + Math.cos(U.rad(ang)) * 22) + '" y="' + (iy + Math.sin(U.rad(ang)) * 22 + 4) + '" font-size="12" font-weight="800" text-anchor="middle" fill="#e8893a" paint-order="stroke" stroke="#fff" stroke-width="3">' + deg3(reading) + '</text></g>';
        L.tool.innerHTML = D.line(a, b, { color: '#e8893a', w: 1.2, dash: '4 3' }) + body + dialG + idx;
        const ctl = card.querySelector('#plotterCtl');
        if (ctl) {
          const status = ctl.querySelector('#plStatus');
          if (status) status.innerHTML = aligned ? '<span class="chip ok">Grid parallel to the meridians, N up ✓ — read the bearing at the orange index</span>' : '<span class="chip bad">Dial grid not aligned with the meridians yet</span>';
        }
      };
      const ctl = card.querySelector('#plotterCtl');
      ctl.innerHTML = '<div class="slider-row"><label for="plRot">Rotate the plotter’s dial</label><output id="plOut"></output><input type="range" id="plRot" min="-90" max="90" step="0.5" value="' + plotterRot + '"></div><div id="plStatus" class="mt1"></div>' +
        '<div class="row mt1"><button class="btn secondary small" id="plMinus">◀ 0.5°</button><button class="btn secondary small" id="plPlus">0.5° ▶</button></div>';
      const sl = ctl.querySelector('#plRot'), out = ctl.querySelector('#plOut');
      const upd = () => { plotterRot = +sl.value; out.textContent = (plotterRot > 0 ? '+' : '') + plotterRot + '°'; draw(); };
      sl.oninput = upd;
      ctl.querySelector('#plMinus').onclick = () => { sl.value = +sl.value - 0.5; upd(); };
      ctl.querySelector('#plPlus').onclick = () => { sl.value = +sl.value + 0.5; upd(); };
      upd();
      focusOn({ x: (ax + bx) / 2, y: (ay + by) / 2 }, W / 2.2);
    }

    function diamondTables() {
      const head = '<tr><th>Hours</th>' + Object.keys(DIAMONDS).map((k) => '<th colspan="3" style="text-align:center">◇' + k + ' 50°' + fmtMin(DIAMONDS[k].lat) + 'N 001°' + fmtMin(DIAMONDS[k].lon) + 'W</th>').join('') + '</tr>' +
        '<tr><th></th>' + Object.keys(DIAMONDS).map(() => '<th>Dir °T</th><th>Sp kn</th><th>Np kn</th>').join('') + '</tr>';
      let rows = '';
      for (let h = -6; h <= 6; h++) rows += '<tr' + (h === 0 ? ' style="background:var(--sea-soft)"' : '') + '><td><b>' + (h === 0 ? 'HW' : (h < 0 ? 'Before ' : 'After ') + Math.abs(h)) + '</b></td>' + Object.keys(DIAMONDS).map((k) => { const r = DIAMONDS[k].rows[h + 6]; return '<td>' + String(r[0]).padStart(3, '0') + '</td><td>' + r[1].toFixed(1) + '</td><td>' + r[2].toFixed(1) + '</td>'; }).join('') + '</tr>';
      return '<div class="table-wrap mt1"><table>' + head + rows + '</table></div><p class="muted mb0" style="font-size:.85rem">Directions are the way the stream flows TO, in degrees true. Use the row for the whole hour nearest to the middle of the hour you are sailing.</p>';
    }

    el.querySelector('#mSeg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) startMission(b.dataset.m); });
    startMission(params && params.get && params.get('m') ? params.get('m') : 'position');
    return () => {};
  }

  S.registerTrainer({ id: 'chart', icon: '🗺️', title: 'Chart Room', desc: 'Traditional chartwork on a paper chart: positions, dividers, plotter, variation, 3-point fix, DR/EP and course to steer.', render });
})();
