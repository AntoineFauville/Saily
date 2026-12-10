/* Module 2 — Ropework (RYA syllabus: Ropework) and Module 3 — Anchoring & mooring (Anchorwork) */
Saily.modules.push({
  id: 'ropes',
  title: 'Ropes & Knots',
  icon: '🪢',
  syllabus: 'Ropework: rope types, the essential knots',
  intro: 'Eight knots, tied without thinking, cover almost everything on a yacht. Learn what each is for — the exam asks “which knot would you use to…”.',
  lessons: [
    {
      id: 'ropes-types',
      title: 'Rope types & rope words',
      cards: [
        {
          t: 'What ropes are made of',
          b: '<ul><li><b>Nylon (polyamide)</b> — strong and <b>stretchy</b>, absorbs shock loads → anchor warps, mooring lines, snubbers.</li><li><b>Polyester</b> — strong, <b>low stretch</b>, UV resistant → sheets and halyards.</li><li><b>Polypropylene</b> — light, <b>floats</b>, cheaper but weaker and degrades in sunlight → rescue/heaving lines, dinghy painters.</li><li><b>HMPE (Dyneema®/Spectra®)</b> — extremely strong, almost no stretch, but <b>slippery</b> → high-performance halyards; many knots slip in it.</li></ul>',
          m: '<b>Nylon = Nice and stretchy (anchoring & mooring). Polyester = Pulls tight (sheets & halyards). PolyPROPylene PROPs itself up (floats).</b>'
        },
        {
          t: 'How ropes are made',
          b: '<ul><li><b>Three-strand (laid)</b> — three strands twisted together. Easy to splice; coil it clockwise.</li><li><b>Braided (braid-on-braid)</b> — a core inside a woven cover. Smooth, kind on hands, less kinking → most sheets and halyards.</li></ul><p>Look after rope: seal or whip the ends so they don’t fray, avoid chafe on sharp edges, rinse salt out, and store dry and out of sunlight.</p>'
        },
        {
          t: 'Rope vocabulary',
          b: '<dl class="kv"><dt>Working end</dt><dd>the end you tie with (the “tail”)</dd><dt>Standing part</dt><dd>the main part of the rope, often under load</dd><dt>Bight</dt><dd>a U-shaped fold in the rope</dd><dt>Loop</dt><dd>a bight whose sides cross</dd><dt>Turn</dt><dd>one pass of the rope around an object</dd><dt>Round turn</dt><dd>going all the way round twice — it takes the load while you tie</dd><dt>Hitch</dt><dd>ties a rope to an object</dd><dt>Bend</dt><dd>joins two ropes</dd></dl>',
          m: '<b>Hitch to a thing, Bend two ropes together.</b>'
        },
        {
          t: 'Winches',
          b: '<ul><li>Winches turn <b>clockwise</b> — put the rope on clockwise, usually 3 turns (more under heavy load).</li><li>Keep fingers well clear of the drum. Ease out under control with the palm flat on the turns.</li><li>A <b>riding turn</b> (the rope jams over itself) can’t be released: take the load off with a <b>rolling hitch</b> on another line to a second winch.</li></ul>',
          w: 'Never wrap a loaded line around your hand, and never put fingers between a loaded rope and the drum.',
          m: '<b>Winches wind clockwise.</b>'
        }
      ],
      flash: [
        ['Best rope material for anchor and mooring warps?', 'Nylon — stretchy, absorbs shock.'],
        ['Best rope material for sheets and halyards?', 'Polyester (low stretch).'],
        ['Which rope floats?', 'Polypropylene — used for rescue/heaving lines.'],
        ['Hitch vs bend?', 'A hitch ties a rope to an object; a bend joins two ropes.'],
        ['What is a bight?', 'A U-shaped fold in a rope.'],
        ['Which way do winches turn?', 'Clockwise.'],
        ['How do you free a riding turn on a winch?', 'Take the load off with a rolling hitch led to another winch.']
      ]
    },
    {
      id: 'ropes-knots',
      title: 'The essential knots',
      trainer: 'knots',
      cards: [
        {
          t: 'Figure of eight',
          b: '<p><b>Use:</b> a <b>stopper knot</b> in the end of sheets and halyards so they can’t run out through a block or fairlead.</p><p>Doesn’t jam, easy to undo even after it has been pulled hard against a block.</p>',
          m: 'It literally looks like an “8”.'
        },
        {
          t: 'Bowline',
          b: '<p><b>Use:</b> a <b>fixed loop</b> that won’t slip or jam — tying a jib sheet to the clew, a loop to drop over a bollard, a rescue loop around someone.</p><p><b>Limits:</b> can’t be tied or untied while loaded, and can shake loose when it’s not under load. Leave a decent tail.</p>',
          m: '<b>“The rabbit comes up out of the hole, runs round the back of the tree, and goes back down the hole.”</b> Hole = small loop, tree = standing part.'
        },
        {
          t: 'Round turn & two half hitches',
          b: '<p><b>Use:</b> tying to a ring, post, rail or mooring buoy — and fenders.</p><p><b>Strength:</b> the round turn takes the load, so you can tie it — and later release it — <b>even when the line is loaded</b>. Keep both half hitches going the same way.</p>',
          m: 'Round turn <b>holds</b>, half hitches <b>lock</b>.'
        },
        {
          t: 'Clove hitch',
          b: '<p><b>Use:</b> a quick, <b>temporary</b> hitch — e.g. hanging a fender on a rail, briefly securing to a post.</p><p><b>Limits:</b> it can slip or roll off when the load keeps changing direction. Don’t trust it alone for anything important (never to tie up a boat).</p>',
          m: 'Two turns that cross like an “X”, with the end tucked under the cross.'
        },
        {
          t: 'Rolling hitch',
          b: '<p><b>Use:</b> grips another rope, a spar or a rail when the pull is <b>along</b> it — e.g. taking the load off a <b>riding turn</b> on a winch, or attaching a snubber to anchor chain.</p><p>The extra turns go on the side the pull comes from. Load must be in line with the rope or pole, or it slips.</p>',
          m: 'Two turns <b>crossing towards the load</b>, then a hitch on the other side.'
        },
        {
          t: 'Reef knot',
          b: '<p><b>Use:</b> tying the reef points / sail ties around a bundled sail — two ends of the same line, binding something.</p><p><b>Never</b> use it to join two ropes that will take load — it can capsize and slip. Use a sheet bend instead.</p>',
          m: '<b>“Left over right and under, right over left and under.”</b> (Get it wrong and you have a granny knot.)'
        },
        {
          t: 'Sheet bend',
          b: '<p><b>Use:</b> <b>joining two ropes</b>, especially of <b>different thickness</b>. The thicker rope forms the bight; the thinner one goes up through, round behind and tucks under itself.</p><p>Use a <b>double sheet bend</b> (extra turn) for very different sizes or slippery rope. Both tails should end up on the same side.</p>',
          m: 'It’s a bowline’s twin — the same shape, joining two ropes.'
        },
        {
          t: 'Cleating a rope',
          b: '<p>Lead the rope to the <b>far horn</b> first, take a turn round the base, then make <b>figure-of-eight</b> turns over the horns. Finish with a <b>locking hitch</b> (twist the last turn under) only on things you won’t need to release fast — e.g. mooring lines and halyards — <b>never on sheets</b>.</p>',
          w: 'A sheet locked on a cleat can’t be released in a gust — a capsize or knockdown risk.'
        }
      ],
      flash: [
        ['Which knot puts a stopper in the end of a sheet?', 'Figure of eight.'],
        ['Which knot makes a fixed loop that won’t slip?', 'Bowline.'],
        ['Which knot can be tied and released while the rope is loaded, to a ring or post?', 'Round turn & two half hitches.'],
        ['Which knot is quick but only temporary (e.g. fenders)?', 'Clove hitch.'],
        ['Which knot grips another rope/spar when pulled along it?', 'Rolling hitch.'],
        ['Which knot joins two ropes of different thickness?', 'Sheet bend (double sheet bend for very different sizes).'],
        ['What is a reef knot for — and NOT for?', 'Tying reef points around a sail. Not for joining two loaded ropes.'],
        ['Bowline memory rhyme?', 'Rabbit up out of the hole, round the back of the tree, back down the hole.'],
        ['When should you NOT finish a cleat with a locking hitch?', 'On sheets (or anything you may need to release quickly).']
      ]
    }
  ]
});

