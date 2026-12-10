/* Module 6 — Rules of the road (IRPCS steering & sailing rules) and Module 7 — Lights, shapes & sound signals */
Saily.modules.push({
  id: 'rules',
  title: 'Rules of the Road (IRPCS)',
  icon: '🚦',
  syllabus: 'IRPCS / COLREGs: steering & sailing rules 5, 7–10, 12–19 + general rules',
  intro: 'The International Regulations for Preventing Collisions at Sea (IRPCS, or COLREGs) are the same in every ocean. Knowing who gives way is the heart of the exam.',
  lessons: [
    {
      id: 'rules-basics',
      title: 'Look-out, safe speed & risk of collision',
      cards: [
        {
          t: 'Who the rules apply to',
          b: '<ul><li>The COLREGs apply on the high seas and all waters connected to them navigable by seagoing vessels. Harbours, rivers and some countries add <b>local rules</b> (e.g. US Inland Rules, European inland CEVNI) — check the almanac.</li><li><b>Rule 2</b>: nothing excuses you from ordinary good seamanship — and you may depart from the rules to avoid immediate danger.</li></ul>'
        },
        {
          t: 'Key definitions (Rule 3)',
          b: '<ul><li><b>Power-driven vessel</b> = any vessel propelled by machinery. A yacht <b>motor-sailing</b> (engine on, sails up) is a power-driven vessel.</li><li><b>Sailing vessel</b> = under sail with no engine propelling her.</li><li><b>Underway</b> = not at anchor, not made fast to the shore, not aground. <b>Making way</b> = actually moving through the water.</li><li><b>Restricted visibility</b> = fog, mist, heavy rain, snow, sandstorms…</li></ul>',
          w: 'Engine on = you are a power-driven vessel under the rules, even with full sail up. By day show a <b>cone, point down</b>.'
        },
        {
          t: 'Rule 5 — Look-out',
          b: '<p>Keep a proper look-out <b>at all times</b> by <b>sight, hearing</b> and all available means (radar, AIS).</p><p>On a yacht the big blind spot is <b>behind the genoa</b> on the leeward bow — look under it regularly.</p>',
          m: 'Most collisions start with “I didn’t see them”.'
        },
        {
          t: 'Rule 6 — Safe speed',
          b: '<p>Go at a speed that lets you take proper action and <b>stop in time</b>. Consider: visibility; traffic density; your manoeuvrability and stopping distance; background lights at night; wind, sea, current and nearby dangers; depth vs your draught; radar limitations.</p>'
        },
        {
          t: 'Rule 7 — Is there a risk of collision?',
          b: '<p>If the <b>compass bearing of an approaching vessel doesn’t appreciably change</b> (and the range is closing), risk of collision exists.</p><ul><li>Check with a hand-bearing compass, or line the other vessel up against a stanchion while you hold a steady course.</li><li>Even with a changing bearing, risk may exist with a very large ship, a tow, or at close range.</li><li><b>If in doubt, assume risk exists.</b></li></ul>',
          m: '<b>Steady bearing + closing range = collision course.</b>'
        },
        {
          t: 'Rule 8 — Action to avoid collision',
          b: '<p>Take action <b>early</b>, make it <b>large</b> enough to be <b>obvious</b> to the other vessel (a big alteration of course is often best), avoid a series of small changes, and keep checking until well clear. If needed, slow down, stop or go astern.</p>',
          m: '<b>Early · Big · Obvious</b> — show them a clearly different side of your boat.'
        }
      ],
      flash: [
        ['A yacht motor-sailing is what type of vessel under the rules?', 'A power-driven vessel (cone point down by day).'],
        ['Underway vs making way?', 'Underway: not anchored, moored or aground. Making way: moving through the water.'],
        ['How do you know risk of collision exists?', 'Compass bearing not appreciably changing while range closes. If in doubt, it exists.'],
        ['Rule 5 is about…?', 'Keeping a proper look-out by sight, hearing and all available means.'],
        ['How should avoiding action be taken (Rule 8)?', 'Early, substantial, readily apparent; avoid a succession of small alterations.'],
        ['Where is the blind spot on a sailing yacht?', 'Behind/under the genoa on the leeward bow.']
      ]
    },
    {
      id: 'rules-giveway',
      title: 'Who gives way?',
      trainer: 'giveway',
      cards: [
        {
          t: 'Rule 12 — Two sailing vessels',
          b: '<ol><li><b>Different tacks</b>: the vessel on <b>port tack</b> keeps out of the way.</li><li><b>Same tack</b>: the <b>windward</b> vessel keeps out of the way of the leeward one.</li><li>On port tack and you can’t tell what tack a windward boat is on? <b>Keep out of her way.</b></li></ol><p>The windward side is the side <b>opposite the mainsail</b> (opposite the main boom).</p>',
          fig: 'portStarboard',
          m: '<b>Port gives way. Same tack: windward gives way.</b> (Think: the higher one up the hill moves out of the way.)'
        },
        {
          t: 'Rule 13 — Overtaking',
          b: '<p><b>Any</b> vessel overtaking another must keep out of the way — this overrides everything else, so a sailing yacht overtaking a motorboat must keep clear.</p><p>You are overtaking if you approach from <b>more than 22.5° abaft her beam</b> (at night you’d see only her sternlight). You stay the overtaking vessel until finally past and clear. If in doubt, assume you are overtaking.</p>',
          fig: 'overtaking'
        },
        {
          t: 'Rules 14 & 15 — Power vessels meeting',
          b: '<ul><li><b>Head-on</b> (Rule 14): <b>both</b> alter course to <b>starboard</b> and pass port-to-port. At night you see both sidelights and her masthead lights in line.</li><li><b>Crossing</b> (Rule 15): the vessel which has the other on her own <b>starboard side</b> gives way, and should avoid crossing ahead.</li></ul>',
          m: '<b>“If to starboard red appear, ’tis your duty to keep clear.”</b> · <b>“Green to green, or red to red — perfect safety, go ahead.”</b>'
        },
        {
          t: 'Rules 16 & 17 — Give-way and stand-on',
          b: '<ul><li><b>Give-way vessel</b>: take <b>early and substantial</b> action to keep well clear.</li><li><b>Stand-on vessel</b>: <b>keep your course and speed</b>. You <i>may</i> act if the give-way vessel clearly isn’t (sound at least 5 short blasts first). You <i>must</i> act if collision can’t be avoided by the give-way vessel alone.</li><li>A power-driven stand-on vessel should not turn to <b>port</b> for a vessel on her own port side.</li></ul>'
        },
        {
          t: 'Rule 18 — The pecking order',
          b: '<p>Vessels higher in the list are less able to manoeuvre; those lower down keep out of their way:</p><ol><li><b>N</b>ot Under Command (NUC)</li><li><b>R</b>estricted in Ability to Manoeuvre (RAM)</li><li><b>C</b>onstrained by her Draught (CBD) — others must <i>not impede</i> her</li><li><b>F</b>ishing (with gear that restricts manoeuvrability — not trolling lines)</li><li><b>S</b>ailing</li><li><b>P</b>ower-driven</li></ol><p>Overtaking (Rule 13), narrow channels (Rule 9) and traffic separation schemes (Rule 10) still apply on top.</p>',
          m: '<b>“Never Rush, Carefully Fishermen Sail Past”</b> — NUC · RAM · CBD · Fishing · Sailing · Power.'
        }
      ],
      flash: [
        ['Two sailing vessels on different tacks — who gives way?', 'The one on port tack.'],
        ['Two sailing vessels on the same tack — who gives way?', 'The windward vessel.'],
        ['What is the windward side for Rule 12?', 'The side opposite to the mainsail (main boom).'],
        ['When are you overtaking?', 'Approaching from more than 22.5° abaft the other vessel’s beam.'],
        ['A sailing yacht overtakes a motorboat — who gives way?', 'The sailing yacht (overtaking vessel always keeps clear).'],
        ['Two power vessels head-on — what do they do?', 'Both alter to starboard, passing port-to-port.'],
        ['Power vessels crossing — who gives way?', 'The one that has the other on her starboard side.'],
        ['Duty of the stand-on vessel?', 'Keep course and speed (may act if give-way doesn’t; must act to avoid collision).'],
        ['Rule 18 order (most to least privileged)?', 'NUC, RAM, CBD, Fishing, Sailing, Power.']
      ]
    },
    {
      id: 'rules-channels',
      title: 'Narrow channels, TSS & restricted visibility',
      cards: [
        {
          t: 'Rule 9 — Narrow channels',
          b: '<ul><li>Keep as near to the <b>starboard</b> side of the channel as is safe.</li><li>Vessels <b>under 20 m</b> and <b>sailing</b> vessels must <b>not impede</b> a vessel that can only navigate safely within the channel.</li><li>Don’t cross a channel if it impedes such a vessel. Avoid anchoring in a narrow channel.</li><li>Approaching a bend where you can’t see round: one <b>prolonged</b> blast.</li></ul>',
          m: 'Small yacht in a big-ship channel: <b>keep right, keep out of their way, keep to the edge.</b>'
        },
        {
          t: 'Rule 10 — Traffic Separation Schemes (TSS)',
          b: '<ul><li>If you use a lane, go with the traffic flow, keep clear of the separation zone, and join or leave at the ends or at a small angle.</li><li>If you must <b>cross</b>, do it on a <b>heading</b> as nearly as practicable at <b>right angles</b> to the traffic flow — even if the tide sets you sideways.</li><li>Vessels <b>under 20 m</b> and sailing vessels must <b>not impede</b> power-driven vessels following a lane. Use the inshore traffic zone instead where possible.</li></ul>',
          m: 'Cross a TSS like crossing a motorway: <b>straight across (heading at 90°), quickly, no dawdling in the middle.</b>'
        },
        {
          t: 'Rule 19 — Restricted visibility',
          b: '<p>In fog there is <b>no stand-on vessel</b> — everyone must act. Go at safe speed with the engine ready.</p><ul><li>Detected by radar only, forward of the beam: avoid altering course <b>to port</b> (unless you’re overtaking it).</li><li>Abeam or abaft the beam: avoid turning <b>towards</b> it.</li><li>Hear a fog signal apparently <b>forward of your beam</b>: slow to the minimum speed to keep steerage, and if necessary stop, until the danger is over.</li></ul>'
        }
      ],
      flash: [
        ['Which side of a narrow channel do you keep to?', 'The starboard side.'],
        ['Who must not impede vessels confined to a narrow channel?', 'Vessels under 20 m and sailing vessels.'],
        ['How must you cross a TSS?', 'On a heading as nearly as practicable at right angles to the traffic flow.'],
        ['Sound signal approaching a blind bend?', 'One prolonged blast.'],
        ['In fog, you hear a signal forward of the beam. Action?', 'Reduce to minimum steerage speed; stop if necessary.'],
        ['Is there a stand-on vessel in fog when vessels can’t see each other?', 'No — Rule 19 applies; all must take action.']
      ]
    }
  ]
});

