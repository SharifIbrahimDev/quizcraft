# QuizCraft

A responsive quiz application that helps learners practise JavaScript, science and history questions while keeping recent results in the browser.

**Live demo:** https://sharifibrahimdev.github.io/quizcraft/

![Screenshot](./screenshot.png)

## Features

- Four main routes: home, quiz library, quiz play/results and about
- Searchable local quiz data
- Loading, empty, not-found and error states
- Accessible navigation, labels, radio options and keyboard focus
- Validated feedback form
- Persistent result history using `localStorage`
- Responsive layout for mobile and desktop

## Built with

- React
- Vite
- React Router
- Vitest
- React Testing Library

## Getting started

```bash
npm install
npm run dev
npm test
npm run build
npm run preview
```

## Accessibility and performance

- Semantic landmarks and heading structure
- Skip-to-content link and visible focus styles
- User-facing controls include accessible names
- Responsive layout checked down to 360px
- Run Lighthouse in Chrome for final performance and accessibility scores

## What I learned

Building this project reinforced route planning, accessible form controls,
browser persistence and testing visible user behaviour instead of component
internals.

## Roadmap

- [ ] Add more quiz categories
- [ ] Add result sharing
- [ ] Add dark mode
