# Sleep Well — study recreation (clone coding)

A single-file, dependency-free recreation of the **immersive scroll experience** of
[*Sleep Well Creative*](https://www.awwwards.com/sites/sleep-well-creative) by
**Victor Work** (Awwwards Site of the Day, Webflow × Contra challenge — 3rd place).

> ⚠️ **Note on how this was built.** The live site is unreachable from this
> environment (blocked by the network egress policy), so it could not be scraped.
> This is **not** a copy of the original's assets or code. Every illustration,
> line of copy, and line of code here is an **original re-interpretation**, rebuilt
> from the design DNA documented across award galleries (Awwwards, One Page Love,
> Lapa Ninja, UIColours). It is a learning exercise, not a redistribution.

## What it recreates

| Aspect | Original | This recreation |
|---|---|---|
| Concept | One-page "dusk → dreams" descent through the stages of sleep | Same narrative arc |
| Palette | `#010D6E` `#0042AF` `#2575F6` `#FEF1D0` | Same tokens |
| Type | Editorial New + Neue Montreal | Instrument Serif + Space Grotesk (open substitutes) |
| Motion | GSAP long-scroll, "immersive tunnel", morphing scenes | Vanilla JS + CSS (no libraries) |
| Scenes | Can scene (mouse-reactive), sleep-stage journey, circadian science | Rebuilt as original SVG scenes |

## Sections

1. **Preloader** — counter + wordmark reveal
2. **Hero** — dusk gradient, parallax moon & stars, rising headline
3. **Manifesto** — scroll-lit word-by-word statement
4. **Can scene** — product can that tilts toward the cursor, orbiting label
5. **The stages** — sticky "tunnel" that steps through Gateway → Stabilizer →
   Slow-Wave → Dream Space, with chapter-colour transitions and a morphing EEG wave
6. **Circadian rhythm** — self-drawing 24-hour curve + stats
7. **Ritual** — four wind-down cards
8. **CTA + footer** — newsletter and colophon/credits

## Run it

It's one static file — no build step:

```bash
open index.html          # macOS
xdg-open index.html      # Linux
# or just drag it into a browser
```

Web fonts load from Google Fonts when online and fall back to system serif/sans
offline. Honours `prefers-reduced-motion`.

## Credit

Original design © **Victor Work** — https://www.awwwards.com/sites/sleep-well-creative
