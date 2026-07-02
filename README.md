# FELIX THOMAS — Portfolio

Luxury, art-direction driven portfolio site for fashion model **Felix Thomas** (Kult London).
Monochrome, kinetic, built to read like a moving print zine.

## Stack

- **Vite + React 18 + TypeScript** — Lovable-compatible foundation
- **Tailwind CSS** — monochrome token system (`ink / char / slate-raw / bone / ash`)
- **GSAP + ScrollTrigger** — pinned horizontal gallery, parallax, velocity warp
- **Lenis** — global smooth scrolling, wired into GSAP's ticker (single rAF loop)
- **Type system** — Italiana (display serif) · Inter (utility) · IBM Plex Mono (specs)

## Experience phases

| Phase | Section | File |
|-------|---------|------|
| 1 | **The Gate** — cursor-masked image reveal inside the letterforms | `src/components/Gate.tsx` |
| 2 | **The Continuous Canvas** — pinned horizontal scroll, parallax drift, velocity distortion | `src/components/Gallery.tsx` |
| 3 | **The Realness Matrix** — sticky mono spec sheet + polaroid stream, contrast shift on hover | `src/components/Digitals.tsx` |
| 4 | **Magnetic Interface** — image-free booking screen, magnetic text links | `src/components/Booking.tsx` |

Plus a global contextual cursor (`src/components/Cursor.tsx`) that morphs into
micro-text (`DRAG`, `VIEW`, `BOOK`) over interactive zones.

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # type-check + production build
```

## Swapping in real imagery

All content lives in one file: `src/data/model.ts`.
Placeholders are grayscale `picsum.photos` seeds — replace `GATE_IMAGE`,
`SPREADS[].src` and `POLAROIDS[].src` with real assets (WebP/AVIF, sized close
to the declared `width`/`height` attributes to avoid layout shift).

## Quality notes

- `prefers-reduced-motion` disables Lenis and all scroll kinetics — content remains fully readable
- Custom cursor is suppressed on touch devices; native cursor kept on coarse pointers
- Explicit `width`/`height` + `loading="lazy"` + `decoding="async"` on all imagery
- Animation timelines are isolated in `useEffect` blocks, cleanly separated from render markup
