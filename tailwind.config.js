import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Anchor content globs to this file, not the process cwd — keeps the
// build working when Vite is launched from another directory.
const root = dirname(fileURLToPath(import.meta.url));

/** @type {import('tailwindcss').Config} */
export default {
  content: [join(root, "index.html"), join(root, "src/**/*.{ts,tsx}")],
  theme: {
    extend: {
      colors: {
        // Gallery-daylight system — tones sampled from the Kult portfolio:
        // pale studio backdrops, white comp-card mats, warm putty interiors.
        paper: "#ECEBE6", // gallery wall — global canvas
        mat: "#F7F6F2", // comp-card white — image mats, panels
        ink: "#191917", // near-black — type, strokes
        ash: "#85847C", // warm gray — captions, metadata
        sage: "#B4BCAC", // pale celadon — studio backdrop, abstract shapes
        putty: "#D9D2C4", // warm greige — secondary shapes, panels
        line: "#D8D7D0", // hairlines, dividers
      },
      fontFamily: {
        display: ['"Italiana"', "serif"], // razor-thin elegant serif
        body: ['"Inter"', "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"], // architectural specs
      },
      letterSpacing: {
        editorial: "0.35em",
        wide2: "0.2em",
      },
    },
  },
  plugins: [],
};
