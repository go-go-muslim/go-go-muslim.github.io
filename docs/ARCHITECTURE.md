# Architecture

## How the game is assembled

The source is many small files, but they behave like **one program**:

- `tools/build.js` joins the files listed in `src/manifest.json`, **in that order**, inside a single function scope `(()=>{ … })()`. It then inlines them into `src/index.html`, together with `src/styles/game.css` and the translations from `locales/*.json`.
- The result, `dist/index.html`, is one self-contained page. The only other files are the pictures in `dist/art/`.

Consequences for contributors:

- **All files share one scope.** A `const` defined in `core/state.js` is visible in every file loaded after it. There are no `import` or `export` statements.
- **Order matters** for `const` and `let`: use them only in files loaded later, or inside functions that run later.
  - `function` declarations are "hoisted", so they can be called from anywhere once the game is running.
- **Extending an existing function:** later features often wrap an earlier function instead of editing it.

  ```js
  { const _ask = ask; ask = async (q, opts, n) => { const i = await _ask(q, opts, n); /* extra */ return i } }
  ```

  Every call to `ask` anywhere then goes through the new version. Use this pattern sparingly, and leave a comment explaining it.
- **`'use strict'`** is the first statement of `core/utils.js`, so the whole game runs in strict mode.

## The screen

- A 320×288 canvas. Game logic uses a **logical 160×144 screen** made of **16-px tiles**, drawn at 2×.
- `g` is the 2D context.
- `render()` (in `graphics/renderer.js`) draws, in order:
  1. the map;
  2. objects and characters, sorted by their y position;
  3. effects;
  4. the light tint;
  5. the HUD (Iman bar and clock);
  6. any cut scene.
- `frame()` (in `core/game-loop.js`) runs about 60 times per second. `clock` counts the milliseconds since the game started.

## State

- `G`: the saved game.
  - `G.map`, `G.x`, `G.y`, `G.dir`: where Hamza is.
  - `G.ch`: chapter, 0 to 5.
  - `G.cards`: the Iman Album.
  - `G.names`: Names of Allah found.
  - `G.f`: **story flags**, for example `G.f.stars = 1` once the stars scene is done.
  - `G.iman`: 0 to 100.
  - `G.day`: day counter.
  - `G.gm`: game clock, in minutes after midnight.
- `S`: settings, such as the city, prayer method, language, sound and game day length. Stored separately from saves.
- `saveGame()` writes `G` to localStorage. Saving happens automatically after scenes and when Hamza sleeps.

## Maps

- **Composed maps** are built with helpers from `world/maps.js`:
  - `mk(id, w, h, fill, opts)` creates a map;
  - `rect(m, x, y, w, h, ch)` and `set(m, x, y, ch)` paint tiles;
  - `border(m, ch)` draws a border;
  - `warp(m, x, y, toMap, tx, ty, dir)` makes an exit.
- **Painted maps** (village, rooms) use a picture from `assets/art/` plus a collision grid, in `graphics/painted-maps.js`.
- **Tile characters:**
  - walkable: `.,:FzfkygYc` (the `WALK` set);
  - doors you bump into: `D G x`;
  - water: `~`;
  - sand: `z`;
  - rock: `X`;
  - blocked: `#`, `T`, `H`, and the others.
- Interacting with a tile: `TILE_TALK['M'] = async () => { … }`. Signs: `m.signs = {'x,y': `text`}`.

## Characters (NPCs)

```js
N('zohra', {
  look: LK.zohra,                                       // sprite (see story/looks.js)
  at: () => G.ch >= 1 && !has('dua') ? ['shrine', 9, 9, 'up'] : null,  // where, or null = absent
  talk: zohraTalk,                                      // async function, runs when the player presses A
  bang: () => T3ok(),                                   // show "!" above the head
  still: 1,                                             // never wanders
  // sit: 1, wander: 1, draw: (x, y) => {…} (custom drawing), obj: 'scope' (object sprite), pass: 1 (not solid)
});
```

`at()` is evaluated whenever a map loads (`refreshNpcs()`), so a character's place follows the story flags.

## Scripted scenes

Story code is made of `async` functions run with `run(fn)`, which blocks player input during the scene.

| Function | What it does |
|---|---|
| `await say(text, name)` | dialogue box, waits for A |
| `await ask(question, [options])` | menu, returns the chosen index |
| `await quiz(question, options, correctIndex, rightText, wrongText, name)` | repeats until correct; wrong answers count as lessons |
| `await story([lines])` | narration on a black screen |
| `toast(text, ms)` | small message, doesn't block |
| `emote(id, '!'\|'?'\|'heart'\|'zzz'\|'sweat'…, ms)`, `shake(ms)`, `sfx(name)`, `puff(...)` | effects |
| `await fadeOut()`, `await fadeIn()`, `await go(map, x, y, dir)`, `loadMap(...)` | transitions and moving |
| `setCut(t => { …draw… })` / `setCut(null)` | full-screen drawn scene (telescopes, lessons, battles, adhan) |
| `await giveCard(id)`, `has(id)`, `imanAdd(n, reason)` | Iman Album and Iman meter |
| `await chapter(n, arabicTitle, title, subtitle)` | chapter title card |

## Languages

- `tr(english)` returns the text in the current language (`LANG` is `'en'`, `'fr'` or `'ar'`). `say`, `ask` and `quiz` call `tr` for you.
- `fmt(template, vars)` translates the template, then fills in `{vars}`.
- `RAW(text)` marks text that is already final, so it isn't translated again.
- Dictionaries: `locales/fr.json` and `locales/ar.json`, keyed by the English text with numbers replaced by `#`.

## Time

There are two clocks:

- **Real clock** (`core/prayer-times.js`): real prayer times for the player's city (Tangier by default, with the Ministry of Habous margins). At each real prayer time, the adhan overlay pauses the game.
- **Game clock** (`features/clock/game-clock.js`): `G.gm`, a full day in about 60 real minutes (adjustable in Settings). It pauses while `busy` (any scene, dialogue or menu).
  - `GPT()` gives the game day's prayer times in minutes; `sunAt(gm)` and `moonAt(gm)` give positions.
  - `setClock(target, storyText)` jumps forward. Story scenes use it so the sky never contradicts the story.
  - The game day changes at Fajr. The sky tint, telescopes, shadow stick, mosque crowds and Bilal's adhan scene all follow this clock.

## Tests

`tools/build.js --all` also builds `dist/test.html` and `dist/debug.html`. They add the harness from `tests/harness/` (see the `test` and `debug` lists in `src/manifest.json`):

- `test.html`: dialogues answer themselves, so `tests/playthrough.py` can play the whole story quickly.
  - It exposes story functions on `window.__T`, and collects untranslated text in `MISSING`.
- `debug.html`: skips the title screen and exposes helpers on `window.__S` and `window.__D`.
  - `__D.all()` is the reachability audit; `__S` is for jumping to a map or time and taking screenshots.
