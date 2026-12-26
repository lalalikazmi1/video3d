# video3d

Two video toolchains live here:
- **Remotion + Three.js** (repo root, `src/`): custom 3D videos with captions/audio. Render: `npx remotion render <Composition> out/x.mp4`.
- **GrowKaz Stickman Studio** (`growkaz-stickman-studio/`): narrated stick-figure videos. Driven by the `make-2d-video`, `new-video`, `video-styles`, `render-video`, `video-sound` skills in `.claude/skills/`. Scripts come from the `script-forge` skill (narration saved to `scripts/<slug>.txt`).

Default for "make the next video": script-forge -> make-2d-video.

## Cloud-session setup (fresh container)
Run once per new session; large files are git-ignored.
```bash
npm install
(cd growkaz-stickman-studio && PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install)
pip install numpy scipy faster-whisper "av<16"
```
- Always `export HF_HUB_DISABLE_XET=1` before transcription (the xethub host is not allowed; the standard HF CDN is).
- PyAV must be `<16` (newer breaks faster-whisper's `av.open`).
- Studio `render.mjs` auto-uses `/opt/pw-browsers/.../chrome`; never run `playwright install`.
- Remotion's browser: download with curl (its downloader ignores the proxy):
  `mkdir -p .remotion-browser && curl -sSL -o /tmp/s.zip "https://remotion.media/chromium-headless-shell-linux-x64-158.0.8127.2.zip?clear" && unzip -qo /tmp/s.zip -d .remotion-browser`
- whisper.cpp (Remotion captions only): `@remotion/install-whisper-cpp` into `whisper.cpp/`, model via curl from huggingface.co.
- No GPU: rendering is CPU/software and slow. Preview at `--scale 0.5` before final renders.

## Video preferences
- Make videos fast-paced so viewers keep paying attention: quicker cuts (aim for a new shot every 2-4 s), more motion and pops. Apply this at the animation stage, without changing the art style or the animation quality.
- Shorts: standalone 9:16 1080x1920 scripts (~30-45 s), not clips cut from long videos. User's queue: 1 (shocks vs boredom), 4 (nobody noticed), 9 (47 seconds), 10 (clean your room). Finish one fully, then wait for the user to type the next number.
- Next batch (all as Shorts, in order): 1 overthinking (done), 2 comparing yourself, 3 tired after doing nothing, 4 people pleasers, 5 attached fast, 6 angry at loved ones, 7 time flies, 8 more time (planning fallacy), 9 never admit wrong, 10 behind in life.
- Batch 3 (all Shorts, same way: I write script + ElevenLabs Max v4 voiceover, one take): 1 ex, 2 confident people, 3 peak-end, 4 buying things, 5 own voice, 6 habits, 7 hangry, 8 stage mistakes, 9 post-holiday sadness, 10 dreams.
- What If batch (all Shorts, same way, in order 1-10): 1 never forget, 2 read minds, 3 no fear, 4 never sleep, 5 delete a memory, 6 see your life from outside, 7 never lie, 8 know how long you have left, 9 win the lottery, 10 feel no pain. (Batch 3 Shorts 6-10 still pending: habits, hangry, stage mistakes, post-holiday sadness, dreams.)
- Stories Behind Songs (current series, low-poly 3D 9:16 Shorts, code in `src/lowpoly/songs/<slug>/`): narrated story retellings, never the song audio or full lyrics. Write every script like a story told aloud: give context for viewers who have never heard the song, use deliberate pauses (short lines, "..." beats), hold back plot twists and land them strategically. More detail is fine (~50-65 s). Song quotes are optional: only use one when it explains or pays off a scene (e.g. the line that reveals the twist), never as a random lyric.
- Stories Behind Songs, also: open with a strong attention hook in the first line (a bold question or claim, before any context). Include ONE deliberate, obvious slip on a famous name (e.g. "Travis Scitt", "Magic Jackson"), said in the voiceover and matching any on-screen label, to bait corrections in the comments. It must be instantly recognisable as wrong and never change the facts or confuse the story.
- Stories Behind Songs, cold open: DROPPED by the user (start straight with the hook). Previously: every video started with the narrator SINGING the song's key quote in a silly, off-key voice (separate ElevenLabs take, e.g. "[singing loudly, dramatically off-key]"), animated as the artist enthusiastically singing it on stage, then a smooth transition into the normal story. The same line is quoted properly later where it explains the story.
- Cold-open delivery: if the quoted line is rapped in the song, deliver it as a smooth, confident rap flow (rhythmic, not sung); only sung hooks get the silly singing. Either way it must copy how the line is ACTUALLY sung: same word grouping (e.g. "Runaway" as one word, not "run awayyy") and stretch only the syllables the artist holds (e.g. "runaway as fast as youuuu caaaan"). Before generating, confirm the phrasing with the user: they type the line with long syllables stretched and pauses marked "/".
- Stories Behind Songs, ending: every Short ends with a controversial, debate-starting question (spoken by the narrator just before "Follow for more...", and shown on screen) to drive comments. For real-person disputes, keep claims factual: describe accusations as accusations, never state them as fact.
- Brain Rot channel (new long-term priority; cast in `src/lowpoly/brainrot/cast.js`: Sir Toastalot, Gerald the Infinite Pigeon, Spaghetti Boss, Lil Fridge, Mike Rowave): original characters only (no existing meme IP). Long-form 16:9 episodes (~8 min) + 30 s Shorts cut from them. Maximum absurdity, escalating nonsense, cuts every 1-2 s. Every episode MUST open with an insane, instantly baffling hook in the first 3 seconds (a visual + line that makes no sense and forces the viewer to keep watching). Serious documentary/news narrator played completely straight. Keep a chaotic internet-humour edge so it stays general-audience, not "Made for Kids".
- Hooks (all Shorts): the first line must be unusual and specific enough to stop the scroll (a surprising concrete fact, number or contradiction, e.g. "In 2014, a dance video made YouTube's counter run out of numbers."). Not a generic "This song cost $30..." tease, and not cringe/clickbait.
