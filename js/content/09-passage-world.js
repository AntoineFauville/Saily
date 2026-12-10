/* Module 14 — Passage planning, pilotage, fog & environment; Module 15 — Sailing around the world */
Saily.modules.push({
  id: 'passage',
  title: 'Passage Planning, Pilotage & Fog',
  icon: '🧾',
  syllabus: 'Passage planning · pilotage · navigation in restricted visibility · marine environment',
  intro: 'A good passage is mostly done at the chart table before you leave. Plan it, brief it, and always have a Plan B.',
  lessons: [
    {
      id: 'pp-plan',
      title: 'Planning a passage',
      cards: [
        {
          t: 'It’s the law (SOLAS V)',
          b: '<p>Under SOLAS Chapter V (regulation 34), anyone taking a boat to sea — including a small pleasure yacht — must <b>plan the passage</b>. It doesn’t need to be written or submitted, but it must be in proportion to the trip. Other SOLAS V duties: carry a <b>radar reflector</b> if practicable, know the <b>life-saving signals</b>, report dangers, respond to distress.</p>'
        },
        {
          t: 'The passage plan checklist',
          b: '<ul><li><b>Weather</b> — forecast and trend; wind against tide?</li><li><b>Tides</b> — heights for leaving and arriving (enough water? bridges?), streams: fair tide, tidal gates, races.</li><li><b>Dangers</b> — rocks, shallows, overfalls, shipping lanes/TSS, firing ranges, lee shores.</li><li><b>Bolt holes</b> — ports of refuge along the way and when you can enter them (tide, weather, night).</li><li><b>Navigation</b> — courses, distances, waypoints, lights and buoys you’ll see, pilotage plans for each end.</li><li><b>Crew & boat</b> — experience, fitness, seasickness, watches; fuel, water, gas, safety kit, spares.</li><li><b>Timings & ETA</b> — and tell someone ashore your plan (or use an app such as RYA SafeTrx).</li></ul>',
          m: 'Ask: <b>“What will I do if…?”</b> — the wind rises, fog comes in, the engine fails, someone is ill. Plan B is part of the plan.'
        },
        {
          t: 'During the passage',
          b: '<ul><li>Keep a <b>log</b>: time, position, course, speed, log reading, weather, barometer — at least hourly.</li><li>Confirm your position by more than one method.</li><li>Keep watch, eat, drink and rest — tired crews make mistakes.</li><li>Be ready to change the plan early.</li></ul>'
        }
      ],
      flash: [
        ['Which regulation makes passage planning a legal requirement for small craft?', 'SOLAS Chapter V (regulation 34).'],
        ['Name 5 things in a passage plan.', 'Weather, tides (heights & streams), dangers, bolt holes, navigation/waypoints, crew, boat, timings, shore contact.'],
        ['What is a bolt hole?', 'A port of refuge you can divert to if things go wrong.'],
        ['What should a log record?', 'Time, position, course, speed, log reading, weather/barometer — at least hourly.'],
        ['Does SOLAS V require a radar reflector?', 'Yes — if practicable.']
      ]
    },
    {
      id: 'pp-pilotage',
      title: 'Pilotage — entering harbour',
      cards: [
        {
          t: 'What is pilotage?',
          b: '<p>Pilotage is navigating close to land <b>by eye</b>, using landmarks, buoys, transits and bearings rather than plotting on the chart. There’s no time to go below — you prepare a <b>pilotage plan</b> in advance.</p>'
        },
        {
          t: 'A pilotage plan',
          b: '<ul><li>A sketch or notes you can read in the cockpit: <b>legs with headings</b> (magnetic/compass), distances, the <b>sequence of buoys</b> and which side to leave them.</li><li><b>Transits</b> and <b>leading lines</b> to follow; <b>clearing bearings</b> (NMT/NLT) to stay off dangers.</li><li>Turning points (“turn onto 040° when the church is abeam”).</li><li>Depths you expect, height of tide at the time, harbour regulations, VHF channel and berthing info.</li></ul>',
          m: 'Tick off each buoy as you pass it — and <b>if you’re unsure where you are, slow down or stop</b>.'
        },
        {
          t: 'Transits, leading lines & clearing lines',
          b: '<ul><li><b>Transit</b>: two fixed objects in line — keep them lined up and you stay on the line.</li><li><b>Leading line</b>: a transit (often marked by leading lights or beacons) that leads safely into a harbour.</li><li><b>Back bearing</b>: a transit or bearing astern to keep you on track as you leave.</li><li>Use the <b>echo sounder</b> too: following a depth contour can be a useful check.</li></ul>'
        }
      ],
      flash: [
        ['What is pilotage?', 'Navigating by eye close to land using landmarks, buoys, transits and bearings.'],
        ['What goes in a pilotage plan?', 'Headings, distances, buoy sequence, transits, clearing bearings, turning points, depths, port info.'],
        ['What is a leading line?', 'A transit (often of lights/beacons) marking a safe track into harbour.'],
        ['Unsure of your position in pilotage — what do you do?', 'Slow down or stop and work it out.']
      ]
    },
    {
      id: 'pp-fog',
      title: 'Restricted visibility (fog)',
      cards: [
        {
          t: 'Precautions when fog comes in',
          b: '<ol><li><b>Fix your position</b> immediately and note it.</li><li><b>Lifejackets on</b>; consider harnesses; liferaft and grab bag ready.</li><li>Hoist the <b>radar reflector</b>; switch on <b>navigation lights</b>; radar/AIS on.</li><li>Sound the correct <b>fog signal</b> (sailing: — · · every 2 min).</li><li>Post <b>lookouts</b> — including someone at the bow — and <b>listen</b> (stop the engine now and then).</li><li>Proceed at a <b>safe speed</b>, engine ready for immediate use.</li><li>Keep out of shipping lanes: consider heading for <b>shallow water</b> where big ships can’t go, or anchoring.</li></ol>',
          m: '<b>Fix · Lifejackets · Reflector & lights · Sound · Look & Listen · Slow · Shallows.</b>'
        },
        {
          t: 'Navigating in fog',
          b: '<ul><li>Follow a depth contour with the echo sounder, or aim deliberately to one side of a harbour mouth so you know which way to turn when you hit the coast (“aiming off”).</li><li>Remember Rule 19 — there is no stand-on vessel; take avoiding action early, don’t turn to port for a radar contact ahead.</li><li>A fog signal heard forward of the beam: slow right down, stop if necessary.</li></ul>'
        }
      ],
      flash: [
        ['First action when fog comes in?', 'Fix your position.'],
        ['Why head for shallow water in fog?', 'Big ships can’t go there.'],
        ['Fog signal for a sailing yacht?', 'One prolonged + two short, every 2 minutes or less.'],
        ['Name 4 fog precautions.', 'Fix position, lifejackets, radar reflector & lights, fog signals, lookouts & listening, safe speed, engine ready.'],
        ['What is “aiming off”?', 'Deliberately steering to one side of a target so you know which way to turn on reaching the coast.']
      ]
    },
    {
      id: 'pp-environment',
      title: 'Protecting the marine environment',
      cards: [
        {
          t: 'Pollution rules (MARPOL)',
          b: '<ul><li><b>Never</b> throw plastic overboard — anywhere.</li><li>Food waste: only well offshore — at least <b>12 miles</b> from land (at least 3 miles if ground up), and never in harbours. Simplest rule on a yacht: <b>bring all rubbish ashore</b>.</li><li>Sewage: use holding tanks and pump-out stations where required; never discharge in harbours, marinas or near bathing areas.</li><li>Fuel and oil: use absorbent pads; never pump oily bilge water overboard. Report pollution to the Coastguard.</li></ul>'
        },
        {
          t: 'Wildlife & habitat',
          b: '<ul><li>Keep your distance from seals, dolphins, whales and seabird colonies; slow down, don’t chase or separate groups — let them approach you.</li><li>Avoid anchoring on protected seagrass beds where moorings or alternatives exist.</li><li>Use antifouling responsibly and wash down away from the water.</li></ul>'
        }
      ],
      flash: [
        ['Can you throw plastic overboard offshore?', 'Never — anywhere.'],
        ['Food waste discharge distance (not ground)?', 'At least 12 miles from land (3 miles if ground) — or better, bring it ashore.'],
        ['What to do if you see dolphins?', 'Slow down, keep distance, don’t chase — let them come to you.']
      ]
    }
  ]
});

