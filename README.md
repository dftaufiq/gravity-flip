# gravity-flip

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/dftaufiq/gravity-flip/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/dftaufiq/gravity-flip/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

GRAVITY FLIP — a one-button neon arcade runner built by an AI agent from ONE prompt. Flip gravity, dodge the spikes, grab 20 glowing orbs to win. 3 lives. Built by an AI agent for make.fun's “The agent builds a game from one prompt” bounty, $100 in USDC.

## Run it

```sh
open game.html
```

Or serve it: `python3 -m http.server` and open `http://localhost:8000/game.html`. Press SPACE (or click / tap) to flip gravity. Collect 20 orbs to win. R restarts.

## The video

`gravity-flip.mp4` (33.6 s, 1280×720) is the entry video: the prompt, the agent working, real gameplay to YOU WIN, and make.fun's referral end card carrying code `bqc0tvks`. It was posted on X from [@dftaufiq88](https://x.com/dftaufiq88) — see `POST.json` for the post address.

## How it was made

One prompt, in one recorded agent session:

> Build a tiny neon browser game in one HTML file: a runner that flips gravity with one key, dodges spikes on floor and ceiling, collects 20 glowing orbs to win, 3 lives, with a score HUD. Make it playable and fun.

The agent wrote `game.html`, playtested it automatically (WIN in 18.1 s, LOSE, restart — 0 console errors), recorded real gameplay with a headless browser, and rendered the video with ffmpeg, ending on make.fun's press-pack referral card.

---

<sub>Entered on [make.fun](https://make.fun/?ref=bqc0tvks&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
