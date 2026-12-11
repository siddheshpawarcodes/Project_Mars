# Architecture

How the page and the 3D scene fit together, and why the performance rules in `AGENTS.md` exist.

## Page structure

`app/page.tsx` renders the sections in order; `app/lib/sections.ts` (`SECTIONS`) lists the same sections with the
side-dot label and a **Mars key** per section (`"x,y,size,spin,light"`). Header, mission ticker, side dot-nav and the
space canvas sit above/behind the content. Text comes from `app/lib/data.ts`.

Chapter sections (Ignition, Liftoff, Orbit, Mission) share `ui/sections/chapter-section.tsx` and
`ui/components/chapter.css`: text on one side, an SVG/code "visual" on the other. Under 980 px wide they stack
(text above visual, one column). Capabilities scroll sideways; Work cards stack on scroll (`lib/hooks/*`).

## The 3D scene (`app/lib/scene/`)

Loaded lazily from `ui/space/space-canvas.tsx` (`import('@/lib/scene')`), so the page paints before Three.js arrives.
If WebGL is missing, a CSS planet is shown. `prefers-reduced-motion` slows the spin and removes comets/shooting stars.

| File | Role |
|---|---|
| `index.ts` | Renderer, camera, render loop, scroll → Mars keyframes, adaptive resolution, intro fade, launch shake |
| `mars.ts` | Planet `ShaderMaterial`s: `marsMat` (fully generated surface) and `marsFast` (light, uses the real texture) |
| `nebula.ts` | Full-screen background shader (colour palettes per section) |
| `debris.ts` | Asteroids (triplanar-textured rock material) and comets |
| `palettes.ts` | Nebula colours per section |
| `state.ts` | `launchFx` — values the launch button writes and the scene reads each frame |
| `math.ts` | Tiny helpers |

### Mars surface

NASA/JPL/USGS Viking colour mosaic (`public/textures/mars-color.jpg`, public domain, 3840×1920). It loads after first
paint. While it loads, `marsMat` draws a generated surface; once ready the scene swaps to `marsFast` **under one
hidden frame** and fades the real map in over ~2.8 s (waits up to 5 s for the map, otherwise stays generated).
`marsFast` shares the `uLight`, `uFade`, `uMap` uniform objects with `marsMat`, so the swap is seamless.

### Asteroids

`MeshStandardMaterial` with vertex colours and `onBeforeCompile` **triplanar** texturing (three texture samples
blended by the normal). Ordinary UV mapping pinched into a starburst at the poles of the sphere-based rocks.

### Render loop and resolution

- Frame limiter: skips a rAF if less than ~15 ms since the last render (≈60 fps cap, stops 120 Hz phones doing 2× work).
- `measure()` calls `renderer.setSize` only when width/height/pixel-ratio changed (a resize wipes the canvas) and
  re-renders immediately after a real change.
- Pixel ratio cap: 2 on desktop, 1.5 on coarse-pointer (touch) devices. Antialiasing only when `devicePixelRatio < 1.5`.
- **Adaptive resolution steps down only.** After a 4 s settle, a 45-frame average above 25 ms steps the ratio down by
  0.25 (0.5 if above 45 ms) to a floor of 1, then waits 2.5 s. Stepping up as well used to ping-pong and blank the
  canvas every 2–3 s on phones.
- Shaders of hidden objects are pre-warmed (`renderer.compile`) before the first frame.
- Per-frame CSS variable writes (`--py/--ry/--rx`) go through `setVar()`, which skips unchanged values.

## Performance model (measured)

Measured with a temporary debug handle + `gl.readPixels` timing at 2048×1536 on a software renderer (relative numbers):
full frame 119 ms → 27 ms after the changes. The Mars sphere was ~75 % of the cost (90 ms → ~9 ms with `marsFast`);
the nebula is now the largest piece (~10 ms of ~19 ms). If weak phones still struggle, render the nebula at lower
resolution next. Also removed: every `backdrop-filter` over the canvas (chapter panels, capability cards) and large
`filter: drop-shadow`s; those panels use more opaque backgrounds instead.

## Visual system

- Tokens at the top of `app/globals.css` (`--btn`, `--accent-rgb`, `--mute`, fonts). Fonts via `next/font/google`:
  Orbitron (display), Manrope (body), JetBrains Mono (labels).
- **Buttons** (`components/components.css`): orange glassmorphism — translucent orange gradient over `backdrop-filter:
  blur(18px) saturate(1.9)`, light rim, inset top highlight, `::before` sheen, hover lift, press scale. `.btn.primary`
  is a deeper tint. `@supports not (backdrop-filter)` falls back to a solid orange gradient.
- **Hero text** is wrapped in `.hero-copy` whose `::before` is a dark radial glow so white text stays readable over the
  bright planet; title is white weight 600 with a strong text-shadow.

## Contact form

`ui/sections/contact-form.tsx` calls `sendContactMessage` from `@/lib/actions` (swapped for the static version in
Pages builds, see `AGENTS.md`). Both validate with the zod schema in `lib/definitions.ts` and use a honeypot field
named `company`.

## Deploy

`.github/workflows/deploy.yml`: checkout → Node 22 → `npm ci` → static `npm run build` with `STATIC_EXPORT=true`,
`NEXT_PUBLIC_BASE_PATH=/<repo name>`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FORM_ENDPOINT=${{ vars.FORM_ENDPOINT }}` →
upload `out` → `actions/deploy-pages@v4`. One-time setting: repo **Settings → Pages → Source: GitHub Actions**.
Details in [deploy.md](deploy.md).
