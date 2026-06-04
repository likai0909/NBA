# NBA Draft Battle Team Draw Patch

This version fixes the Team Draw reveal issue and expands the all-time franchise board.

## Changes

- Player cards are hidden while the random team draw animation is running.
- Player cards only appear after the final drawn team has landed.
- Clickable player cards now show the hand cursor.
- Clickable lineup slots now show the hand cursor.
- Added `src/data/franchiseExpansion.ts` with extra archive cards for all 30 franchises.
- All-time board now combines:
  - 900 base franchise cards
  - current player cards that were missing from the franchise board
  - manual expanded archive cards
- Phoenix Suns now includes Kevin Durant as a franchise card.

## Estimated board size

The merged all-time franchise board now has around 1,289 cards after duplicate team-player cards are removed.
Each franchise has around 40 to 46 cards.

## Important

This is a stronger board, but it is still not Perry Pick'em level. Perry-style depth would need a curated database of around 2,500 to 3,000+ cards.
Use `src/data/franchiseExpansion.ts` as the file to continue adding real players team by team.
