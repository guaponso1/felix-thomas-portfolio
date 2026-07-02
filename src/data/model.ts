/**
 * Model data — single source of truth for everything rendered on the site.
 * Imagery comes from both agency books, extracted from the comp PDFs and
 * served locally from /public/portfolio.
 *
 * Felix is represented equally by two agencies:
 *   KULT LONDON — men's division
 *   GUYS MGMT   — dudes division
 */

export const MODEL = {
  name: "FELIX THOMAS",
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

/** Equal representation — order is alphabetical, not hierarchical. */
export const AGENCIES = [
  {
    name: "GUYS MGMT",
    division: "DUDES",
    url: "https://guysmgmt.com/w/models/dud/dud-3882-felix",
  },
  {
    name: "KULT LONDON",
    division: "MEN",
    url: "https://www.kultmodels.com",
  },
] as const;

export type AgencyTag = "KULT" | "GUYS";

/** Hero image revealed inside the letterforms of THE GATE —
 *  navy peacoat on the pale celadon studio backdrop. */
export const GATE_IMAGE = "/portfolio/pg11_11.jpg";

/**
 * Editorial spreads — THE CONTINUOUS CANVAS.
 * Both books interleaved 1:1 — six Kult, six GUYS.
 * `speed` drives the parallax drift (1 = locked to the surface,
 * <1 lags behind, >1 runs ahead — like loose prints on a table).
 */
export interface Spread {
  src: string;
  w: number;
  h: number;
  speed: number;
  caption: string;
  via: AgencyTag;
  offset: string; // tailwind translate class — variable float heights
}

export const SPREADS: Spread[] = [
  { src: "/portfolio/pg01_01.jpg",   w: 961,  h: 1281, speed: 1.0,  via: "KULT", caption: "EDITORIAL 01 — STUDIO ROSE", offset: "lg:-translate-y-10" },
  { src: "/portfolio/guys02_03.jpg", w: 668,  h: 954,  speed: 1.15, via: "GUYS", caption: "EDITORIAL 02 — GARDEN CHECK", offset: "lg:translate-y-16" },
  { src: "/portfolio/pg10_10.jpg",   w: 961,  h: 1281, speed: 0.85, via: "KULT", caption: "EDITORIAL 03 — FIELDS", offset: "lg:-translate-y-20" },
  { src: "/portfolio/guys09_14.jpg", w: 701,  h: 1000, speed: 1.1,  via: "GUYS", caption: "STUDIO 04 — WHITE SHIRT", offset: "lg:translate-y-8" },
  { src: "/portfolio/pg12_12.jpg",   w: 961,  h: 1281, speed: 0.9,  via: "KULT", caption: "EDITORIAL 05 — WORKWEAR", offset: "lg:-translate-y-6" },
  { src: "/portfolio/guys05_09.jpg", w: 1430, h: 1000, speed: 1.2,  via: "GUYS", caption: "GARDEN 06 — IVY", offset: "lg:translate-y-20" },
  { src: "/portfolio/pg17_17.jpg",   w: 961,  h: 1281, speed: 0.8,  via: "KULT", caption: "EDITORIAL 07 — STUDIO GRAY", offset: "lg:-translate-y-14" },
  { src: "/portfolio/guys08_13.jpg", w: 701,  h: 1000, speed: 1.05, via: "GUYS", caption: "EDITORIAL 08 — TAN COAT", offset: "lg:translate-y-10" },
  { src: "/portfolio/pg13_13.jpg",   w: 961,  h: 1281, speed: 0.95, via: "KULT", caption: "PRESS 09 — THE DIFFERENCE", offset: "lg:-translate-y-16" },
  { src: "/portfolio/guys06_10.jpg", w: 701,  h: 1000, speed: 1.12, via: "GUYS", caption: "STUDIO 10 — DUFFLE", offset: "lg:translate-y-12" },
  { src: "/portfolio/pg19_19.jpg",   w: 961,  h: 1281, speed: 0.88, via: "KULT", caption: "EDITORIAL 11 — FOREST", offset: "lg:-translate-y-8" },
  { src: "/portfolio/guys11_18.jpg", w: 701,  h: 1000, speed: 1.08, via: "GUYS", caption: "CAMPAIGN 12 — PEACOAT", offset: "lg:translate-y-14" },
];

/** Portrait selects — THE REALNESS MATRIX. Quiet, close, unstyled energy. */
export const POLAROIDS = [
  { src: "/portfolio/pg06_06.jpg",   w: 961, h: 1281, via: "KULT" as AgencyTag, caption: "PORTRAIT — HOUNDSTOOTH" },
  { src: "/portfolio/guys01_02.jpg", w: 663, h: 884,  via: "GUYS" as AgencyTag, caption: "DIGITAL — STREET" },
  { src: "/portfolio/pg07_07.jpg",   w: 961, h: 1281, via: "KULT" as AgencyTag, caption: "PORTRAIT — PROFILE" },
  { src: "/portfolio/guys02_04.jpg", w: 668, h: 954,  via: "GUYS" as AgencyTag, caption: "DIGITAL — GARDEN" },
  { src: "/portfolio/pg02_02.jpg",   w: 961, h: 1281, via: "KULT" as AgencyTag, caption: "LOCATION — TERRACE" },
  { src: "/portfolio/pg25_25.jpg",   w: 961, h: 1281, via: "KULT" as AgencyTag, caption: "PORTRAIT — MONOCHROME" },
];
