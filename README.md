# GO GO Muslim

*Hamza and the Five Pillars*

A pocket adventure in the spirit of the classic handheld RPGs. Hamza, a boy from Nour Village (near Tangier), learns **Tawhid** and the **five pillars of Islam**: the Shahada, prayer, fasting, zakat and Hajj. He collects the branches of faith (the Iman Album), fights inner vices with good deeds, and grows from a child who repeats his grandfather's words into a young man who speaks with the Book of Allah.

Available in **Arabic, French and English**. It plays in any modern browser, on a computer or a phone, with no installation.

---

## Play

- **Online:** the GitHub Pages address of this repository (see *Deploy* below).
- **On your computer:** run `node tools/build.js`, then open `dist/index.html`.

Controls: arrow keys or the on-screen joystick to move (8 directions), **Z / Space / Enter** for A, **X / Esc** for B, **Enter** for START (menu).

---

## Develop

You only need **Node.js 18+**. There are no packages to install.

```bash
node tools/dev-server.js      # play at http://localhost:8000 — rebuilds when you save a file
node tools/check.js           # quick checks before committing
node tools/build.js           # build the game into dist/
```

(Or `npm run dev`, `npm run check`, `npm run build`.)

Read these first:
- [CONTRIBUTING.md](CONTRIBUTING.md): how to work on the project, conventions, religious accuracy.
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): how the game is put together.
- [docs/HOW-TO.md](docs/HOW-TO.md): recipes (add a character, a map, a lesson, a translation...).
- [docs/DESIGN.md](docs/DESIGN.md): the story, the chapters and the game systems.

### Project structure

```
src/
  index.html, styles/game.css   page shell and styles
  manifest.json                 THE LOAD ORDER of all source files
  core/        engine: state & saving, i18n, input, dialogue (say/ask/quiz), NPC system,
               player movement, effects & cut scenes, battles, real prayer times
  world/       tiles, sprites, map-building helpers, composed maps, the sea capes
  graphics/    art loading, walking animation, ground painters, renderer, painted maps
  ui/          START menu, settings, title screen, travel map
  lessons/     prayer training, school (math, reading, science)
  story/       cards, characters, intro, chapters 1–5, objectives, mosque life
  story/tawhid/   the "Guarding Tawhid" arc (merchant, picnic, darih, battle, sorcerer)
  features/    Iman meter & sins, elders' djellaba, birds, leaves, well,
               imam-lessons/ (Shahada finale, daily lessons), clock/ (game clock,
               telescopes, shadow stick, adhan scene)
locales/       fr.json, ar.json — translations, keyed by the English text
assets/art/    the painted art (village, rooms, sprite atlas, ground, well)
tools/         build.js, dev-server.js, check.js (no dependencies)
tests/         automated playthrough tests (Python + Playwright) and their harness
docs/          documentation
.github/workflows/   deploy.yml (publish to GitHub Pages), check.yml (checks on pull requests)
```

---

## Deploy (GitHub Pages)

1. Push this repository to GitHub.
2. In the repository, open **Settings → Pages**. Under *Build and deployment → Source*, choose **GitHub Actions**.
3. Every push to `main` now builds the game and publishes it at
   `https://<your-username>.github.io/<repository-name>/`.
   You can follow each run in the **Actions** tab.

`dist/` is not committed: the workflow builds it.

On a free GitHub account, Pages works only for **public** repositories.

---

## Rights

© 2026 GO GO Muslim (Hamza and the Five Pillars). All rights reserved. Free to play for personal, family and educational use; not for sale, resale or redistribution without the author's written permission. See [LICENSE.txt](LICENSE.txt). Contributions are accepted on the understanding that they become part of the project under the same terms.
