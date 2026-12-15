# QuizCraft

**QuizCraft** is a responsive, client-side quiz platform built with React. Learners can discover short quizzes, answer questions, review their scores, and keep a local history of attempts without creating an account.

**Live demo:** https://sharifibrahimdev.github.io/quizcraft/  
**Repository:** https://github.com/SharifIbrahimDev/quizcraft

## Product overview

QuizCraft is designed around focused practice sessions. The current release uses a local quiz catalogue and browser storage, making it lightweight and easy to explore. It is a frontend capstone and a foundation for a future API-backed learning platform.

## Features

- Responsive home page and searchable quiz library
- Interactive multiple-choice quiz flow with progress indication
- Score calculation and latest-attempt summary
- Persistent attempt history using browser local storage
- Safe handling of malformed or unavailable stored data
- Empty, loading, invalid-route, and not-found states
- Accessible landmarks, skip navigation, labelled controls, and visible keyboard focus
- Client-side feedback validation with transparent demo-only messaging

## Technology

- React 19
- JavaScript (ES modules)
- React Router
- Vite
- Vitest
- React Testing Library
- GitHub Pages

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm test
npm run build
npm run preview
```

Tests cover quiz search, empty states, successful and unsuccessful scoring, result persistence, clearing history, malformed local storage, feedback validation, and unknown quiz routes.

## Architecture

- `src/App.jsx` — routes, page composition, quiz interactions, and result history
- `src/data.js` — local quiz catalogue
- `src/styles.css` — responsive styles and accessibility refinements
- `src/App.test.jsx` — user-focused component and flow tests

The app currently uses a local-first architecture. Quiz content and result history are stored in the browser; there is no authentication, remote database, or feedback API in this version.

## Deployment

The project is configured for the GitHub Pages project URL under `/quizcraft/`. The GitHub Actions workflow runs tests and creates a production build before deploying the Pages artifact. Client-side route fallback is included for static hosting; route behaviour should still be checked against the deployed Pages environment after each release.

## Roadmap

### Frontend capstone
- [x] Responsive page layout and navigation
- [x] Searchable quiz catalogue
- [x] Quiz flow, progress, and scoring
- [x] Local result history
- [x] Accessible form controls and feedback states
- [x] Automated tests for key user journeys
- [ ] Add question review with explanations
- [ ] Add timed and difficulty-based quiz modes

### Production platform
- [ ] Design and document a versioned quiz API
- [ ] Add authentication and user-owned progress
- [ ] Move quiz content and results to a database
- [ ] Add server-side validation, rate limiting, and abuse protection
- [ ] Add monitoring, analytics, and privacy documentation

## Learning outcomes

This project is an ongoing practical exercise in React state, effects, routing, derived data, browser persistence, accessible interaction design, automated testing, and deployment workflows.
