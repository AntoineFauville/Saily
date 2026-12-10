/* Module 4 — Safety (RYA syllabus: Safety) and Module 5 — VHF radio & distress */
Saily.modules.push({
  id: 'safety',
  title: 'Safety & Emergencies',
  icon: '🛟',
  syllabus: 'Safety equipment, lifejackets, MOB, flares, fire, liferaft, helicopter rescue',
  intro: 'This is the module that keeps your family alive. Know where everything is, brief everyone, and practise.',
  lessons: [
    {
      id: 'safety-brief',
      title: 'Safety brief, lifejackets & harnesses',
      cards: [
        {
          t: 'The skipper’s safety brief',
          b: '<p>Before every passage, show <b>every</b> crew member:</p><ul><li>Lifejackets — fitting, crotch strap, how to inflate manually. Harnesses, tethers and <b>jackstays</b>.</li><li>Man-overboard procedure and kit (lifebuoy, danbuoy, throwing line, MOB button).</li><li>VHF/DSC radio and the Mayday card; where flares, EPIRB/PLB and grab bag are.</li><li>Fire extinguishers and fire blanket; the gas routine; seacocks and bilge pumps.</li><li>Liferaft — where it is and how to launch it; first aid kit.</li><li>How to start the engine, use the heads, and “one hand for yourself, one for the boat”.</li></ul>',
          m: 'If <b>you</b> go overboard, someone else must be able to stop the boat, call for help and get you back.'
        },
        {
          t: 'Lifejackets',
          b: '<ul><li>For yachts: at least <b>150 N</b> buoyancy, to ISO 12402-3 — designed to turn an unconscious person face-up.</li><li>Fit a <b>crotch strap</b> (stops it riding up over your head), a <b>spray hood</b> and a <b>light</b>; whistle and reflective tape.</li><li><b>Automatic</b> inflation is usually chosen — it works even if you’re unconscious or in cold-water shock. Manual ones won’t.</li><li>Check regularly: CO₂ cylinder screwed tight and not corroded, firing mechanism in date, no damage. Service at the maker’s interval. (RNLI checks found ~30% of lifejackets inspected would not have worked.)</li></ul>',
          w: 'A lifejacket only works if it’s worn, fitted and serviced.'
        },
        {
          t: 'Harness, tether & jackstays',
          b: '<p>A harness keeps you <b>on</b> the boat. Clip your tether to a strong point or <b>jackstay</b> (a strong line running along the deck) before leaving the cockpit.</p><p>Clip on: at night, in rough weather, in fog, when alone on deck, or whenever the skipper says. Move along the high (windward) side.</p>',
          m: '<b>Clip on before you step out.</b> Best man-overboard drill: don’t go overboard.'
        },
        {
          t: 'Cold water shock — Float to Live',
          b: '<p>Sudden immersion in water below <b>15 °C</b> (UK seas average ~12 °C) causes gasping, panic and a racing heart — the main cause of early drowning.</p><p>RNLI advice: <b>float for 60–90 seconds</b> — lean back, spread arms and legs, control your breathing — until the shock passes. Then call or swim for help.</p>'
        }
      ],
      flash: [
        ['Minimum lifejacket buoyancy for yachting?', '150 N (ISO 12402-3).'],
        ['Why fit a crotch strap?', 'Stops the lifejacket riding up over your face.'],
        ['Why choose automatic inflation?', 'It inflates even if you’re unconscious or in cold-water shock.'],
        ['What is a jackstay?', 'A strong line along the deck you clip your harness tether to.'],
        ['Cold water shock threshold & advice?', 'Below 15 °C. Float to live for 60–90 seconds until breathing is under control.'],
        ['Name 4 things in a safety brief.', 'Lifejackets/harnesses, MOB procedure, VHF/Mayday, fire extinguishers, flares, liferaft, gas, first aid, seacocks…']
      ]
    },
    {
      id: 'safety-mob',
      title: 'Man overboard (MOB)',
      cards: [
        {
          t: 'Immediate actions',
          b: '<ol><li>Shout <b>“Man overboard!”</b> to alert everyone.</li><li><b>Throw</b> the lifebuoy / danbuoy (and anything that floats) towards them.</li><li>Appoint a <b>spotter</b> who points at the casualty continuously and never looks away.</li><li>Press the <b>MOB button</b> on the GPS/plotter to save the position.</li><li>Send a <b>DSC alert / Mayday</b>.</li><li><b>Stop the boat</b> or slow right down, then manoeuvre back.</li></ol>',
          m: '<b>Shout · Throw · Point · Press · Call · Stop.</b>'
        },
        {
          t: 'Getting back and getting them aboard',
          b: '<ul><li>Methods include heaving-to/quick stop, reach-turn-reach, or motoring — the RYA doesn’t prescribe one; <b>practise the one that works on your boat</b>.</li><li>Approach slowly and stop with the casualty alongside — RYA advice is to approach <b>upwind</b> of them so the boat drifts down onto them.</li><li><b>Engine in neutral or off</b> near the casualty — the propeller is lethal.</li><li>Recover with a ladder, scramble net, halyard and strop, or lifting tackle. Lift an exhausted or unconscious casualty <b>horizontally</b> if possible (avoids collapse from “hydrostatic squeeze”).</li><li>Treat for hypothermia and get medical checks — secondary drowning can occur hours later.</li></ul>',
          w: 'MAIB research: in cold water a crew has on average <b>less than 11 minutes</b> before the casualty becomes unresponsive. A <b>tethered</b> MOB being dragged: <b>stop the boat immediately</b>; if you can’t, consider cutting the tether.'
        }
      ],
      flash: [
        ['First 6 MOB actions?', 'Shout, throw lifebuoy/danbuoy, spotter points, press MOB button, DSC/Mayday, stop the boat.'],
        ['Why keep a spotter pointing?', 'A head in the waves is lost from sight in seconds.'],
        ['Engine near a casualty in the water?', 'Neutral or off — propeller danger.'],
        ['How should you lift an exhausted casualty?', 'Horizontally if possible.'],
        ['Tethered MOB being dragged — priority?', 'Stop the boat immediately (consider cutting the tether if you can’t).']
      ]
    },
    {
      id: 'safety-signals',
      title: 'Flares, beacons & distress signals',
      cards: [
        {
          t: 'Pyrotechnic flares',
          b: '<dl class="kv"><dt class="red">Red parachute rocket</dt><dd>Far from help. Climbs ~300 m, burns ~40 s, can be seen up to ~28 miles in good conditions. <b>Never</b> fire near a helicopter.</dd><dt class="red">Red hand flare</dt><dd>Short range, when rescuers or land are <b>in sight</b> — pinpoints you. Burns ~1 minute. Hold downwind, over the side, tilted away (hot dross).</dd><dt style="color:#e8893a">Orange smoke</dt><dd><b>Daylight</b> only, good for aircraft. Buoyant canister ~3 minutes — throw it downwind into the water.</dd><dt>White hand flare</dt><dd><b>Not</b> distress — to warn another vessel of a collision risk.</dd></dl><p>Store dry and accessible (often in a grab bag). Out-of-date flares are unreliable; it’s illegal to dump them or set them off except in an emergency.</p>',
          m: '<b>Rocket = far, Red hand = near, Orange = day, White = “watch out, I’m here!”</b>'
        },
        {
          t: 'EPIRB, PLB & electronic signals',
          b: '<ul><li><b>EPIRB</b> (for the boat) and <b>PLB</b> (worn by a person) send a distress alert on <b>406 MHz</b> via the COSPAS-SARSAT satellites, plus a <b>121.5 MHz</b> homing signal for rescuers. GPS models alert much faster.</li><li>EPIRBs float and can activate automatically; PLBs are manual, smaller, ~24 h battery.</li><li>Beacons must be <b>registered</b> (UK Beacon Registry, free) — rescuers then know who you are.</li><li><b>EVDS</b> (electronic visual distress signals) are not yet in the COLREG list of distress signals — the RYA says don’t rely on them as your only distress signal.</li></ul>'
        },
        {
          t: 'Recognised distress signals (COLREG Annex IV)',
          b: '<ul><li>“<b>MAYDAY</b>” spoken by radio; a <b>DSC distress alert</b>; <b>SOS</b> (··· — — — ···) by any signalling method.</li><li>Red parachute rocket or red hand flare; <b>orange smoke</b>.</li><li>Slowly and repeatedly <b>raising and lowering outstretched arms</b>.</li><li><b>Continuous</b> sounding of a fog-signal apparatus; a gun fired at about 1-minute intervals.</li><li>Flames on the vessel (e.g. burning oil barrel); flag signal <b>N C</b>; a square flag with a ball above or below it.</li><li>Signals from an <b>EPIRB</b>; orange canvas with black square and circle (seen from the air); dye marker.</li></ul>'
        }
      ],
      flash: [
        ['Which flare when far from land / help?', 'Red parachute rocket.'],
        ['Which flare when rescuers are in sight?', 'Red hand flare (pinpoints position).'],
        ['Which flare by day for aircraft?', 'Orange smoke.'],
        ['Is a white flare a distress signal?', 'No — it warns another vessel of collision risk.'],
        ['Why never fire a parachute rocket near a helicopter?', 'It could hit or blind the aircraft.'],
        ['EPIRB/PLB distress frequency?', '406 MHz (via COSPAS-SARSAT), with 121.5 MHz homing.'],
        ['Name a distress signal you can make with no equipment.', 'Slowly raising and lowering outstretched arms.']
      ]
    },
    {
      id: 'safety-fire',
      title: 'Fire, gas & carbon monoxide',
      cards: [
        {
          t: 'Fire triangle & extinguishers',
          b: '<p>Fire needs <b>heat, fuel and oxygen</b> — remove any one and it goes out.</p><dl class="kv"><dt>Dry powder</dt><dd>Versatile (often ABC), but messy, corrosive and blown by wind.</dd><dt>Foam</dt><dd>Solids and liquids (A, B) — not electrical.</dd><dt>CO₂</dt><dd>Electrical and small liquid fires, no residue — but can suffocate people in a small space.</dd><dt>Water</dt><dd>Solids only — <b>never</b> on fuel, fat or electrics.</dd><dt>Fire blanket</dt><dd>Beside the cooker — best for a pan/fat fire.</dd></dl><p>Fit extinguishers near each cabin exit and the companionway so you never have to reach past the fire.</p>'
        },
        {
          t: 'Engine and galley fires',
          b: '<ul><li><b>Engine fire:</b> stop the engine, shut off fuel, and <b>don’t open the engine compartment</b> (it feeds the fire oxygen) — discharge the extinguisher through the fire port or use a fitted system.</li><li><b>Pan fire:</b> turn off the gas, smother with a fire blanket, leave it covered.</li><li>If the fire gets out of control: Mayday, everyone in lifejackets, prepare to abandon to the liferaft.</li></ul>'
        },
        {
          t: 'Gas (LPG)',
          b: '<p>Bottled gas is <b>heavier than air</b> — a leak sinks into the bilge and waits for a spark.</p><ul><li>Bottles stored upright in a locker that <b>drains overboard</b>.</li><li>Turn gas <b>off at the bottle</b> when not in use; flame-failure devices on appliances; a <b>gas alarm</b> low down.</li><li>Smell gas? Turn off at the cylinder, no switches, no flames, ventilate, evacuate. Never test for leaks with a flame.</li></ul>',
          w: 'LPG + bilge + spark = explosion. Gas off at the bottle every time.'
        },
        {
          t: 'Carbon monoxide — the silent killer',
          b: '<p>CO has no colour, smell or taste. Sources: engine and generator exhausts, heaters, cookers, barbecues.</p><p>Symptoms: <b>headache, dizziness, nausea, tiredness</b> — like flu or seasickness. Fit a boat-suitable <b>CO alarm</b> (BS EN 50291-2) and test it; keep ventilation clear; never bring a barbecue into the cabin.</p>'
        }
      ],
      flash: [
        ['Three sides of the fire triangle?', 'Heat, fuel, oxygen.'],
        ['Which extinguisher must never be used on fuel, fat or electrics?', 'Water.'],
        ['Best tool for a pan fire?', 'Fire blanket (after turning off the gas).'],
        ['Engine fire — open the engine hatch?', 'No — discharge through the fire port; stop engine, shut off fuel.'],
        ['Why is LPG dangerous on a boat?', 'Heavier than air — collects in the bilge and can explode.'],
        ['CO poisoning symptoms?', 'Headache, dizziness, nausea, tiredness — fit a CO alarm.']
      ]
    },
    {
      id: 'safety-liferaft',
      title: 'Liferaft, grab bag & helicopter rescue',
      cards: [
        {
          t: 'Abandoning to the liferaft',
          b: '<p><b>Only step UP into a liferaft</b> — stay with the yacht while she floats: she’s bigger, warmer and easier to find.</p><ol><li>Mayday sent, lifejackets on, warm clothes, grab bag ready.</li><li>Check the <b>painter</b> is tied to a strong point, then launch over the side (usually leeward).</li><li>Pull out the painter until it inflates; bring the raft alongside.</li><li>Board directly from the yacht if you can (stay dry); someone strong goes first to help others in.</li><li>Cut the painter only when you must, stream the drogue, close the canopy, take seasickness tablets, keep a lookout.</li></ol>'
        },
        {
          t: 'Grab bag',
          b: '<p>Waterproof, floats, kept by the companionway — <b>don’t borrow from it</b>. In priority order:</p><ol><li><b>Alerting & locating</b>: handheld VHF, EPIRB/PLB, flares, SART, torch/strobe, mirror.</li><li><b>Protection</b>: warm clothing, survival bags.</li><li><b>Medical</b>: first aid kit, seasickness tablets.</li><li><b>Food & water</b>.</li></ol><p>Plus: knife, bailer, documents, phone in a waterproof pouch.</p>'
        },
        {
          t: 'Helicopter rescue',
          b: '<ul><li>Talk to the Coastguard/helicopter on the VHF channel they give you (in the UK often <b>Ch 67</b>).</li><li>Clear the deck: stow loose gear (it can be sucked up), remove danbuoys, aerials or flagstaffs from the transfer area. Usually lower sails and motor on the steady course you’re given.</li><li>Signal with <b>orange smoke</b> by day or a <b>red hand flare</b> at night — <b>never a parachute rocket</b>.</li><li><b>Hi-line</b>: let it touch the water/deck first (static discharge), one person handles it, flake it into a bucket, and <b>never tie it to the boat</b>.</li><li>Once the winchman is aboard, <b>he is in charge</b> — follow his instructions.</li></ul>'
        }
      ],
      flash: [
        ['When should you get into the liferaft?', 'Only step UP into it — when the yacht is actually sinking.'],
        ['Before launching the liferaft, check…?', 'The painter is tied to a strong point.'],
        ['Grab bag priority order?', 'Alerting/locating, protection, medical, food & water.'],
        ['Hi-line from a helicopter — tie it to the boat?', 'Never. One person handles it; let it earth first.'],
        ['Which flare near a helicopter?', 'Orange smoke by day / red hand flare at night — never a rocket.'],
        ['Who is in charge once the winchman is aboard?', 'The winchman.']
      ]
    }
  ]
});

