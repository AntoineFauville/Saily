# ⛵ Saily — RYA Day Skipper theory companion

A phone-friendly study app for the **RYA Day Skipper theory** exam, with extras for sailing worldwide. It is plain HTML, CSS and JavaScript: no build step and no external libraries. It runs on GitHub Pages and works offline once installed on a phone.

## What's inside

- **15 modules, 49 lessons, 171 lesson cards** that follow the Day Skipper syllabus: boat terms, ropes & knots, anchoring, safety, VHF & Mayday, IRPCS/COLREGs, lights/shapes/sounds, IALA buoyage (Regions **A and B**), charts, compass, chartwork, tides, weather, passage planning & fog. There is also a bonus module on what changes when you sail around the world.
- **Memory hooks** on cards (mnemonics such as *“Red over green, sailing machine”*) and diagrams drawn in SVG.
- **🔖 “Hard to remember” bookmarks**: tap *Hard?* on any lesson card, flashcard or quiz question and drill them later.
- **327 flashcards** with spaced repetition (Leitner boxes). Each lesson you mark as learned adds its cards to your daily review.
- **198 quiz questions** with explanations: quick quizzes, module quizzes, weak spots, bookmarked questions and a timed 40-question mock exam.
- **Trainers**: a points-of-sail & sail-trim simulator, with more trainers planned (knots, night lights, buoyage, sound signals, give-way, tides, course to steer, weather, Mayday builder).
- XP, ranks and a daily streak. Light and dark themes. Export and import of progress between devices.

Facts were checked against official sources (COLREGs text, Met Office glossary & Beaufort scale, GOV.UK/HM Coastguard radio procedures, RYA safety pages, IALA). The full list is on the in-app **Sources** page. Saily is a study aid and is not affiliated with the RYA.

## Run it locally

Any static web server works, for example:

```powershell
python -m http.server 8765
```

Then open http://localhost:8765. Offline caching only switches on when the app is served over HTTPS, as on GitHub Pages.

## Publish on GitHub Pages (to use it on your phone)

1. Create an empty repository on GitHub (for example `Saily`) and push this folder:
   ```powershell
   git remote add origin https://github.com/<your-user>/Saily.git
   ```
   ```powershell
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, then branch **main** and folder **/ (root)**. Save.
3. After about a minute the app is live at `https://<your-user>.github.io/Saily/`.
4. On your phone, open that address and use **Add to Home Screen** (Safari: Share → Add to Home Screen; Chrome: ⋮ → Install app). After that it works offline.

**When you publish changes**, bump `VERSION` in `sw.js` (e.g. `saily-v2`) so phones download the new files.

Progress is stored in the browser on each device. Use **Settings → Export / Import backup** to move it between devices.

## Project layout

```
index.html              app shell
css/style.css           styles (light & dark)
js/core.js              state, XP, streaks, bookmarks, spaced repetition
js/figs.js              SVG diagrams, buoy drawings, light rhythms
js/content/*.js         lessons & flashcards, one file per syllabus area
js/questions.js         quiz question bank
js/trainers/*.js        interactive trainers
js/app.js               router and screens
sw.js                   offline cache (service worker)
```
