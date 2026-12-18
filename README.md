# Dell Trivia Game

[![Quality Gate](https://github.com/Lokrajjoshi/dell-trivia-game/actions/workflows/quality-gate.yml/badge.svg)](https://github.com/Lokrajjoshi/dell-trivia-game/actions/workflows/quality-gate.yml)

An interactive browser trivia game built with vanilla HTML, CSS and JavaScript, with answer feedback, score tracking and audio cues.

## Why this project matters

This compact project demonstrates practical front-end delivery:

- state-driven question flow
- one answer submission per question
- safe, text-only player names in the leaderboard
- validated and bounded local leaderboard data
- immediate user feedback and audio cues
- a simple, responsive browser interface
- automated tests for answer and leaderboard rules

## Quality checklist

Before shipping a change, verify:

- the game starts without console errors
- each question renders one answer set
- selecting an answer updates the score exactly once
- correct and incorrect audio cues trigger on the matching result
- the next question cannot be skipped accidentally
- the final score is visible and understandable
- player names are rendered as text
- keyboard focus remains visible
- controls have readable labels and sufficient contrast
- the layout remains usable on narrow screens
- reduced-motion preferences do not block gameplay

## Validation matrix

| Area | Check | Expected result |
| --- | --- | --- |
| Game state | Start → question → next | One predictable state transition |
| Scoring | Correct and incorrect answers | Score changes only according to the answer |
| Feedback | Audio and visual result | Feedback matches the selected answer |
| Leaderboard | Malformed storage and player names | Safe fallback and text-only rendering |
| Accessibility | Keyboard navigation | All interactive controls are reachable |
| Responsive UI | Mobile-width viewport | No clipped controls or unreadable text |
| Regression | Replay the full game | Game can be completed repeatedly |

## Run locally

Open `index.html` in a browser, or serve the folder with any static HTTP server:

```bash
npm test
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Stack

- HTML
- CSS
- JavaScript ES modules
- Browser audio APIs/assets
- Node.js built-in test runner

## Project files

- `index.html` — page structure and game surface
- `style.css` — visual layout and responsive styling
- `script.js` — question flow, safe rendering and interaction logic
- `game-logic.js` — validated scoring and leaderboard functions
- `tests/` — automated logic regression tests
- `correct.mp3` / `wrong.mp3` — feedback audio
