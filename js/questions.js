/* Saily question bank. Q(id, module, question, correctAnswer, [wrong answers], explanation). Options are shuffled at runtime. */
(function () {
  'use strict';
  const S = window.Saily;
  const Q = (id, m, q, right, wrongs, x) => S.questions.push({ id: 'q-' + id, m, q, o: [right].concat(wrongs), a: 0, x });

  /* ---------------- basics ---------------- */
  Q('b1', 'basics', 'Which side of a yacht is “port”?', 'The left side, looking forward', ['The right side, looking forward', 'The back of the boat', 'The side facing the wind'], 'Port = left looking forward, red light. “Port” and “left” both have four letters.');
  Q('b2', 'basics', 'What is a yacht’s draught?', 'The depth from the waterline to the bottom of the keel', ['The height of the mast above the water', 'The width of the hull', 'The height of the hull above the water'], 'Draught = how deep you go. Essential for every tidal height calculation.');
  Q('b3', 'basics', 'What are halyards used for?', 'Hoisting sails', ['Trimming sails in and out', 'Holding the mast up sideways', 'Tying the boat to a pontoon'], 'Halyards hoist, sheets shape.');
  Q('b4', 'basics', 'The wind is coming over your starboard side. Which tack are you on?', 'Starboard tack', ['Port tack', 'You are running', 'It depends on where the boom is'], 'The tack is named after the side the wind comes over — the boom is on the opposite side.');
  Q('b5', 'basics', 'Roughly how close to the wind can a typical yacht sail?', 'About 45°', ['About 10°', 'About 90°', 'Directly into it with enough speed'], 'The no-go zone is about 45° either side of the wind.');
  Q('b6', 'basics', 'Which point of sail has the wind at 90° to the boat?', 'Beam reach', ['Close-hauled', 'Broad reach', 'Run'], 'On the beam = 90°.');
  Q('b7', 'basics', 'What is gybing?', 'Turning the stern through the wind', ['Turning the bow through the wind', 'Reducing sail area', 'Stopping head to wind'], 'Gybing: the stern passes through the wind and the boom swings across — control the mainsheet!');
  Q('b8', 'basics', 'Your windward jib telltale is fluttering. What should you do?', 'Bear away (or sheet in)', ['Head up', 'Ease the sheet', 'Gybe'], 'Windward telltale lifting = too close to the wind / sail too eased.');
  Q('b9', 'basics', 'What is the “leech” of a sail?', 'The back (trailing) edge', ['The front edge', 'The bottom edge', 'The top corner'], 'Luff leads, leech lags.');
  Q('b10', 'basics', 'What does a preventer do?', 'Stops the boom swinging across in an accidental gybe', ['Prevents the anchor dragging', 'Stops the jib from flapping', 'Prevents water entering the cockpit'], 'Rigged from the boom end forward when running.');
  Q('b11', 'basics', 'As a boat speeds up on a reach, the apparent wind…', 'Moves forward', ['Moves aft', 'Stays the same as the true wind', 'Disappears'], 'Apparent wind = true wind + wind of your own motion, so it draws forward with speed.');
  Q('b12', 'basics', 'What is a lee shore?', 'A shore the wind is blowing onto', ['A shore sheltered from the wind', 'A shore with no tide', 'The shore on your port side'], 'Lee shores are dangerous — if anything fails you are blown onto them.');

  /* ---------------- ropes ---------------- */
  Q('r1', 'ropes', 'Which knot makes a fixed loop that will not slip?', 'Bowline', ['Clove hitch', 'Reef knot', 'Rolling hitch'], 'Rabbit out of the hole, round the tree, back down the hole.');
  Q('r2', 'ropes', 'Which knot would you use as a stopper in the end of a jib sheet?', 'Figure of eight', ['Bowline', 'Sheet bend', 'Clove hitch'], 'Figure of eight = stopper knot, easy to undo.');
  Q('r3', 'ropes', 'Which knot joins two ropes of different thickness?', 'Sheet bend', ['Reef knot', 'Clove hitch', 'Round turn & two half hitches'], 'Thicker rope forms the bight; double sheet bend for very different sizes.');
  Q('r4', 'ropes', 'Which knot can be tied and released to a ring while the rope is under load?', 'Round turn & two half hitches', ['Bowline', 'Reef knot', 'Figure of eight'], 'The round turn takes the load while you tie or untie the hitches.');
  Q('r5', 'ropes', 'You have a riding turn on a winch. Which knot helps take the load off?', 'Rolling hitch', ['Bowline', 'Reef knot', 'Clove hitch'], 'A rolling hitch grips the loaded sheet; lead it to another winch.');
  Q('r6', 'ropes', 'Which rope material is best for an anchor warp?', 'Nylon — it stretches and absorbs shock', ['Polypropylene — it floats', 'Dyneema — it doesn’t stretch', 'Polyester — it’s rigid'], 'Nylon = nice and stretchy.');
  Q('r7', 'ropes', 'Which rope floats and is used for rescue lines?', 'Polypropylene', ['Nylon', 'Polyester', 'Wire'], 'PolyPROPylene PROPs itself up.');
  Q('r8', 'ropes', 'Why should a reef knot NOT be used to join two loaded ropes?', 'It can capsize and slip undone', ['It is too hard to tie', 'It jams permanently', 'It weakens the rope by 90%'], 'Use a sheet bend to join ropes.');
  Q('r9', 'ropes', 'Which way do sheet winches turn?', 'Clockwise', ['Anticlockwise', 'Either way', 'Depends on the side of the boat'], 'Winches wind clockwise.');
  Q('r10', 'ropes', 'Why should you not finish a jib sheet on a cleat with a locking hitch?', 'It may not release quickly in a gust', ['It damages the cleat', 'It is not strong enough', 'It is against the COLREGs'], 'Sheets must always be quick to release.');
  Q('r11', 'ropes', 'Which hitch is quick but only good for temporary use, e.g. fenders?', 'Clove hitch', ['Bowline', 'Rolling hitch', 'Sheet bend'], 'It can slip with changing loads.');

  /* ---------------- anchoring ---------------- */
  Q('a1', 'anchor', 'Minimum scope when anchoring with all chain?', '4 × the depth', ['2 × the depth', '6 × the depth', '10 × the depth'], 'Chain 4×, chain and rope 6× — use high-water depth.');
  Q('a2', 'anchor', 'Minimum scope with a chain and rope (warp) rode?', '6 × the depth', ['3 × the depth', '4 × the depth', 'Equal to the depth'], 'Rope is lighter so needs more scope.');
  Q('a3', 'anchor', 'Which seabed gives the best holding?', 'Mud or sand', ['Rock', 'Weed', 'Stones'], 'Rock and weed stop the anchor digging in.');
  Q('a4', 'anchor', 'What day shape shows a vessel at anchor?', 'One black ball', ['Two black balls', 'A cone point down', 'A cylinder'], 'One ball forward where best seen.');
  Q('a5', 'anchor', 'How do you approach to anchor?', 'Into the wind or tide — whichever is stronger', ['Always downwind', 'Across the wind', 'At full speed to set the anchor'], 'Stem the stronger — it gives you control at low ground speed.');
  Q('a6', 'anchor', 'How can you tell if you are dragging anchor?', 'Transits or bearings on fixed objects change', ['The anchor ball moves', 'The chain is vertical', 'The depth stays the same'], 'Set transits/bearings and a GPS anchor alarm.');
  Q('a7', 'anchor', 'What do springs do when alongside?', 'Stop the boat moving forward and aft', ['Hold the bow in to the pontoon only', 'Act as fenders', 'Raise the boat at low tide'], 'Bow spring runs aft from the bow, stern spring forward from the stern.');
  Q('a8', 'anchor', 'When rafted up, how should you cross another boat?', 'Across her foredeck', ['Through her cockpit', 'Along her side deck by the cabin windows', 'Over her stern'], 'Foredeck — respect the other crew’s privacy.');
  Q('a9', 'anchor', 'What depth should you use to calculate scope?', 'The depth at high water', ['The depth at low water', 'The charted depth', 'Half the depth'], 'Plan for the deepest water during your stay.');

  /* ---------------- safety ---------------- */
  Q('s1', 'safety', 'Minimum recommended lifejacket buoyancy for yachting?', '150 N', ['50 N', '100 N', '275 N only'], '150 N (ISO 12402-3) turns an unconscious person face-up.');
  Q('s2', 'safety', 'Why fit a crotch strap to a lifejacket?', 'So it doesn’t ride up over the wearer’s face', ['To make it inflate faster', 'To attach a harness tether', 'It is only for children'], 'RNLI tests show crotch straps greatly improve performance.');
  Q('s3', 'safety', 'Which flare do you use when a rescue boat is in sight?', 'Red hand flare', ['Red parachute rocket', 'White hand flare', 'Orange smoke at night'], 'Red hand flares pinpoint your position for rescuers close by.');
  Q('s4', 'safety', 'Which flare must NEVER be used when a helicopter is nearby?', 'Red parachute rocket', ['Red hand flare', 'Orange smoke', 'All flares are fine'], 'A rocket could hit or blind the aircraft.');
  Q('s5', 'safety', 'A white hand flare is used to…', 'Warn another vessel of a collision risk', ['Signal distress', 'Show you are anchored', 'Request a pilot'], 'White is not a distress signal.');
  Q('s6', 'safety', 'Which signal is a recognised distress signal under COLREG Annex IV?', 'Slowly raising and lowering outstretched arms', ['Waving one arm quickly', 'Flashing a white light', 'Sounding one prolonged blast'], 'Also: Mayday, DSC alert, SOS, red flares, orange smoke, continuous fog signal…');
  Q('s7', 'safety', 'Someone falls overboard. What is the very first action?', 'Shout “Man overboard!”', ['Start the engine', 'Lower the sails', 'Call the coastguard on the phone'], 'Shout, throw, point, press MOB, DSC/Mayday, stop the boat.');
  Q('s8', 'safety', 'Why appoint a spotter during a MOB?', 'A person in the water is easily lost from sight', ['To steer the boat', 'To operate the radio', 'To prepare the liferaft'], 'Point continuously and never look away.');
  Q('s9', 'safety', 'Bottled LPG gas is dangerous on boats because…', 'It is heavier than air and collects in the bilge', ['It is lighter than air and fills the cabin', 'It corrodes the hull', 'It is poisonous to breathe'], 'Gas off at the bottle; locker draining overboard; gas alarm low down.');
  Q('s10', 'safety', 'Which extinguisher should never be used on a fat or fuel fire?', 'Water', ['Dry powder', 'Foam', 'Fire blanket'], 'Water spreads burning fat and fuel.');
  Q('s11', 'safety', 'When should you get into a liferaft?', 'Only when the yacht is sinking — step up into it', ['As soon as anything goes wrong', 'When the engine fails', 'When the wind reaches Force 7'], 'The yacht is the best liferaft while she floats.');
  Q('s12', 'safety', 'A helicopter lowers a hi-line. What should you do with it?', 'Let it earth, handle it with one person, never tie it to the boat', ['Tie it securely to a cleat', 'Grab it immediately before it touches anything', 'Wrap it round the mast'], 'The hi-line must never be secured to the vessel.');
  Q('s13', 'safety', 'What frequency does an EPIRB/PLB use to alert satellites?', '406 MHz', ['156.8 MHz (Ch 16)', '121.5 MHz only', '2182 kHz'], '406 MHz via COSPAS-SARSAT; 121.5 MHz for homing.');
  Q('s14', 'safety', 'Cold water shock: what does the RNLI advise?', 'Float for 60–90 seconds until breathing is under control', ['Swim hard for shore immediately', 'Take off your lifejacket', 'Shout continuously'], 'Float to Live.');
  Q('s15', 'safety', 'Common symptoms of carbon monoxide poisoning?', 'Headache, dizziness, nausea, tiredness', ['Rash and itching', 'High fever', 'Sneezing'], 'CO is invisible and odourless — fit an alarm.');
  Q('s16', 'safety', 'In a grab bag, what is the top priority?', 'Items to alert and locate you (VHF, EPIRB, flares)', ['Food', 'Fishing kit', 'Spare clothes'], 'Alerting → protection → medical → food & water.');

  /* ---------------- radio ---------------- */
  Q('v1', 'radio', 'Which VHF channel is for distress, safety and calling?', 'Channel 16', ['Channel 70', 'Channel 13', 'Channel 67'], 'Keep a listening watch on 16.');
  Q('v2', 'radio', 'Channel 70 is used for…', 'DSC digital alerts only', ['Voice distress calls', 'Marina calls', 'Ship-to-ship chat'], 'Never use voice on 70.');
  Q('v3', 'radio', 'When should a MAYDAY be sent?', 'Grave and imminent danger requiring immediate assistance', ['Engine failure in open water with no danger', 'To ask for a weather forecast', 'Running out of fuel near a marina'], 'Otherwise it is usually a PAN-PAN.');
  Q('v4', 'radio', 'What comes immediately after “MAYDAY MAYDAY MAYDAY”?', '“This is” + boat name three times, call sign, MMSI', ['Your position', 'Number of people on board', '“Over”'], 'MIPDANIO: Mayday, Identify, Position, Distress, Assistance, Number, Info, Over.');
  Q('v5', 'radio', 'After pressing the DSC distress button, what do you do?', 'Wait ~15 seconds for acknowledgement, then send the voice Mayday on Ch 16', ['Switch the radio off', 'Change to Ch 70 and speak', 'Wait 10 minutes'], 'The voice call follows the DSC alert.');
  Q('v6', 'radio', 'Your engine has failed and you are drifting slowly, no immediate danger. Which call?', 'PAN-PAN', ['MAYDAY', 'SÉCURITÉ', 'No call needed'], 'Urgency, not grave and imminent danger.');
  Q('v7', 'radio', 'A SÉCURITÉ call is for…', 'Navigation or weather safety information', ['Distress', 'Medical urgency', 'Calling a marina'], 'e.g. a large unlit object adrift, gale warnings.');
  Q('v8', 'radio', 'What does “SEELONCE FEENEE” mean?', 'Distress traffic has ended', ['Radio silence — distress in progress', 'Restricted working may resume', 'Please repeat'], 'SEELONCE MAYDAY = silence; PRUDONCE = restricted working; SEELONCE FEENEE = finished.');
  Q('v9', 'radio', 'What is an MMSI?', 'A 9-digit number identifying your vessel/radio for DSC', ['The ship radio licence number', 'Your VHF operator certificate', 'A GPS position format'], 'Programmed into your DSC radio.');
  Q('v10', 'radio', 'How is UK Coastguard Maritime Safety Information broadcast?', 'Announced on Ch 16, then broadcast on Ch 62, 63 or 64', ['Only on Ch 16', 'Only on NAVTEX', 'On Ch 70 by voice'], 'Every 3 hours; gale warnings on receipt.');
  Q('v11', 'radio', 'The phonetic word for “J” is…', 'Juliett', ['Jaguar', 'Jupiter', 'Jamaica'], 'Alfa, Bravo, Charlie… Juliett, Kilo, Lima…');
  Q('v12', 'radio', 'Which proword ends a conversation?', 'OUT', ['OVER', 'OVER AND OUT', 'ROGER'], 'Never “over and out”.');
  Q('v13', 'radio', 'You hear a Mayday and nobody answers for 5 minutes. You can help. What do you do?', 'Acknowledge it and tell them what help you can give', ['Ignore it', 'Send a Sécurité', 'Switch to Ch 70'], 'If you can’t help, send a Mayday Relay.');
  Q('v14', 'radio', 'Minimum UK qualification to operate a VHF/DSC radio?', 'Short Range Certificate (SRC)', ['Day Skipper', 'Yachtmaster', 'None'], 'Plus a Ship Radio Licence for the boat.');

  /* ---------------- rules ---------------- */
  Q('c1', 'rules', 'Two sailing yachts on different tacks are converging. Who gives way?', 'The one on port tack', ['The one on starboard tack', 'The faster one', 'The larger one'], 'Rule 12(a)(i).');
  Q('c2', 'rules', 'Two sailing yachts on the same tack. Who gives way?', 'The windward one', ['The leeward one', 'The one on the right', 'The one overtaking only'], 'Rule 12(a)(ii).');
  Q('c3', 'rules', 'For Rule 12, the windward side is…', 'The side opposite the mainsail', ['The side the mainsail is on', 'Always the starboard side', 'The side nearest land'], 'Rule 12(b).');
  Q('c4', 'rules', 'A sailing yacht is overtaking a slow motor cruiser. Who gives way?', 'The sailing yacht', ['The motor cruiser', 'Neither', 'Whichever is larger'], 'Rule 13: the overtaking vessel keeps clear, whatever its type.');
  Q('c5', 'rules', 'When are you an overtaking vessel?', 'Approaching from more than 22.5° abaft the other vessel’s beam', ['Whenever you are faster', 'Approaching from ahead', 'Approaching from her port bow'], 'At night you would see only her sternlight.');
  Q('c6', 'rules', 'Two power-driven vessels meet head-on. What should they do?', 'Both alter course to starboard', ['Both alter to port', 'The smaller alters to port', 'Both stop'], 'Rule 14: pass port to port.');
  Q('c7', 'rules', 'Two power vessels are crossing. Which gives way?', 'The one that has the other on her starboard side', ['The one that has the other on her port side', 'The faster one', 'The one heading north'], 'Rule 15: “If to starboard red appear, ’tis your duty to keep clear.”');
  Q('c8', 'rules', 'You are motoring with sails up. Under the rules you are…', 'A power-driven vessel', ['A sailing vessel', 'Restricted in ability to manoeuvre', 'Not under command'], 'Machinery propelling = power-driven. Show a cone point down by day.');
  Q('c9', 'rules', 'How do you know if risk of collision exists?', 'The compass bearing of the other vessel doesn’t appreciably change', ['The other vessel gets smaller', 'The bearing changes quickly', 'The other vessel sounds one short blast'], 'Steady bearing + closing range = collision course (Rule 7).');
  Q('c10', 'rules', 'Which vessel is highest in the Rule 18 order (others keep out of her way)?', 'Not under command', ['Fishing', 'Sailing', 'Constrained by draught'], 'NUC, RAM, CBD, fishing, sailing, power.');
  Q('c11', 'rules', 'A sailing yacht and a vessel engaged in trawling meet. Who keeps clear?', 'The sailing yacht', ['The trawler', 'Whoever is to port', 'Neither'], 'Rule 18: sailing keeps out of the way of fishing vessels.');
  Q('c12', 'rules', 'How should you cross a Traffic Separation Scheme?', 'On a heading as near as practicable to 90° to the traffic flow', ['At a shallow angle following the traffic', 'On a track at 90° regardless of heading', 'Through the separation zone diagonally'], 'Rule 10(c) — the heading is at right angles.');
  Q('c13', 'rules', 'In a narrow channel, a yacht under 20 m must…', 'Not impede a vessel that can only navigate within the channel', ['Always have right of way', 'Keep to the port side', 'Anchor if a ship approaches'], 'Rule 9(b). Keep to the starboard side of the channel.');
  Q('c14', 'rules', 'What is the duty of the stand-on vessel?', 'Keep course and speed', ['Alter course to starboard early', 'Stop immediately', 'Sound three short blasts'], 'Rule 17 — but act if the give-way vessel doesn’t.');
  Q('c15', 'rules', 'In fog you hear a fog signal apparently forward of your beam. What must you do?', 'Reduce to minimum steerage speed and stop if necessary', ['Turn hard to port', 'Increase speed to get clear', 'Sound five short blasts and continue'], 'Rule 19(e).');
  Q('c16', 'rules', 'In fog a vessel is detected by radar ahead and slightly to starboard. Which alteration should you avoid?', 'An alteration to port', ['An alteration to starboard', 'Reducing speed', 'Stopping'], 'Rule 19(d)(i), unless she is being overtaken.');
  Q('c17', 'rules', 'You are on port tack and can’t tell what tack a boat to windward is on. What do you do?', 'Keep out of her way', ['Hold your course', 'Sound one short blast', 'Tack immediately onto starboard'], 'Rule 12(a)(iii).');

  /* ---------------- lights & sounds ---------------- */
  Q('l1', 'lights', 'What is the arc of a masthead light?', '225°', ['112.5°', '135°', '360°'], 'From right ahead to 22.5° abaft the beam on each side.');
  Q('l2', 'lights', 'What is the arc of a sternlight?', '135°', ['225°', '112.5°', '180°'], '67.5° each side of right astern.');
  Q('l3', 'lights', 'At night you see a red light only. You are looking at…', 'The vessel’s port side', ['The vessel’s starboard side', 'Her stern', 'A vessel at anchor'], 'Red = port.');
  Q('l4', 'lights', 'You see a white light above a red and a green light, all close together. This is…', 'A power-driven vessel heading straight towards you', ['A sailing vessel moving away', 'A vessel at anchor', 'A pilot vessel'], 'Both sidelights = she is pointing at you.');
  Q('l5', 'lights', 'Red over green all-round lights at the masthead indicate…', 'A sailing vessel', ['A fishing vessel', 'A pilot vessel', 'A vessel aground'], '“Red over green, sailing machine.”');
  Q('l6', 'lights', 'All-round green over white lights indicate…', 'A vessel trawling', ['A pilot vessel', 'A sailing vessel', 'A vessel not under command'], '“Green over white, trawling tonight.”');
  Q('l7', 'lights', 'All-round red over white lights indicate…', 'A vessel fishing (not trawling)', ['A pilot vessel', 'A vessel aground', 'A dredger'], '“Red over white, fishing at night.”');
  Q('l8', 'lights', 'All-round white over red lights indicate…', 'A pilot vessel on duty', ['A fishing vessel', 'A vessel at anchor', 'A towing vessel'], '“White over red, pilot ahead.”');
  Q('l9', 'lights', 'Two all-round red lights in a vertical line indicate…', 'A vessel not under command', ['A vessel at anchor', 'A sailing vessel', 'A dredger’s safe side'], '“Red over red, the captain is dead.” Plus anchor lights = aground.');
  Q('l10', 'lights', 'Red-white-red all-round lights vertically indicate…', 'A vessel restricted in her ability to manoeuvre', ['A vessel constrained by draught', 'A vessel not under command', 'A pilot vessel'], 'Day shape: ball-diamond-ball.');
  Q('l11', 'lights', 'Three all-round red lights vertically indicate…', 'A vessel constrained by her draught', ['A vessel aground', 'A minesweeper', 'A vessel towing'], 'Day shape: a cylinder.');
  Q('l12', 'lights', 'What day shape shows a vessel aground?', 'Three balls in a vertical line', ['Two balls', 'One ball', 'A diamond'], 'One = anchored, two = NUC, three = aground.');
  Q('l13', 'lights', 'What day shape does a fishing vessel show?', 'Two cones with points together', ['A cone point down', 'A cylinder', 'Ball-diamond-ball'], 'Like an hourglass.');
  Q('l14', 'lights', 'Which day shape must a yacht motor-sailing show?', 'A cone, point down', ['A ball', 'A cone, point up', 'Nothing'], 'Rule 25(e).');
  Q('l15', 'lights', 'A dredger shows two balls on one side and two diamonds on the other. Which side do you pass?', 'The diamond side', ['The ball side', 'Either side', 'Neither — stop'], 'Diamonds (green lights at night) mark the side you may pass.');
  Q('l16', 'lights', 'A towing light is…', 'Yellow, above the sternlight', ['White, above the masthead light', 'Red, below the sternlight', 'Blue flashing'], 'Same arc as a sternlight (135°).');
  Q('l17', 'lights', 'A tow longer than 200 m: what shape does the tug show by day?', 'A diamond', ['A ball', 'A cylinder', 'Two cones'], 'And three masthead lights at night.');
  Q('l18', 'lights', 'Minimum range of a sidelight on a vessel under 12 m?', '1 mile', ['2 miles', '3 miles', '5 miles'], 'Small boats are hard to see — assume you are invisible.');
  Q('l19', 'lights', 'One short blast from a power vessel means…', 'I am altering course to starboard', ['I am altering course to port', 'I am going astern', 'I doubt your intentions'], '1 starboard, 2 port, 3 astern.');
  Q('l20', 'lights', 'Three short blasts mean…', 'I am operating astern propulsion', ['I am altering to port', 'Danger', 'I am at anchor'], 'The boat is going backwards.');
  Q('l21', 'lights', 'Five or more short rapid blasts mean…', 'I doubt that you are taking sufficient action to avoid collision', ['I am in distress', 'I am turning around', 'Welcome'], 'Rule 34(d) — the “wake up” signal.');
  Q('l22', 'lights', 'Fog signal of a sailing vessel underway?', 'One prolonged and two short blasts every 2 minutes or less', ['One prolonged blast every 2 minutes', 'Two prolonged blasts every 2 minutes', 'Rapid bell every minute'], 'Morse “D”.');
  Q('l23', 'lights', 'Fog signal of a power vessel underway but stopped?', 'Two prolonged blasts every 2 minutes or less', ['One prolonged blast every 2 minutes', 'Three short blasts', 'Bell for 5 seconds every minute'], 'Making way = one prolonged; stopped = two prolonged.');
  Q('l24', 'lights', 'Fog signal of a vessel at anchor (under 100 m)?', 'Rapid ringing of a bell for about 5 seconds every minute', ['One prolonged blast every 2 minutes', 'Three bell strokes every 2 minutes', 'Continuous horn'], 'Over 100 m also a gong aft.');
  Q('l25', 'lights', 'How long is a prolonged blast?', '4–6 seconds', ['About 1 second', '2 seconds', '10 seconds'], 'Short blast ≈ 1 second.');
  Q('l26', 'lights', 'A power-driven vessel of 50 m or more shows how many masthead lights?', 'Two, the after one higher', ['One', 'Three in a vertical line', 'None'], 'The angle between them shows her heading.');

  /* ---------------- buoyage ---------------- */
  Q('y1', 'buoyage', 'In IALA Region A, a port-hand lateral mark is…', 'Red, can-shaped', ['Green, conical', 'Red, conical', 'Green, can-shaped'], 'Is there any red port left?');
  Q('y2', 'buoyage', 'In IALA Region B, a starboard-hand lateral mark is…', 'Red, conical', ['Green, conical', 'Red, can-shaped', 'Yellow, conical'], 'Red Right Returning.');
  Q('y3', 'buoyage', 'Which of these countries uses IALA Region B?', 'USA', ['United Kingdom', 'Australia', 'Greece'], 'Americas, Japan, South Korea, Philippines, Taiwan are Region B.');
  Q('y4', 'buoyage', 'Which marks differ between Region A and Region B?', 'Lateral (and preferred channel) marks only', ['Cardinal marks', 'All marks', 'Safe water marks'], 'Everything else is the same worldwide.');
  Q('y5', 'buoyage', 'A north cardinal mark has which topmark?', 'Two black cones both pointing up', ['Two cones both pointing down', 'Two cones base to base', 'Two black balls'], 'North = up.');
  Q('y6', 'buoyage', 'Where should you pass a south cardinal mark?', 'To the south of it', ['To the north of it', 'Either side', 'Leave it to port'], 'Safe water is on the named side.');
  Q('y7', 'buoyage', 'A buoy shows VQ(3) 5s white. It is…', 'An east cardinal', ['A west cardinal', 'A south cardinal', 'An isolated danger mark'], '3 o’clock = east.');
  Q('y8', 'buoyage', 'A buoy shows Q(9) 15s white. It is…', 'A west cardinal', ['An east cardinal', 'A north cardinal', 'A safe water mark'], '9 o’clock = west.');
  Q('y9', 'buoyage', 'Why does a south cardinal light end with a long flash?', 'So its 6 flashes can’t be confused with 3 or 9', ['To save battery', 'To mark the deepest water', 'It means the danger is moving'], 'VQ(6)+LFl 10s or Q(6)+LFl 15s.');
  Q('y10', 'buoyage', 'Black with a red band, two black balls on top, Fl(2) white. This is…', 'An isolated danger mark', ['A safe water mark', 'A special mark', 'A north cardinal'], 'Sits on a small danger with navigable water around.');
  Q('y11', 'buoyage', 'Red and white vertical stripes with a single red ball topmark. This is…', 'A safe water mark', ['An isolated danger mark', 'A preferred channel mark', 'A port-hand mark'], 'Landfall or mid-channel — safe water all round.');
  Q('y12', 'buoyage', 'A yellow buoy with a yellow X topmark is…', 'A special mark', ['A cardinal mark', 'An emergency wreck mark', 'A safe water mark'], 'Marks spoil grounds, racing marks, outfalls etc.');
  Q('y13', 'buoyage', 'Blue and yellow vertical stripes with a yellow cross topmark mark…', 'A new wreck (emergency wreck marking buoy)', ['A diving area', 'A safe water landfall', 'A water-ski area'], 'The only mark with blue — light alternates blue/yellow.');
  Q('y14', 'buoyage', 'Which light rhythm is reserved for preferred channel marks?', 'Fl(2+1)', ['Fl(2)', 'VQ(3)', 'Iso'], 'Composite group flashing.');
  Q('y15', 'buoyage', 'Region A: a red can buoy with a green band marks…', 'A preferred channel to starboard', ['A preferred channel to port', 'An isolated danger', 'A wreck'], 'Treat it as a port-hand mark — the main channel is to starboard.');
  Q('y16', 'buoyage', 'An occulting light is one where…', 'Light is on longer than it is off', ['Light and dark are equal', 'Light is off longer than on', 'It changes colour'], 'Occulting = mostly on with short eclipses.');
  Q('y17', 'buoyage', '“Iso 4s” means…', 'Equal periods of light and dark, repeating every 4 s', ['4 flashes every second', 'A 4-second long flash', 'Occulting every 4 s'], 'Isophase = equal.');
  Q('y18', 'buoyage', 'In “Fl(3) R 10s 12m 6M”, what is 6M?', 'Nominal range 6 nautical miles', ['Height 6 m', 'Period 6 seconds', '6 flashes'], 'Then 12m = height (above MHWS on UK charts).');
  Q('y19', 'buoyage', 'Region A, leaving harbour: green conical buoys should be…', 'On your port side', ['On your starboard side', 'Passed on either side', 'Avoided completely'], 'Direction of buoyage is from seaward — reverse it when leaving.');
  Q('y20', 'buoyage', 'Are the Caribbean islands in IALA Region A or B?', 'Region B', ['Region A', 'Neither', 'Both'], 'The whole of the Americas incl. the Caribbean is Region B.');
  Q('y21', 'buoyage', 'Which part of the world uses Region A?', 'Europe, Africa, Australia, most of Asia', ['North America', 'South America', 'Japan and the Philippines'], 'Everything except the Americas, Japan, South Korea, Philippines, Taiwan.');

  /* ---------------- charts ---------------- */
  Q('n1', 'charts', '1 nautical mile is equal to…', '1 minute of latitude', ['1 minute of longitude', '1 degree of latitude', '1000 m'], '≈1852 m. Measure on the latitude scale.');
  Q('n2', 'charts', 'Where on the chart do you measure distance?', 'The latitude scale at the side, level with your area', ['The longitude scale at top or bottom', 'Anywhere along the border', 'The compass rose'], 'Miles on the side, never on the top.');
  Q('n3', 'charts', 'An underlined figure 2₃ on a chart means…', 'It dries 2.3 m above chart datum', ['Depth 2.3 m below chart datum', 'A wreck 2.3 m deep', 'Height of a light 23 m'], 'Underlined = drying height.');
  Q('n4', 'charts', 'Charted depths (soundings) are measured below…', 'Chart datum', ['Mean sea level', 'MHWS', 'HAT'], 'Chart datum ≈ LAT in the UK.');
  Q('n5', 'charts', 'How are paper charts kept up to date?', 'From Notices to Mariners', ['They never change', 'Only by buying new ones every year', 'From the shipping forecast'], 'Note corrections in the bottom-left margin.');
  Q('n6', 'charts', 'You sail at 6 knots for 40 minutes. How far do you go?', '4 miles', ['2.4 miles', '6 miles', '4.6 miles'], '6 × 40/60 = 4.');
  Q('n7', 'charts', 'What does XTE on a GPS mean?', 'Cross-track error — distance off your planned track', ['Expected time en route', 'Extra tidal effect', 'Exact time of arrival'], 'Useful for staying on a planned line.');
  Q('n8', 'charts', 'Does a receive-only AIS make your yacht visible to ships?', 'No', ['Yes', 'Only at night', 'Only within 1 mile'], 'You need a transponder (Class B) to transmit.');
  Q('n9', 'charts', 'A chart abbreviation “M” for the seabed means…', 'Mud', ['Marl', 'Mussels', 'Metres'], 'S sand, M mud, R rock, Wd weed, Sh shells.');
  Q('n10', 'charts', 'Why should you zoom in on a chart plotter?', 'Small-scale views may hide dangers', ['To save battery', 'To improve GPS accuracy', 'It is required by law'], 'Rocks and buoys can disappear when zoomed out.');

  /* ---------------- compass ---------------- */
  Q('k1', 'compass', 'Variation is…', 'The angle between true and magnetic north', ['The error caused by the boat’s engine', 'The difference between two compasses', 'The change of wind direction'], 'Found on the chart’s compass rose.');
  Q('k2', 'compass', 'Deviation is caused by…', 'Magnetic fields on the boat itself', ['The Earth’s magnetic field', 'The tide', 'Your position on the globe'], 'It changes with the boat’s heading — see the deviation card.');
  Q('k3', 'compass', 'Course 210°T, variation 5°W. Magnetic course?', '215°M', ['205°M', '210°M', '220°M'], 'True → magnetic: add West.');
  Q('k4', 'compass', 'Course 045°T, variation 3°E. Magnetic course?', '042°M', ['048°M', '045°M', '039°M'], 'True → magnetic: subtract East.');
  Q('k5', 'compass', 'Hand-bearing compass reads 300°M, variation 4°W. True bearing?', '296°T', ['304°T', '300°T', '292°T'], 'Magnetic → true: subtract West (CADET: add East).');
  Q('k6', 'compass', 'Compass 100°C, deviation 2°E, variation 3°W. True?', '099°T', ['101°T', '105°T', '095°T'], 'C→M: +2 (East) = 102°M. M→T: −3 (West) = 099°T.');
  Q('k7', 'compass', 'Compass rose: 4°20′W 2016 (10′E). Variation in 2026?', '2°40′W', ['6°00′W', '4°20′W', '3°20′W'], '10 years × 10′ = 100′ = 1°40′ less: 4°20′ − 1°40′ = 2°40′W.');
  Q('k8', 'compass', 'What does “Error West, compass Best” mean?', 'With a westerly error the compass reading is bigger than true', ['West is the best direction to sail', 'Compass is accurate in the west', 'Always subtract west'], 'Error East, compass Least.');
  Q('k9', 'compass', 'Why must you keep a phone away from the steering compass?', 'It can cause deviation', ['It causes variation', 'It blocks GPS', 'It affects the tide'], 'Anything magnetic or electronic near the compass deflects it.');

  /* ---------------- chartwork ---------------- */
  Q('w1', 'chartwork', 'A DR (dead reckoning) position takes account of…', 'Course steered and distance run only', ['Course, distance, leeway and tide', 'GPS only', 'Tide only'], 'EP adds leeway and tidal stream.');
  Q('w2', 'chartwork', 'How is a tidal stream marked on a plot?', 'Three arrowheads', ['One arrowhead', 'Two arrowheads', 'A triangle'], '1 water track, 2 ground track, 3 tide.');
  Q('w3', 'chartwork', 'Which symbol shows an estimated position (EP)?', 'A triangle with a dot', ['A circle with a dot', 'A square', 'A cross'], 'Fix = circle; EP = triangle.');
  Q('w4', 'chartwork', 'Steering 090°T, wind from the north, 5° leeway. Water track?', '095°T', ['085°T', '090°T', '100°T'], 'Leeway pushes you downwind (south).');
  Q('w5', 'chartwork', 'Taking a 3-point fix, which bearing should you take last?', 'The object nearest the beam', ['The object right ahead', 'The furthest object', 'The object astern'], 'Its bearing changes fastest.');
  Q('w6', 'chartwork', 'A large cocked hat in a 3-point fix suggests…', 'An error — retake or check the bearings', ['A very accurate fix', 'Strong tide', 'Correct use of variation'], 'Small is fine; assume the corner nearest danger.');
  Q('w7', 'chartwork', 'In a course-to-steer construction, what do you draw from the start point first (after the ground track)?', 'The tidal stream vector for one hour', ['The boat speed arc', 'The leeway angle', 'The compass course'], 'Tide first, then boat speed.');
  Q('w8', 'chartwork', 'Why plot a course to steer instead of pointing at the destination?', 'To allow for the tidal stream pushing you sideways', ['To save fuel only', 'Because the compass is wrong', 'Because of variation'], 'Otherwise you arrive up- or down-tide of your target.');
  Q('w9', 'chartwork', 'For a 2-hour passage, how do you apply the tide in a CTS?', 'Plot both hourly tide vectors end to end, then swing 2 × boat speed', ['Use only the first hour’s tide', 'Ignore the tide', 'Steer a new course every 10 minutes'], 'One course for the whole leg.');
  Q('w10', 'chartwork', 'A transit is…', 'Two charted objects in line, giving a position line with no compass error', ['The time taken to cross a channel', 'A type of buoy', 'A GPS mode'], 'Great for pilotage and checking deviation.');
  Q('w11', 'chartwork', 'A clearing bearing “NLT 270°” means…', 'Keep the bearing not less than 270°', ['Never sail west', 'Not later than 2700 hrs', 'Keep the object on your beam'], 'If it drops below 270° you’re heading into danger.');

  /* ---------------- tides ---------------- */
  Q('t1', 'tides', 'Spring tides occur around…', 'New and full moon', ['First and last quarter', 'Spring season only', 'Every Sunday'], 'Sun and Moon in line — big range.');
  Q('t2', 'tides', 'Compared to neaps, spring tides have…', 'A larger range and stronger streams', ['A smaller range and weaker streams', 'The same range', 'No high water'], 'Springs spring up high and drop low.');
  Q('t3', 'tides', 'Depth of water = ?', 'Charted depth + height of tide', ['Charted depth − height of tide', 'Height of tide − draught', 'Range ÷ 2'], 'Basic tidal formula.');
  Q('t4', 'tides', 'A rock dries 1.2 m. Height of tide is 3.0 m. Depth of water over it?', '1.8 m', ['4.2 m', '3.0 m', '1.2 m'], 'Height of tide − drying height.');
  Q('t5', 'tides', 'Rule of twelfths: what fraction of the range changes in the 3rd hour?', '3/12', ['1/12', '2/12', '6/12'], '1, 2, 3, 3, 2, 1.');
  Q('t6', 'tides', 'LW 1.0 m, HW 4.6 m. Height 3 hours after LW (rule of twelfths)?', '2.8 m', ['3.4 m', '2.2 m', '4.0 m'], 'Range 3.6 m; 6/12 = 1.8 m; 1.0 + 1.8 = 2.8 m.');
  Q('t7', 'tides', 'UK almanac tide times are in UT. In summer you must…', 'Add 1 hour for BST', ['Subtract 1 hour', 'Add 2 hours', 'Do nothing'], 'A classic exam trap.');
  Q('t8', 'tides', 'On modern UK charts, bridge clearances are given above…', 'HAT', ['Chart datum', 'MLWS', 'Mean sea level'], 'Older charts used MHWS.');
  Q('t9', 'tides', 'Tidal stream atlas figures “14,27” mean…', '1.4 kn at neaps, 2.7 kn at springs', ['14 kn and 27 kn', '1.4 kn at springs, 2.7 kn at neaps', 'Direction 140°, rate 2.7 kn'], 'Tenths of a knot, neaps first.');
  Q('t10', 'tides', 'The “set” of a tidal stream is…', 'The direction it flows towards', ['The direction it flows from', 'Its speed', 'The time of slack water'], 'Wind blows FROM, tide flows TO.');
  Q('t11', 'tides', 'Wind against tide produces…', 'Short, steep, uncomfortable seas', ['Flat calm water', 'Faster tides', 'Fog'], 'Avoid it, especially off headlands at springs.');
  Q('t12', 'tides', 'Where shouldn’t you use the rule of twelfths?', 'Where tides are irregular, e.g. the Solent', ['In the English Channel', 'At springs', 'At night'], 'Double high waters spoil the simple curve.');
  Q('t13', 'tides', 'High atmospheric pressure tends to make the tide…', 'Lower than predicted', ['Higher than predicted', 'Earlier', 'Later'], 'Roughly 1 cm per hPa.');
  Q('t14', 'tides', 'Charted depth 0.5 m, draught 1.6 m, you want 0.5 m under the keel. Minimum height of tide?', '1.6 m', ['2.6 m', '0.5 m', '2.1 m'], 'Draught + clearance − charted depth = 1.6 + 0.5 − 0.5.');
  Q('t15', 'tides', 'Tidal diamond tables give stream directions in…', 'Degrees true, the direction the stream flows towards', ['Degrees magnetic, from', 'Compass points', 'Degrees relative to the boat'], 'Direction (°T) and spring/neap rates.');

  /* ---------------- weather ---------------- */
  Q('x1', 'weather', 'What Beaufort force is a gale?', 'Force 8', ['Force 6', 'Force 7', 'Force 10'], '34–40 knots.');
  Q('x2', 'weather', 'In a forecast, “soon” means…', 'Within 6 to 12 hours', ['Within 6 hours', 'More than 12 hours', 'Within 1 hour'], 'Imminent <6 h, soon 6–12 h, later >12 h.');
  Q('x3', 'weather', '“Imminent” means…', 'Within 6 hours', ['Within 1 hour', '6–12 hours', 'Tomorrow'], 'Imminent < 6 h.');
  Q('x4', 'weather', 'Visibility “poor” in a forecast is…', '1000 m to 2 nautical miles', ['Less than 1000 m', '2 to 5 miles', 'More than 5 miles'], 'Very poor (fog) < 1000 m.');
  Q('x5', 'weather', 'The wind changes from SW to W. It has…', 'Veered', ['Backed', 'Freshened', 'Moderated'], 'Veering = clockwise.');
  Q('x6', 'weather', 'Force 6 wind speed?', '22–27 knots', ['11–16 knots', '17–21 knots', '28–33 knots'], 'Strong breeze — reef!');
  Q('x7', 'weather', 'In the northern hemisphere, winds blow around a depression…', 'Anticlockwise', ['Clockwise', 'Straight into the centre', 'Outwards from the centre'], 'Reversed in the southern hemisphere.');
  Q('x8', 'weather', 'Buys Ballot’s law: in the northern hemisphere, back to the wind, low pressure is on your…', 'Left', ['Right', 'Front', 'Behind you'], 'Southern hemisphere: right.');
  Q('x9', 'weather', 'Closely spaced isobars indicate…', 'Strong winds', ['Light winds', 'Fog', 'High pressure'], 'Tight gradient = strong wind.');
  Q('x10', 'weather', 'As a cold front passes, the wind typically…', 'Veers sharply with squalls, and pressure rises', ['Backs and drops', 'Becomes calm for days', 'Stays the same'], 'Then clearer air and showers.');
  Q('x11', 'weather', 'Sea fog (advection fog) forms when…', 'Warm moist air moves over a colder sea', ['Land cools on a clear night', 'A cold front passes', 'Pressure rises quickly'], 'It can persist even in a breeze.');
  Q('x12', 'weather', 'A sea breeze typically blows…', 'Onshore on sunny afternoons', ['Offshore at night', 'Only in winter', 'Only in fog'], 'Land heats, air rises, sea air flows in.');
  Q('x13', 'weather', 'What is the order of an area forecast in the Shipping Forecast?', 'Wind, sea state, weather, visibility', ['Weather, wind, visibility, sea', 'Pressure, wind, rain', 'Visibility, wind, weather, sea'], 'W-S-W-V.');
  Q('x14', 'weather', 'Radiation fog usually…', 'Forms over land on clear calm nights and clears in the morning', ['Forms at sea in strong winds', 'Lasts for weeks', 'Only occurs in summer afternoons'], 'Drifts into harbours and rivers.');
  Q('x15', 'weather', 'Pressure falling “very rapidly” means…', 'More than 6 hPa in 3 hours', ['0.1–1.5 hPa in 3 hours', '1 hPa per day', '3 hPa in 24 hours'], 'Expect strong winds soon.');

  /* ---------------- passage ---------------- */
  Q('p1', 'passage', 'Which regulation requires small craft skippers to plan a passage?', 'SOLAS Chapter V', ['MARPOL Annex V', 'COLREG Rule 5', 'There is no such requirement'], 'SOLAS V regulation 34.');
  Q('p2', 'passage', 'Fog descends. What is your first action?', 'Fix your position', ['Increase speed to get home quickly', 'Turn off the navigation lights', 'Head for the shipping lane'], 'Then lifejackets, reflector, lights, fog signals, lookouts, safe speed.');
  Q('p3', 'passage', 'In fog, why might you head for shallow water?', 'Large ships can’t follow you there', ['The fog is thinner', 'The tide is weaker', 'It is required by the rules'], 'Keep out of the big-ship lanes.');
  Q('p4', 'passage', 'What is a pilotage plan for?', 'Navigating by eye in confined waters without going below', ['Planning fuel stops', 'Booking a pilot', 'Registering with the coastguard'], 'Headings, buoys, transits, clearing bearings, turning points.');
  Q('p5', 'passage', 'Can you throw plastic waste overboard far offshore?', 'Never', ['Yes, beyond 12 miles', 'Yes, beyond 3 miles', 'Only biodegradable plastic'], 'MARPOL: no plastics anywhere.');
  Q('p6', 'passage', 'A “bolt hole” in a passage plan is…', 'A port of refuge you can divert to', ['A leak in the hull', 'A shortcut through rocks', 'A type of anchor'], 'Know when you can enter it (tide, weather, night).');
  Q('p7', 'passage', 'How often should a passage log be written?', 'At least hourly and at course changes', ['Only at departure', 'Once a day', 'Only in emergencies'], 'Lets you plot a DR/EP if electronics fail.');

  /* ---------------- world ---------------- */
  Q('g1', 'world', 'Sailing from the Mediterranean to the Caribbean, what changes in buoyage?', 'Region A to Region B — red marks to starboard when entering', ['Nothing changes', 'Cardinal marks are reversed', 'Safe water marks become green'], 'Brief the crew the day you change region.');
  Q('g2', 'world', 'Which marks are identical in both IALA regions?', 'Cardinal, isolated danger, safe water, special and wreck marks', ['Port and starboard lateral marks', 'Preferred channel marks', 'None'], 'Only lateral marks swap colour.');
  Q('g3', 'world', 'In the southern hemisphere, winds circulate around a low…', 'Clockwise', ['Anticlockwise', 'Straight in', 'They don’t circulate'], 'The reverse of the northern hemisphere.');
  Q('g4', 'world', 'Where is a courtesy flag flown?', 'From the starboard spreader', ['From the stern', 'From the port spreader', 'At the masthead'], 'The yellow Q flag is flown when requiring clearance.');
  Q('g5', 'world', 'European inland waterways use which rules?', 'CEVNI', ['COLREGs only', 'US Inland Rules', 'SOLAS VI'], 'Different signs and marks — check before you go.');
})();
