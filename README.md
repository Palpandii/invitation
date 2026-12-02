# Wedding Invitation · Ajith & Pappu (Vite + React)

## Setup (VS Code)
1. Install Node.js LTS (https://nodejs.org), v18 or newer.
2. Open this folder in VS Code.
3. In the terminal (Ctrl + `), run:
   npm install
   npm run dev
4. Open http://localhost:5173 in your browser.

Production build: npm run build  (output: dist/ folder)
Preview build: npm run preview

## Structure
src/
  main.jsx              entry point
  App.jsx               layout, cover state, scroll progress, sound button
  styles.css            all custom CSS animations
  data/weddingData.js   names, phone numbers, date, venues — edit HERE
  utils/sound.js        sound effects (Web Audio, no files)
  hooks/useCountdown.js countdown logic
  components/           Cover, Hero, Countdown, Couple, Details, Family, Venue, Footer, Reveal, Tilt, Effects

## Notes
- Tailwind is loaded from CDN in index.html, so no Tailwind install is needed.
- Fonts load from Google Fonts (internet required).
- Sound plays only after the first click/tap (browser rule).
- To add couple photos: put images in public/ and use <img src="/couple.jpg" />.
