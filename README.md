# Duskstride

[Run the twilight road](https://short-matthew-f.github.io/duskstride/)

Duskstride is a fantasy side-scrolling endless runner RPG. Cross twelve regions, defeat their keepers and push into the next cycle with a stronger hero. There is no finish line.

## First run

Auto Strike attacks when an enemy enters range. Tap the left side for a short hop or hold for a full jump. Tap the right side to dash. Tap the Burst button when charged. A second jump in midair reaches upper coin paths and treasure chests. Air attacks get bonus damage.

| Action | Keyboard | Effect |
| --- | --- | --- |
| Jump | Space, W or ↑ | Tap to hop, hold for height, press again in midair |
| Strike | J or Z | Hold to repeat attacks |
| Dash | K or Shift | Rush forward with brief protection |
| Burst | L or X | Spend a full sun meter on a class ability |
| Pause | Esc or P | Inspect blessings and fusions or bank your run |

The diamonds on Jump show your remaining jumps. Turn off Auto Strike in Settings to hold the right side for attacks and use the Dash button to dodge.

At a shrine, jump to take the upper reward or stay low to heal and charge Burst. In a keeper fight your weapon reaches the boss. Watch for a warning, then respond to the timed cue. Dash through walls and jump over ground attacks.

## Progression

- Earn permanent hero XP from travel and kills. Unlock the Ranger at level 4 and Arcanist at level 9. Spend talent points in six disciplines and reassign them freely.
- Gold buys eight permanent equipment upgrades. Crystals recruit and train four familiars. One familiar travels with you at a time.
- Light grants a choice of blessings during the run. Bring both halves of a pair to rank II to form a fusion. For example, Emberlash and Stormcall unlock Firestorm. All 18 blessings and five fusions expire when the run ends.
- Each keeper opens a camp and awards a relic on its first defeat. Equip relics under Hero. They improve through cycle five, with more slots at worlds 4, 8 and 12. Travel to earlier camps to gather blessings before difficult stretches.
- Earn stars for victory, a flawless keeper fight and a flawless region. Bounties pay automatically. Claim achievement rewards under Quests.
- Getting knocked out or retiring preserves earned loot and permanent improvements. An interrupted run reopens paused. Progress stays in this browser on this device.

## Installation and development

On iPhone, open the game in Safari, use Share and choose Add to Home Screen. Let the first online load finish before playing offline. Updates activate automatically at camp when no menu is open.

The game uses original canvas and SVG art, synthesized sound effects and local Cinzel, DM Sans and IBM Plex Mono fonts. Licenses are in the fonts directory. No runtime downloads or package installation are required.

- `node test.mjs` checks combat, leveling, saves, rewards, fusion builds and a deterministic campaign into the second cycle.
- `node pack.mjs` builds a self-contained Duskstride.html in the parent directory.
- `node pack.mjs --pages` builds the versioned app and its service worker in _site.

Pushing to main runs tests and publishes GitHub Pages.
