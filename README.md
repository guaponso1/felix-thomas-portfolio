# FELIX THOMAS — Portfolio

Luxury, art-direction driven portfolio site for fashion model **Felix Thomas**,
represented equally by **Kult London** (men) and **GUYS MGMT** (dudes).
Gallery-daylight aesthetic — warm paper, pale sage and putty pulled from the
portfolio's studio backdrops, real agency imagery in comp-card white mats,
abstract drifting color fields, kinetic scroll.

## Stack

- **Vite + React 18 + TypeScript** — Lovable-compatible foundation
- **Tailwind CSS** — daylight token system (`paper / mat / ink / ash / sage / putty / line`)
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

## Imagery

All content lives in one file: `src/data/model.ts`.
Images are the real agency books — Kult London (`pgNN_*.jpg`) and GUYS MGMT
(`guysNN_*.jpg`) — extracted from the comp PDFs into `/public/portfolio`.
Both books are interleaved 1:1 in the gallery; every caption carries its
source tag. To swap selects, edit `GATE_IMAGE`, `SPREADS[]` and
`POLAROIDS[]` in `src/data/model.ts`.

## Testing motion

The site fully honors `prefers-reduced-motion: reduce` (no Lenis, no pin,
no drift). On a machine with OS animations disabled, append `?motion=1`
to force-enable the kinetics for review.

## Quality notes

- `prefers-reduced-motion` disables Lenis and all scroll kinetics — content remains fully readable
- Custom cursor is suppressed on touch devices; native cursor kept on coarse pointers
- Explicit `width`/`height` + `loading="lazy"` + `decoding="async"` on all imagery
- Animation timelines are isolated in `useEffect` blocks, cleanly separated from render markup