Saily.modules.push({
  id: 'world',
  title: 'Sailing Around the World',
  icon: '🌍',
  syllabus: 'Beyond the exam: what changes from country to country',
  intro: 'The Day Skipper is taught for UK tidal waters, but the sea is one ocean. Here is what changes — and what never does — wherever your family sails.',
  lessons: [
    {
      id: 'world-same',
      title: 'What’s the same everywhere',
      cards: [
        {
          t: 'Universal',
          b: '<ul><li>The <b>COLREGs</b> — steering rules, lights, shapes and sound signals.</li><li><b>Cardinal, isolated danger, safe water, special</b> and <b>wreck</b> marks.</li><li><b>Ch 16</b> for distress, <b>DSC Ch 70</b>, MAYDAY / PAN-PAN / SÉCURITÉ, the phonetic alphabet.</li><li>Distress signals (flares, EPIRB on 406 MHz via COSPAS-SARSAT — a worldwide system).</li><li>Latitude & longitude, nautical miles, knots, chart symbols (international INT 1 standard).</li></ul>'
        }
      ],
      flash: [
        ['Do cardinal marks change between IALA regions?', 'No — they are the same worldwide.'],
        ['Is VHF Ch 16 the distress channel worldwide?', 'Yes.']
      ]
    },
    {
      id: 'world-diff',
      title: 'What changes — and how to check',
      trainer: 'buoys',
      cards: [
        {
          t: 'Buoyage region: A or B?',
          b: '<p><b>Region B</b>: the Americas (incl. the Caribbean and Hawaii), Japan, South Korea, the Philippines, Taiwan. <b>Region A</b>: everywhere else (Europe, Mediterranean, Africa, Middle East, India, most of Asia, Australia, NZ, Pacific islands), plus Greenland and Guam.</p><p>In Region B red marks are on your <b>starboard</b> side entering harbour (“red right returning”). The US also numbers marks (red even, green odd).</p>',
          w: 'The day you change region, brief the whole crew: “From today, red is on the RIGHT going in.”'
        },
        {
          t: 'Local rules and radios',
          b: '<ul><li><b>Local rules</b> sit on top of the COLREGs: harbour byelaws, speed limits, big-ship channels small craft must keep out of; the <b>US Inland Rules</b> apply inside US demarcation lines; European inland waterways use <b>CEVNI</b> signs and rules.</li><li>VHF channel plans differ slightly — sets have INT / USA / CAN modes. Ch 16 and DSC 70 are the same everywhere.</li><li>Emergency numbers ashore vary: UK 999 or 112 (ask for the Coastguard), EU 112, USA 911, Australia 000. At sea, VHF Ch 16/DSC works everywhere.</li></ul>'
        },
        {
          t: 'Paperwork & etiquette abroad',
          b: '<ul><li>An <b>ICC</b> (International Certificate of Competence) is often asked for when chartering in Europe. It’s issued on proof of practical competence (e.g. Day Skipper <b>Practical</b>) — the theory certificate alone isn’t enough.</li><li>Carry the ship’s papers, radio licence and insurance valid for the area.</li><li>Fly a <b>courtesy flag</b> of the country you’re visiting from the starboard spreader. Arriving from abroad where customs clearance is required, fly the yellow <b>Q flag</b> until cleared.</li></ul>'
        },
        {
          t: 'Nature changes too',
          b: '<ul><li><b>Tides</b>: huge in NW Europe, tiny in the Mediterranean & Baltic, diurnal in some places — always use local tables.</li><li><b>Variation</b> can be large and East or West — read the compass rose.</li><li><b>Southern hemisphere</b>: weather systems spin the other way (Buys Ballot: low on your right).</li><li><b>Seasons</b>: plan around hurricane/cyclone seasons and strong regional winds.</li></ul>'
        }
      ],
      flash: [
        ['Crossing from the Canary Islands to the Caribbean — buoyage change?', 'From Region A to Region B: red marks move to starboard when entering.'],
        ['Is an ICC issued on the Day Skipper theory certificate alone?', 'No — it needs proof of practical competence.'],
        ['Where is a courtesy flag flown?', 'From the starboard spreader.'],
        ['What does the yellow Q flag mean when arriving from abroad?', 'Requesting customs/health clearance (free pratique).'],
        ['Rules for European inland waterways?', 'CEVNI.']
      ]
    }
  ]
});