Saily.modules.push({
  id: 'lights',
  title: 'Lights, Shapes & Sounds',
  icon: '💡',
  syllabus: 'IRPCS Part C & D: navigation lights, day shapes, sound signals',
  intro: 'At night a ship is just a pattern of coloured dots. Learn to read the pattern and you’ll know what it is, which way it’s going, and who gives way.',
  lessons: [
    {
      id: 'lights-basic',
      title: 'Navigation light basics',
      trainer: 'lights',
      cards: [
        {
          t: 'The lights and their arcs (Rule 21)',
          b: '<dl class="kv"><dt>Masthead</dt><dd>white, <b>225°</b> — from right ahead to 22.5° abaft the beam each side</dd><dt>Sidelights</dt><dd><span class="green">green starboard</span>, <span class="red">red port</span>, <b>112.5°</b> each</dd><dt>Sternlight</dt><dd>white, <b>135°</b> — 67.5° each side of right astern</dd><dt>Towing light</dt><dd><span class="yel">yellow</span>, 135°, above the sternlight</dd><dt>All-round</dt><dd>360°</dd><dt>Flashing</dt><dd>120 or more flashes a minute</dd></dl>',
          fig: 'lightArcs',
          m: '<b>225 + 112.5 + 135</b> — the masthead covers the front, the sidelights split it into red & green, the sternlight covers the back.'
        },
        {
          t: 'How far away can you see them? (Rule 22)',
          b: '<div class="table-wrap"><table><tr><th>Vessel length</th><th>Masthead</th><th>Side</th><th>Stern / all-round</th></tr><tr><td>under 12 m</td><td>2 M</td><td>1 M</td><td>2 M</td></tr><tr><td>12–50 m</td><td>5 M (3 M if &lt;20 m)</td><td>2 M</td><td>2 M</td></tr><tr><td>50 m or more</td><td>6 M</td><td>3 M</td><td>3 M</td></tr></table></div><p>A small yacht’s sidelights are only required to be visible at <b>1 mile</b> — big ships may not see you. Assume you’re invisible.</p>'
        },
        {
          t: 'Power-driven vessels (Rule 23)',
          b: '<ul><li><b>Under 50 m</b>: masthead light + sidelights + sternlight.</li><li><b>50 m or more</b>: <b>two</b> masthead lights, the aft one higher — the angle between them shows which way she’s heading.</li><li><b>Under 12 m</b>: may show an all-round white + sidelights instead.</li><li><b>Under 7 m and max speed ≤ 7 knots</b>: an all-round white light (sidelights if practicable).</li><li>Hovercraft: add an all-round <b>flashing yellow</b>.</li></ul>'
        },
        {
          t: 'Sailing vessels (Rule 25)',
          b: '<ul><li>Underway under sail: <b>sidelights + sternlight</b> — no masthead light.</li><li>Under <b>20 m</b>: may combine them in one <b>tricolour</b> lantern at the masthead (never use the tricolour with the engine on).</li><li>Optional: <b>red over green</b> all-round lights at the masthead, plus sidelights & sternlight (not with a tricolour).</li><li>Under 7 m: if not practicable, a white torch ready to show in time.</li><li><b>Motor-sailing</b>: show power-driven lights (add a masthead light) and by day a <b>cone, point down</b>.</li></ul>',
          m: '<b>“Red over green, sailing machine.”</b> And: <b>a white light over the coloured ones means an engine is running.</b>'
        },
        {
          t: 'Reading aspect at night',
          b: '<ul><li><b>Red + green + white above</b> → power vessel coming straight at you.</li><li><b>Only red</b> (+white) → you see her <b>port side</b>: she is crossing from your right to your left… if she’s on your starboard side, <b>you give way</b>.</li><li><b>Only green</b> (+white) → you see her starboard side.</li><li><b>Single white</b> → a sternlight (you’re overtaking her) or a small boat / anchored vessel.</li><li>Two masthead lights opening or closing tell you if a big ship is turning.</li></ul>',
          m: 'Seeing <b>both</b> sidelights = she’s pointing at you. Act early!'
        }
      ],
      flash: [
        ['Arc of a masthead light?', '225° (ahead to 22.5° abaft the beam each side).'],
        ['Arc of each sidelight?', '112.5°.'],
        ['Arc of a sternlight?', '135°.'],
        ['Colour and position of a towing light?', 'Yellow, 135°, above the sternlight.'],
        ['Minimum visibility of a sidelight on a vessel under 12 m?', '1 mile.'],
        ['Lights for a sailing vessel underway?', 'Sidelights + sternlight (or tricolour if under 20 m). No masthead light.'],
        ['“Red over green” all-round at the masthead?', 'A sailing vessel (optional lights).'],
        ['Power vessel 50 m+ shows how many masthead lights?', 'Two — the aft one higher.'],
        ['You see a white light over red and green — what is it?', 'A power-driven vessel heading towards you.'],
        ['Day shape for a yacht motor-sailing?', 'A cone, point down.']
      ]
    },
    {
      id: 'lights-special',
      title: 'Special vessels: lights & day shapes',
      trainer: 'lights',
      cards: [
        {
          t: 'Towing (Rule 24)',
          b: '<ul><li><b>Two</b> masthead lights in a vertical line (<b>three</b> if the tow is longer than 200 m) + sidelights + sternlight + <span class="yel">yellow towing light</span> above the sternlight.</li><li>The vessel being towed: sidelights + sternlight.</li><li>Tow longer than 200 m: a <b>diamond</b> shape on both tug and tow by day.</li></ul>',
          w: 'Never pass between a tug and its tow — the tow line may be just under the surface.'
        },
        {
          t: 'Fishing (Rule 26)',
          b: '<ul><li><b>Trawling</b>: all-round <span class="green">green over white</span>.</li><li><b>Other fishing</b> (nets, lines): all-round <span class="red">red over white</span>; gear out more than 150 m: an extra all-round white (or a cone point-up by day) towards the gear.</li><li>Plus sidelights & sternlight when making way through the water.</li><li>By day: <b>two cones, points together</b> (like an hourglass).</li></ul>',
          m: '<b>“Green over white — trawling tonight. Red over white — fishing at night.”</b>'
        },
        {
          t: 'Not under command & restricted (Rule 27)',
          b: '<ul><li><b>NUC</b> (broken down — can’t manoeuvre): all-round <span class="red">red over red</span>; by day <b>two balls</b>. Plus sidelights & sternlight if making way.</li><li><b>RAM</b> (restricted by her work — cable laying, dredging, supplying): <span class="red">red</span>-white-<span class="red">red</span> all-round; by day <b>ball–diamond–ball</b>. Plus masthead, side & stern lights if making way.</li><li><b>Dredger with obstruction</b>: also two reds / two balls on the <b>obstructed</b> side, and two greens / two <b>diamonds</b> on the side you may <b>pass</b>.</li><li><b>Diving</b> (small boat): a rigid replica of <b>flag A</b> (white & blue) at least 1 m high. Keep well clear and slow.</li></ul>',
          m: '<b>“Red over red, the captain is dead”</b> (NUC). <b>Red-white-red: restricted ahead</b> (RAM). Dredger: <b>pass on the green / diamond side.</b>'
        },
        {
          t: 'Constrained by draught, pilot, anchored, aground',
          b: '<ul><li><b>CBD</b>: three all-round <span class="red">reds</span> in a vertical line; by day a <b>cylinder</b>.</li><li><b>Pilot vessel</b> on duty: <b>white over red</b> all-round (+ side & stern lights underway).</li><li><b>At anchor</b>: all-round white forward (+ a lower one aft if 50 m or more); by day <b>one ball</b>. Big ships also light their decks.</li><li><b>Aground</b>: anchor light(s) + two all-round <span class="red">reds</span> vertical; by day <b>three balls</b>.</li><li><b>Mine clearance</b>: three all-round greens (or three balls) — keep at least 1000 m away.</li></ul>',
          m: '<b>“White over red, pilot ahead.”</b> · <b>Three reds in a row — deep and slow</b> (CBD). · <b>One ball = anchored, two = broken, three = stuck.</b>'
        }
      ],
      flash: [
        ['Trawler lights?', 'All-round green over white (+ side/stern lights when making way).'],
        ['Fishing (not trawling) lights?', 'All-round red over white.'],
        ['Day shape for a fishing vessel?', 'Two cones, points together.'],
        ['NUC lights and shape?', 'Red over red; two balls.'],
        ['RAM lights and shape?', 'Red-white-red; ball-diamond-ball.'],
        ['Dredger: which side do you pass?', 'The side showing two greens / two diamonds.'],
        ['Constrained by draught lights and shape?', 'Three all-round reds vertical; a cylinder.'],
        ['Pilot vessel lights?', 'White over red all-round.'],
        ['Vessel aground: lights and shape?', 'Anchor light(s) + two reds vertical; three balls.'],
        ['Towing with tow over 200 m: masthead lights and shape?', 'Three masthead lights vertical; a diamond.'],
        ['Small diving boat shows…?', 'Rigid replica of flag A (blue & white), at least 1 m high.']
      ]
    },
    {
      id: 'lights-sounds',
      title: 'Sound signals',
      trainer: 'sounds',
      cards: [
        {
          t: 'Short and prolonged blasts',
          b: '<p><b>Short blast</b> = about <b>1 second</b>. <b>Prolonged blast</b> = <b>4–6 seconds</b>. Vessels 12 m+ must carry a whistle, 20 m+ also a bell, 100 m+ also a gong. Under 12 m: some efficient means of making a sound signal.</p>'
        },
        {
          t: 'Manoeuvring signals — vessels in sight (Rule 34)',
          b: '<dl class="kv"><dt>1 short</dt><dd>I am altering course to <b>starboard</b></dd><dt>2 short</dt><dd>I am altering course to <b>port</b></dd><dt>3 short</dt><dd>I am operating <b>astern</b> propulsion</dd><dt>5+ short, rapid</dt><dd>I <b>doubt</b> you’re taking enough action (“wake up!”)</dd><dt>1 prolonged</dt><dd>approaching a <b>blind bend</b> in a channel</dd><dt>2 long + 1 short</dt><dd>narrow channel: I intend to overtake on your <b>starboard</b> side</dd><dt>2 long + 2 short</dt><dd>…on your <b>port</b> side</dd><dt>long-short-long-short</dt><dd>agreement from the vessel being overtaken</dd></dl><p>Rule 34(a) signals are made by <b>power-driven</b> vessels manoeuvring in sight of each other; may be backed up with light flashes.</p>',
          m: '<b>1 = right, 2 = left, 3 = reverse, 5 = “What are you doing?!”</b>'
        },
        {
          t: 'Fog signals (Rule 35)',
          b: '<dl class="kv"><dt>— (every ≤2 min)</dt><dd>power-driven, <b>making way</b></dd><dt>— — (every ≤2 min)</dt><dd>power-driven, underway but <b>stopped</b></dd><dt>— · · (every ≤2 min)</dt><dd><b>sailing</b>, fishing, NUC, RAM, CBD, towing/pushing</dd><dt>— · · · </dt><dd>the (manned) vessel being <b>towed</b>, straight after the tug</dd><dt>bell 5 s every minute</dt><dd><b>at anchor</b> (+ gong aft if 100 m+); may add · — · to warn</dd><dt>3 strokes + bell + 3 strokes</dt><dd><b>aground</b></dd><dt>· · · ·</dt><dd><b>pilot</b> vessel identity (added to her signal)</dd></dl><p>Vessels under 12 m: any efficient sound signal every 2 minutes or less.</p>',
          m: 'Read them as Morse letters: sailing = <b>D</b> (—··, “<b>D</b>ifficult to manoeuvre”); towed = <b>B</b> (—···, “<b>B</b>ehind”); anchored warning = <b>R</b> (·—·, “<b>R</b>iding at anchor”); pilot = <b>H</b> (····, “<b>H</b>arbour pilot”).'
        }
      ],
      flash: [
        ['Length of a short blast / prolonged blast?', 'About 1 s / 4–6 s.'],
        ['1 short blast means?', 'I am altering course to starboard.'],
        ['2 short blasts means?', 'I am altering course to port.'],
        ['3 short blasts means?', 'I am operating astern propulsion.'],
        ['5 or more short rapid blasts?', 'I doubt your intentions / you are not taking enough action.'],
        ['Fog signal of a sailing vessel?', 'One prolonged + two short (— · ·) at intervals of no more than 2 minutes.'],
        ['Fog signal of a power vessel making way?', 'One prolonged blast every 2 minutes or less.'],
        ['Fog signal of a power vessel underway but stopped?', 'Two prolonged blasts every 2 minutes or less.'],
        ['Fog signal of a vessel at anchor?', 'Rapid bell for ~5 s every minute (+ gong aft if 100 m+).'],
        ['Fog signal of a vessel being towed?', 'One prolonged + three short (— · · ·).'],
        ['Signal approaching a blind bend?', 'One prolonged blast.'],
        ['Narrow channel: “I intend to overtake you on your starboard side”?', 'Two prolonged + one short.']
      ]
    }
  ]
});
