# NBA Draft Battle

Local couch multiplayer NBA draft game built with React, TypeScript, Vite, Tailwind CSS and Zustand.

## Latest changes

This build updates the two weak parts from the previous version.

1. Salary Cap Draft now uses random cap rolls instead of a flat $100 cap.
2. Salary Cap Draft now eliminates a manager automatically when their budget can no longer fill the remaining roster spots.
3. Salary Cap Draft skips managers who have no affordable players left.
4. Team Draw Draft now uses a lineup board inspired by the uploaded reference, with Team A, Team B style roster slots and a central Drafting From franchise card.
5. Team Draw Draft now uses six slots: PG, SG, SF, PF, C and 6th Man.
6. Ratings remain hidden while drafting.
7. All draft modes use the full 900-card all-time franchise board.

## Run locally

```bash
npm install --no-audit --no-fund --registry=https://registry.npmjs.org/
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173/`.
