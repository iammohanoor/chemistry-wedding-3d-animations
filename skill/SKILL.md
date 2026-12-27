---
name: story-3d-animator
description: Turns a story, voice-over (MP3) and subtitle (SRT) into a cute chibi 3D animated video (MP4), planning scenes, backgrounds and characters to fit the story. Use whenever the user asks for a 3D animated story, explainer, lesson or music video, or sends a voice-over, SRT or script and wants it animated, in Bangla or any language. Also triggers on "3D video banao".
---
# Story 3D Animator
Code-only 3D (three.js, headless Chromium). No image models, no downloaded assets.

## Inputs
Voice-over and/or song (MP3), SRT, story or scene notes, font file, aspect ratio. With only a voice-over and no SRT or script, ask for the text: do not guess what the audio says.

## Workflow
1. **Ask only what blocks you** (missing text, aspect ratio). Otherwise state assumptions.
2. **Plan**: a short table, one row per scene: time (from SRT), what happens, set, characters, pose/mood, on-screen text. Follow the user's scene notes exactly if given.
3. **Design**: define each character once in `story.json` so it stays identical across scenes. Original designs only. If a set or prop is missing, write it in the project's `custom.js` (see references/story-json.md).
4. **Storyboard**: `node engine/render.mjs <project> grid`. Look at it yourself, fix problems, show it, and **wait for approval**.
5. **Render**: `node engine/render.mjs <project> full`, repeated until it prints COMPLETE.
6. **Check** sampled frames of the MP4, then deliver.

## Setup
`npm i three playwright && npx playwright install chromium`; ffmpeg required. Copy this skill folder to a writable working directory and install there.

## Quality checklist
- No face covered by another character, text or prop; nothing cut off unintentionally.
- Text over a busy area gets `shade` on that side. Key words only, do not print everything.
- A new set when the story's place changes; time of day matches the story.
- Change shot size (close/medium/wide) between neighbouring scenes.
- Speaking character has `talk` ranges matching the SRT, so only that mouth moves.
- Facts in educational videos are checked; symbolic visuals are labelled as such.
- No other brand's logo or watermark. Warn once if music may be copyrighted.

## Limits
Lip movement follows audio loudness, not phonemes. Characters are stylised and have no facial rig. Rendering is CPU-only, roughly 0.5 to 3 s per frame.
