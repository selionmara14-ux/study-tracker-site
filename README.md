# Study Tracker

A small site for planning a study week: goals to tick off, a weekly schedule, a set of study tips and a progress page that counts everything for me.

## Pages

- `index.html` — the home page: today's goals, the weekly table and three tips
- `goals.html` — the full list: four goals for today and six for the week
- `schedule.html` — the weekly table with a filter for each subject
- `tips.html` — twelve study tips with a search box and category filters
- `progress.html` — a progress ring, bars for today and the week, and the hours planned

## What is inside

- Goals that stay ticked after the page is closed, saved in the browser
- A filter for the goal list: all, left, done
- A search box and category filters for the tips
- A subject filter for the schedule, with the current day marked
- A light and a dark theme, remembered between visits
- A progress ring, progress bars and counters that read from the saved list
- Scroll animations, hover states and a reduced-motion fallback
- Responsive layouts for phone, tablet and desktop

## Structure

```
study-tracker/
├── index.html
├── goals.html
├── schedule.html
├── tips.html
├── progress.html
├── README.md
├── css/
│   └── main.css
├── js/
│   ├── store.js
│   ├── main.js
│   ├── goals.js
│   ├── schedule.js
│   ├── tips.js
│   └── progress.js
├── images/
│   ├── logo.svg
│   ├── favicon.svg
│   └── hero-study.svg
└── fonts/
    ├── amiri-400.woff2
    ├── amiri-700.woff2
    ├── tajawal-400.woff2
    ├── tajawal-500.woff2
    └── tajawal-700.woff2
```

## Running it

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. There is no build step and nothing to install.

## How it works

- The ticks are saved in `localStorage` under `study-tracker-goals`, so they are still there after closing the page.
- The theme choice is saved under `study-tracker-theme`. Without a choice the page follows the system setting.
- The progress ring, the bars and the counters all read from the same saved list, so every page agrees.
- Animations are skipped when the system asks for reduced motion.

## Fonts

Amiri and Tajawal are bundled in the `fonts` folder and loaded from the page itself, so the site does not depend on any outside service. Both are released under the SIL Open Font License.
