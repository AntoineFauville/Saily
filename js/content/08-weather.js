/* Module 13 — Meteorology */
Saily.modules.push({
  id: 'weather',
  title: 'Weather',
  icon: '🌦️',
  syllabus: 'Forecast sources · shipping forecast terms · Beaufort scale · highs, lows & fronts',
  intro: 'The decision that keeps a family safe is usually made in harbour: should we go at all? Learn to read a forecast precisely.',
  lessons: [
    {
      id: 'wx-sources',
      title: 'Forecasts & the Shipping Forecast',
      cards: [
        {
          t: 'Where to get a forecast',
          b: '<ul><li><b>Shipping Forecast</b> (BBC Radio 4: 00:48 & 05:20, plus 12:00 at weekends; Met Office website).</li><li><b>Inshore Waters Forecast</b> — out to 12 miles; more useful for coastal day sailing.</li><li><b>HM Coastguard VHF</b> MSI broadcasts every 3 hours (announced on Ch 16), gale warnings on receipt.</li><li><b>NAVTEX</b>, harbour office notices, Met Office apps and websites, GRIB files (computer model data — no human check, use with care).</li></ul><p>Look at the <b>trend</b> over several days, not a single forecast.</p>'
        },
        {
          t: 'Order of the Shipping Forecast',
          b: '<ol><li><b>Gale warnings</b> in force.</li><li><b>General synopsis</b> — where the highs and lows are, their pressure and movement.</li><li><b>Area forecasts</b> for each sea area: <b>wind</b> (direction and force), <b>sea state</b>, <b>weather</b>, <b>visibility</b>.</li></ol><p>Example: <i>“Portland: Southwest 5 to 7, occasionally gale 8 later. Moderate or rough. Rain. Good, occasionally poor.”</i></p>',
          m: '<b>W-S-W-V</b>: <b>W</b>ind, <b>S</b>ea, <b>W</b>eather, <b>V</b>isibility.'
        }
      ],
      flash: [
        ['Shipping Forecast times on Radio 4?', '00:48 and 05:20 (plus 12:00 at weekends).'],
        ['Order of an area forecast?', 'Wind, sea state, weather, visibility.'],
        ['Which forecast covers up to 12 miles offshore?', 'The Inshore Waters Forecast.'],
        ['What comes first in the Shipping Forecast?', 'Gale warnings, then the general synopsis.']
      ]
    },
    {
      id: 'wx-terms',
      title: 'Forecast terms (Met Office)',
      cards: [
        {
          t: 'Gales and timing',
          b: '<dl class="kv"><dt>Gale</dt><dd>Force <b>8</b> (34–40 kn) or gusts 43–51 kn</dd><dt>Severe gale</dt><dd>Force 9 (41–47 kn)</dd><dt>Storm</dt><dd>Force 10 (48–55 kn)</dd><dt>Violent storm</dt><dd>Force 11 (56–63 kn)</dd><dt>Hurricane force</dt><dd>Force 12 (64 kn+)</dd></dl><p><b>Timing:</b> <b>Imminent</b> = within 6 h of issue · <b>Soon</b> = 6–12 h · <b>Later</b> = more than 12 h.</p><p>Inshore <b>strong wind warnings</b> are issued for Force 6 or more.</p>',
          m: '<b>I-S-L = 6-12-12+</b>: Imminent under 6, Soon 6 to 12, Later after 12.'
        },
        {
          t: 'Visibility and sea state',
          b: '<div class="table-wrap"><table><tr><th>Visibility</th><th>Distance</th></tr><tr><td>Very poor (fog)</td><td>less than 1000 m</td></tr><tr><td>Poor</td><td>1000 m – 2 M</td></tr><tr><td>Moderate</td><td>2 – 5 M</td></tr><tr><td>Good</td><td>more than 5 M</td></tr></table></div><div class="table-wrap"><table><tr><th>Sea state</th><th>Wave height</th></tr><tr><td>Smooth</td><td>&lt; 0.5 m</td></tr><tr><td>Slight</td><td>0.5 – 1.25 m</td></tr><tr><td>Moderate</td><td>1.25 – 2.5 m</td></tr><tr><td>Rough</td><td>2.5 – 4 m</td></tr><tr><td>Very rough</td><td>4 – 6 m</td></tr><tr><td>High</td><td>6 – 9 m</td></tr></table></div>'
        },
        {
          t: 'Wind and pressure words',
          b: '<ul><li><b>Veering</b> — wind direction changes <b>clockwise</b> (e.g. SW → W).</li><li><b>Backing</b> — changes <b>anticlockwise</b> (e.g. SE → NE).</li><li>Wind direction is always where it blows <b>FROM</b>.</li><li>Pressure falling <b>quickly</b> = 3.6–6 hPa in 3 h; <b>very rapidly</b> = more than 6 hPa in 3 h — expect strong wind.</li><li>Systems moving <b>slowly</b> &lt; 15 kn · <b>steadily</b> 15–25 · <b>rather quickly</b> 25–35 · <b>rapidly</b> 35–45 · <b>very rapidly</b> &gt; 45 kn.</li></ul>',
          m: '<b>Veer = clockwise (like a Vehicle turning right). Back = anticlockwise.</b>'
        }
      ],
      flash: [
        ['What force is a gale?', 'Force 8 (34–40 knots).'],
        ['“Imminent” means?', 'Within 6 hours of issue.'],
        ['“Soon” means?', '6 to 12 hours from issue.'],
        ['“Later” means?', 'More than 12 hours from issue.'],
        ['Visibility “poor”?', '1000 m to 2 nautical miles.'],
        ['Visibility “moderate”?', '2 to 5 nautical miles.'],
        ['Visibility “good”?', 'More than 5 nautical miles.'],
        ['Veering means?', 'Wind direction changing clockwise.'],
        ['Backing means?', 'Wind direction changing anticlockwise.'],
        ['Sea state “rough” wave height?', '2.5 to 4 m.']
      ]
    },
    {
      id: 'wx-beaufort',
      title: 'The Beaufort scale',
      trainer: 'weather',
      cards: [
        {
          t: 'Beaufort wind force scale',
          b: '<div class="table-wrap"><table><tr><th>F</th><th>Description</th><th>Knots</th><th>Sea</th></tr>' +
            [['0', 'Calm', '<1', 'Glassy'], ['1', 'Light air', '1–3', 'Ripples'], ['2', 'Light breeze', '4–6', 'Small wavelets'], ['3', 'Gentle breeze', '7–10', 'Large wavelets, scattered white horses'], ['4', 'Moderate breeze', '11–16', 'Small waves, frequent white horses'], ['5', 'Fresh breeze', '17–21', 'Moderate waves, many white horses, some spray'], ['6', 'Strong breeze', '22–27', 'Large waves, white foam crests everywhere'], ['7', 'Near gale', '28–33', 'Sea heaps up, foam in streaks'], ['8', 'Gale', '34–40', 'Moderately high waves, crests break into spindrift'], ['9', 'Severe gale', '41–47', 'High waves, dense foam, spray affects visibility'], ['10', 'Storm', '48–55', 'Very high waves, sea looks white'], ['11', 'Violent storm', '56–63', 'Exceptionally high waves'], ['12', 'Hurricane force', '64+', 'Air full of foam & spray']]
              .map((r) => '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>').join('') + '</table></div>',
          m: 'Force 4 = <b>white horses become frequent</b>. Force 6 = the <b>“yachtsman’s gale”</b> — reef well; F6+ triggers a strong wind warning inshore.'
        },
        {
          t: 'What the numbers mean for a family yacht',
          b: '<ul><li><b>F3–4</b>: ideal sailing.</li><li><b>F5</b>: lively — first reef for many yachts, crew in lifejackets and clipped on when needed.</li><li><b>F6</b>: hard work, reefed, uncomfortable for children and new crew — many skippers stay in harbour.</li><li><b>F7+</b>: serious conditions for a small yacht. Don’t go out — be in a safe harbour.</li></ul><p class="muted">This is general seamanship guidance, not a rule — the right limit depends on your boat, crew, sea state and wind against tide.</p>'
        }
      ],
      flash: [
        ['Beaufort force 4 wind speed and sign?', '11–16 knots; frequent white horses.'],
        ['Force 6 wind speed?', '22–27 knots (strong breeze).'],
        ['Force 7 name and speed?', 'Near gale, 28–33 knots.'],
        ['Force 5 wind speed?', '17–21 knots (fresh breeze).'],
        ['At what force do white horses first appear?', 'Force 3 scattered, Force 4 frequent.']
      ]
    },
    {
      id: 'wx-systems',
      title: 'Highs, lows & fronts',
      trainer: 'weather',
      cards: [
        {
          t: 'Highs and lows',
          b: '<ul><li><b>Low (depression)</b>: rising air, cloud, rain, strong winds; often with fronts. Winds go <b>anticlockwise</b> round a low in the <b>northern</b> hemisphere (clockwise in the southern).</li><li><b>High (anticyclone)</b>: sinking air, settled, light winds — but can bring <b>fog</b> and calm. Winds go <b>clockwise</b> round a high in the northern hemisphere.</li><li><b>Isobars</b> close together = strong wind. Surface wind blows slightly <b>across</b> the isobars towards the low.</li></ul>'
        },
        {
          t: 'Buys Ballot’s law',
          b: '<p>In the <b>northern hemisphere</b>, stand with your <b>back to the wind</b>: the <b>low pressure is on your left</b>. In the <b>southern hemisphere</b> it is on your right.</p>',
          m: 'NH: <b>back to the wind, Low on the Left.</b>'
        },
        {
          t: 'A depression passing (northern hemisphere)',
          b: '<ol><li><b>Ahead of the warm front</b>: high cirrus, then thickening, lowering cloud; pressure <b>falling</b>; wind <b>backs</b> and increases; rain sets in.</li><li><b>Warm front passes</b>: wind <b>veers</b>, rain eases to drizzle; pressure steadies.</li><li><b>Warm sector</b>: mild, cloudy, drizzle, <b>poor visibility</b>.</li><li><b>Cold front passes</b>: heavy rain or showers, <b>squalls</b>, wind <b>veers sharply</b> (often NW), pressure <b>rises</b>, then visibility becomes very good with showers.</li></ol>',
          fig: 'fronts',
          m: 'Warm front: <b>slow & steady rain, visibility poor</b>. Cold front: <b>sudden squalls, veer, then clear & bright</b>.'
        },
        {
          t: 'Local winds & fog',
          b: '<ul><li><b>Sea breeze</b>: on sunny days the land heats up, air rises, and a breeze blows <b>onshore</b> in the afternoon (can reach F4+). At night a light <b>land breeze</b> blows offshore.</li><li><b>Advection (sea) fog</b>: warm moist air over a colder sea. Can last for days and doesn’t need calm — it can happen with a breeze.</li><li><b>Radiation fog</b>: forms over land on clear, calm nights; drifts into harbours and rivers; usually burns off in the morning.</li><li>Headlands and gaps funnel wind; mountains can send strong <b>katabatic</b> gusts down at night.</li></ul>'
        },
        {
          t: 'Weather around the world',
          b: '<ul><li><b>Southern hemisphere</b>: circulations are reversed — lows go clockwise, highs anticlockwise; Buys Ballot: low on your right.</li><li><b>Tropical revolving storms</b> (hurricanes, typhoons, cyclones): avoid their seasons — North Atlantic roughly June–November; South Pacific & South Indian Ocean roughly November–April.</li><li>Regional winds such as the Mistral (France) or Meltemi (Aegean) can blow strongly for days — read the local pilot book.</li></ul>'
        }
      ],
      flash: [
        ['Wind direction round a low in the northern hemisphere?', 'Anticlockwise.'],
        ['Buys Ballot’s law (NH)?', 'Back to the wind, low pressure on your left.'],
        ['Close isobars mean?', 'Strong winds.'],
        ['What happens to the wind as a cold front passes (NH)?', 'It veers sharply, often with squalls; pressure rises.'],
        ['Typical visibility in the warm sector?', 'Poor — drizzle and low cloud.'],
        ['What causes a sea breeze?', 'Land heating on sunny days → onshore breeze in the afternoon.'],
        ['Advection fog forms when…?', 'Warm moist air flows over a colder sea.'],
        ['Radiation fog forms when…?', 'Clear calm nights cool the land; it drifts into harbours and usually clears by late morning.'],
        ['North Atlantic hurricane season?', 'Roughly June to November.']
      ]
    }
  ]
});
