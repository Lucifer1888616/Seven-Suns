# Seven-Suns

## Seven Suns 132 — Homecoming

Download **SevenSuns.html** and open it locally in a desktop browser. The game includes its assets and runs offline. Progress is stored in your browser. Keep the same file location for local saves.

- Press **N** to select Divine Presence or Green Emptiness. Press **Enter** from the main menu to begin a campaign.
- Use **WASD** to move and the arrow keys to turn. Press **/** for controls.
- Press **F** at a Green Gate to meet a traveler. Choose **1–3** to help them before the duel.
- From the main menu press **J**, **P**, then **H** to visit the Hall of Welcome. Press **T** to cycle through returning travelers or walk up and press **E**. The latest choice for each guest carries across campaigns and restored saves.

See [the game guide](src/README.txt) for the temple, campaign systems and interpretive sources.

## Build and test

From the repository root run the following commands with Python 3. The build uses the standard library. Browser tests require Python Playwright and Chromium at /usr/bin/chromium.

```sh
cd src
python3 build.py
python3 test132.py
```

The HTML template is in src/game. Edit the template and regenerate SevenSuns.html. Tests write local screenshots into src.

The repository includes the existing GPL license. Freedoom assets retain their [license](src/freedoom-master/COPYING.adoc) and [credits](src/freedoom-master/CREDITS).
