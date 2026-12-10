/* Module 12 — Tides & tidal streams */
Saily.modules.push({
  id: 'tides',
  title: 'Tides & Tidal Streams',
  icon: '🌊',
  syllabus: 'Tidal definitions & datum · tide tables · standard & secondary ports · tidal streams',
  intro: 'Tides decide when you can leave, whether you’ll float, and whether the stream helps or fights you. The exam always has tidal height and stream questions.',
  lessons: [
    {
      id: 'tides-why',
      title: 'Why tides happen: springs & neaps',
      trainer: 'tides',
      cards: [
        {
          t: 'Moon, Sun and the twice-daily tide',
          b: '<p>The Moon’s (and to a lesser extent the Sun’s) gravity creates tides. Around the UK and much of the world there are <b>two high and two low waters a day</b> (semi-diurnal), each cycle about <b>12 h 25 min</b> — so high water is roughly 50 minutes later each day.</p>'
        },
        {
          t: 'Springs and neaps',
          b: '<ul><li><b>Spring tides</b>: Sun and Moon pull in line — around <b>new and full moon</b>. Higher highs, lower lows, <b>bigger range</b>, <b>stronger streams</b>.</li><li><b>Neap tides</b>: Sun and Moon at right angles — around the <b>first and last quarter</b>. Smaller range, weaker streams.</li><li>About <b>7 days</b> from springs to neaps. In the UK, the biggest springs typically arrive a day or two <b>after</b> new/full moon.</li></ul>',
          m: '<b>Springs Spring up high (and drop low) — nothing to do with the season.</b> <b>Neaps = Not Exciting And Pretty Small.</b>'
        },
        {
          t: 'Weather and tides',
          b: '<ul><li><b>High pressure</b> pushes the sea level <b>down</b>; low pressure lets it rise (very roughly 1 cm per hPa).</li><li>Strong winds and storm surges can pile water up or blow it away — actual heights can be well above or below prediction.</li></ul>'
        },
        {
          t: 'Tides around the world',
          b: '<ul><li>Some places have only <b>one</b> high and low a day (diurnal) — e.g. parts of the Gulf of Mexico and South-East Asia — or mixed tides.</li><li>The <b>Mediterranean</b> and <b>Baltic</b> have very small tides; the Channel Islands, Bristol Channel and Bay of Fundy have huge ranges (10 m+).</li><li>The <b>rule of twelfths</b> only works for regular semi-diurnal tides. Always use local tables.</li></ul>'
        }
      ],
      flash: [
        ['When do spring tides occur?', 'Around new and full moon (UK: a day or two after).'],
        ['When do neap tides occur?', 'Around first and last quarter moons.'],
        ['Springs vs neaps — range and stream?', 'Springs: bigger range, stronger streams. Neaps: smaller range, weaker streams.'],
        ['How long is a semi-diurnal tidal cycle?', 'About 12 h 25 min.'],
        ['Effect of high atmospheric pressure on sea level?', 'Lowers it (about 1 cm per hPa).'],
        ['Days between springs and neaps?', 'About 7.']
      ]
    },
    {
      id: 'tides-levels',
      title: 'Tidal levels, depths & heights',
      trainer: 'tides',
      cards: [
        {
          t: 'The tidal levels',
          b: '<dl class="kv"><dt>Chart datum (CD)</dt><dd>reference level for depths on the chart — in the UK about <b>LAT</b></dd><dt>LAT</dt><dd>Lowest Astronomical Tide — lowest predictable level</dd><dt>MLWS / MLWN</dt><dd>Mean Low Water Springs / Neaps</dd><dt>MHWN / MHWS</dt><dd>Mean High Water Neaps / Springs</dd><dt>HAT</dt><dd>Highest Astronomical Tide — highest predictable level</dd></dl><p>Weather can push levels beyond LAT and HAT.</p>',
          fig: 'tideLevels'
        },
        {
          t: 'Depths and heights',
          b: '<ul><li><b>Charted depth</b> (sounding) = depth below chart datum.</li><li><b>Drying height</b> (underlined) = height above chart datum of something that uncovers.</li><li><b>Height of tide</b> = height of the sea surface above chart datum at a given time.</li><li><b>Range</b> = difference between successive high and low waters.</li></ul>'
        },
        {
          t: 'The formulas',
          b: '<ul><li><b>Depth of water = charted depth + height of tide</b></li><li>Over a drying area: <b>depth = height of tide − drying height</b></li><li><b>Clearance under keel = depth of water − draught</b></li><li>Height of tide needed = draught + clearance wanted − charted depth (or + drying height)</li><li><b>Bridge clearance now = charted clearance (above HAT) + (HAT − height of tide)</b></li></ul><p><b>Example:</b> charted depth 1.2 m, height of tide 2.3 m → depth 3.5 m. Draught 1.8 m → 1.7 m under the keel.</p>',
          m: '<b>Depth = chart + tide.</b> Drying: <b>tide − dries</b>.'
        }
      ],
      flash: [
        ['What is chart datum (UK)?', 'The reference level for charted depths — approximately LAT.'],
        ['LAT and HAT?', 'Lowest / Highest Astronomical Tide (predictable extremes).'],
        ['Depth of water = ?', 'Charted depth + height of tide.'],
        ['Rock dries 1.5 m, height of tide 3.4 m — depth over it?', '1.9 m.'],
        ['Charted depth 0.8 m, height of tide 2.0 m, draught 1.5 m — clearance under keel?', '1.3 m.'],
        ['Modern UK charts: bridge clearances measured above…?', 'HAT.'],
        ['What is the range of a tide?', 'The difference between successive HW and LW heights.']
      ]
    },
    {
      id: 'tides-tables',
      title: 'Tide tables, curves & the rule of twelfths',
      trainer: 'tides',
      cards: [
        {
          t: 'Standard port tide tables',
          b: '<p>The almanac gives times and heights of HW and LW for <b>standard ports</b> for every day of the year.</p><ul><li>Check the <b>time zone</b>: UK tables are in UT (GMT) — <b>add 1 hour for BST</b> in summer.</li><li>Work out the <b>range</b> (HW − LW) to decide whether it’s nearer springs or neaps.</li></ul>',
          w: 'Forgetting to add an hour for summer time is one of the most common exam (and real-life) mistakes.'
        },
        {
          t: 'Using the tidal curve',
          b: '<ol><li>On the standard port’s curve diagram, mark the HW height on the top scale and the LW height on the bottom scale; join them with a line.</li><li>Fill in the time boxes under the curve starting with the <b>HW time</b>.</li><li>From your time, go up to the curve (springs, neaps or in between — judge by the range), across to your HW–LW line, then up/down to read the <b>height of tide</b>.</li><li>Reverse it to find the <b>time</b> when the tide reaches a height you need.</li></ol>'
        },
        {
          t: 'Secondary ports',
          b: '<p>Smaller harbours are <b>secondary ports</b>, linked to a standard port. The almanac lists <b>time differences</b> and <b>height differences</b> for HW and LW at springs and neaps. Interpolate between them for today’s tide, apply them to the standard port’s times and heights, then use the <b>standard port’s</b> tidal curve.</p>'
        },
        {
          t: 'The rule of twelfths',
          b: '<p>A quick estimate for a regular ~6-hour rise or fall. In each hour after LW (or HW) the tide changes by:</p><p class="center" style="font-size:1.2rem"><b>1/12 · 2/12 · 3/12 · 3/12 · 2/12 · 1/12</b> of the range</p><p>So after 1 h: 1/12, 2 h: 3/12, 3 h: 6/12 (half), 4 h: 9/12, 5 h: 11/12, 6 h: all of it.</p><p><b>Example:</b> LW 1.0 m, HW 5.8 m, range 4.8 m (1/12 = 0.4 m). Three hours after LW: 1.0 + 6 × 0.4 = <b>3.4 m</b>.</p>',
          m: '<b>1-2-3-3-2-1.</b> The tide moves fastest in the middle hours.',
          w: 'Don’t use it where tides are irregular (e.g. the Solent and Poole have double high waters) — use the almanac curves.'
        }
      ],
      flash: [
        ['UK tide tables are in which time zone?', 'UT (GMT) — add 1 hour for BST.'],
        ['Rule of twelfths sequence?', '1, 2, 3, 3, 2, 1 twelfths of the range per hour.'],
        ['After 3 hours of a 6-hour rise, how much of the range has risen?', 'Half (6/12).'],
        ['LW 0.6 m, HW 3.0 m. Height 2 hours after LW (rule of twelfths)?', 'Range 2.4 m → 3/12 = 0.6 m → 1.2 m.'],
        ['What is a secondary port?', 'A port whose tides are found by applying time and height differences to a standard port.'],
        ['Which tidal curve do you use for a secondary port?', 'The standard port’s curve.'],
        ['Where shouldn’t you use the rule of twelfths?', 'Where tides are irregular (e.g. Solent, Poole — double high waters).']
      ]
    },
    {
      id: 'tides-streams',
      title: 'Tidal streams',
      trainer: 'cts',
      cards: [
        {
          t: 'Set and rate',
          b: '<p>A <b>tidal stream</b> is the horizontal flow of water. <b>Set</b> = the direction it flows <b>towards</b>. <b>Rate</b> (drift) = its speed in knots.</p>',
          m: '<b>Wind blows FROM, tide flows TO.</b> A south-westerly wind blows from the SW; a stream setting 225° flows towards the SW.'
        },
        {
          t: 'Tidal diamonds',
          b: '<p>A magenta diamond with a letter on the chart refers to a table showing, for each hour from <b>6 hours before to 6 hours after HW</b> at a named standard port:</p><ul><li>the <b>direction</b> (°True, the way the stream flows)</li><li>the <b>spring rate</b> and <b>neap rate</b> in knots.</li></ul><p>Work out how many hours before/after HW you are, then read the line.</p>'
        },
        {
          t: 'Tidal stream atlases',
          b: '<p>One chartlet per hour relative to HW at a standard port, with arrows showing direction. The numbers by each arrow give rates in <b>tenths of a knot</b>, <b>neaps first, springs second</b>: “<b>12,24</b>” = 1.2 kn at neaps, 2.4 kn at springs.</p><p>For days in between, interpolate using today’s range (the atlas has a “computation of rates” graph), or simply use the nearer of springs/neaps for a quick estimate.</p>'
        },
        {
          t: 'Using the stream — and wind against tide',
          b: '<ul><li>Plan to have the stream <b>with you</b> — 2 knots of fair tide on a 5-knot boat is a 40% speed boost.</li><li>Headlands concentrate streams into <b>tidal races</b> and <b>overfalls</b>; some passages are <b>tidal gates</b> you must time.</li><li><b>Wind against tide</b> (wind blowing opposite to the stream) builds short, steep, dangerous seas — avoid it, especially off headlands.</li></ul>',
          w: 'Wind against tide off a headland at springs can be dangerous for a small yacht even in moderate winds.'
        }
      ],
      flash: [
        ['What is the “set” of a tidal stream?', 'The direction it flows towards.'],
        ['Tidal diamond tables give…?', 'Direction (°T) and spring/neap rates for each hour from HW−6 to HW+6 at a standard port.'],
        ['Atlas figures “08,15” mean?', '0.8 kn at neaps, 1.5 kn at springs.'],
        ['What happens with wind against tide?', 'Short, steep, dangerous seas.'],
        ['What is a tidal gate?', 'A passage where you must time your transit with the stream.'],
        ['Stream directions on diamonds are given in…?', 'Degrees True — the direction the water flows towards.']
      ]
    }
  ]
});
