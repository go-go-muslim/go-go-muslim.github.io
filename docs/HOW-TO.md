# How to…

Short recipes for the most common changes. Run `node tools/dev-server.js` while you work, and `node tools/check.js` before you commit.

## Fix or add a translation

1. Find the English sentence in the code (search `src/`).
2. Add or fix the entry in `locales/fr.json` and/or `locales/ar.json`:
   ```json
   "Come back tomorrow, Hamza.": "Reviens demain, Hamza.",
   ```
   Write numbers in the key as `#`: `"(Muslim #)": "(مسلم #)"`.
3. To find all missing translations in a language, run `python tests/playthrough.py fr` and read the `MISSING` list.

## Add a new character

1. If it needs a new look, add it in `story/looks.js` (`LK`).
2. In the story file where it belongs (for example `story/chapter2-salat.js`), add:
   ```js
   N('baker', { look: LK.baker, still: 1,
     at: () => G.ch >= 2 ? ['village', 9, 12, 'down'] : null,
     talk: async () => {
       await say(`Fresh bread! Bismillah, take one.`, `The baker`);
       await giveCard('karam');            // optional
     }});
   ```
3. Add the French and Arabic of each sentence.
4. Run `python tests/reachability.py` to be sure the character doesn't block a path.

## Add a new place (map)

1. Create a file, for example `src/world/olive-grove.js`, and add it to `src/manifest.json` after `world/maps.js` (or after `world/sea-capes.js` for a similar map).
2. Build it:
   ```js
   { const m = mk('olives', 16, 12, '.', { name: 'Olive Grove' }); m.outdoor = true;
     border(m, 'T'); rect(m, 0, 6, 16, 1, ':');
     warp(m, 0, 6, 'fields', 34, 6, 'left');                   // exit back
     const f = MAPS.fields; set(f, 35, 6, ':'); warp(f, 35, 6, 'olives', 1, 6, 'right'); }  // entrance
   ```
3. To show it on the travel map, add an entry to `REGIONS` (see `world/sea-capes.js`).

## Add a lesson to the Imam's daily lessons

Add an object to the `DARS` list in `features/imam-lessons/daily-lessons.js`:

```js
{ t: `Title of the lesson`,
  s: [`What the Imam says, slide 1 (with references).`, `Slide 2…`],
  q: [[`Question?`, [`wrong`, `right`, `wrong`], 1, `Short confirmation (optional)`]] }
```

`s` is shown with the Imam's portrait, and `q` in the notebook scene. Translate every string.

## Add an Iman card (branch of faith)

1. Add it to `CARDS` with its proof, in `story/cards.js` (or `story/tawhid/cards.js` for the Tawhid arc). Add its id to `CARD_ORDER` where it belongs in the album.
2. Give it in the story with `await giveCard('id')`.

## Make a choice count as a sin (Iman loss)

Add the exact English option text to `SIN` in `features/iman-sins.js`, with its weight. 5 or more shows as "a major sin".

## Add a telescope view or change the sky

See `features/clock/telescopes.js`:
- `lensScene()` draws the view;
- `scopeText()` writes what Hamza sees, depending on `G.gm` and `GPT()`.

## Add a picture

Put the PNG in `assets/art/` and load it as the well does in `features/village-well.js` (`img.src = 'art/name.png'`). Sprite sheets cut by coordinates are described in `graphics/art-meta.js`.
