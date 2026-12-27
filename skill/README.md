# Story 3D Animator
A Claude skill that turns a story, voice-over and subtitles into a chibi-style 3D animated video, rendered entirely from code.

**Features:** JSON-driven scenes, configurable characters, five ready sets plus custom ones, storyboard preview, audio-driven lip movement, SRT captions, resumable CPU rendering.

**Stack:** three.js, Playwright (headless Chromium), ffmpeg, Node.js.

## Quick start
```bash
npm i three playwright && npx playwright install chromium
node engine/render.mjs examples grid   # storyboard
node engine/render.mjs examples full   # repeat until COMPLETE
```
Outputs go to `examples/out/`.

## Credits
Developed with Claude (AI assistant): concept and direction by the author, code written with AI help.
