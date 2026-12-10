/* Modules 9–11 — Charts & position, Compass, Chartwork */
Saily.modules.push({
  id: 'charts',
  title: 'Charts, Position & Electronics',
  icon: '🗺️',
  syllabus: 'Position, course & speed · charts & publications · drawing instruments · GPS, plotters & AIS',
  intro: 'Before you can plot anything you need to speak the chart’s language: latitude and longitude, miles and knots, depths and dangers.',
  lessons: [
    {
      id: 'charts-position',
      trainer: 'chart',
      title: 'Latitude, longitude, miles & knots',
      cards: [
        {
          t: 'Latitude and longitude',
          b: '<ul><li><b>Latitude</b> — degrees <b>north or south</b> of the equator (0° to 90°). Lines of latitude run east–west.</li><li><b>Longitude</b> — degrees <b>east or west</b> of the Greenwich meridian (0° to 180°). Meridians run north–south.</li><li>1° = 60 minutes (′); minutes are given in decimals: <b>50°12′.4N 001°23′.7W</b>. Latitude is always written first.</li></ul>',
          m: '<b>LATitude = ladder rungs</b> (flat lines you climb up and down). <b>LONGitude = long lines</b> from pole to pole.'
        },
        {
          t: 'The nautical mile and the knot',
          b: '<ul><li>1 <b>nautical mile</b> (M) = 1 minute of latitude ≈ <b>1852 m</b>. A cable = 0.1 M.</li><li>1 <b>knot</b> = 1 nautical mile per hour.</li><li>On a chart, measure distance on the <b>latitude scale</b> (left/right edges) level with where you are measuring — <b>never</b> on the longitude scale (top/bottom), which changes with latitude.</li></ul>',
          m: '<b>Miles on the side, never on the top.</b>',
          w: 'Speed × time = distance: 6 knots for 30 minutes = 3 miles.'
        },
        {
          t: 'Directions: true bearings',
          b: '<p>Directions are given as <b>three-figure bearings</b> clockwise from north: 000° north, 090° east, 180° south, 270° west. On a chart they are measured from <b>true north</b> (°T) — the meridians.</p><p><b>Course</b> = the direction the boat is steered. <b>Heading</b> = direction the bow points at a moment. <b>Track</b> = the path actually followed. <b>COG/SOG</b> = course and speed over the ground (from GPS).</p>'
        }
      ],
      flash: [
        ['What is latitude?', 'Angular distance north or south of the equator (0–90°).'],
        ['What is longitude?', 'Angular distance east or west of the Greenwich meridian (0–180°).'],
        ['1 nautical mile equals…?', '1 minute of latitude ≈ 1852 m.'],
        ['Where do you measure distance on a chart?', 'On the latitude scale at the side, level with the area measured.'],
        ['1 knot is…?', '1 nautical mile per hour.'],
        ['5 knots for 1 hour 12 minutes = ?', '6 miles.'],
        ['Which is written first: lat or long?', 'Latitude.']
      ]
    },
    {
      id: 'charts-reading',
      trainer: 'chart',
      title: 'Reading a chart',
      cards: [
        {
          t: 'Chart basics',
          b: '<ul><li>Most charts use the <b>Mercator</b> projection — straight lines are constant bearings.</li><li><b>Large scale</b> (e.g. 1:25,000) = small area, lots of detail — use for harbours and pilotage. <b>Small scale</b> = big area, less detail.</li><li>Check the <b>title block</b>: units (metres), chart datum, horizontal datum (WGS84 matches GPS; older charts may need a correction), survey dates.</li><li>Charts are corrected from <b>Notices to Mariners</b>; corrections are logged in the bottom-left margin.</li></ul>'
        },
        {
          t: 'Depths, heights and colours',
          b: '<ul><li><b>Soundings</b> = depths below <b>chart datum</b> (roughly the lowest tide). 3₅ = 3.5 m.</li><li><b>Drying heights</b> are <u>underlined</u> — height <b>above</b> chart datum of rocks/sand that uncover at low tide.</li><li>Heights of lights and land are above MHWS; bridge/cable clearances on modern UK charts above <b>HAT</b>.</li><li>Colours: land = buff/yellow, drying areas = green, shallow water = blue, deeper = white. Information about lights and buoys is printed in <b>magenta</b>.</li></ul>',
          fig: 'chartDangers'
        },
        {
          t: 'Nautical publications',
          b: '<ul><li><b>Almanac</b> (e.g. Reeds; the RYA Training Almanac in the exam) — tide tables & curves, tidal stream info, lights, waypoints, harbour details, signals, radio.</li><li><b>Pilot books / sailing directions</b> — harbour approaches, hazards, local knowledge.</li><li><b>Tidal stream atlas</b> — hourly stream arrows for an area.</li><li><b>List of Lights</b>, <b>Notices to Mariners</b> (chart corrections).</li></ul>'
        },
        {
          t: 'Drawing instruments',
          b: '<ul><li><b>Portland / Breton-type plotter</b> — a protractor and ruler in one. Lay the edge along the line, turn the dial until its grid lines up with the meridians (N to the top), read the true bearing at the index.</li><li><b>Parallel rules</b> — walk a bearing across from the compass rose.</li><li><b>Dividers</b> — measure distances against the latitude scale; open and close them with one hand.</li><li>Soft <b>2B pencil</b>, rubber, notebook. Label everything with <b>time and log reading</b>.</li></ul>'
        }
      ],
      flash: [
        ['What is a sounding?', 'Depth below chart datum.'],
        ['What does an underlined figure on a chart mean?', 'A drying height — height above chart datum.'],
        ['Large-scale chart means…?', 'Small area, lots of detail.'],
        ['What colour is used on charts for drying areas?', 'Green.'],
        ['How are charts kept up to date?', 'Notices to Mariners (corrections noted bottom-left).'],
        ['What does a Portland/Breton plotter do?', 'Measures and draws true bearings/courses (protractor + ruler).']
      ]
    },
    {
      id: 'charts-electronics',
      title: 'GPS, chart plotters & AIS',
      cards: [
        {
          t: 'GPS and chart plotters',
          b: '<ul><li>Satellite positions (GPS, Galileo…) are accurate to a few metres — but the <b>chart</b> under you may be based on old surveys and be less accurate.</li><li>Zoom in! On a small-scale view a plotter can <b>hide</b> rocks and buoys.</li><li><b>Waypoints</b>: double-check every lat/long you enter; don’t put a waypoint on a buoy (you might hit it) and check the route between waypoints doesn’t cross land or dangers.</li><li>Useful data: <b>COG/SOG</b>, <b>BTW/DTW</b> (bearing and distance to waypoint), <b>XTE</b> (cross-track error = how far off the planned line you are).</li></ul>'
        },
        {
          t: 'Keep an independent check',
          b: '<p>Electronics fail — power loss, water ingress, satellite jamming. Keep a <b>written log</b> with position, course, speed and log reading at least hourly, and regularly <b>confirm your position by an independent method</b>: compass bearings, transits, depth soundings.</p>',
          m: '<b>The plotter knows where you are — it doesn’t know where the rocks are as well as you think.</b>'
        },
        {
          t: 'AIS and radar reflectors',
          b: '<ul><li><b>AIS</b> (Automatic Identification System): ships broadcast identity, position, course and speed. Your plotter can show <b>CPA</b> (closest point of approach) and <b>TCPA</b> (time to it). Class A = ships, Class B = small craft. A receive-only set does <b>not</b> make you visible.</li><li>Not every vessel has AIS — keep looking out!</li><li><b>Radar reflector</b>: SOLAS V says fit one “if practicable” — the biggest you can, as high as possible, so ships’ radar sees you.</li></ul>'
        }
      ],
      flash: [
        ['What is XTE?', 'Cross-track error — distance off the planned track line.'],
        ['What is CPA on AIS?', 'Closest point of approach of another vessel.'],
        ['Does an AIS receiver make your boat visible to ships?', 'No — only a transponder (transmitter) does.'],
        ['Why zoom in on a chart plotter?', 'Small-scale views can hide dangers.'],
        ['How often should you write your position in the log?', 'At least hourly (and at every course change).']
      ]
    }
  ]
});

