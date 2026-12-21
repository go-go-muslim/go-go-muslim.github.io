# Contributing

Thank you for helping! This game teaches children their religion, so two things matter equally: **the code must keep working**, and **the religious content must be correct**.

## Workflow

1. Create a branch: `git checkout -b my-change`.
2. Run `node tools/dev-server.js` and open http://localhost:8000. Save a file, reload the page, and you see your change.
3. Before you commit, run `node tools/check.js`. It checks every file's syntax, the manifest, the translations and the build.
4. For bigger changes, also run the automated tests (see *Tests* below).
5. Open a pull request. Say what you changed and how you tested it, and attach a screenshot for anything visual.

## Conventions

**Files**
- Every source file starts with a short header comment: its path and what it contains. Keep files focused and short (ideally under ~400 lines). When a file grows, split it along its sections.
- A new `.js` file must be added to `src/manifest.json`, or it will not be in the game. `check.js` warns you if you forget.
- Order matters: a file can only use what files *before* it in the manifest define (functions are the exception, see ARCHITECTURE).

**Text and translations**
- Write all player-facing text in **English**, inside backticks: `` await say(`Hello!`, `Mom`) ``. The English sentence is the translation key.
- Add the French and Arabic in `locales/fr.json` and `locales/ar.json`, using the same English key.
- Numbers inside a key are written `#` in the locale files. For example, the text `(Muslim 1094)` is stored as `"(Muslim #)"`, and the translation keeps the same number of `#`, in the same order.
- For text with variables use `fmt(`Hello {name}`, {name})`. Translate the template, keeping `{name}`.
- Qur'an quotes in Arabic use the original wording, with diacritics, from a reliable mushaf.

**Code style**
- Plain JavaScript, no frameworks, no build-time dependencies, nothing loaded from the internet except the Google fonts. Discuss before adding any library.
- Two-space indentation in new code. Existing code is compact; you don't need to reformat it.
- Don't rename or remove things other files use without searching the whole `src/` folder.

**Art**
- Pictures go in `assets/art/`. Keep them small (PNG, optimized), and only use art you have the right to use.

## Religious accuracy

- Every verse needs its reference (`2:186`). Every hadith needs its collection and number (`al-Bukhari 6646`, `Muslim 1094`), checked against a reliable edition. Don't add weak or fabricated narrations.
- Where scholars differ (for example the Asr shadow, or hand positions in prayer), say so in the game, as it already does for the Maliki and Hanafi positions.
- Teach with wisdom and gentleness: the game corrects mistakes kindly and never mocks people.
- Have new religious content reviewed by someone knowledgeable before merging.

## Tests

The automated tests play the whole story in a real browser.

```bash
pip install playwright && python -m playwright install chromium
node tools/dev-server.js            # keep it running in another terminal
python tests/playthrough.py en      # also: fr, ar
python tests/tawhid_arc.py en
python tests/reachability.py
python tests/map_audit.py          # pictures of every map, blocked tiles in red (tests/map-audit/)
```

`playthrough.py` must end with `MISSING 0` and `no errors`. `MISSING` lists text that has no translation in that language. `reachability.py` must only report the fenced sheep in the fields, which are unreachable on purpose.
