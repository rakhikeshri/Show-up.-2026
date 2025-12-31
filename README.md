# Consistency Tracker 2026

A mobile-first, Gen-Z friendly, offline-first PWA for tracking daily consistency and self-growth throughout 2026.

## Features

- 📅 **Calendar View**: Month-by-month view of 2026 with color-coded day states
- ✅ **Daily Todos**: Generic todos that persist, plus extra todos per day
- 📊 **Scoring System**: Automatic scoring based on completed todos
- 🔥 **Streak Tracking**: Gentle streak system showing consistency runs
- 📈 **Monthly Summary**: Text-based summaries of your progress
- 💾 **Offline-First**: All data stored locally, works fully offline
- 📱 **PWA**: Installable as a mobile app

## Tech Stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS
- TypeScript
- localStorage for data persistence

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Building for Production

```bash
npm run build
npm start
```

## PWA Icons

The app includes a basic SVG icon. For full PWA support, you should add PNG icons:
- `public/icon-192.png` (192x192)
- `public/icon-512.png` (512x512)

You can generate these from the provided `public/icon.svg` using any image conversion tool.

## Data Storage

All data is stored in browser localStorage:
- `consistency-2026`: Main day data (scores, completion counts)
- `consistency-generic-todos`: Generic todo texts
- `consistency-generic-completed-{date}`: Completed state for generic todos per day
- `consistency-extra-todos-{date}`: Extra todos per day

## Data Export

Use the Settings menu to export your 2026 data as JSON.

## License

MIT
