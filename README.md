# Seven-Suns

A first-person fantasy action game that runs offline in a desktop browser.

[Watch the trailer](docs/release/trailer.mp4). It has flashing cuts.

## Play

Download **SevenSuns.html** and open it. It holds all its art and sound. Progress is stored in your browser, so keep the file in the same place. A keyboard is needed; there is no touch or gamepad support. The play screen shows what you can act on now; hold **Shift** to list field actions. Short prompts explain each control when it first matters; turn them off or replay them in the options (**O**, then **T** or **R**).

- Press **N** to select Divine Presence or Green Emptiness. Press **Enter** from the main menu to begin a campaign.
- Use **WASD** to move and the arrow keys to turn. Press **/** for controls.
- Press **F** at a Green Gate to meet a traveler. Choose **1–3** to help them before the duel.
- From the main menu press **J**, **P**, then **H** to visit the Hall of Welcome. Press **T** to cycle through returning travelers or walk up and press **E**. The latest choice for each guest carries across campaigns and restored saves.

- From the main menu press **W** for the **War of the Six Faces**, a separate top-down chapter set in The Pleiadian Wars universe. Move with **WASD** or the arrows, fire with **Space** or the mouse, choose a light with **1–3**, dash with **Z**, use the arm of Min-Hapi with **Q**, pause with **P**. Each Face fights by its own rule. When all six are down, the Obsidian High Priest stands between you and the splinter of the Cube. Once you have decided it, press **G** on the war map to face the Six Guardians, a harder optional round. Press **V** there to meet Talia, envoy of the Seven Stars: hear the travelers who have come home, then give the Commonwealth your answer. Travelers you helped at the Green Gate give you aid. Its progress is saved separately from the campaign.

See [the game guide](src/README.txt) for the temple, campaign systems and interpretive sources.

## Build and test

The sources are in `src/`:

- `template.html` is the page around the game.
- `js/` holds the game's scripts, joined in filename order into a single script. They share one scope, so a `const` or `let` must be declared in an earlier file than any code that runs it while the page loads.
- `build.py` joins them with the art and sound into `SevenSuns.html`.

After changing a source file, rebuild and commit `SevenSuns.html` with it. The build needs only Python 3.

```sh
python3 src/build.py
```

The tests need Python Playwright and its Chromium. This runs a build and then every test. Set the CHROMIUM environment variable to use another Chromium binary. Tests write local screenshots into `src/`.

```sh
pip install playwright==1.66.1
playwright install chromium
python3 src/run_tests.py
```

To pack a release, run `python3 src/release.py`. See [the release checklist](docs/release/CHECKLIST.md).

GitHub runs the same checks on every pull request (`.github/workflows/test.yml`), and also fails if `SevenSuns.html` does not match the sources.

The War of the Six Faces (`src/js/23-war.js`) adapts the Six Faces of Dominion, their catechism and the choice over the splinter from The Pleiadian Wars by The Logos / Moshe Reed and [Kingdoms of Min-Hapi](https://github.com/Lucifer1888616/pleiadian-wars). That story material is licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The battles above the seven suns are new to this game.

The repository includes the existing GPL license. Freedoom assets retain their [license](src/freedoom-master/COPYING.adoc) and [credits](src/freedoom-master/CREDITS).
