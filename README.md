## Who Gets the Aux? – Frontend Demo

A sleek, dark-mode Next.js + React + Tailwind + TypeScript demo for a daily music competition between friend groups.

This is intentionally **frontend-only** with **mock data** – no backend, auth, or real music integrations yet.

### Tech stack

- **Next.js (App Router)**
- **React 18 + TypeScript**
- **Tailwind CSS**

### Concept

- Each day, your group gets a **prompt** (e.g. “Song that instantly lifts the mood”).
- Everyone **submits one track**.
- The group **votes anonymously**.
- At reveal time, the **winner “gets the aux”** for the night.

### Screens in this demo

- **Landing page** – Product-y hero, today’s prompt, live winner preview.
- **Group dashboard** – Today’s prompt, submissions, and recent winners.
- **Submit song page** – Mock search and a sample submission flow.
- **Anonymous voting page** – Tap-to-vote experience (mocked).
- **Results page** – Tonight’s winner and full ranking.
- **Leaderboard page** – Who’s been getting the aux most often.

All data is defined in `src/lib/mockData.ts`.

