# Before publishing

## Only you can do these
- [ ] Play a full campaign and the war from start to finish.
- [ ] Try Firefox, Safari and Edge: start, save, reload, load.
- [ ] Confirm you may distribute every image and sound, especially the portraits and creature art in `src/`.
- [ ] If any portrait shows a real person other than you, get their permission.
- [ ] Add the art-generating scripts that `src/README.txt` names (for example `harp120.py`), if you still have them. The GPL expects what is needed to modify the work.
- [ ] Ask a few people who have never seen the game to play it, and watch.

## Publish
- [ ] `python3 src/release.py` makes `dist/seven-suns-1.0.0.zip`.
- [ ] GitHub release: Releases, Draft a new release, tag `v1.0.0`, paste `RELEASE-NOTES.md`, attach the zip.
- [ ] itch.io: upload the zip as an HTML project, mark it playable in the browser, use `STORE-PAGE.md` and `screenshots/`.
- [ ] GitHub Pages (optional): Settings, Pages, set the source to GitHub Actions, then run the `publish` workflow from the Actions tab.
- [ ] After publishing anywhere, check saving, loading and checkpoint import on the live page.
