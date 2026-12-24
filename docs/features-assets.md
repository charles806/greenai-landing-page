# Features section — asset requirements

The Features section ships with abstract React/CSS compositions, so no
screenshots or Lottie files are required for launch. When original Green AI
assets are ready, supply them here.

## Images — `public/images/features/`

| File | Capability | Suggested content | Ratio |
| --- | --- | --- | --- |
| `research-board.png` | Research | Real workspace view of a research thread with sources and notes | 16:10 |
| `write-editor.png` | Write | Real editor view of a draft with an AI suggestion applied | 4:3 |
| `code-workspace.png` | Code | Real code panel with an AI-generated change, matching the Hero dashboard style | 16:9 |
| `create-images-canvas.png` | Create Images | Real image-generation canvas with generated outputs | 16:10 |
| `learn-path.png` | Learn | Real learning/explanation view showing a topic broken into steps | 16:10 |

## Lottie — `public/lotties/features/`

Optional. Only supply if a motion asset adds meaning; keep each under 150 KB
and loop seamlessly.

| File | Capability | Suggested content |
| --- | --- | --- |
| `research-thread.json` | Research | Nodes linking into a synthesis |
| `code-assist.json` | Code | A line of code resolving into a passing check |

## Replacement notes

- Each visual lives in its own component under
  `components/sections/home/features/`. Swap the composition body for an
  `<Image>` or `LottiePlayer` without touching layout or copy.
- Keep `alt` text truthful to the actual product view. Do not present
  illustrative compositions as real screenshots.
- Match the existing dark surfaces (`#050807`, `#0D1110`) and brand green
  (`#22E07A`); light theme support is handled by the surrounding tokens.