Saily.modules.push({
  id: 'compass',
  title: 'The Compass',
  icon: '🧭',
  syllabus: 'Variation, deviation, hand-bearing compass, compass ↔ true conversion',
  intro: 'The chart speaks TRUE; your compass speaks COMPASS. Two corrections — variation and deviation — translate between them. This is guaranteed exam material.',
  lessons: [
    {
      id: 'compass-errors',
      title: 'Variation & deviation',
      trainer: 'cts',
      cards: [
        {
          t: 'Three norths',
          b: '<ul><li><b>True north</b> — the geographic North Pole. Charts are drawn to true north.</li><li><b>Magnetic north</b> — where a compass points with no local interference. It moves slowly.</li><li><b>Compass north</b> — where <i>your</i> boat’s compass actually points, disturbed by the boat’s own magnetism.</li></ul>'
        },
        {
          t: 'Variation',
          b: '<p><b>Variation</b> is the angle between true and magnetic north. It depends on <b>where</b> you are and changes slowly <b>year by year</b>.</p><p>Find it on the chart’s <b>compass rose</b>, e.g. <code>3°25′W 2015 (8′E)</code> means 3°25′ West in 2015, decreasing by 8′ each year. In 2025 (10 years later): 3°25′ − 80′ = <b>2°05′W</b>.</p><p>Variation can be West or East — in parts of the world it is large (e.g. well over 10°), so always check the rose for where you are.</p>'
        },
        {
          t: 'Deviation',
          b: '<p><b>Deviation</b> is the compass error caused by the <b>boat’s own</b> magnetic fields — engine, steel, speakers, electronics. It <b>changes with the boat’s heading</b>.</p><p>It’s found by “swinging the compass” and recorded on a <b>deviation card</b> (deviation for each heading). Keep phones, tins and knives away from the steering compass!</p>'
        },
        {
          t: 'Converting True ↔ Magnetic ↔ Compass',
          b: '<p>Write the ladder <b>T – V – M – D – C</b> and work down or up:</p><ul><li><b>Down</b> (true from the chart → what to steer): <b>add West, subtract East</b>.</li><li><b>Up</b> (compass bearing → true for the chart): <b>add East, subtract West</b>.</li></ul><p><b>Example:</b> True course 090°T, variation 4°W, deviation 2°E → Magnetic 094°M → Compass 092°C.</p>',
          fig: 'compassLadder',
          m: '<b>“True Virgins Make Dull Companions — Add Whisky”</b> (going down, add West). Going up: <b>CADET</b> — <b>C</b>ompass <b>AD</b>d <b>E</b>ast = <b>T</b>rue. And: <b>Error West, compass Best (bigger); Error East, compass Least (smaller).</b>'
        },
        {
          t: 'Hand-bearing compass',
          b: '<p>Used to take bearings of landmarks and buoys for a fix, and to check bearings of other ships for risk of collision. Use it away from steel and electronics so deviation can be ignored. Its readings are <b>magnetic</b> — <b>apply variation</b> to convert to true before plotting.</p>'
        }
      ],
      flash: [
        ['What is variation?', 'Angle between true and magnetic north — depends on location and year.'],
        ['What is deviation?', 'Compass error caused by the boat’s own magnetism — changes with heading.'],
        ['Where do you find variation?', 'On the chart’s compass rose (with annual change).'],
        ['Where do you find deviation?', 'On the boat’s deviation card.'],
        ['True → Compass: add or subtract West?', 'Add West (subtract East).'],
        ['Compass → True: CADET means?', 'Compass ADd East (to get) True.'],
        ['050°T, variation 3°W, deviation 0 — magnetic?', '053°M.'],
        ['Hand-bearing compass reads 120°M, variation 2°E — true?', '122°T.'],
        ['Rose: 2°40′W 2016 (9′E). Variation in 2026?', '2°40′ − 90′ = 1°10′W.']
      ]
    }
  ]
});

