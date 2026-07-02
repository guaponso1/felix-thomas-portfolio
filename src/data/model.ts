/**
 * Model data — single source of truth for everything rendered on the site.
 * Imagery is the real Kult London portfolio, extracted from the agency
 * comp book and served locally from /public/portfolio.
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

/** Hero image revealed inside the letterforms of THE GATE —
 *  navy peacoat on the pale celadon studio backdrop. */
export const GATE_IMAGE = "/portfolio/pg11_11.jpg";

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
  { src: "/portfolio/pg01_01.jpg", w: 961, h: 1281, speed: 1.0,  caption: "EDITORIAL 01 — STUDIO ROSE", offset: "lg:-translate-y-10" },
  { src: "/portfolio/pg10_10.jpg", w: 961, h: 1281, speed: 1.15, caption: "EDITORIAL 02 — FIELDS", offset: "lg:translate-y-16" },
  { src: "/portfolio/pg12_12.jpg", w: 961, h: 1281, speed: 0.85, caption: "EDITORIAL 03 — WORKWEAR", offset: "lg:-translate-y-20" },
  { src: "/portfolio/pg17_17.jpg", w: 961, h: 1281, speed: 1.1,  caption: "EDITORIAL 04 — STUDIO GRAY", offset: "lg:translate-y-8" },
  { src: "/portfolio/pg13_13.jpg", w: 961, h: 1281, speed: 0.9,  caption: "PRESS 05 — THE DIFFERENCE", offset: "lg:-translate-y-6" },
  { src: "/portfolio/pg19_19.jpg", w: 961, h: 1281, speed: 1.2,  caption: "EDITORIAL 06 — FOREST", offset: "lg:translate-y-20" },
  { src: "/portfolio/pg22_22.jpg", w: 961, h: 1281, speed: 0.8,  caption: "CAMPAIGN 07 — STUDIO", offset: "lg:-translate-y-14" },
  { src: "/portfolio/pg09_09.jpg", w: 961, h: 1281, speed: 1.05, caption: "CAMPAIGN 08 — ALPINE", offset: "lg:translate-y-10" },
];

/** Portrait selects — THE REALNESS MATRIX. Quiet, close, unstyled energy. */
export const POLAROIDS = [
  { src: "/portfolio/pg06_06.jpg", caption: "PORTRAIT — HOUNDSTOOTH" },
  { src: "/portfolio/pg07_07.jpg", caption: "PORTRAIT — PROFILE" },
  { src: "/portfolio/pg18_18.jpg", caption: "PORTRAIT — TECHNICAL" },
  { src: "/portfolio/pg02_02.jpg", caption: "LOCATION — TERRACE" },
  { src: "/portfolio/pg25_25.jpg", caption: "PORTRAIT — MONOCHROME" },
];
