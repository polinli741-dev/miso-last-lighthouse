# miso-last-lighthouse

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/polinli741-dev/miso-last-lighthouse/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/polinli741-dev/miso-last-lighthouse/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**Miso & the Last Lighthouse** — a point and click adventure about a cat who keeps
the last lighthouse on the point. A storm is an hour out, the mail boat is due at
dusk, the great lamp is dark, and Captain Gulliver the seagull is sitting on the
only key to the oil cabinet.

## Play

Open `game/index.html` in a desktop browser — it plays offline from its own files,
no network request. Or serve it:

```
node serve.ts        # then open http://localhost:8080
```

Click to walk, click a paw-marked hotspot to use it, click an item in Miso's
satchel to carry it to a hotspot. Keyboard: arrow keys walk, Tab cycles hotspots,
Enter uses, 1–4 select an item, Esc puts it away.

## Highlights

- Three hand-painted SVG scenes — the dock at dusk, the keeper's cottage, and
  the lamp room — with a storybook vignette over every plate
- Ambient life: twinkling stars, cottage fireflies, drifting waves, a breathing
  lamp beam, and golden sparkles for the ending
- A cat who walks to what you click, tail and scarf animated, with a paw cursor
  that names every verb before you commit
- Hover name tags on every hotspot, an objective line that always knows the
  next step, and a satchel that remembers what you carry
- Captain Gulliver, who remembers whether you have fed him
- Synthesized WebAudio sound — steps, gull cries, the trade, the lamp catching
- A proper ending card when the light is turning and the boat is home

## How it is built

Plain HTML/CSS/JS, no libraries. The scenes and cast are hand-drawn layered SVG;
sound is synthesized with WebAudio. Source is split by job:

- `game/src/art-scenes.js` — the three painted backdrops (dock, cottage, lamp room)
- `game/src/art-cat.js` — Miso, Captain Gulliver, and the inventory icons
- `game/src/story.js` — scenes, hotspots, dialogue, and the quest
- `game/src/ui.js` — dialogue box, satchel strip, objective, paw cursor
- `game/src/audio.js` — synthesized sound effects
- `game/src/main.js` — the engine: rendering, walking, input

`main.ts` hands the entry in: it copies `game/` and `screenshots/` to the output
and writes `dossier.json` with the vendored make.fun library in `vendor/`.
