# CodeRealm: First Spell

CodeRealm: First Spell is an educational browser RPG where programming concepts are taught as magic. The game starts with visual programming blocks and gradually moves toward more complex algorithmic challenges such as debugging, arrays, searching and sorting.

The project is a frontend-only Next.js app. It does not use a backend, authentication, multiplayer or a real code interpreter. All code-like actions are safely simulated with TypeScript game logic.

## Current Implemented Features

- Landing screen with tutorial and spellbook access.
- Fantasy academy level map with locked, unlocked and completed states.
- Eight data-driven learning levels.
- Per-level enemies with HP, damage, lore and special mechanics.
- Visual code block palette and spell builder.
- Mana costs, per-turn mana, command limits and progressive block unlocks.
- Corruption meter with defeat at 100 corruption.
- Enemy intention panel that previews the next enemy plan.
- Combo detection for useful block sequences.
- Level-specific win conditions beyond enemy HP.
- Reward choice screen after victory with persistent upgrades.
- Live pseudo-code preview for selected visual blocks.
- Step-by-step block highlighting during spell execution.
- Star ratings and learning summaries after level completion.
- Achievements saved in localStorage.
- Demo Mode for quick project video walkthroughs.
- AI Tools Used screen.
- Language switcher with English, Russian, Kazakh, Turkish and Spanish.
- Battle arena with hero HP, enemy HP, mana, corruption, objective card, enemy special ability panel, mentor panel and magical terminal log.
- Progressive AI Wizard Mentor hints.
- Victory/defeat result screen with score and map return.
- `localStorage` progress saving for completed levels, unlocked levels, best scores and player upgrades.
- In-game documentation library styled like a magical spellbook.

## Level-Based Learning System

The current adventure path includes:

1. First Spell - Sequence
2. Shield Logic - Conditions
3. Loop Rune - Loops
4. Healing Strategy - Combined Commands
5. Bug Forest - Debugging
6. Array Cave - Lists / Arrays
7. Sorting Tower - Basic Sorting
8. Dragon Algorithm - Final Challenge

Each level is defined in `data/levels.ts`, including title, concept, difficulty, enemy, available blocks, mana per turn, max blocks per turn, win condition, reward options and mentor hints. This makes it straightforward to add more levels later.

## Programming Concepts Taught

- Commands
- Sequence
- Conditions / if statements
- Loops / repeat
- Debugging
- Variables
- Arrays / lists
- Searching
- Sorting
- Algorithmic thinking

## Languages

The UI includes a lightweight i18n system with selectable languages:

- English
- Русский
- Қазақша
- Türkçe
- Español

The selected language is saved in localStorage. Code examples such as `attack()` and `repeat(3): attack()` remain untranslated, while surrounding explanations and controls are localized.

## Gameplay

Players choose a level from the map, build a spell from available visual blocks, then run the spell. Blocks execute in order and update the game state. If the enemy survives, it counterattacks. Later levels add constraints such as command limits, corrupted bugs, enemy regeneration, ordered runes and weakness searching.

Strategic systems:

- Mana limits how many blocks can be cast each turn.
- Command limits encourage loops and conditions instead of long spells.
- Enemy intentions show what the enemy plans next.
- Corruption rises after unstable choices and causes defeat at 100.
- Combos reward useful block order such as `shield()` into `attack()`.
- Rewards improve max mana, max HP, attack damage, shields, corruption resistance or block access.
- Win conditions can require loops, sorted spells, bug fixing or clean strategy.

Example spell blocks include:

- `attack()`
- `shield()`
- `heal()`
- `if enemy.hp > 0: attack()`
- `repeat(3): attack()`
- `cleanseBug()`
- `array.push(spell)`
- `sort(runes)`
- `find(weakness)`

## AI Tools Used

- Codex was used to extend the architecture, implement level data, gameplay systems, UI components and documentation.
- Image generation was used earlier as a visual concept reference for the dark fantasy battle interface.

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Local browser storage
- Vercel-ready static frontend deployment

## Future Improvements

- More levels and optional challenge paths.
- Richer enemy art assets and spell animations.
- Dedicated debugging mini-puzzles.
- Editable pseudo-code challenges for later levels.
- Better scoring breakdowns and mastery badges.
- Optional accessibility settings for reduced motion and high contrast.

## How to Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Deployment

This project does not require a backend or environment variables.

To deploy on Vercel:

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in Vercel.
3. Use the default Next.js settings.
4. Deploy.

For a production build locally:

```bash
npm run build
npm run start
```
