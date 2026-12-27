# Chemistry Wedding — Glucose (C₆H₁₂O₆)

A 30-second 3D-style animated short that explains the glucose molecule
through a Bengali wedding story: 6 carbon grooms, 12 hydrogen brides and
6 oxygen characters join together to form C₆H₁₂O₆.

![Glucose chemistry wedding poster](poster.jpg)

▶️ **Watch the video:** [glucose-chemistry-wedding.mp4](glucose-chemistry-wedding.mp4)

## What I did

- Studied a reference animation frame by frame and wrote a detailed
  scene-by-scene prompt (characters, stage, colours, timing, text).
- Used Claude to turn that prompt into code-driven 3D animation.
- Checked every scene against the chemistry: C₆ + H₁₂ + O₆ = 24 atoms.
- Added Bengali on-screen text, music and final render checks.

## What I learned

- Prompt engineering for animation: describing motion, timing and
  layout precisely enough for an AI model to build it.
- Breaking a molecule into countable characters to teach chemistry
  visually.
- Reviewing AI output scene by scene and fixing mistakes instead of
  accepting the first result.

## Files

| File | What it is |
| --- | --- |
| `glucose-chemistry-wedding.mp4` | Final video (720p, web version) |
| `poster.jpg` | Poster frame |
| `prompt.md` | The scene-by-scene prompt used to build it |
| `story-3d-animator.skill` | The Claude skill that renders this animation from code (three.js) |
| `skill/` | Skill source code — engine, renderer and example story |
| `README.md` | This file |

## Tools

Claude (AI-assisted coding) · FFmpeg (compression and poster)

---
Built by [Mohanoor Rahman](https://github.com/iammohanoor) — student,
aspiring AI developer.
