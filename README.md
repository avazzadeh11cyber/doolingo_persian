# Doolingo Persian

A Persian-first English-learning app inspired by the learning flow and gamification patterns of language-learning apps, with its own original brand, characters, and visual identity.

## Current foundation

- Expo + React Native + TypeScript
- Persian-first right-to-left interface
- A1 starter lesson with interactive multiple-choice practice
- Device-local persistent storage for XP and completed lessons (AsyncStorage)
- Typed A1 lesson content separated from screen components
- No AI API, paid service, or account required in this first milestone

## Requirements

- Node.js 22.13 or newer
- npm

## Run locally

```bash
npm install
npx expo install --fix
npm run typecheck
npm start
```

Open the project with a compatible Expo Go version or an Android development build.

## Project principles

1. Keep the first release offline-first.
2. Keep lesson content separate from UI components as the course grows.
3. Keep personal learning progress on-device unless the user explicitly opts into account sync.
4. Test on a real Android device, especially Persian text direction and small screens.
5. Use original artwork and characters; do not copy Duolingo's mascot, logo, or proprietary assets.

## Next milestones

- Extract lesson content into typed data files.
- Add a real calendar-based learning streak and daily goal tracking.
- Build the full A1 learning path and review flow.
- Add original mascot and lesson illustrations.
- Add accessibility, device testing, and production build configuration.
