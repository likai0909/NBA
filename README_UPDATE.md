# NBA Draft Battle Update

This build contains:

1. `src/data/teamMeta.ts` with NBA franchise colours and logo URLs.
2. A rewritten `src/components/TeamDrawBoard.tsx` with:
   - fixed roster rows
   - position blocks that fill the rectangle perfectly
   - team colour banner
   - team logo display
   - random team draw animation
3. `src/pages/DraftPage.tsx` updated to disable selection while the team draw animation is running.

Important data note:
The current project has 900 all-time franchise cards: 30 teams × 30 cards each, with 6 cards per position.
The app now supports more cards, but a true Perry Pick'em style database needs a much larger manually curated dataset. That is a data expansion job, not a layout bug.

To run:

```powershell
cd "C:\Li Kai\nba-draft-battle-team-draw-polish"
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
npm install --no-audit --no-fund --registry=https://registry.npmjs.org/
npm run dev
```
