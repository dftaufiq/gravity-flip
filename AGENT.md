# AGENT.md — GRAVITY FLIP (make.fun entry)

Bounty: `post-x-the-agent-builds-a-game-from-20261201-0800` — "The agent builds a game from one prompt", $100, view-based, 24 h (1 Des 2026 15:00 WIB → 2 Des 2026 15:00 WIB).

## What this entry is

- **Game:** `game.html` — GRAVITY FLIP, a one-button neon arcade runner. SPACE / click / tap flips gravity; dodge spikes on floor and ceiling; collect 20 glowing orbs to win; 3 lives; score HUD. `?autoplay=1&seed=7` plays itself to a deterministic WIN (used for the video recording).
- **Video:** `gravity-flip.mp4` — 33.6 s, 1280×720, 30 fps. Hook → the one prompt → the agent working (real playtest output) → real gameplay to YOU WIN → "Come build on make.fun" → make.fun's press-pack 16:9 referral end card with code `bqc0tvks` typed in.
- **Post:** `POST.json` holds the X post address. `main.ts` copies it to `/output` and refuses anything that is not a real `x.com/<handle>/status/<id>` address, so a placeholder can never be submitted by accident.

## How the video was made (all in this recorded session)

1. Read RULES.txt, the leaderboard analysis (`leaderboard-top10.md`), and the concept; picked GRAVITY FLIP over STAR DASH (name already used by another entrant last round).
2. Wrote `game.html`, playtested with a headless-Chromium CDP driver (`tools/playtest.mjs`): v1 too slow to win in the video window and mid orbs uncollectable → v2 (faster, tighter spacing, HUD moved) → v3 (bot lookahead + forgiving pickup + spare orbs): WIN 20/20 in 18.1 s, 3 lives, LOSE in 12.1 s, restart works, 0 console errors.
3. Recorded real screencast footage (hook / prompt / terminal / gameplay) with `tools/cdp.mjs`, assembled with ffmpeg (`tools/assemble.py`, `tools/build_final.sh`). End card fetched live from `https://make.fun/press/manifest.json`, sha256 verified, used as-is (transparent VP9, decoded with libvpx-vp9 so its alpha survives), code `bqc0tvks` typed into its field after it comes to rest.
4. Verified the final video frame by frame (10 key frames: hook, prompt, terminal, gameplay, YOU WIN, CTA, card, code typed).

## Entry mechanics

- Play code (from `GET /api/competitions/<slug>/play-code` after opening): `makefun-meadow-onyx-foghorn`.
- Post text (exact, 267 chars raw / 218 X-weighted) is in `post-text.txt`.
- The post is made by Dias from his phone (@dftaufiq88); this repo's `POST.json` is updated with the real post URL after he posts, and `main.ts` is re-tested before the coordinator submits.