Saily.modules.push({
  id: 'radio',
  title: 'VHF Radio & Distress Calls',
  icon: '📻',
  syllabus: 'Sending a distress call by VHF · DSC · Pan-Pan · MSI',
  intro: 'A Mayday is the most important thing you may ever say. Learn it word-perfect, and stick a Mayday card by the radio.',
  lessons: [
    {
      id: 'radio-basics',
      title: 'VHF basics, channels & prowords',
      trainer: 'radio',
      cards: [
        {
          t: 'VHF essentials',
          b: '<ul><li>VHF works roughly <b>line of sight</b> — range depends on aerial height (Coastguard coverage out to about 30 miles).</li><li><b>DSC</b> (Digital Selective Calling) sends digital alerts and calls with your <b>MMSI</b> — a 9-digit identity number — and usually your GPS position.</li><li>UK law: the boat needs a <b>Ship Radio Licence</b> and the operator a certificate — the RYA <b>SRC</b> (Short Range Certificate) is the minimum.</li><li>Use <b>low power (1 W)</b> first, except for distress (high power, 25 W).</li></ul>'
        },
        {
          t: 'Key channels',
          b: '<dl class="kv"><dt>Ch 16</dt><dd>Distress, urgency, safety & calling — keep a listening watch</dd><dt>Ch 70</dt><dd>DSC only — <b>never</b> voice</dd><dt>Ch 13</dt><dd>Bridge-to-bridge navigation safety (big ships)</dd><dt>Ch 67</dt><dd>UK small-craft safety channel (Coastguard working channel)</dd><dt>Ch 62/63/64</dt><dd>UK Coastguard Maritime Safety Information broadcasts</dd><dt>Ch 6, 8, 72, 77</dt><dd>Common ship-to-ship (UK)</dd><dt>Ch 80, M (37)</dt><dd>UK marinas</dd></dl>',
          m: '<b>16 to shout, 70 is a button, 13 for ships, 67 for the Coastguard to talk to you.</b>'
        },
        {
          t: 'Prowords & good practice',
          b: '<dl class="kv"><dt>OVER</dt><dd>I’ve finished, your turn</dd><dt>OUT</dt><dd>conversation ended (never “over and out”)</dd><dt>SAY AGAIN</dt><dd>repeat</dd><dt>I SPELL</dt><dd>spelling phonetically follows</dd><dt>CORRECTION</dt><dd>I made a mistake</dd><dt>ROGER</dt><dd>message received</dd><dt>WAIT</dt><dd>pause, I’ll come back</dd><dt>ALL STATIONS</dt><dd>to everyone</dd></dl><p>Listen before transmitting, keep it short, always identify yourself.</p>'
        },
        {
          t: 'Phonetic alphabet',
          b: '<div class="phon">' + 'Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu'.split(' ').map((w) => '<div><b>' + w[0] + '</b>' + w + '</div>').join('') + '</div><p class="mt1">Numbers are said digit by digit; “fife” for 5 and “niner” for 9.</p>',
          m: 'Practise spelling your boat’s name and callsign until it’s automatic — try the Radio trainer.'
        }
      ],
      flash: [
        ['VHF distress, safety & calling channel?', 'Channel 16.'],
        ['What is Channel 70 for?', 'DSC digital alerts only — never voice.'],
        ['UK small-craft safety (Coastguard working) channel?', 'Channel 67.'],
        ['Big-ship bridge-to-bridge channel?', 'Channel 13.'],
        ['What is an MMSI?', 'A 9-digit identity number for your radio/vessel used by DSC.'],
        ['Minimum UK VHF operator qualification?', 'SRC — Short Range Certificate (plus a Ship Radio Licence for the boat).'],
        ['“Over” vs “Out”?', 'Over = your turn to talk. Out = conversation ended.'],
        ['Phonetic: M, P, Q?', 'Mike, Papa, Quebec.']
      ]
    },
    {
      id: 'radio-mayday',
      title: 'MAYDAY & DSC distress alert',
      trainer: 'radio',
      cards: [
        {
          t: 'When is it a MAYDAY?',
          b: '<p>MAYDAY = <b>grave and imminent danger</b> to a vessel or person, needing <b>immediate</b> assistance: sinking, fire out of control, man overboard, life-threatening injury.</p><p>False alerts can be prosecuted — but <b>never hesitate in a real emergency</b>.</p>'
        },
        {
          t: 'DSC distress alert',
          b: '<ol><li>Lift the cover of the red <b>DISTRESS</b> button.</li><li>If there’s time, select the nature of distress (fire, sinking, MOB…).</li><li><b>Press and hold</b> until the alert is sent (most radios count down a few seconds). It transmits your MMSI and GPS position.</li><li>The radio switches to Ch 16. Wait about <b>15 seconds</b> for an acknowledgement, then make the <b>voice Mayday</b> on Ch 16.</li></ol>'
        },
        {
          t: 'The MAYDAY voice call (in order)',
          b: '<ol><li><b>MAYDAY, MAYDAY, MAYDAY</b></li><li><b>THIS IS</b> [boat name × 3], [call sign], [MMSI]</li><li><b>MAYDAY</b> [boat name, call sign, MMSI]</li><li><b>MY POSITION IS</b> … (lat/long, or bearing & distance <b>from</b> a known point)</li><li><b>Nature of distress</b> (e.g. “sinking”, “on fire”)</li><li><b>Assistance required</b> (“require immediate assistance”)</li><li><b>Number of persons</b> on board</li><li><b>Other information</b> (e.g. “abandoning to liferaft”, “4 lifejackets”)</li><li><b>OVER</b></li></ol><p>No answer after about a minute? Check the set and repeat.</p>',
          m: '<b>MIPDANIO</b> — <b>M</b>ayday · <b>I</b>dentify · <b>P</b>osition · <b>D</b>istress · <b>A</b>ssistance · <b>N</b>umber of people · <b>I</b>nformation · <b>O</b>ver. Keep a Mayday card with your boat name, call sign and MMSI by the radio.'
        }
      ],
      flash: [
        ['What qualifies as a MAYDAY?', 'Grave and imminent danger to a vessel or person requiring immediate assistance.'],
        ['After pressing the DSC distress button, how long before the voice Mayday?', 'Wait ~15 seconds for acknowledgement, then call on Ch 16.'],
        ['Mnemonic for the Mayday message?', 'MIPDANIO: Mayday, Identify, Position, Distress, Assistance, Number, Info, Over.'],
        ['How many times do you say your boat name after “THIS IS”?', 'Three times (then call sign and MMSI).'],
        ['How do you give position without lat/long?', 'Bearing and distance FROM a known charted point.'],
        ['What does a DSC alert transmit automatically?', 'Your MMSI and (if connected) GPS position.']
      ]
    },
    {
      id: 'radio-panpan',
      title: 'PAN-PAN, SÉCURITÉ & hearing a Mayday',
      trainer: 'radio',
      cards: [
        {
          t: 'PAN-PAN — urgency',
          b: '<p>Serious, but <b>not grave and imminent</b>: engine failure drifting slowly towards danger, dismasting, a medical problem that isn’t immediately life-threatening.</p><ol><li><b>PAN-PAN, PAN-PAN, PAN-PAN</b></li><li><b>ALL STATIONS</b> × 3</li><li><b>THIS IS</b> [boat name × 3], call sign, MMSI</li><li>Position, the problem, the help you want … <b>OVER</b></li></ol><p>(For long messages the Coastguard may move you to a working channel.) Medical advice: the UK Coastguard can link you to a doctor — start with a Pan-Pan.</p>'
        },
        {
          t: 'SÉCURITÉ — safety',
          b: '<p>Pronounced “say-cure-ee-tay”. Navigation or weather safety information — e.g. a large floating container adrift, or the Coastguard announcing a gale warning on Ch 16 before broadcasting on a working channel.</p>',
          m: '<b>MAYDAY = life in danger now. PAN-PAN = problem, need help. SÉCURITÉ = safety info for everyone.</b>'
        },
        {
          t: 'If you hear a MAYDAY',
          b: '<ul><li>Stop transmitting, <b>listen</b> on Ch 16, write down the details and position.</li><li>Near the coast the Coastguard will usually answer — wait. If there is <b>no response after ~5 minutes</b> and you can help, acknowledge and tell them what help you can give.</li><li>If you can’t help but heard no answer, send a <b>MAYDAY RELAY</b>.</li><li>Radio silence words: <b>SEELONCE MAYDAY</b> (keep off the channel), <b>PRUDONCE</b> (restricted working may resume), <b>SEELONCE FEENEE</b> (distress traffic over).</li></ul>'
        },
        {
          t: 'Sent a false alert?',
          b: '<p>Don’t just switch off. Cancel it on the radio if possible, then make a voice call on Ch 16: <i>“All stations × 3, this is [name × 3, call sign, MMSI], position…, cancel my distress alert of [time]. Out.”</i></p>'
        }
      ],
      flash: [
        ['PAN-PAN means…?', 'Urgency — serious problem but not grave and imminent danger.'],
        ['SÉCURITÉ means…?', 'A safety message (navigation or weather warning).'],
        ['You hear a Mayday — first action?', 'Stop transmitting, listen on Ch 16 and write down details.'],
        ['What is a Mayday Relay?', 'Passing on a distress message for another vessel that hasn’t been answered.'],
        ['“SEELONCE FEENEE” means?', 'Distress traffic has ended — normal working may resume.'],
        ['False DSC alert — what to do?', 'Cancel it and make an “all stations” voice cancellation on Ch 16.']
      ]
    },
    {
      id: 'radio-msi',
      title: 'Weather & safety broadcasts (MSI)',
      cards: [
        {
          t: 'UK Maritime Safety Information',
          b: '<ul><li>HM Coastguard broadcasts MSI (inshore forecasts, gale & strong-wind warnings, navigation warnings) on VHF <b>every 3 hours</b>. It’s <b>announced on Ch 16</b>, then broadcast on <b>Ch 62, 63 or 64</b>.</li><li>Gale warnings are broadcast on receipt.</li><li><b>NAVTEX</b>: printed/screen text broadcasts — <b>518 kHz</b> international (English, ~270 miles), <b>490 kHz</b> UK inshore forecasts.</li><li>BBC Radio 4 <b>Shipping Forecast</b>: <b>00:48 and 05:20</b> daily, plus 12:00 at weekends (FM / BBC Sounds).</li></ul>'
        },
        {
          t: 'Around the world',
          b: '<p>Every coastal state runs its own MSI: listen for coastguard announcements on Ch 16, and use <b>NAVTEX</b> (518 kHz works worldwide in GMDSS areas). Offshore, satellite services (Inmarsat SafetyNET) carry warnings. Check the almanac or pilot book for local times and channels.</p>'
        }
      ],
      flash: [
        ['How is UK Coastguard MSI announced and broadcast?', 'Announced on Ch 16, broadcast on Ch 62/63/64, every 3 hours.'],
        ['NAVTEX international frequency?', '518 kHz (English, ~270 nm).'],
        ['NAVTEX UK inshore frequency?', '490 kHz.'],
        ['Radio 4 shipping forecast times?', '00:48 and 05:20 daily (+ 12:00 at weekends).']
      ]
    }
  ]
});
