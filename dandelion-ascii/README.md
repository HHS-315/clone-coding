# DANDELION* — an ASCII wish field

A single-file, dependency-free interactive site that renders a **dandelion entirely from
text characters** on a canvas. Sweep the cursor through it, click to puff, or scroll — a
small pretend-wind physics loop scatters the seeds and regrows the head when it empties.

> Aesthetic direction is a general nod to monospace / ASCII web art (the kind of look
> `artefakt.mov` and others explore). It is **not** a copy of any specific site — all art,
> copy, and code here are original.

## The idea

- The flower head is a **golden-angle (sunflower) distribution** of glyph "seeds" (`* + . ' x`).
- Each frame, attached seeds sit on the head with a faint pappus filament (`.` dots);
  detached seeds become free particles driven by **breeze + turbulence + buoyancy**, and
  are **repelled by the cursor**.
- Detach triggers: cursor swept quickly through the head, click (radial burst), scroll
  (proportional to velocity), or sending a wish in the `make_a_wish()` console.
- When every seed has left, the head **regrows** from zero.
- Extras: title "decode" shimmer, scroll reveals, live seed counter. Honours
  `prefers-reduced-motion` (static head, no auto-drift).

## Run it

```bash
cd dandelion-ascii
npm install
npm run dev
# open the http://localhost:5173 URL Vite prints
```

Uses JetBrains Mono when online, system monospace as fallback. No external JS libraries.
