/* Module 8 — Buoyage & lights (RYA syllabus: Visual aids to navigation, IALA buoyage within Pilotage) */
Saily.modules.push({
  id: 'buoyage',
  title: 'Buoyage & Lighthouses',
  icon: '🛟',
  syllabus: 'IALA buoyage (Regions A & B) · light characteristics · lighthouses',
  intro: 'Buoys are the road signs of the sea. Colour, shape, topmark and light all say the same thing — learn all four so you can read a buoy by day, at night or from far away. Sailing around the world? You must know BOTH regions.',
  lessons: [
    {
      id: 'buoy-regions',
      title: 'IALA Region A vs Region B',
      trainer: 'buoys',
      cards: [
        {
          t: 'Two regions, one big difference',
          b: '<p>Since 1980 the world uses one IALA buoyage system with two regions. <b>Only the lateral (channel) marks differ</b> — cardinal, isolated danger, safe water, special and wreck marks are the same everywhere.</p><ul><li><b>Region A</b>: port-hand marks are <span class="red">RED</span>, starboard-hand marks are <span class="green">GREEN</span>.</li><li><b>Region B</b>: the colours are swapped — port-hand <span class="green">GREEN</span>, starboard-hand <span class="red">RED</span>. Shapes stay the same (port = can, starboard = cone).</li></ul>',
          m: 'Region A: <b>“Is there any red PORT LEFT?”</b> · Region B: <b>“Red Right Returning.”</b>'
        },
        {
          t: 'Where is each region?',
          b: '<p><b>Region B</b>: North, Central and South America (USA incl. Alaska & Hawaii, Canada, Mexico, the Caribbean — e.g. Bahamas, Cuba, Puerto Rico, Jamaica — Brazil, Argentina, Chile…), plus <b>Japan, South Korea, the Philippines and Taiwan</b>.</p><p><b>Region A</b>: everywhere else — Europe (incl. UK & Mediterranean), Africa, the Middle East, India, most of Asia, Australia, New Zealand and most Pacific islands. Exceptions to remember: <b>Greenland and Guam use Region A</b>.</p>',
          w: 'Crossing the Atlantic from Europe to the Caribbean you switch from A to B. Always check the buoyage note on the chart / in the pilot book for where you are.'
        },
        {
          t: 'Direction of buoyage',
          b: '<p>Lateral marks are named as if you are <b>coming in from the sea</b> — entering harbour, going up a river or estuary. Leaving harbour, everything is reversed (red is then on your starboard side in Region A).</p><p>Along a coast, the authorities set the direction; where it isn’t obvious, the chart shows it with a special magenta arrow symbol.</p>',
          m: 'Lateral marks always assume you’re <b>going home from the sea</b>.'
        }
      ],
      flash: [
        ['Region A port-hand mark colour?', 'Red (can-shaped).'],
        ['Region B port-hand mark colour?', 'Green (can-shaped).'],
        ['Region B memory aid?', '“Red Right Returning” — red marks on your right (starboard) when returning from sea.'],
        ['Which marks differ between Region A and B?', 'Only lateral marks (and preferred channel marks). All others are the same.'],
        ['Is the USA Region A or B?', 'Region B.'],
        ['Is the Mediterranean Region A or B?', 'Region A.'],
        ['Are Japan and the Philippines A or B?', 'Region B.'],
        ['What is the conventional direction of buoyage?', 'From seaward into harbour / up river.']
      ]
    },
    {
      id: 'buoy-lateral',
      title: 'Lateral & preferred channel marks',
      trainer: 'buoys',
      cards: [
        {
          t: 'Region A lateral marks',
          b: '<ul><li><b>Port-hand</b>: <span class="red">red</span>, <b>can</b> (cylinder) shape or red can topmark; light (if any) <span class="red">red</span>, any rhythm except Fl(2+1).</li><li><b>Starboard-hand</b>: <span class="green">green</span>, <b>cone</b> shape or green cone topmark (point up); light <span class="green">green</span>.</li></ul><p>Entering harbour: leave red cans to <b>port</b> (your left), green cones to <b>starboard</b>.</p>',
          fig: 'lateralA'
        },
        {
          t: 'Region B lateral marks',
          b: '<ul><li><b>Port-hand</b>: <span class="green">green</span> can; green light.</li><li><b>Starboard-hand</b>: <span class="red">red</span> cone; red light.</li></ul><p>In the USA, marks are also <b>numbered</b> from seaward: red marks even numbers, green marks odd numbers.</p>',
          fig: 'lateralB'
        },
        {
          t: 'Preferred channel marks',
          b: '<p>Where a channel splits, the mark shows the <b>preferred (main) channel</b>. It has the shape and main colour of the lateral mark for the <b>main</b> channel, with a horizontal band of the other colour. Light: composite group flashing <b>Fl(2+1)</b> in the main colour.</p><p>Region A:</p><ul><li><b>Preferred channel to starboard</b> = modified port mark: <span class="red">red</span> can with a <span class="green">green</span> band, Fl(2+1) R.</li><li><b>Preferred channel to port</b> = modified starboard mark: <span class="green">green</span> cone with a <span class="red">red</span> band, Fl(2+1) G.</li></ul><p>Region B swaps the colours (shapes the same).</p>',
          fig: 'prefChannel',
          m: 'Treat it as the mark its <b>main colour and shape</b> say it is — that keeps you in the main channel.'
        }
      ],
      flash: [
        ['Region A starboard-hand mark: colour, shape, topmark?', 'Green, conical, green cone point-up.'],
        ['Region A port-hand mark: colour, shape, topmark?', 'Red, can (cylindrical), red can.'],
        ['Which light rhythm is reserved for preferred channel marks?', 'Fl(2+1) — composite group flashing.'],
        ['Region A: red can with a green band means?', 'Preferred channel to starboard (treat as a port-hand mark).'],
        ['USA buoy numbering?', 'Red = even numbers, green = odd numbers, increasing from seaward.'],
        ['Leaving harbour in Region A, which side do red marks go?', 'On your starboard side (the direction is reversed).']
      ]
    },
    {
      id: 'buoy-cardinal',
      title: 'Cardinal marks',
      trainer: 'buoys',
      cards: [
        {
          t: 'What a cardinal mark tells you',
          b: '<p>A cardinal mark is placed <b>north, east, south or west of a danger</b>. The <b>safe water is on the named side</b> — pass to the <b>north</b> of a north cardinal, to the <b>east</b> of an east cardinal, and so on.</p><p>All cardinals are <b>black and yellow</b> with two black cone topmarks, and white lights.</p>',
          fig: 'cardinals'
        },
        {
          t: 'Topmarks & colours',
          b: '<div class="table-wrap"><table><tr><th>Mark</th><th>Topmark (2 cones)</th><th>Colours (top→bottom)</th></tr><tr><td><b>North</b></td><td>both point <b>up</b> ▲▲</td><td>black over yellow</td></tr><tr><td><b>East</b></td><td>points <b>apart</b> (base to base) ▲▼</td><td>black-yellow-black</td></tr><tr><td><b>South</b></td><td>both point <b>down</b> ▼▼</td><td>yellow over black</td></tr><tr><td><b>West</b></td><td>points <b>together</b> ▼▲</td><td>yellow-black-yellow</td></tr></table></div>',
          m: '<b>The cones point to where the black is.</b> North = up, South = down. <b>East = Egg</b> (base to base). <b>West = Wine glass / Wasp Waist</b> (points together).'
        },
        {
          t: 'Cardinal lights — the clock face',
          b: '<div class="table-wrap"><table><tr><th>Mark</th><th>Very quick (VQ)</th><th>Quick (Q)</th></tr><tr><td>North</td><td>VQ continuous</td><td>Q continuous</td></tr><tr><td>East</td><td>VQ(3) 5s</td><td>Q(3) 10s</td></tr><tr><td>South</td><td>VQ(6) + LFl 10s</td><td>Q(6) + LFl 15s</td></tr><tr><td>West</td><td>VQ(9) 10s</td><td>Q(9) 15s</td></tr></table></div><p>All white. Q ≈ 60 flashes a minute, VQ ≈ 120. South adds a <b>long flash</b> so its 6 can’t be mistaken for 3 or 9.</p>',
          m: '<b>Think of a clock: East = 3 o’clock, South = 6, West = 9, North = 12 (continuous).</b>'
        }
      ],
      flash: [
        ['North cardinal topmark?', 'Two black cones, both pointing up.'],
        ['South cardinal topmark?', 'Two black cones, both pointing down.'],
        ['East cardinal topmark?', 'Two cones base to base (points apart) — “egg”.'],
        ['West cardinal topmark?', 'Two cones point to point — “wine glass/waist”.'],
        ['Where do you pass a west cardinal?', 'To the west of it.'],
        ['East cardinal colours?', 'Black with a yellow band (black-yellow-black).'],
        ['East cardinal light?', 'VQ(3) 5s or Q(3) 10s, white.'],
        ['South cardinal light?', 'VQ(6)+LFl 10s or Q(6)+LFl 15s.'],
        ['West cardinal light?', 'VQ(9) 10s or Q(9) 15s.'],
        ['North cardinal light?', 'Continuous VQ or Q.'],
        ['Why does the south cardinal have a long flash?', 'So the 6 flashes aren’t confused with 3 (east) or 9 (west).']
      ]
    },
    {
      id: 'buoy-other',
      title: 'Isolated danger, safe water, special & wreck marks',
      trainer: 'buoys',
      cards: [
        {
          t: 'The other four marks',
          b: '<dl class="kv"><dt>Isolated danger</dt><dd><b>Black with red band(s)</b>, topmark <b>two black balls</b>, light white <b>Fl(2)</b>. Sits on a small danger with navigable water all around — give it a good berth.</dd><dt>Safe water</dt><dd><b>Red and white vertical stripes</b>, topmark <b>one red ball</b>, light white <b>Iso, Oc, LFl 10s or Mo(A)</b>. Landfall or mid-channel — safe water all round.</dd><dt>Special mark</dt><dd><b>Yellow</b>, topmark <b>yellow X</b>, yellow light. Marks something special: spoil ground, racing mark, water-ski area, outfall, cable, data buoy. Not a navigation danger in itself — check the chart.</dd><dt>Emergency wreck</dt><dd><b>Blue and yellow vertical stripes</b>, topmark <b>yellow upright cross (+)</b>, light alternating <b>blue and yellow</b> (Bu 1s, Y 1s). Marks a <b>new wreck</b> until permanent marks are laid.</dd></dl>',
          fig: 'otherMarks',
          m: '<b>Isolated danger: 2 balls, 2 flashes.</b> · <b>Safe water: 1 red ball, red & white “candy stripes” — all is well.</b> · Wreck buoy: <b>the only mark with blue.</b>'
        },
        {
          t: 'Putting it all together',
          b: '<p>To identify any mark, check in this order:</p><ol><li><b>Topmark</b> — the quickest giveaway.</li><li><b>Colour</b> and pattern (bands or stripes).</li><li><b>Shape</b> — can, cone, pillar, spar, sphere.</li><li><b>Light</b> — colour and rhythm (at night it’s all you have).</li></ol><p>Then ask: “Which side do I pass, and where is the danger?”</p>'
        }
      ],
      flash: [
        ['Isolated danger mark: colours, topmark, light?', 'Black with red bands; two black balls; Fl(2) white.'],
        ['Safe water mark: colours, topmark, light?', 'Red & white vertical stripes; one red ball; Iso, Oc, LFl 10s or Mo(A).'],
        ['Special mark: colour, topmark?', 'Yellow, yellow X.'],
        ['Emergency wreck marking buoy?', 'Blue & yellow vertical stripes, yellow upright cross, alternating blue/yellow light.'],
        ['Only buoy that uses blue?', 'The emergency wreck marking buoy.'],
        ['Is a special mark a danger?', 'Not in itself — it marks a special area or feature; check the chart.']
      ]
    },
    {
      id: 'buoy-lights',
      title: 'Light characteristics & lighthouses',
      trainer: 'buoys',
      cards: [
        {
          t: 'Light rhythms',
          b: '<dl class="kv"><dt>F</dt><dd>Fixed — steady (not used on IALA buoys)</dd><dt>Fl</dt><dd>Flashing — light shorter than dark</dd><dt>LFl</dt><dd>Long flash — 2 seconds or more</dd><dt>Fl(3)</dt><dd>Group flashing — 3 flashes then dark</dd><dt>Fl(2+1)</dt><dd>Composite group — 2 flashes, pause, 1 flash</dd><dt>Q</dt><dd>Quick — about 60 a minute</dd><dt>VQ</dt><dd>Very quick — about 120 a minute</dd><dt>Iso</dt><dd>Isophase — equal light and dark</dd><dt>Oc</dt><dd>Occulting — light longer than dark (mostly on, short eclipses)</dd><dt>Al</dt><dd>Alternating colours, e.g. Al WR</dd><dt>Mo(A)</dt><dd>Morse code letter A (· —)</dd></dl>',
          m: '<b>Flashing = mostly dark. Occulting = mostly light. Isophase = Equal.</b>'
        },
        {
          t: 'Reading a chart light description',
          b: '<p>Example: <code>Fl(3) G 10s 15m 5M</code></p><ul><li><b>Fl(3)</b> — group of 3 flashes</li><li><b>G</b> — green (no letter = white)</li><li><b>10s</b> — the whole pattern repeats every 10 seconds (the period)</li><li><b>15m</b> — height of the light (on UK charts above MHWS)</li><li><b>5M</b> — nominal range 5 nautical miles</li></ul><p>To identify a light, time the period with a stopwatch from the start of one sequence to the start of the next.</p>'
        },
        {
          t: 'Lighthouses, sectors & leading lights',
          b: '<ul><li>Each lighthouse has a unique characteristic in the almanac / list of lights so you can identify it at night.</li><li><b>Sectored lights</b> show different colours in different directions: commonly <b>white</b> in the safe channel, <span class="red">red</span> and <span class="green">green</span> either side warning you’re off track. The chart shows the sector limits (bearings are given <b>from seaward</b>, towards the light).</li><li><b>Leading lights</b>: two lights that line up (front lower, rear higher) to lead you along a safe track.</li></ul>'
        },
        {
          t: 'Harbour traffic signals',
          b: '<p>Many ports use the International Port Traffic Signals — vertical rows of three lights:</p><ul><li><b>Three flashing reds</b> — serious emergency: all vessels stop or divert as instructed.</li><li><b>Three fixed (or slow occulting) reds</b> — vessels shall <b>not</b> proceed.</li><li><b>Green lights</b> — vessels may proceed (check the almanac for one-way / two-way meanings).</li></ul><p>An extra light beside the main ones can exempt small craft that can safely navigate outside the main channel. Always check the port’s entry in the almanac.</p>'
        }
      ],
      flash: [
        ['Fl vs Oc?', 'Flashing: light shorter than dark. Occulting: light longer than dark.'],
        ['What does Iso mean?', 'Isophase: equal periods of light and dark.'],
        ['Q vs VQ flash rate?', 'Q ≈ 60/min, VQ ≈ 120/min.'],
        ['LFl means?', 'Long flash — at least 2 seconds.'],
        ['In “Fl(3) G 10s 15m 5M”, what is 10s?', 'The period — time for the whole sequence to repeat.'],
        ['In “Fl(3) G 10s 15m 5M”, what is 5M?', 'Nominal range: 5 nautical miles.'],
        ['On UK charts, light heights are measured above…?', 'MHWS (Mean High Water Springs).'],
        ['Three fixed red lights vertical at a harbour entrance?', 'Vessels shall not proceed.']
      ]
    }
  ]
});
