/**
 * Model data — single source of truth for everything rendered on the site.
 * Swap the placeholder image URLs for real assets (WebP/AVIF recommended)
 * when the final selects arrive from the agency.
 */

export const MODEL = {
  name: "FELIX THOMAS",
  agency: "KULT LONDON",
  agencyUrl: "https://www.kultmodels.com",
  bookingEmail: "bookings@kultmodels.com",
  stats: [
    { label: "HEIGHT", value: "183" },
    { label: "CHEST", value: "90" },
    { label: "WAIST", value: "75" },
    { label: "HIPS", value: "96" },
  ],
  attributes: [
    { label: "HAIR", value: "BLOND" },
    { label: "EYES", value: "BLUE" },
    { label: "SHOES", value: "44" },
  ],
} as const;

/** Grayscale placeholder generator — replace seeds with real editorial scans. */
const ph = (seed: string, w: number, h: number) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}?grayscale`;

/** Hero image revealed inside the letterforms of THE GATE. */
export const GATE_IMAGE = ph("felix-gate", 1600, 900);

/**
 * Editorial spreads — THE CONTINUOUS CANVAS.
 * `speed` drives the parallax drift (1 = locked to the surface,
 * <1 lags behind, >1 runs ahead — like loose prints on a table).
 */
export interface Spread {
  src: string;
  w: number;
  h: number;
  speed: number;
  caption: string;
  offset: string; // tailwind translate class — variable float heights
}

export const SPREADS: Spread[] = [
  { src: ph("felix-ed-01", 700, 1000), w: 700, h: 1000, speed: 1.0, caption: "EDITORIAL 01 — SS26", offset: "lg:-translate-y-10" },
  { src: ph("felix-ed-02", 900, 640),  w: 900, h: 640,  speed: 1.15, caption: "CAMPAIGN 02", offset: "lg:translate-y-16" },
  { src: ph("felix-ed-03", 640, 940),  w: 640, h: 940,  speed: 0.85, caption: "EDITORIAL 03 — MENSWEAR", offset: "lg:-translate-y-20" },
  { src: ph("felix-ed-04", 820, 1080), w: 820, h: 1080, speed: 1.1, caption: "STUDIO 04", offset: "lg:translate-y-8" },
  { src: ph("felix-ed-05", 1000, 700), w: 1000, h: 700, speed: 0.9, caption: "CAMPAIGN 05 — OUTERWEAR", offset: "lg:-translate-y-6" },
  { src: ph("felix-ed-06", 680, 980),  w: 680, h: 980,  speed: 1.2, caption: "EDITORIAL 06", offset: "lg:translate-y-20" },
  { src: ph("felix-ed-07", 760, 1040), w: 760, h: 1040, speed: 0.8, caption: "RUNWAY 07 — AW26", offset: "lg:-translate-y-14" },
  { src: ph("felix-ed-08", 880, 620),  w: 880, h: 620,  speed: 1.05, caption: "EDITORIAL 08 — FINALE", offset: "lg:translate-y-10" },
];

/** Raw digitals — THE REALNESS MATRIX. Unretouched polaroid stream. */
export const POLAROIDS = [
  { src: ph("felix-dig-01", 720, 960), caption: "DIGITAL — FRONT" },
  { src: ph("felix-dig-02", 720, 960), caption: "DIGITAL — PROFILE" },
  { src: ph("felix-dig-03", 720, 960), caption: "DIGITAL — 3/4" },
  { src: ph("felix-dig-04", 720, 960), caption: "DIGITAL — BACK" },
  { src: ph("felix-dig-05", 720, 960), caption: "DIGITAL — DETAIL" },
];