Saily.modules.push({
  id: 'anchor',
  title: 'Anchoring & Mooring',
  icon: '⚓',
  syllabus: 'Anchorwork: anchor types, choosing an anchorage, scope · berthing',
  intro: 'A good anchorage means a good night’s sleep. Choose it carefully, let out enough chain, and check you’re not dragging.',
  lessons: [
    {
      id: 'anchor-types',
      title: 'Anchors & holding ground',
      cards: [
        {
          t: 'Types of anchor',
          b: '<ul><li><b>Plough</b> (CQR, Delta) — good all-rounders in sand and mud; Delta types self-launch off a bow roller.</li><li><b>Claw</b> (Bruce type) — sets quickly in most bottoms.</li><li><b>Modern “new generation”</b> (Rocna, Spade, Mantus…) — high holding power for their weight.</li><li><b>Flat fluke / Danforth</b> (Fortress) — excellent in sand and mud, poor in rock and weed; popular as a light <b>kedge</b> (second anchor).</li><li><b>Fisherman / Admiralty</b> — the traditional shape; works in rock and weed but awkward to stow.</li><li><b>Grapnel</b> — small boats and dinghies.</li></ul>'
        },
        {
          t: 'Holding ground — read the chart',
          b: '<p>The chart tells you what the bottom is made of:</p><dl class="kv"><dt>S</dt><dd>sand — good</dd><dt>M</dt><dd>mud — good</dd><dt>Cy</dt><dd>clay — good</dd><dt>G</dt><dd>gravel</dd><dt>Sh</dt><dd>shells</dd><dt>St</dt><dd>stones — poor</dd><dt>R</dt><dd>rock — poor (and the anchor may get stuck)</dd><dt>Wd</dt><dd>weed — poor (anchor can’t dig in)</dd></dl>',
          m: '<b>Sand and Mud are Superb and Marvellous; Rock and Weed are Rubbish and Woeful.</b>'
        },
        {
          t: 'Choosing an anchorage',
          b: '<ul><li><b>Shelter</b> from the wind and swell — now <b>and</b> if the forecast wind shifts.</li><li><b>Holding</b> — sand or mud.</li><li><b>Depth</b> — enough water at low tide, but not so deep that you can’t let out enough scope at high tide.</li><li><b>Swinging room</b> — you will swing round the anchor with wind and tide; stay clear of other boats, rocks and the shore.</li><li><b>Escape route</b> — out of channels and fairways, away from cables, pipelines and “no anchoring” areas, with a safe way out at night.</li></ul>',
          m: '<b>“Should Hungry Dogs Swim Elsewhere?”</b> — Shelter · Holding · Depth · Swinging room · Escape route (& out of channels).'
        }
      ],
      flash: [
        ['Which anchor bottoms hold best?', 'Sand and mud (and clay).'],
        ['Which bottoms hold poorly?', 'Rock, stones and weed.'],
        ['Chart abbreviation “Wd”?', 'Weed.'],
        ['Five things to check when choosing an anchorage?', 'Shelter, holding, depth (at LW and HW), swinging room, escape route / clear of channels & cables.'],
        ['Which anchor type is a popular light kedge for sand/mud?', 'Flat-fluke (Danforth/Fortress type).']
      ]
    },
    {
      id: 'anchor-how',
      title: 'How to anchor',
      cards: [
        {
          t: 'Scope — how much to let out',
          b: '<p><b>Scope</b> is the length of chain or rope let out compared with the depth. The pull must be nearly horizontal for the anchor to dig in.</p><ul><li><b>All chain: at least 4 × the depth.</b></li><li><b>Chain + rope (warp): at least 6 × the depth.</b></li><li>Use the depth at <b>high water</b> (and include the height of the bow roller). Let out <b>more</b> in strong winds.</li></ul>',
          fig: 'scope',
          m: '<b>Four for chain, six for rope</b> — at high-water depth.'
        },
        {
          t: 'Anchoring step by step',
          b: '<ol><li>Prepare: anchor ready to drop, chain free to run, know your chain marks; brief the crew on hand signals.</li><li>Approach slowly, <b>head into the wind or tide — whichever is stronger</b> (look at how other anchored boats are lying).</li><li>Stop the boat. Lower the anchor to the bottom — don’t just dump the chain in a pile.</li><li>Let the boat drift back (or go slowly astern) while paying out the scope.</li><li>Gently go astern to dig the anchor in.</li><li>Check it’s holding: pick <b>transits</b> or compass bearings, set the GPS anchor alarm.</li><li>Show an <b>anchor ball</b> by day and an <b>all-round white light</b> by night.</li></ol>',
          w: 'Check for dragging regularly, especially when wind or tide changes. If two transits move apart, you’re dragging.'
        },
        {
          t: 'Checking holding & leaving',
          b: '<ul><li><b>Transit</b>: two fixed objects that line up (e.g. a post in front of a house). If they open up, you’re moving.</li><li>On foul ground, rig a <b>tripping line</b> to the crown of the anchor so you can pull it out backwards.</li><li>Weighing anchor: motor slowly up to the anchor with the crew pointing at the chain; when the chain is “up and down” (vertical), the anchor breaks out. Secure it before speeding up.</li></ul>'
        }
      ],
      flash: [
        ['Minimum scope for all chain?', '4 × the depth (at high water).'],
        ['Minimum scope with chain + rope?', '6 × the depth (at high water).'],
        ['Which way do you approach to anchor?', 'Into the wind or tide — whichever is stronger.'],
        ['Day shape for a vessel at anchor?', 'One black ball, forward.'],
        ['Light for a vessel at anchor under 50 m?', 'One all-round white light where best seen.'],
        ['How do you check if you are dragging?', 'Transits / compass bearings on fixed objects, GPS anchor alarm.'],
        ['What is a tripping line for?', 'Pulling the anchor out backwards if it’s fouled on the bottom.']
      ]
    },
    {
      id: 'anchor-berthing',
      title: 'Mooring lines & berthing',
      cards: [
        {
          t: 'Mooring lines',
          b: '<ul><li><b>Bow line</b> and <b>stern line</b> — hold the boat in to the pontoon.</li><li><b>Springs</b> — stop the boat surging forward and back. The <b>bow (fore) spring</b> runs from the bow aft to the pontoon; the <b>stern (aft) spring</b> runs from the stern forward.</li><li><b>Breast lines</b> — short lines straight across to hold her close.</li></ul><p>Springs are also used to leave or arrive in tight spaces (“springing off”).</p>',
          fig: 'mooringLines'
        },
        {
          t: 'Approaching a berth or a mooring buoy',
          b: '<ul><li><b>Head into the stronger of wind or tide</b> — it acts as a brake and gives you steerage at low speed over the ground.</li><li>Have lines and fenders ready <b>before</b> you arrive; fenders at the widest part of the boat, at the right height.</li><li>Approach slowly — “never approach faster than you’re willing to hit it”.</li><li>Picking up a buoy: approach so it ends up at the bow; crew points at it continuously; secure with a line through the ring/pick-up strop, never with a clove hitch.</li></ul>',
          m: '<b>Stem the stronger</b> — point into whichever is stronger, wind or tide.'
        },
        {
          t: 'Rafting up',
          b: '<ul><li>The largest boat usually lies inside, smaller boats outside.</li><li>Every boat should run its own bow and stern <b>shore lines</b>, plus springs to the boat inside.</li><li>Stagger masts so rigging can’t tangle when the boats roll.</li><li>Cross other boats via their <b>foredeck</b>, not through their cockpit.</li></ul>'
        }
      ],
      flash: [
        ['What do springs do?', 'Stop the boat moving forward and aft along the pontoon.'],
        ['Where does the bow (fore) spring run?', 'From the bow aft to the pontoon.'],
        ['How do you approach a mooring buoy?', 'Into the stronger of wind or tide, slowly, buoy at the bow.'],
        ['When rafting up, how do you cross other boats?', 'Across their foredeck, not the cockpit.'],
        ['When rafting, should outer boats run their own shore lines?', 'Yes — bow and stern lines to the shore.']
      ]
    }
  ]
});
