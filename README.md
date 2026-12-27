# Seven-Suns

## Seven Suns 141 — Marks of the Strains

Download **SevenSuns.html** and open it locally in a desktop browser. The game includes its assets and runs offline. Progress is stored in your browser. Keep the same file location for local saves.

- Press **N** to select Divine Presence or Green Emptiness. Press **Enter** from the main menu to begin a campaign.
- Use **WASD** to move and the arrow keys to turn. Press **/** for controls. The play screen shows what you can act on now; hold **Shift** to list field actions and their counts. Short prompts explain each control when it first matters; turn them off or replay them in the options (**O**, then **T** or **R**).
- Press **F** at a Green Gate to meet a traveler. Choose **1–3** to help them before the duel.
- From the main menu press **J**, **P**, then **H** to visit the Hall of Welcome. Press **T** to cycle through returning travelers or walk up and press **E**. The latest choice for each guest carries across campaigns and restored saves.

- From the main menu press **W** for the **War of the Six Faces**, a separate top-down chapter set in The Pleiadian Wars universe. Move with **WASD** or the arrows, fire with **Space** or the mouse, choose a light with **1–3**, dash with **Z**, use the arm of Min-Hapi with **Q**, pause with **P**. Each Face fights by its own rule. When all six are down, the Obsidian High Priest stands between you and the splinter of the Cube. Once you have decided it, press **G** on the war map to face the Six Guardians, a harder optional round. Press **V** there to meet Talia, envoy of the Seven Stars: hear the travelers who have come home, then give the Commonwealth your answer. Travelers you helped at the Green Gate give you aid. Its progress is saved separately from the campaign.

See [the game guide](src/README.txt) for the temple, campaign systems and interpretive sources.

## Build and test

From the repository root run the following commands with Python 3. The build uses the standard library. Browser tests require Python Playwright and its Chromium. Set the CHROMIUM environment variable to use another Chromium binary.

```sh
cd src
python3 build.py
python3 test128.py
python3 test130.py
python3 test132.py
python3 test133.py
python3 test138.py
python3 test140.py
```

The HTML template is in src/game. Edit the template and regenerate SevenSuns.html. Tests write local screenshots into src.

The War of the Six Faces (`src/war133.js`) adapts the Six Faces of Dominion, their catechism and the choice over the splinter from The Pleiadian Wars by The Logos / Moshe Reed and [Kingdoms of Min-Hapi](https://github.com/Lucifer1888616/pleiadian-wars). That story material is licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The battles above the seven suns are new to this game.

The repository includes the existing GPL license. Freedoom assets retain their [license](src/freedoom-master/COPYING.adoc) and [credits](src/freedoom-master/CREDITS).
