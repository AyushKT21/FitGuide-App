# FitGuide — React Native (Expo) Fitness MVP

A clean, dark-themed React Native (Expo + TypeScript) fitness guide following the flow:

**Home → Muscle Group → Exercise Detail → Video / GIF / Muscle Anatomy**

## Features Included
- **Home**: Hero banner, search bar, and 3×2 Muscle Groups grid (**Chest, Back, Shoulders, Arms, Legs, Abs**) with dark metallic anatomy visuals.
- **Muscle Group Screen**: Large highlighted anatomy diagram, muscle overview, and full exercise list with thumbnails and equipment/level tags.
- **Exercise Detail Screen** with 3 segmented tabs:
  - **Video**: Embedded YouTube tutorial player + external YouTube link + primary/secondary muscle indicators.
  - **GIF**: Looping exercise motion preview with `GIF` badge and tap-to-pause/resume.
  - **Muscle**: Interactive **Front / Back** SVG anatomy diagram highlighting **Primary (Red)** and **Secondary (Orange)** muscles + **About This Exercise**.
  - Plus **Instructions**, **Common Mistakes**, **Equipment Required**, and persistent **Add to Favorites** button.
- **Explore**: Instant search and muscle filter chips across all 32 bundled exercises.
- **Favorites**: Persisted locally via `AsyncStorage`.
- **Profile**: Exercise stats, active data source status, and quick reset.

## Run Locally
```bash
npm install
npx expo start
```
Scan the QR code in **Expo Go** (Android / iOS), or press `a` / `i` / `w` for emulator or web.

## Optional API Keys (Next Level)
No API key is required to run this app! It works out of the box with curated data and open-source exercise images.

If you later want 1,300+ live exercises with native GIF URLs, copy `.env.example` to `.env` and add your **RapidAPI ExerciseDB** key:
```env
EXPO_PUBLIC_EXERCISEDB_API_KEY=your_rapidapi_key
EXPO_PUBLIC_EXERCISEDB_HOST=exercisedb.p.rapidapi.com
```
`src/services/exerciseApi.ts` will automatically switch to live ExerciseDB responses and gracefully fall back to the local dataset on errors.
