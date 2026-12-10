/* Module 1 — Boat & sailing basics (RYA syllabus: Nautical terms) */
Saily.modules.push({
  id: 'basics',
  title: 'Boat & Sailing Basics',
  icon: '⛵',
  syllabus: 'Nautical terms · parts of a boat · points of sail',
  intro: 'The words skippers use every minute on board. Get these into your bones first — every other module builds on them.',
  lessons: [
    {
      id: 'basics-parts',
      title: 'Parts of a yacht & directions',
      cards: [
        {
          t: 'Directions on board',
          b: '<ul><li><b>Bow</b> = front, <b>stern</b> = back.</li><li><b>Port</b> = left side looking forward (red light). <b>Starboard</b> = right side (green light).</li><li><b>Forward / aft</b> = towards the bow / towards the stern.</li><li><b>Ahead / astern</b> = in front of / behind the boat.</li><li><b>Abeam</b> = at right angles to the boat. <b>Amidships</b> = the middle.</li><li><b>Abaft the beam</b> = further aft than abeam (behind the beam).</li></ul>',
          fig: 'directions',
          m: '<b>“PORT” and “LEFT” both have 4 letters.</b> And “There’s a little red <b>port</b> wine <b>left</b> in the bottle” — port = left = red.'
        },
        {
          t: 'Hull & key dimensions',
          b: '<ul><li><b>Hull</b> — the body of the boat; <b>deck</b> on top; <b>transom</b> = flat back of the stern.</li><li><b>Keel</b> — the heavy fin underneath: stops the boat sliding sideways and keeps it upright.</li><li><b>Rudder</b> — steers; moved by a <b>tiller</b> or <b>wheel</b>.</li><li><b>Cockpit</b> — where you steer; <b>companionway</b> — the steps down into the cabin.</li><li><b>LOA</b> (length overall) · <b>Beam</b> = maximum width.</li><li><b>Draught</b> (draft) = depth from waterline to the bottom of the keel. <b>Freeboard</b> = height of the hull above the water. <b>Air draught</b> = height from waterline to the top of the mast.</li></ul>',
          fig: 'boatParts',
          m: '<b>Draught = how deep you go. Air draught = how tall you are.</b> You need both for tides: draught for depth, air draught for bridges.'
        },
        {
          t: 'Rigging: standing vs running',
          b: '<p><b>Standing rigging</b> holds the mast up and doesn’t move: <b>shrouds</b> (sideways support), <b>forestay</b> (front) and <b>backstay</b> (back).</p><p><b>Running rigging</b> is the ropes you pull:</p><ul><li><b>Halyards</b> hoist sails up.</li><li><b>Sheets</b> trim (pull in / let out) sails.</li><li><b>Kicker</b> (vang) holds the boom down. <b>Outhaul</b> tensions the foot of the main. <b>Topping lift</b> holds the boom up when the sail is down.</li><li><b>Reefing lines</b> pull down the sail to make it smaller.</li></ul>',
          m: '<b>Halyards Hoist, Sheets Shape.</b> A “sheet” on a boat is never a sail — it’s the rope that controls one.'
        },
        {
          t: 'Parts of a sail',
          b: '<ul><li><b>Head</b> — top corner. <b>Tack</b> — front bottom corner. <b>Clew</b> — back bottom corner (sheets attach here).</li><li><b>Luff</b> — front edge. <b>Leech</b> — back edge. <b>Foot</b> — bottom edge.</li><li><b>Mainsail</b> — behind the mast, on the boom. <b>Jib</b> — headsail in front of the mast; a <b>genoa</b> is a big headsail that overlaps the mast.</li></ul>',
          fig: 'sailParts',
          m: '<b>Luff Leads, Leech Lags</b> (front edge, back edge). The <b>Clew</b> is where you <b>C</b>ontrol the sail.'
        },
        {
          t: 'Windward & leeward',
          b: '<p><b>Windward</b> = the side the wind is coming from (upwind). <b>Leeward</b> (say “loo-ard”) = the sheltered, downwind side.</p><p>A yacht heels <b>to leeward</b>. A “lee shore” is a coast the wind blows <i>onto</i> — dangerous, because if anything fails you are blown onto it.</p>',
          w: 'A <b>lee shore</b> is a classic killer. Give it plenty of sea-room, especially in a rising wind.'
        }
      ],
      flash: [
        ['Which side is port, and what colour is its light?', 'Left side looking forward — red light.'],
        ['What is “draught”?', 'Depth of the boat below the waterline (to the bottom of the keel).'],
        ['What is “air draught”?', 'Height from the waterline to the top of the mast — needed for bridges and cables.'],
        ['What do halyards do? What do sheets do?', 'Halyards hoist sails. Sheets trim (control) sails.'],
        ['Name the 3 corners of a sail.', 'Head (top), tack (front bottom), clew (back bottom).'],
        ['Luff vs leech?', 'Luff = front edge of a sail; leech = back edge.'],
        ['What is a lee shore?', 'A shore the wind blows onto — dangerous, keep well clear.'],
        ['What does “abaft the beam” mean?', 'Further aft than abeam — behind the line at right angles to the boat.']
      ]
    },
    {
      id: 'basics-points',
      title: 'Points of sail & tacks',
      trainer: 'sail',
      cards: [
        {
          t: 'The points of sail',
          b: '<p>A sailing boat cannot sail straight into the wind. The <b>no-go zone</b> is roughly <b>45° either side</b> of the wind. Stuck pointing into it, you stop — you are <b>“in irons”</b>.</p><ul><li><b>Close-hauled</b> — as close to the wind as possible (~45°). Sails pulled in tight. Zig-zagging upwind this way is <b>beating</b>.</li><li><b>Close reach</b> — between close-hauled and a beam reach.</li><li><b>Beam reach</b> — wind at 90°, on the beam. Usually fastest and most comfortable.</li><li><b>Broad reach</b> — wind behind the beam (~135°).</li><li><b>Run</b> — wind from behind (~180°). Sails right out.</li></ul>',
          fig: 'pointsOfSail',
          m: '<b>The further you turn away from the wind, the further you let the sails out.</b> Close-hauled = sails in; running = sails out.'
        },
        {
          t: 'Port tack & starboard tack',
          b: '<p>The tack is named after the side the <b>wind comes over</b>:</p><ul><li>Wind over the <b>starboard</b> side → <b>starboard tack</b> (the boom is out to port).</li><li>Wind over the <b>port</b> side → <b>port tack</b> (the boom is out to starboard).</li></ul><p>Quick check: look at the boom — the tack is the <b>opposite</b> side to the boom (the mainsail).</p>',
          fig: 'portStarboard',
          m: '<b>Tack = the side the wind hits first. Boom always goes the other way.</b> And under the Rules: <b>port tack gives way</b> to starboard tack.'
        },
        {
          t: 'Heading up & bearing away',
          b: '<ul><li><b>Head up</b> (luff up) — turn the bow <b>towards</b> the wind. Sails need pulling in.</li><li><b>Bear away</b> — turn the bow <b>away</b> from the wind. Sails need easing out.</li></ul><p>With a tiller the bow always turns the <b>opposite</b> way to the tiller. Sitting on the windward side: <b>push the tiller away from you</b> (towards the sail) to head up; <b>pull it towards you</b> to bear away.</p>',
          m: '<b>Head UP = UP towards the wind. Bear AWAY = AWAY from it.</b>'
        },
        {
          t: 'True wind & apparent wind',
          b: '<p><b>True wind</b> is the wind you feel standing still. <b>Apparent wind</b> is what you feel on a moving boat: true wind combined with the “wind” made by your own speed.</p><ul><li>As boat speed increases, the apparent wind moves <b>forward</b> (and when sailing upwind it gets stronger).</li><li>On a run the apparent wind feels <b>weaker</b> than the true wind — so conditions can feel deceptively calm.</li></ul>',
          w: 'Running downwind in a building breeze feels easy… until you turn upwind and the apparent wind suddenly jumps. <b>Reef before you turn into the wind.</b>'
        }
      ],
      flash: [
        ['What is the “no-go zone”?', 'About 45° either side of the wind — you can’t sail there.'],
        ['What is being “in irons”?', 'Stopped head-to-wind, sails flapping, unable to steer.'],
        ['Point of sail with the wind at 90°?', 'Beam reach.'],
        ['Point of sail as close as possible to the wind?', 'Close-hauled (beating when zig-zagging upwind).'],
        ['Wind coming over the starboard side — which tack?', 'Starboard tack (boom is out to port).'],
        ['What does “bear away” mean?', 'Turn the bow away from the wind (ease the sails).'],
        ['What does “head up” mean?', 'Turn the bow towards the wind (sheet in).'],
        ['What happens to apparent wind as boat speed increases?', 'It moves forward (and upwind it increases).']
      ]
    },
    {
      id: 'basics-manoeuvres',
      title: 'Tacking, gybing & reefing',
      trainer: 'sail',
      cards: [
        {
          t: 'Tacking (going about)',
          b: '<p>Turning the <b>bow through the wind</b> to change from one tack to the other. Used to work your way upwind.</p><ol><li>Helm: <b>“Ready about!”</b> — crew prepare the jib sheets and check it’s clear.</li><li>Crew: “Ready!”</li><li>Helm: <b>“Lee-oh!”</b> (or “Helm’s a-lee”) and turns into the wind.</li><li>Crew releases the old jib sheet and pulls in the new one on the other side.</li></ol>',
          m: '<b>Tack = bow through the wind</b> — calm and controlled, the sails just flap across.'
        },
        {
          t: 'Gybing',
          b: '<p>Turning the <b>stern through the wind</b>. The wind gets behind the mainsail and the boom swings across the cockpit with real force.</p><ol><li>Helm: <b>“Stand by to gybe!”</b></li><li>Centre the mainsheet (pull the boom in) before turning.</li><li>Helm: <b>“Gybe-oh!”</b> — turn, let the boom cross under control, then ease the mainsheet out on the new side.</li></ol><p>An <b>accidental gybe</b> happens when running “by the lee” (wind on the same side as the boom). A <b>preventer</b> line from the boom end forward stops the boom swinging.</p>',
          w: 'A flying boom can injure or knock people overboard. Keep heads low and never stand in the boom’s path when running.',
          m: '<b>Gybe = stern through the wind = boom flies!</b> Centre the main first.'
        },
        {
          t: 'Reefing',
          b: '<p>Reefing makes a sail smaller so the boat stays upright, controllable and comfortable as the wind increases. Headsails are usually <b>roller-furled</b> (partly rolled away); mainsails are reefed with <b>slab reefing</b> lines or in-mast furling.</p><ul><li>Reef <b>early</b> — before you’re overpowered, ideally before leaving harbour if strong wind is forecast.</li><li>Signs you need to reef: heeling a lot, heavy <b>weather helm</b> (the boat keeps trying to turn into the wind), rounding up, spray everywhere.</li></ul>',
          m: '<b>“The time to reef is when you first think about it.”</b>'
        },
        {
          t: 'Trimming with telltales',
          b: '<p>Telltales are wool strips on each side of the jib’s luff. When the sail is trimmed right, <b>both stream straight back</b>.</p><ul><li><b>Windward (inside) telltale lifts / flutters</b> → you are too close to the wind or the sail is too eased: <b>bear away</b> or <b>sheet in</b>.</li><li><b>Leeward (outside) telltale stalls / droops</b> → too far off the wind or the sail is over-sheeted: <b>head up</b> or <b>ease</b> the sheet.</li></ul>',
          m: '<b>Inside lifts → bear away. Outside stalls → head up.</b> With a tiller: <b>push the tiller towards the misbehaving telltale.</b> Or: <b>“When in doubt, let it out”</b> — ease till it just flaps, then sheet in a touch.'
        }
      ],
      flash: [
        ['Tacking vs gybing?', 'Tacking: bow through the wind. Gybing: stern through the wind (boom swings across).'],
        ['Helm commands for a tack?', '“Ready about” → “Lee-oh”.'],
        ['Helm commands for a gybe?', '“Stand by to gybe” → “Gybe-oh”.'],
        ['What does a preventer do?', 'Stops the boom swinging across in an accidental gybe.'],
        ['Windward jib telltale is fluttering — what do you do?', 'Bear away (or sheet in).'],
        ['Leeward jib telltale is stalling — what do you do?', 'Head up (or ease the sheet).'],
        ['What is weather helm?', 'The boat’s tendency to turn into the wind — strong weather helm says “reef!”.']
      ]
    }
  ]
});