Saily.modules.push({
  id: 'chartwork',
  title: 'Chartwork',
  icon: '📐',
  syllabus: 'DR & EP incl. leeway · position fixing · course to steer · waypoints',
  intro: 'Half the exam is a chartwork paper. The skills: work out where you are (DR, EP, fix) and where to steer (course to steer). Practise on real chart extracts with the almanac.',
  lessons: [
    {
      id: 'cw-symbols',
      title: 'Symbols, DR & EP',
      trainer: 'chart',
      cards: [
        {
          t: 'Plotting symbols',
          b: '<p>Use the standard symbols so anyone can read your plot:</p>',
          fig: 'chartSymbols',
          m: 'Arrows count the forces: <b>1 = water (boat), 2 = ground, 3 = tide.</b>'
        },
        {
          t: 'Dead reckoning (DR)',
          b: '<p>A <b>DR</b> position uses only the <b>course steered</b> and the <b>distance run</b> (from the log) since the last fix. It ignores tide and leeway — quick but rough.</p>'
        },
        {
          t: 'Estimated position (EP)',
          b: '<ol><li>From your last fix, draw the <b>water track</b>: course steered (true) corrected for <b>leeway</b>, for the distance run by the log.</li><li>From the end, add the <b>tidal stream</b> vector for that time (set and drift).</li><li>The end of the tide vector is your <b>EP</b> (triangle). The line from the fix to the EP is your <b>ground track</b>.</li></ol>'
        },
        {
          t: 'Leeway',
          b: '<p><b>Leeway</b> is the sideways drift caused by the wind pushing the boat — the boat moves through the water slightly <b>downwind</b> of where it points.</p><ul><li>Plotting the water track (from heading): apply leeway <b>downwind</b> (away from the wind).</li><li>Working out a course to steer: apply leeway <b>into the wind</b> to compensate.</li></ul><p>Example: steering 090°T with the wind from the north (port side), 5° leeway → water track 095°T.</p>',
          m: 'Leeway: <b>the wind pushes you away from it.</b> To counter it, <b>point up into the wind</b>.'
        }
      ],
      flash: [
        ['DR position uses…?', 'Course steered and distance run only (no tide, no leeway).'],
        ['EP adds what to DR?', 'Leeway and tidal stream.'],
        ['How many arrowheads for ground track?', 'Two.'],
        ['How many arrowheads for tidal stream?', 'Three.'],
        ['Symbol for an EP?', 'A triangle with a dot.'],
        ['Steering 180°T, wind from the west, 5° leeway — water track?', '175°T (pushed east, i.e. downwind).'],
        ['When calculating a course to steer, apply leeway…?', 'Into (towards) the wind.']
      ]
    },
    {
      id: 'cw-fixing',
      trainer: 'chart',
      title: 'Fixing your position',
      cards: [
        {
          t: 'Three-point fix',
          b: '<ol><li>Choose three charted objects, well spread out (ideally 60°–120° apart), and close rather than far.</li><li>Take bearings quickly with the hand-bearing compass — the one <b>nearest the beam last</b> (its bearing changes fastest).</li><li>Convert magnetic to <b>true</b> (apply variation), then plot the three lines.</li><li>They’ll form a small triangle — the <b>cocked hat</b>. A small one is fine; a big one means an error — retake. Assume you’re at the corner <b>nearest danger</b>.</li></ol>',
          fig: 'fix'
        },
        {
          t: 'Other position lines',
          b: '<ul><li><b>Transit</b> — two charted objects in line: a perfect position line with no compass error.</li><li><b>GPS</b> lat/long plotted with the plotter or dividers.</li><li><b>Depth</b> — a depth contour gives a rough check (allow for height of tide!).</li><li><b>Radar</b> range and bearing.</li><li><b>Transferred position line</b> — a single bearing moved along your track by the distance run (“running fix”).</li></ul>'
        },
        {
          t: 'Clearing lines',
          b: '<p>A <b>clearing bearing</b> keeps you off a danger: e.g. “keep the church bearing <b>not more than (NMT) 045°</b>”. If the bearing goes past the limit, you are standing into danger.</p><p>A <b>clearing transit</b> works the same way with two objects in line.</p>'
        }
      ],
      flash: [
        ['What is a “cocked hat”?', 'The small triangle formed by three position lines in a fix.'],
        ['Which bearing do you take last in a 3-point fix?', 'The object nearest the beam (changes fastest).'],
        ['Ideal angle between bearings in a fix?', 'Well spread — around 60°–120°.'],
        ['Why is a transit so good?', 'Accurate position line with no compass error.'],
        ['What does “NMT 045°” on a clearing bearing mean?', 'Not more than 045° — if it is more, you are in danger.'],
        ['Hand-bearing compass bearings must be converted to…?', 'True (apply variation) before plotting.']
      ]
    },
    {
      id: 'cw-cts',
      title: 'Course to steer',
      trainer: 'chart',
      cards: [
        {
          t: 'Why you need a course to steer',
          b: '<p>If you steer straight at your destination in a cross-tide, the tide carries you sideways and you arrive up- or down-tide of it. Instead, work out a <b>course to steer (CTS)</b> that cancels the tide so your <b>ground track</b> goes straight there.</p>'
        },
        {
          t: 'The CTS vector triangle (1 hour)',
          b: '<ol><li>Draw the <b>ground track</b> from start A to destination B.</li><li>From A, draw the <b>tide vector</b> for one hour (direction and rate from the tidal diamond or atlas).</li><li>Open the dividers to your <b>boat speed</b> (1 hour). From the end of the tide vector, swing an arc to cut the ground track.</li><li>Join the end of the tide vector to the cut: that line’s direction is the <b>course to steer (°T)</b>.</li><li>Apply <b>leeway</b> (into the wind), then <b>variation & deviation</b> → compass course.</li><li>A to the cut = <b>speed over ground</b>. Time to B = distance ÷ SOG.</li></ol>',
          fig: 'ctsTriangle',
          m: '<b>Tide first, then boat.</b> “Track, Tide, Boat speed, then steer.”'
        },
        {
          t: 'Longer passages',
          b: '<p>For a 2–3 hour leg, add up the tide vectors for each hour <b>end to end</b>, then swing an arc of <b>boat speed × number of hours</b>. You get one course to steer for the whole leg — the tide errors cancel out. Re-check with fixes en route.</p>',
          w: 'Check your CTS doesn’t take you across any danger — the boat will actually travel along the ground track, but if the tide turns or is stronger than predicted, you can be set off it.'
        }
      ],
      flash: [
        ['First line in a CTS construction?', 'The ground track from start to destination.'],
        ['Second line?', 'The tide vector for 1 hour from the start.'],
        ['Third line?', 'Boat-speed arc from the tide vector end to cut the ground track — this is the course to steer.'],
        ['Speed over ground in a CTS triangle is…?', 'Start point to where the boat-speed arc cuts the ground track.'],
        ['2-hour leg: how do you handle the tide?', 'Plot both hours of tide end to end, then swing 2 × boat speed.'],
        ['After finding CTS in °T, what next?', 'Apply leeway (into the wind), variation and deviation to get the compass course.']
      ]
    }
  ]
});
